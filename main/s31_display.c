#include "s31_display.h"
#include "s31_screen.h"

#include <string.h>

#include "device_hid.h"
#include "driver/gpio.h"
#include "driver/spi_master.h"
#include "esp_check.h"
#include "esp_heap_caps.h"
#include "esp_lcd_io_spi.h"
#include "esp_lcd_panel_io.h"
#include "esp_log.h"
#include "esp_timer.h"
#include "freertos/FreeRTOS.h"
#include "freertos/semphr.h"
#include "freertos/task.h"
#include "tusb.h"
#include "usb_microphone.h"

void audio_stream_s31_view(s31_audio_view_t *view);
extern const uint8_t s31_font[] asm("_binary_s31_font_bin_start");

/* Maple ESP32-S31 Alef J1 SPI LCD pinout (12-pin FPC, hardware backlight). */
enum {
    LCD_DC_GPIO   = GPIO_NUM_3,
    LCD_CS_GPIO   = GPIO_NUM_4,
    LCD_SCLK_GPIO = GPIO_NUM_5,
    LCD_MOSI_GPIO = GPIO_NUM_6,
    LCD_RST_GPIO  = GPIO_NUM_7,
    LCD_SPI_HZ    = 20 * 1000 * 1000,
    LCD_X_OFFSET  = 2,
    LCD_Y_OFFSET  = 1,
    LCD_STRIP_ROWS = 32,
    LCD_STRIP_PIXELS = S31_SCREEN_WIDTH * LCD_STRIP_ROWS,
    LCD_FRAME_MS  = 40,
};

static const char *TAG = "s31-display";

static bool color_transfer_done(esp_lcd_panel_io_handle_t io, esp_lcd_panel_io_event_data_t *event, void *context)
{
    (void)io;
    (void)event;
    BaseType_t wake = pdFALSE;
    xSemaphoreGiveFromISR(context, &wake);
    return wake == pdTRUE;
}

static esp_err_t lcd_cmd(esp_lcd_panel_io_handle_t io, uint8_t cmd, const uint8_t *data, size_t len)
{
    return esp_lcd_panel_io_tx_param(io, cmd, data, len);
}

static esp_err_t set_window(esp_lcd_panel_io_handle_t io, uint16_t x0, uint16_t y0, uint16_t x1, uint16_t y1)
{
    const uint8_t col[4] = { (uint8_t)(x0 >> 8), (uint8_t)(x0 & 0xff), (uint8_t)(x1 >> 8), (uint8_t)(x1 & 0xff) };
    const uint8_t row[4] = { (uint8_t)(y0 >> 8), (uint8_t)(y0 & 0xff), (uint8_t)(y1 >> 8), (uint8_t)(y1 & 0xff) };
    ESP_RETURN_ON_ERROR(lcd_cmd(io, 0x2A, col, sizeof(col)), TAG, "CASET");
    return lcd_cmd(io, 0x2B, row, sizeof(row));
}

static esp_err_t clear_full_gram(esp_lcd_panel_io_handle_t io, SemaphoreHandle_t done, uint16_t *dma)
{
    // Clear the full ST7735S 132x162 GRAM in bounded row strips so CS toggling never drops rows.
    enum { GRAM_W = 132, GRAM_H = 162, CLEAR_ROWS = 30 };
    _Static_assert(GRAM_W * CLEAR_ROWS <= LCD_STRIP_PIXELS, "clear strip exceeds DMA buffer");
    memset(dma, 0, GRAM_W * CLEAR_ROWS * sizeof(*dma));
    for (unsigned top = 0; top < GRAM_H; top += CLEAR_ROWS) {
        const unsigned rows = GRAM_H - top < CLEAR_ROWS ? GRAM_H - top : CLEAR_ROWS;
        ESP_RETURN_ON_ERROR(set_window(io, 0, (uint16_t)top, GRAM_W - 1, (uint16_t)(top + rows - 1)),
                            TAG, "clear window");
        ESP_RETURN_ON_ERROR(esp_lcd_panel_io_tx_color(io, 0x2C, dma, rows * GRAM_W * sizeof(*dma)),
                            TAG, "clear gram");
        xSemaphoreTake(done, portMAX_DELAY);
    }
    return ESP_OK;
}

