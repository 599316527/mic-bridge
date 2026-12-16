# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["build123d==0.10.0", "ocp_gordon==0.1.17"]
# ///
"""Generate the Maple ESP32-S31 Alef enclosure with uv run models/maple-esp32s31-alef-case.py.

Pass --with-pins to cut floor slots for bottom-mounted pin headers, and --check to verify
that the case does not intersect any solid of maple_esp32s31_alef_breakout.step.

Millimetres in the assembly frame. The PCB top is Z=0, the PCB is centred on X=0, Y=0 and
both USB-C ports face -Y. The STEP source maps to this frame as
(x, y, z) = (-(y - YC), x - XC, z - 1.6), a +90 degree turn about Z.

The STEP includes the PCB, connectors and RGB LED, but omits the ESP32-S31 module and
EN/BOOT switches. The lid provides 4.2 mm above the PCB and the switch centres come from
the board photo in web/illustrations/board-esp32s31.webp. The plungers assume the
unpressed switch tops are 2.2 mm above the PCB.
"""

from argparse import ArgumentParser
from pathlib import Path

from build123d import (
    Align, Box, Color, Compound, Cylinder, FontStyle, Plane, Polygon, Pos,
    RectangleRounded, Rot, Text, export_step, export_stl, extrude, import_step,
)
from OCP.BRepAlgoAPI import BRepAlgoAPI_Common

STEP_NAME = "maple_esp32s31_alef_breakout.step"
XC, YC, PCB_Z = 124.0155, -91.44, 1.6  # STEP-frame centre of the PCB and its thickness

PCB_LENGTH, PCB_WIDTH = 67.183, 27.940
CLEARANCE, WALL = 0.30, 1.60
CAV_L, CAV_W = PCB_LENGTH + 2 * CLEARANCE, PCB_WIDTH + 2 * CLEARANCE
OUT_L, OUT_W = CAV_L + 2 * WALL, CAV_W + 2 * WALL

FLOOR_INSIDE = -PCB_Z  # The PCB rests directly on the flat floor.
FLOOR = FLOOR_INSIDE - WALL
SEAM, ROOF_INSIDE, ROOF = 2.40, 4.20, 5.80
HALF_W = CAV_W / 2

PORT_X = (-7.62, 7.62)  # UART on the left, HOST on the right
PORT_Z = 1.70  # centre of the Type-C mouth above the PCB top
EN_XY, BOOT_XY = (-7.70, -17.10), (8.20, -21.90)
BUTTON_TIP_Z = 2.45  # 0.25 mm gap above the assumed switch tops.
RGB_LED_XY = (8.20, -17.87)  # Measured from the STEP LED body.
RED_LED_XY = (2.63, -17.84)  # Calibrated from the annotated PCB photo.
SNAP_Y = (-18.0, 22.0)
HEADER_V, HEADER_LENGTH, HEADER_X = 1.714, 51.4, 12.7


def box(x, y, z0, width, length, z1):
    return Pos(x, y, z0) * Box(
        width, length, z1 - z0, align=(Align.CENTER, Align.CENTER, Align.MIN)
    )


def rounded(x, y, z0, width, length, radius, z1):
    return Pos(x, y, z0) * extrude(RectangleRounded(width, length, radius), z1 - z0)


