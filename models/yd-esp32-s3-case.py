# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["build123d==0.10.0", "ocp_gordon==0.1.17"]
# ///
"""Generate the enclosure with uv run models/yd-esp32-s3-case.py.

Millimetres in the assembly frame. The PCB top is Z=0, USB faces -Y.
The STEP source maps to this frame as (x, y, z) = (-Z, -X, Y).
"""

from pathlib import Path

from build123d import (
    Align, Box, Color, Compound, Cylinder, FontStyle, Plane, Polygon, Pos,
    RectangleRounded, Text, export_step, export_stl, extrude,
)

WIDTH, LENGTH, Y_CENTER = 32.0, 67.6, 3.12
FLOOR, FLOOR_INSIDE, PCB_SEAT = -3.45, -1.85, -1.0
SEAM, ROOF_INSIDE, ROOF = 2.45, 4.15, 5.70
PORT_X = (-5.85, 5.65)
SNAP_Y = (-16.5, 17.5)


def box(x, y, z0, width, length, z1):
    return Pos(x, y, z0) * Box(
        width, length, z1 - z0, align=(Align.CENTER, Align.CENTER, Align.MIN)
    )


def rounded(x, y, z0, width, length, radius, z1):
    return Pos(x, y, z0) * extrude(RectangleRounded(width, length, radius), z1 - z0)


def enclosure():
    outer = rounded(0, Y_CENTER, FLOOR, WIDTH, LENGTH, 2.55, ROOF)
    cavity = rounded(0, 3.145, FLOOR_INSIDE, 28.64, 64.14, 0.85, ROOF_INSIDE)
    shell = outer - cavity

    usb_cutters = [
        Pos(x, -28.0, 1.09)
        * extrude(Plane.XZ * RectangleRounded(10.4, 5.4, 0.7), 4)
        for x in PORT_X
    ]
    usb_cutters.append(
        Pos(-0.1, -29.62, 1.24)
        * extrude(Plane.XZ * RectangleRounded(25.0, 6.4, 0.95), 2)
    )
    shell = shell.cut(*usb_cutters)
    base = shell & box(0, 0, FLOOR - 1, 40, 80, SEAM)
    lid = shell & box(0, 0, SEAM, 40, 80, ROOF + 1)

    for side in (-1, 1):
        for y in (-23.5, 24.0):
            base += box(side * 14.12, y, FLOOR_INSIDE - 0.05, 1.24, 5, PCB_SEAT)
            lid += box(side * 13.72, y, 0.30, 1.00, 4.30, ROOF_INSIDE + 0.05)
        base += box(side * 12.12, 29.63, FLOOR_INSIDE - 0.05, 4.70, 1.36, 1.05)
        for y in SNAP_Y:
            base -= box(side * 14.48, y, 0.49, 0.50, 5.80, 1.78)
        base -= box(side * 16.1, 1, 1.25, 4.0, 8.0, SEAM + 0.1)

    clip = extrude(
        Plane.XZ * Polygon(
            (13.32, ROOF_INSIDE + 0.05), (14.16, ROOF_INSIDE + 0.05),
            (14.16, 1.85), (14.59, 1.42), (14.59, 0.92),
            (14.16, 0.49), (13.42, 0.49), align=None,
        ),
        5.0,
        dir=(0, -1, 0),
    )
    for y in SNAP_Y:
        lid += Pos(0, y + 2.5, 0) * clip
        lid += Pos(0, y + 2.5, 0) * clip.mirror(Plane.YZ)

    rst_y, boot_y = 5.0, -0.5
    for y in (rst_y, boot_y):
        slot = rounded(4.25, y, 2.0, 8.8, 4.5, 0.75, ROOF + 0.1)
        slot -= rounded(3.0, y, 1.9, 9.98, 3.3, 0.45, ROOF + 0.2)
        lid -= slot
        lid -= rounded(1.38, y, 3.95, 4.6, 4.45, 0.60, ROOF - 0.95)
        lid += Pos(5.0, y, 2.105) * Cylinder(
            1.23, ROOF_INSIDE + 0.05 - 2.105,
            align=(Align.CENTER, Align.CENTER, Align.MIN),
        )

    lid -= rounded(-5.1, -9.575, 3.9, 6.1, 6.15, 0.75, ROOF + 0.1)
    lid -= rounded(5.60, -9.575, 3.9, 8.20, 3.35, 0.67, ROOF + 0.1)

    for label, x, y, size in (
        ("USB", PORT_X[0], -24.6, 3.0), ("COM", PORT_X[1], -24.6, 3.0),
        ("RST", 11.65, rst_y, 1.9), ("BOOT", 11.65, boot_y, 1.9),
    ):
        lid -= Pos(x, y, ROOF - 0.45) * extrude(
            Text(label, size, font="Arial", font_style=FontStyle.BOLD), 0.55
        )
    return base, lid


def main():
    dest = Path(__file__).resolve().parent
    base, lid = enclosure()
    for part, label, color in (
        (base, "Base", Color(0.75, 0.53, 0.22)),
        (lid, "Lid", Color(0.93, 0.72, 0.34)),
    ):
        if len(part.solids()) != 1 or not part.is_valid:
            raise ValueError(f"{label} must be one valid solid")
        part.label = label
        part.color = color

    export_step(Compound(label="YD-ESP32-S3 Case", children=[base, lid]),
                dest / "YD-ESP32-S3-case.step")
    print_base = Pos(0, -Y_CENTER, -FLOOR) * base
    print_lid = Pos(0, Y_CENTER, ROOF) * lid.mirror(Plane.XZ).mirror(Plane.XY)
    export_stl(print_base, dest / "YD-ESP32-S3-case-base.stl", tolerance=0.015)
    export_stl(print_lid, dest / "YD-ESP32-S3-case-lid.stl", tolerance=0.015)


if __name__ == "__main__":
    main()