static esp_err_t init_st7735(esp_lcd_panel_io_handle_t *out_io, SemaphoreHandle_t done, uint16_t *dma)
{
    const gpio_config_t rst_cfg = {
        .pin_bit_mask = 1ULL << LCD_RST_GPIO,
        .mode = GPIO_MODE_OUTPUT,
    };
    ESP_RETURN_ON_ERROR(gpio_config(&rst_cfg), TAG, "LCD RST gpio");
    gpio_set_level(LCD_RST_GPIO, 1);
    vTaskDelay(pdMS_TO_TICKS(10));
    gpio_set_level(LCD_RST_GPIO, 0);
    vTaskDelay(pdMS_TO_TICKS(20));
    gpio_set_level(LCD_RST_GPIO, 1);
    vTaskDelay(pdMS_TO_TICKS(120));

    const spi_bus_config_t bus_cfg = {
        .mosi_io_num = LCD_MOSI_GPIO,
        .miso_io_num = -1,
        .sclk_io_num = LCD_SCLK_GPIO,
        .quadwp_io_num = -1,
        .quadhd_io_num = -1,
        .max_transfer_sz = LCD_STRIP_PIXELS * sizeof(uint16_t),
    };
    ESP_RETURN_ON_ERROR(spi_bus_initialize(SPI2_HOST, &bus_cfg, SPI_DMA_CH_AUTO), TAG, "SPI2 init");

    const esp_lcd_panel_io_spi_config_t io_cfg = {
        .dc_gpio_num = LCD_DC_GPIO,
        .cs_gpio_num = LCD_CS_GPIO,
        .pclk_hz = LCD_SPI_HZ,
        .lcd_cmd_bits = 8,
        .lcd_param_bits = 8,
        .spi_mode = 0,
        .trans_queue_depth = 1,
        .on_color_trans_done = color_transfer_done,
        .user_ctx = done,
    };
    esp_lcd_panel_io_handle_t io = NULL;
    ESP_RETURN_ON_ERROR(esp_lcd_new_panel_io_spi((esp_lcd_spi_bus_handle_t)SPI2_HOST, &io_cfg, &io), TAG, "LCD IO");

    ESP_RETURN_ON_ERROR(lcd_cmd(io, 0x01, NULL, 0), TAG, "SWRESET");
    vTaskDelay(pdMS_TO_TICKS(120));
    ESP_RETURN_ON_ERROR(lcd_cmd(io, 0x11, NULL, 0), TAG, "SLPOUT");
    vTaskDelay(pdMS_TO_TICKS(120));

    static const uint8_t frmctr1[] = {0x05, 0x3C, 0x3C};
    static const uint8_t frmctr2[] = {0x05, 0x3C, 0x3C};
    static const uint8_t frmctr3[] = {0x05, 0x3C, 0x3C, 0x05, 0x3C, 0x3C};
    static const uint8_t invctr[]  = {0x03};
    static const uint8_t pwctr1[]  = {0x28, 0x08, 0x04};
    static const uint8_t pwctr2[]  = {0xC0};
    static const uint8_t pwctr3[]  = {0x0D, 0x00};
    static const uint8_t pwctr4[]  = {0x8D, 0x2A};
    static const uint8_t pwctr5[]  = {0x8D, 0xEE};
    static const uint8_t vmctr1[]  = {0x1A};
    static const uint8_t madctl[]  = {0x08}; // Top-left origin, BGR panel order
    static const uint8_t colmod[]  = {0x05}; // 16-bit RGB565
    static const uint8_t gmctrp1[] = {
        0x04, 0x22, 0x07, 0x0A, 0x2E, 0x30, 0x25, 0x2A,
        0x28, 0x26, 0x2E, 0x3A, 0x00, 0x01, 0x03, 0x13,
    };
    static const uint8_t gmctrn1[] = {
        0x04, 0x16, 0x06, 0x0D, 0x2D, 0x26, 0x23, 0x27,
        0x27, 0x25, 0x2D, 0x3B, 0x00, 0x01, 0x04, 0x13,
    };

    ESP_RETURN_ON_ERROR(lcd_cmd(io, 0xB1, frmctr1, sizeof(frmctr1)), TAG, "FRMCTR1");
    ESP_RETURN_ON_ERROR(lcd_cmd(io, 0xB2, frmctr2, sizeof(frmctr2)), TAG, "FRMCTR2");
    ESP_RETURN_ON_ERROR(lcd_cmd(io, 0xB3, frmctr3, sizeof(frmctr3)), TAG, "FRMCTR3");
    ESP_RETURN_ON_ERROR(lcd_cmd(io, 0xB4, invctr, sizeof(invctr)), TAG, "INVCTR");
    ESP_RETURN_ON_ERROR(lcd_cmd(io, 0xC0, pwctr1, sizeof(pwctr1)), TAG, "PWCTR1");
    ESP_RETURN_ON_ERROR(lcd_cmd(io, 0xC1, pwctr2, sizeof(pwctr2)), TAG, "PWCTR2");
    ESP_RETURN_ON_ERROR(lcd_cmd(io, 0xC2, pwctr3, sizeof(pwctr3)), TAG, "PWCTR3");
    ESP_RETURN_ON_ERROR(lcd_cmd(io, 0xC3, pwctr4, sizeof(pwctr4)), TAG, "PWCTR4");
    ESP_RETURN_ON_ERROR(lcd_cmd(io, 0xC4, pwctr5, sizeof(pwctr5)), TAG, "PWCTR5");
    ESP_RETURN_ON_ERROR(lcd_cmd(io, 0xC5, vmctr1, sizeof(vmctr1)), TAG, "VMCTR1");
    ESP_RETURN_ON_ERROR(lcd_cmd(io, 0x36, madctl, sizeof(madctl)), TAG, "MADCTL");
    ESP_RETURN_ON_ERROR(lcd_cmd(io, 0x3A, colmod, sizeof(colmod)), TAG, "COLMOD");
    ESP_RETURN_ON_ERROR(lcd_cmd(io, 0xE0, gmctrp1, sizeof(gmctrp1)), TAG, "GMCTRP1");
    ESP_RETURN_ON_ERROR(lcd_cmd(io, 0xE1, gmctrn1, sizeof(gmctrn1)), TAG, "GMCTRN1");
    ESP_RETURN_ON_ERROR(lcd_cmd(io, 0x21, NULL, 0), TAG, "INVON");
    ESP_RETURN_ON_ERROR(lcd_cmd(io, 0x13, NULL, 0), TAG, "NORON");
    vTaskDelay(pdMS_TO_TICKS(10));
    ESP_RETURN_ON_ERROR(clear_full_gram(io, done, dma), TAG, "clear GRAM");
    ESP_RETURN_ON_ERROR(lcd_cmd(io, 0x29, NULL, 0), TAG, "DISPON");
    vTaskDelay(pdMS_TO_TICKS(20));

    *out_io = io;
    ESP_LOGI(TAG, "ST7735 128x128 display ready (SCK=%d MOSI=%d CS=%d DC=%d RST=%d)",
             LCD_SCLK_GPIO, LCD_MOSI_GPIO, LCD_CS_GPIO, LCD_DC_GPIO, LCD_RST_GPIO);
    return ESP_OK;
}

