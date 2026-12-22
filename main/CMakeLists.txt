set(priv_reqs esp_app_format esp_driver_gpio esp_driver_i2c esp_driver_i2s esp_driver_spi esp_hw_support
              esp_lcd esp_partition esp_psram spi_flash esp_timer nvs_flash bt)
if(IDF_VERSION_MAJOR LESS 6 AND NOT IDF_TARGET STREQUAL "esp32")
    list(APPEND priv_reqs usb)
endif()
if(IDF_TARGET STREQUAL "esp32s31")
    list(APPEND priv_reqs fatfs sdmmc esp_driver_sdmmc)
endif()

set(main_srcs "main.c" "stream_core.c" "stream_opus.c" "audio_stream.c"
              "audio_protocol.c" "device_identity.c" "device_name.c" "device_pairing.c"
              "offline_opus.c" "hid_config.c" "telephony_hid.c")
if(NOT IDF_TARGET STREQUAL "esp32")
    list(APPEND main_srcs "usb_microphone.c" "usb_descriptors.c" "usb_audio_link.c")
endif()
if(IDF_TARGET STREQUAL "esp32s31")
    list(APPEND main_srcs "device_hid.c" "offline_sdcard.c" "s31_display.c" "s31_screen.c")
else()
    list(APPEND main_srcs "offline_audio.c" "offline_flash.c")
endif()
if(CONFIG_BT_BLUEDROID_ENABLED)
    list(APPEND main_srcs "bt_bluedroid.c" "bt_mic_buffer.c")
    if(CONFIG_BT_HID_DEVICE_ENABLED)
        list(APPEND main_srcs "bt_hid.c")
    endif()
else()
    list(APPEND main_srcs "ble_audio.c")
endif()

idf_component_register(
    SRCS ${main_srcs}
    INCLUDE_DIRS "."
    PRIV_REQUIRES ${priv_reqs}
    WHOLE_ARCHIVE)

if(NOT IDF_TARGET STREQUAL "esp32")
    idf_component_get_property(tinyusb_lib espressif__tinyusb COMPONENT_LIB)
    target_include_directories(${tinyusb_lib} PRIVATE "${CMAKE_CURRENT_LIST_DIR}")
endif()

if(CONFIG_MICBRIDGE_STICKS3)
    target_sources(${COMPONENT_LIB} PRIVATE "sticks3_display.c" "sticks3_screen.c"
                   "sticks3_board.c" "sticks3_speaker.c" "sticks3_controls.c" "sticks3_menu.c")
    target_add_binary_data(${COMPONENT_LIB} "fonts/sticks3-font.bin" BINARY)
    target_add_binary_data(${COMPONENT_LIB} "sticks3/bmi270-config.bin" BINARY)
endif()

if(IDF_TARGET STREQUAL "esp32s31")
    target_add_binary_data(${COMPONENT_LIB} "fonts/s31-font.bin" BINARY)
endif()

if(NOT IDF_TARGET STREQUAL "esp32")
    target_sources(${COMPONENT_LIB} PRIVATE "sticks3_hid.c")
endif()
