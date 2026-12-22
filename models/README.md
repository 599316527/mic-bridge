# Models

`maple_esp32s31_alef_breakout.step` is the development-board model supplied by the
seller. `ESP32-S31-WROOM-3_V1_1.step` is the supplied module reference. The enclosure
models and their Python generators were generated with AI and have not been print-fitted.

## Maple ESP32-S31 Alef screen opening

- `Maple-ESP32-S31-Alef-case.step`: base and lid in their assembled positions.
- `Maple-ESP32-S31-Alef-case-lid.stl`: lid with the screen opening, outer face on Z=0
  for printing. The base geometry is unchanged; use `Maple-ESP32-S31-Alef-case-base.stl`.
- `Maple-ESP32-S31-Alef-case-lid-no-screen.stl`: lid without a screen opening,
  retaining the original Z=5.80 roof and sharing the corrected button positions and tips.
  The roof above both USB openings is 1.30 thick, including the front wall; elsewhere
  the original 1.60 roof thickness remains. The USB opening top is Z=4.50.
- `Maple-ESP32-S31-Alef-case-no-screen.step`: assembled base and lid without a screen opening.
- `Maple-ESP32-S31-Alef-case-screen.png`: original dimensioned preview, before the
  0.30 mm clearance on each side; the blue panel is a reference, not printable.
- `maple-esp32s31-alef-case.py`: editable dimensions and `--check` fit verification.

All dimensions are millimetres. The PCB top is Z=0, board centre is X=Y=0, USB is
toward -Y, and the antenna / PCB bottom is toward +Y. The PCB is 27.940 × 67.183 × 1.6.
The screen orientation and 15 mm placement come from the user's annotated IMG_0656
and IMG_0658 photos; panel dimensions follow the user's 17.58 × 20.82 × 1.50 specification.

| Feature | Dimension / position |
| --- | --- |
| Panel body | 17.58 wide × 20.82 long × 1.50 thick |
| Panel X centre | 0 (centred across the PCB) |
| Panel lower edge | Y=18.5915; 15.00 from the +Y PCB edge |
| Panel upper / FPC edge | Y=-2.2285 (USB side) |
| Through opening | 18.18 × 21.82; 0.30 clearance on each side and 1.00 on the FPC side |
| Opening X limits | -9.09 to +9.09 |
| Opening Y limits | -3.2285 to +18.5915 |
| Module height | 3.5383, measured from the module STEP bounding box |
| Assumed adhesive / mounting gap | 0.00, **not measured on the physical assembly** |
| Screen face and lid outer surface | Z=5.0383 (previous lid surface: Z=5.80) |
| Lid inner surface | Z=3.7383; 0.20 above the module |
| Roof thickness | 1.30 |
| Roof above both USB openings | Full 1.30 thickness through the front wall and cavity |
| USB opening top | Z=3.7383; capped at the lid inner surface |
| Overall enclosure | 31.740 wide × 70.983 long × 8.2383 high |

The current files are a **nominal flush-fit version assuming direct contact with the
shield and no additional solder standoff**. For the physical assembly, measure PCB
top to screen face. Set `SCREEN_ADHESIVE_T` to that measurement minus 5.0383, then
regenerate the files; the parameter represents the net mounting-height difference,
including adhesive and any solder standoff. The dimensioned preview above describes
the supplied zero-gap version and must also be updated if the height changes.

The opening adds 0.30 mm printing clearance to each side of the nominal panel width.
The panel drawing itself allows ±0.15 on its outside dimensions; physical fit still
requires checking on the printed assembly. The panel remains supported by its
attachment to the module; no retaining lip
or glass snap fit was added. The 1 mm FPC allowance is geometric space, not a tested
bend-radius guarantee.

## Measured buttons

The user measured the button outlines as 4.5 across the PCB × 3.0 along its length,
and the unpressed button tops as 2.5 above the PCB. The ruler has 1 mm divisions;
these are nominal measured dimensions, not metrology-grade tolerances. The labelled
IMG_0659 photo confirms BOOT at the HOST side and EN at the UART side.

Viewed from the component side with USB at the top, HOST/BOOT is on the left and
UART/EN is on the right. Assembly +X points left in this view.

| Button | Nearest side edge to button edge | USB-end PCB edge to button edge | Centre from side / USB edge | Assembly centre (X, Y) |
| --- | --- | --- | --- | --- |
| BOOT / HOST side | 3.00 from left | 9.50 | 5.25 / 11.00 | (8.720, -22.5915) |
| EN / UART side | 4.00 from right | 14.00 | 6.25 / 15.50 | (-7.720, -18.0915) |

Both lids place the bottom of the 2.2-diameter plunger at Z=2.75, leaving a nominal
0.25 gap above the measured Z=2.50 unpressed button top. The old Z=2.45 plunger
would overlap that top by 0.05. The 4.5 × 3.0 reference boxes represent the measured
switch envelopes; the exact black actuator profile and operating travel are not
specified. Plungers target the common centre visible in the photo. Physical gap,
contact and button travel still require checking on the printed assembly.

`--check` checks both case halves against all 74 solids in the seller's board STEP,
the measured switch envelopes and their tip gaps, the panel, the through opening,
and a conservative module-clearance envelope. The no-screen version omits the panel
and screen-opening checks and is intended for a board without the display. The
seller's board STEP omits the module and EN/BOOT switches. Module clearance uses its
reference width/height and a conservative region from the window to the antenna end;
its exact soldered XY placement is not present in the board model. The measured
switch reference boxes are added only for fit checking; the seller's STEP remains
unchanged. Snap strength, button travel, actual screen height and printed fit have
not been tested.

Generation was verified in a temporary Linux ARM64 Docker container with Python 3.12,
`build123d==0.11.0` (its OpenCascade dependency supports ARM64) and Arial Bold for the
existing engraved labels. Run the generator **inside Docker** with the repository
mounted at `/work` and the same font installed in the container:

```sh
python /work/models/maple-esp32s31-alef/maple-esp32s31-alef-case.py --check
python /work/models/maple-esp32s31-alef/maple-esp32s31-alef-case.py --no-screen --check
python /work/models/maple-esp32s31-alef/test_maple_case.py
```

The exported STEP opening was also measured independently, and both STLs were checked
for closed meshes, consistent winding, one connected component, Z=0 print placement,
and agreement with the STEP solid volumes. The old and new base solids have identical
geometry.
