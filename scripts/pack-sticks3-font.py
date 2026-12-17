import argparse
import gzip
import struct
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument("--s31", action="store_true", help="extract the S31 subset from the packed StickS3 font")
parser.add_argument("source", type=Path)
parser.add_argument("output", type=Path)
args = parser.parse_args()

tables = {16: [], 32: []}
if args.s31:
    wanted = set(range(0x20, 0x7F))
    # GB2312 zones 16–55 contain the 3,755 level-one Han characters.
    # Zones 1 and 3 provide punctuation and fullwidth ASCII.
    for row in (0xA1, 0xA3, *range(0xB0, 0xD8)):
        for column in range(0xA1, 0xFF):
            try:
                wanted.add(ord(bytes((row, column)).decode("gb2312")))
            except UnicodeDecodeError:
                continue

    packed = args.source.read_bytes()
    offset = 4
    for glyph_bytes, count in zip(tables, struct.unpack_from("<HH", packed)):
        for _ in range(count):
            codepoint, glyph = struct.unpack_from(f"<H{glyph_bytes}s", packed, offset)
            offset += 2 + glyph_bytes
            if codepoint in wanted:
                tables[glyph_bytes].append((codepoint, glyph))
                wanted.remove(codepoint)
    if wanted:
        parser.error(f"source font lacks {len(wanted)} glyphs required by the S31 subset")
else:
    with gzip.open(args.source, "rt", encoding="ascii") as source:
        for line in source:
            code, rows = line.strip().split(":")
            codepoint = int(code, 16)
            if 0x20 <= codepoint <= 0xD7FF or 0xF900 <= codepoint <= 0xFFFD:
                glyph = bytes.fromhex(rows)
                tables[len(glyph)].append((codepoint, glyph))

with args.output.open("wb") as packed:
    packed.write(struct.pack("<HH", len(tables[16]), len(tables[32])))
    for table in tables.values():
        for codepoint, glyph in sorted(table):
            packed.write(struct.pack("<H", codepoint))
            packed.write(glyph)