def enclosure(with_pins=False):
    shell = rounded(0, 0, FLOOR, OUT_W, OUT_L, 3.2, ROOF) - rounded(
        0, 0, FLOOR_INSIDE, CAV_W, CAV_L, 1.6, ROOF_INSIDE
    )

    # Both USB-C plugs, with room for moulded cable ends.
    for x in PORT_X:
        shell -= Pos(x, -(CAV_L / 2), PORT_Z) * extrude(
            Plane.XZ * RectangleRounded(12.0, 6.0, 1.0), 4.0, both=True
        )
    base = shell & box(0, 0, FLOOR - 1, 40, 80, SEAM)
    lid = shell & box(0, 0, SEAM, 40, 80, ROOF + 1)

    for side in (-1, 1):
        # Limit PCB lift at the ends of the header rows, clear of the ports and module.
        for v in (-24.5, 28.8):
            lid += box(side * HEADER_X, v, 0.25, 1.6, 1.6, ROOF_INSIDE + 0.05)
        for v in SNAP_Y:
            base -= box(side * (HALF_W + 0.14), v, 0.45, 0.48, 6.0, 2.15)
        if with_pins:
            # Header bodies are 2.54 mm wide and sit flush with the PCB edge.
            base -= box(side * HEADER_X, HEADER_V, FLOOR - 1, 3.04, HEADER_LENGTH, FLOOR_INSIDE)

    clip = extrude(
        Plane.XZ * Polygon(
            (HALF_W - 0.95, ROOF_INSIDE + 0.05), (HALF_W - 0.17, ROOF_INSIDE + 0.05),
            (HALF_W - 0.17, 1.85), (HALF_W + 0.23, 1.45), (HALF_W + 0.23, 0.95),
            (HALF_W - 0.17, 0.50), (HALF_W - 0.85, 0.50), align=None,
        ),
        5.0,
        dir=(0, -1, 0),
    )
    for v in SNAP_Y:
        lid += Pos(0, v + 2.5, 0) * clip
        lid += Pos(0, v + 2.5, 0) * clip.mirror(Plane.YZ)

    # Root each YD-style spring tab toward the centre, clear of the snap clips.
    for (x, y), side in ((EN_XY, -1), (BOOT_XY, 1)):
        # A 3.6 mm slot leaves printable material between BOOT and the LED window.
        slot = rounded(x - side * 0.75, y, ROOF_INSIDE - 0.2, 8.8, 3.6, 0.65, ROOF + 0.1)
        tab = rounded(x - side * 2.0, y, ROOF_INSIDE - 0.3, 9.98, 2.6, 0.45, ROOF + 0.2)
        lid -= slot - tab
        lid -= rounded(x - side * 3.6, y, ROOF_INSIDE - 0.2, 4.6, 4.45, 0.6, ROOF - 0.95)
        lid += Pos(x, y, BUTTON_TIP_Z) * Cylinder(
            1.10, ROOF_INSIDE + 0.05 - BUTTON_TIP_Z, align=(Align.CENTER, Align.CENTER, Align.MIN)
        )

    for (x, y), radius in ((RGB_LED_XY, 1.7), (RED_LED_XY, 0.5)):
        lid -= Pos(x, y, ROOF_INSIDE - 0.5) * Cylinder(
            radius, ROOF - ROOF_INSIDE + 1.0, align=(Align.CENTER, Align.CENTER, Align.MIN)
        )

    for label, x, y, size in (
        ("UART", PORT_X[0], -29.8, 2.6), ("HOST", PORT_X[1], -29.8, 2.6),
        ("EN", EN_XY[0], EN_XY[1] + 3.4, 1.9), ("BOOT", BOOT_XY[0], BOOT_XY[1] - 3.4, 1.9),
    ):
        lid -= Pos(x, y, ROOF - 0.45) * extrude(
            Text(label, size, font="Arial", font_style=FontStyle.BOLD), 0.55
        )
    if isinstance(base, Compound):
        base = base.unwrap()
    return base, lid


def check_fit(base, lid, dest):
    """Check solid overlaps while allowing contact at the seam and the flat floor."""
    board = import_step(dest / STEP_NAME)
    moved = Pos(0, 0, -PCB_Z) * Rot(0, 0, 90) * Pos(-XC, -YC, 0) * board
    board_solids = moved.solids()
    for part, others in ((base, [lid, *board_solids]), (lid, board_solids)):
        for other in others:
            common = BRepAlgoAPI_Common(part.wrapped, other.wrapped)
            if not common.IsDone():
                raise RuntimeError(f"Could not check overlap between {part.label} and {other.label}")
            volume = sum(s.volume for s in Compound(common.Shape()).solids())
            if volume > 1e-4:
                raise ValueError(f"{part.label} and {other.label} overlap by {volume:.4f} mm³")
    print(f"Fit check passed for both case halves and {len(board_solids)} board solids")


def main():
    parser = ArgumentParser(description="Export the Maple ESP32-S31 Alef enclosure.")
    parser.add_argument("--with-pins", action="store_true",
                        help="cut floor slots for bottom-mounted pin headers")
    parser.add_argument("--check", action="store_true", help="check the case against the STEP model")
    args = parser.parse_args()
    dest = Path(__file__).resolve().parent
    base, lid = enclosure(with_pins=args.with_pins)
    for part, label, color in (
        (base, "Base", Color(0.75, 0.53, 0.22)),
        (lid, "Lid", Color(0.93, 0.72, 0.34)),
    ):
        if len(part.solids()) != 1 or not part.is_valid:
            raise ValueError(f"{label} must be one valid solid")
        part.label = label
        part.color = color
    if args.check:
        check_fit(base, lid, dest)

    suffix = "-with-pins" if args.with_pins else ""
    name = f"Maple-ESP32-S31-Alef-case{suffix}"
    export_step(Compound(label=f"Maple ESP32-S31 Alef Case{suffix}", children=[base, lid]),
                dest / f"{name}.step")
    export_stl(Pos(0, 0, -FLOOR) * base, dest / f"{name}-base.stl", tolerance=0.015)
    export_stl(Pos(0, 0, ROOF) * (Rot(180, 0, 0) * lid), dest / f"{name}-lid.stl", tolerance=0.015)


if __name__ == "__main__":
    main()