static void flush_frame(esp_lcd_panel_io_handle_t io, SemaphoreHandle_t done,
                        const uint16_t *pixels, uint16_t *dma)
{
    for (unsigned top = 0; top < S31_SCREEN_HEIGHT; top += LCD_STRIP_ROWS) {
        const uint16_t *src = pixels + top * S31_SCREEN_WIDTH;
        for (unsigned i = 0; i < LCD_STRIP_PIXELS; i++) {
            dma[i] = __builtin_bswap16(src[i]);
        }
        ESP_ERROR_CHECK(set_window(io, LCD_X_OFFSET, (uint16_t)(LCD_Y_OFFSET + top),
                                   (uint16_t)(LCD_X_OFFSET + S31_SCREEN_WIDTH - 1),
                                   (uint16_t)(LCD_Y_OFFSET + top + LCD_STRIP_ROWS - 1)));
        ESP_ERROR_CHECK(esp_lcd_panel_io_tx_color(io, 0x2C, dma, LCD_STRIP_PIXELS * sizeof(*dma)));
        xSemaphoreTake(done, portMAX_DELAY);
    }
}

static void display_task(void *arg)
{
    (void)arg;
    SemaphoreHandle_t done = xSemaphoreCreateBinary();
    uint16_t *pixels = heap_caps_malloc(S31_SCREEN_WIDTH * S31_SCREEN_HEIGHT * sizeof(*pixels), MALLOC_CAP_SPIRAM);
    uint16_t *dma = heap_caps_malloc(LCD_STRIP_PIXELS * sizeof(*dma), MALLOC_CAP_DMA | MALLOC_CAP_INTERNAL);
    if (!done || !pixels || !dma) {
        ESP_LOGE(TAG, "Failed to allocate display buffers");
        vTaskDelete(NULL);
        return;
    }

    esp_lcd_panel_io_handle_t io = NULL;
    const esp_err_t init_err = init_st7735(&io, done, dma);
    if (init_err != ESP_OK) {
        ESP_LOGE(TAG, "ST7735 init failed: %s", esp_err_to_name(init_err));
        vTaskDelete(NULL);
        return;
    }

    s31_audio_view_t view = {0};
    s31_screen_t screen = {0};
    while (true) {
        audio_stream_s31_view(&view);
        const bool usb_bus_active = usb_microphone_bus_active();
        view.usb_connected &= usb_bus_active;
        view.usb_mic_connected = usb_bus_active && tud_audio_mounted();
        uint8_t hid[STICKS3_HID_STATUS_SIZE];
        const device_hid_transport_t hid_transport = device_hid_status(hid);
        view.hid_ready = (hid_transport == DEVICE_HID_BLUETOOTH || usb_bus_active) && (hid[1] & 1u) != 0;
        view.hid_leds = view.hid_ready ? hid[2] : 0;
        s31_screen_draw(&screen, pixels, s31_font, &view, (uint32_t)(esp_timer_get_time() / 1000));
        flush_frame(io, done, pixels, dma);
        vTaskDelay(pdMS_TO_TICKS(LCD_FRAME_MS));
    }
}

esp_err_t s31_display_start(void)
{
    return xTaskCreatePinnedToCore(display_task, "s31-display", 4096, NULL, 4, NULL, 1) == pdPASS ?
        ESP_OK : ESP_ERR_NO_MEM;
}
