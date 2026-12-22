# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["build123d==0.11.0"]
# ///
"""Generate the Maple ESP32-S31 Alef enclosure with uv run models/maple-esp32s31-alef/maple-esp32s31-alef-case.py.

Pass --with-pins to cut floor slots for bottom-mounted pin headers, and --check to verify
that the case does not intersect any solid of maple_esp32s31_alef_breakout.step.
Pass --no-screen to retain the original closed lid height with the corrected buttons.

Millimetres in the assembly frame. The PCB top is Z=0, the PCB is centred on X=0, Y=0 and
both USB-C ports face -Y. The STEP source maps to this frame as
(x, y, z) = (-(y - YC), x - XC, z - 1.6), a +90 degree turn about Z.

The board STEP omits the ESP32-S31 module and EN/BOOT switches. Module height comes
from ESP32-S31-WROOM-3_V1_1.step. The screen sits directly on its shield by default;
set SCREEN_ADHESIVE_T to the measured mounting gap before claiming physical flushness.
Switch outlines, positions and unpressed height use the user's 2026-12-18 measurements;
IMG_0659 confirms BOOT beside HOST and EN beside UART. See README.md for fit limitations.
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
SEAM = 2.40
HALF_W = CAV_W / 2

PORT_X = (-7.62, 7.62)  # UART at -X, HOST at +X (left in a USB-up component-side view).
PORT_Z = 1.70  # centre of the Type-C mouth above the PCB top
BUTTON_W, BUTTON_L, BUTTON_TOP_Z = 4.5, 3.0, 2.5
BUTTON_GAP = 0.25
# Distances to the nearest switch edges, not their centres. In the USB-up view
# BOOT is 3 mm from the left edge / 9.5 from the top; EN is 4 / 14 mm.
EN_XY = (-PCB_WIDTH / 2 + 4.0 + BUTTON_W / 2, -PCB_LENGTH / 2 + 14.0 + BUTTON_L / 2)
BOOT_XY = (PCB_WIDTH / 2 - 3.0 - BUTTON_W / 2, -PCB_LENGTH / 2 + 9.5 + BUTTON_L / 2)
BUTTON_TIP_Z = BUTTON_TOP_Z + BUTTON_GAP
RGB_LED_XY = (8.20, -17.87)  # Measured from the STEP LED body.
RED_LED_XY = (2.63, -17.84)  # Calibrated from the annotated PCB photo.
SNAP_Y = (-18.0, 22.0)
HEADER_V, HEADER_LENGTH, HEADER_X = 1.714, 51.4, 12.7

# IMG_0656: the lower (non-FPC) panel edge is 15 mm from the +Y PCB edge.
# The FPC points toward the USB ports (-Y); only that edge gets an extra 1 mm.
SCREEN_W, SCREEN_L, SCREEN_T = 17.58, 20.82, 1.50
WINDOW_W = SCREEN_W + 2 * 0.30
SCREEN_BOTTOM_INSET, SCREEN_FPC_SPACE = 15.0, 1.0
SCREEN_Y = PCB_LENGTH / 2 - SCREEN_BOTTOM_INSET - SCREEN_L / 2
WINDOW_Y = SCREEN_Y - SCREEN_FPC_SPACE / 2
WINDOW_L = SCREEN_L + SCREEN_FPC_SPACE
MODULE_HEIGHT = 3.5383  # Module STEP Z max minus Z min (solder-pad underside).
SCREEN_ADHESIVE_T = 0.0  # Net mounting-height offset, including glue / solder standoff.
MODULE_TOP_CLEARANCE = 0.20
ROOF = MODULE_HEIGHT + SCREEN_ADHESIVE_T + SCREEN_T
ROOF_INSIDE = MODULE_HEIGHT + SCREEN_ADHESIVE_T + MODULE_TOP_CLEARANCE


def box(x, y, z0, width, length, z1):
    return Pos(x, y, z0) * Box(
        width, length, z1 - z0, align=(Align.CENTER, Align.CENTER, Align.MIN)
    )


def rounded(x, y, z0, width, length, radius, z1):
    return Pos(x, y, z0) * extrude(RectangleRounded(width, length, radius), z1 - z0)


def enclosure(with_pins=False, no_screen=False):
    roof_inside, roof = (4.20, 5.80) if no_screen else (ROOF_INSIDE, ROOF)
    shell = rounded(0, 0, FLOOR, OUT_W, OUT_L, 3.2, roof) - rounded(
        0, 0, FLOOR_INSIDE, CAV_W, CAV_L, 1.6, roof_inside
    )

    # Both USB-C plugs, with room for moulded cable ends.
    for x in PORT_X:
        opening = Pos(x, -(CAV_L / 2), PORT_Z) * extrude(
            Plane.XZ * RectangleRounded(12.0, 6.0, 1.0), 4.0, both=True
        )
        # Keep 1.30 mm of roof above both USB openings, including the front wall.
        opening -= box(x, -CAV_L / 2, roof - 1.30, 12.0, 8.0, roof + 1)
        shell -= opening
    base = shell & box(0, 0, FLOOR - 1, 40, 80, SEAM)
    lid = shell & box(0, 0, SEAM, 40, 80, roof + 1)

    for side in (-1, 1):
        # Limit PCB lift at the ends of the header rows, clear of the ports and module.
        for v in (-24.5, 28.8):
            lid += box(side * HEADER_X, v, 0.25, 1.6, 1.6, roof_inside + 0.05)
        for v in SNAP_Y:
            base -= box(side * (HALF_W + 0.14), v, 0.45, 0.48, 6.0, 2.15)
        if with_pins:
            # Header bodies are 2.54 mm wide and sit flush with the PCB edge.
            base -= box(side * HEADER_X, HEADER_V, FLOOR - 1, 3.04, HEADER_LENGTH, FLOOR_INSIDE)

    clip = extrude(
        Plane.XZ * Polygon(
            (HALF_W - 0.95, roof_inside + 0.05), (HALF_W - 0.17, roof_inside + 0.05),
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
        slot = rounded(x - side * 0.75, y, roof_inside - 0.2, 8.8, 3.6, 0.65, roof + 0.1)
        tab = rounded(x - side * 2.0, y, roof_inside - 0.3, 9.98, 2.6, 0.45, roof + 0.2)
        lid -= slot - tab
        lid -= rounded(x - side * 3.6, y, roof_inside - 0.2, 4.6, 4.45, 0.6, roof - 0.95)
        lid += Pos(x, y, BUTTON_TIP_Z) * Cylinder(
            1.10, roof_inside + 0.05 - BUTTON_TIP_Z, align=(Align.CENTER, Align.CENTER, Align.MIN)
        )

    for (x, y), radius in ((RGB_LED_XY, 1.7), (RED_LED_XY, 0.5)):
        lid -= Pos(x, y, roof_inside - 0.5) * Cylinder(
            radius, roof - roof_inside + 1.0, align=(Align.CENTER, Align.CENTER, Align.MIN)
        )

    for label, x, y, size in (
        ("UART", PORT_X[0], -29.8, 2.6), ("HOST", PORT_X[1], -29.8, 2.6),
        ("EN", EN_XY[0], EN_XY[1] + 3.4, 1.9), ("BOOT", BOOT_XY[0], BOOT_XY[1] - 3.4, 1.9),
    ):
        lid -= Pos(x, y, roof - 0.45) * extrude(
            Text(label, size, font="Arial", font_style=FontStyle.BOLD), 0.55
        )

    if not no_screen:
        lid -= box(0, WINDOW_Y, roof_inside - 0.1, WINDOW_W, WINDOW_L, roof + 0.1)
    if isinstance(base, Compound):
        base = base.unwrap()
    return base, lid


def check_fit(base, lid, dest, no_screen=False):
    """Check solid overlaps while allowing contact at the seam and the flat floor."""
    board = import_step(dest / STEP_NAME)
    moved = Pos(0, 0, -PCB_Z) * Rot(0, 0, 90) * Pos(-XC, -YC, 0) * board
    board_solids = moved.solids()
    module_bounds = import_step(dest / "ESP32-S31-WROOM-3_V1_1.step").bounding_box()
    if abs(module_bounds.size.Z - MODULE_HEIGHT) > 1e-4:
        raise ValueError("MODULE_HEIGHT does not match the supplied module STEP")
    # The board STEP has no module placement. Check a conservative envelope spanning
    # the whole screen-to-antenna region, rather than inventing an exact placement.
    module_y_min = WINDOW_Y - WINDOW_L / 2
    module_clearance = box(
        0, (module_y_min + PCB_LENGTH / 2) / 2, 0,
        module_bounds.size.X + 2 * MODULE_TOP_CLEARANCE,
        PCB_LENGTH / 2 - module_y_min, MODULE_HEIGHT + MODULE_TOP_CLEARANCE,
    )
    module_clearance.label = "Module clearance envelope (photo-based XY)"
    occupants = [*board_solids, module_clearance]
    for label, (x, y) in (("EN", EN_XY), ("BOOT", BOOT_XY)):
        button = box(x, y, 0, BUTTON_W, BUTTON_L, BUTTON_TOP_Z)
        button.label = f"{label} measured switch envelope"
        occupants.append(button)
        gap = lid.distance_to(button)
        if abs(gap - BUTTON_GAP) > 1e-5:
            raise ValueError(f"{label} tip gap is {gap:.4f} mm, expected {BUTTON_GAP:.2f}")
        print(f"{label}: centre ({x:.4f}, {y:.4f}), switch top {BUTTON_TOP_Z:.2f}, "
              f"tip bottom {BUTTON_TIP_Z:.2f}, gap {gap:.2f} mm")
    if not no_screen:
        screen = box(0, SCREEN_Y, MODULE_HEIGHT + SCREEN_ADHESIVE_T,
                     SCREEN_W, SCREEN_L, MODULE_HEIGHT + SCREEN_ADHESIVE_T + SCREEN_T)
        screen.label = "Screen panel"
        window = box(0, WINDOW_Y, SEAM, WINDOW_W, WINDOW_L, ROOF + 0.1)
        window.label = "Screen opening including FPC space"
        if abs(screen.bounding_box().max.Z - lid.bounding_box().max.Z) > 1e-6:
            raise ValueError("Screen face and lid face are not flush")
        occupants.extend([screen, window])
    for part, others in ((base, [lid, *occupants]), (lid, occupants)):
        for other in others:
            common = BRepAlgoAPI_Common(part.wrapped, other.wrapped)
            if not common.IsDone():
                raise RuntimeError(f"Could not check overlap between {part.label} and {other.label}")
            volume = sum(s.volume for s in Compound(common.Shape()).solids())
            if volume > 1e-4:
                raise ValueError(f"{part.label} and {other.label} overlap by {volume:.4f} mm³")
    print(f"Fit check passed: both halves, {len(board_solids)} board solids, "
          "module clearance and measured switches"
          + ("" if no_screen else ", screen and FPC opening"))
    if not no_screen:
        print(f"Window: {WINDOW_W:.2f} x {WINDOW_L:.2f} mm; panel bottom inset: "
              f"{SCREEN_BOTTOM_INSET:.2f} mm; roof Z: {ROOF:.4f} mm; "
              f"roof thickness: {ROOF - ROOF_INSIDE:.2f} mm")
        print(f"Nominal flush fit assumes {SCREEN_ADHESIVE_T:.2f} mm mounting gap")
    print("Button dimensions use a 1 mm ruler; physical fit and travel remain unverified")


def main():
    parser = ArgumentParser(description="Export the Maple ESP32-S31 Alef enclosure.")
    parser.add_argument("--with-pins", action="store_true",
                        help="cut floor slots for bottom-mounted pin headers")
    parser.add_argument("--check", action="store_true", help="check the case against the STEP model")
    parser.add_argument("--no-screen", action="store_true", help="export the closed lid at its original height")
    args = parser.parse_args()
    dest = Path(__file__).resolve().parent
    base, lid = enclosure(with_pins=args.with_pins, no_screen=args.no_screen)
    for part, label, color in (
        (base, "Base", Color(0.75, 0.53, 0.22)),
        (lid, "Lid", Color(0.93, 0.72, 0.34)),
    ):
        if len(part.solids()) != 1 or not part.is_valid:
            raise ValueError(f"{label} must be one valid solid")
        part.label = label
        part.color = color
    if args.check:
        check_fit(base, lid, dest, no_screen=args.no_screen)

    suffix = "-with-pins" if args.with_pins else ""
    name = f"Maple-ESP32-S31-Alef-case{suffix}"
    variant = "-no-screen" if args.no_screen else ""
    export_step(Compound(label=f"Maple ESP32-S31 Alef Case{suffix}{variant}", children=[base, lid]),
                dest / f"{name}{variant}.step")
    export_stl(Pos(0, 0, -FLOOR) * base, dest / f"{name}-base.stl", tolerance=0.015)
    roof = 5.80 if args.no_screen else ROOF
    export_stl(Pos(0, 0, roof) * (Rot(180, 0, 0) * lid),
               dest / f"{name}-lid{variant}.stl", tolerance=0.015)


if __name__ == "__main__":
    main()
