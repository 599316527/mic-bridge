"""Check the USB descriptors embedded in the built firmware for all USB boards."""

from pathlib import Path

from elftools.elf.elffile import ELFFile

root = Path(__file__).resolve().parents[1]
firmware = {
    "esp32s3": root / "build/esp32s3_mic.elf",
    "sticks3": root / "build/sticks3/esp32s3_mic.elf",
    "esp32s31": root / "build/esp32s31/esp32s3_mic.elf",
    "pico": root / "build/rp2040/pico/micbridge_rp2040.elf",
}

for board, path in firmware.items():
    with path.open("rb") as file:
        elf = ELFFile(file)
        symbols = elf.get_section_by_name(".symtab")
        symbol = symbols.get_symbol_by_name("configuration")[0]
        section = elf.get_section(symbol["st_shndx"])
        start = symbol["st_value"] - section["sh_addr"]
        config = section.data()[start : start + symbol["st_size"]]
        interfaces = []
        hid_endpoints = []
        current_interface = None
        offset = 0
        while offset < len(config):
            size = config[offset]
            assert size >= 2, (board, offset, size)
            descriptor = config[offset : offset + size]
            assert len(descriptor) == size, (board, offset)
            if descriptor[1] == 4:
                current_interface = descriptor[2]
                if descriptor[3] == 0:
                    interfaces.append(current_interface)
                if descriptor[5] == 3:
                    assert current_interface == 3 and descriptor[4] == 2, board
            elif descriptor[1] == 5 and current_interface == 3:
                hid_endpoints.append(descriptor[2])
                assert descriptor[3] == 3 and int.from_bytes(descriptor[4:6], "little") == 8, board
            offset += size
        assert interfaces == list(range(4 if board == "pico" else 6)), (board, interfaces)
        assert hid_endpoints == [0x04, 0x84], (board, hid_endpoints)
        for name in ("telephony_default", "sticks3_hid_report_descriptor", "hid_config_build_descriptor", "tud_hid_set_report_cb", "tud_hid_report_complete_cb"):
            assert symbols.get_symbol_by_name(name), (board, name)
        if board == "esp32s31":
            assert symbols.get_symbol_by_name("uuid_hid"), board
        print(f"{board}: HID interface/endpoints, speaker coexistence, and report callbacks passed")

for board in ("esp32", "esp32s31"):
    with (root / f"build/{board}/esp32s3_mic.elf").open("rb") as file:
        elf = ELFFile(file)
        symbols = elf.get_section_by_name(".symtab")
        for name in ("bt_hid_init", "bt_hid_control", "esp_bt_hid_device_send_report", "esp_sdp_create_record", "device_id", "uuid_hid"):
            assert symbols.get_symbol_by_name(name), (board, name)
        symbol = symbols.get_symbol_by_name("report_descriptor")[0]
        section = elf.get_section(symbol["st_shndx"])
        start = symbol["st_value"] - section["sh_addr"]
        report = section.data()[start : start + symbol["st_size"]]
        assert report[:49] == bytes.fromhex(
            "05 0b 09 01 a1 01 85 03 15 00 25 01 75 01 95 01 09 20 81 02 "
            "09 2f 81 06 09 26 81 02 95 05 81 01 05 08 09 18 09 17 09 09 "
            "95 03 91 02 95 05 91 01 c0"
        ), (board, report[:49].hex())
        print(f"{board}: native Classic HID, Telephony report map, and control characteristic passed")
