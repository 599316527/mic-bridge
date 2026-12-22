"""Geometry regression checks. Run inside the CAD Docker environment.

python /work/models/maple-esp32s31-alef/test_maple_case.py
"""

import runpy
import unittest
from pathlib import Path

from build123d import Align, Box, Plane, Pos, section


DEST = Path(__file__).resolve().parent
CAD = runpy.run_path(str(DEST / "maple-esp32s31-alef-case.py"))


class ButtonFitTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.cases = {
            "screen": CAD["enclosure"](),
            "no_screen": CAD["enclosure"](no_screen=True),
        }

    def test_measured_button_clearance_and_alignment(self):
        # USB-up view: HOST/BOOT left, UART/EN right. Measurements are to
        # button edges: left 3 / top 9.5, right 4 / top 14; body 4.5 x 3.
        for variant, (base, lid) in self.cases.items():
            for name, x, y in (("BOOT", 8.72, -22.5915), ("EN", -7.72, -18.0915)):
                with self.subTest(variant=variant, button=name):
                    button = Pos(x, y, 0) * Box(
                        4.5, 3.0, 2.5, align=(Align.CENTER, Align.CENTER, Align.MIN)
                    )
                    self.assertAlmostEqual(lid.distance_to(button), 0.25, places=5)
                    self.assertAlmostEqual(base.distance_to(button), 1.6, places=5)

                    # Measure the actual tip footprint immediately above its bottom.
                    region = Pos(x, y, 2.7) * Box(
                        4.5, 3.0, 0.3, align=(Align.CENTER, Align.CENTER, Align.MIN)
                    )
                    tip = lid & region
                    self.assertEqual(len(tip.solids()), 1)
                    bounds = tip.bounding_box()
                    self.assertAlmostEqual(bounds.min.Z, 2.75, places=5)
                    self.assertAlmostEqual((bounds.min.X + bounds.max.X) / 2, x, places=5)
                    self.assertAlmostEqual((bounds.min.Y + bounds.max.Y) / 2, y, places=5)
                    self.assertAlmostEqual(bounds.size.X, 2.2, places=5)
                    self.assertAlmostEqual(bounds.size.Y, 2.2, places=5)

    def test_screen_window_and_case_solids(self):
        for variant, parts in self.cases.items():
            with self.subTest(variant=variant):
                for part in parts:
                    self.assertTrue(part.is_valid)
                    self.assertEqual(len(part.solids()), 1)
        lid = self.cases["screen"][1]
        self.assertAlmostEqual(lid.bounding_box().max.Z, 5.0383, places=5)
        cut = section(lid, section_by=Plane.XY.offset(4.3))
        windows = [w.bounding_box() for f in cut.faces() for w in f.inner_wires()
                   if w.bounding_box().size.X > 15 and w.bounding_box().size.Y > 20]
        self.assertEqual(len(windows), 1)
        w = windows[0]
        for actual, expected in zip(
            (w.min.X, w.max.X, w.min.Y, w.max.Y), (-9.09, 9.09, -3.2285, 18.5915)
        ):
            self.assertAlmostEqual(actual, expected, places=5)

    def test_usb_openings_do_not_thin_roof(self):
        for variant, roof_bottom in (("screen", 3.7383), ("no_screen", 4.5)):
            lid = self.cases[variant][1]
            for x in (-7.62, 7.62):
                for y in (-32.0, -34.7):
                    with self.subTest(variant=variant, port_x=x, roof_y=y):
                        roof_probe = Pos(x, y, roof_bottom) * Box(
                            10.0, 1.0, 1.3, align=(Align.CENTER, Align.CENTER, Align.MIN)
                        )
                        filled = lid & roof_probe
                        self.assertAlmostEqual(sum(s.volume for s in filled.solids()),
                                               roof_probe.volume, places=5)
                        # The opening stays clear up to just below the 1.30 mm roof.
                        port_probe = Pos(x, y, 2.4) * Box(
                            10.0, 1.0, roof_bottom - 2.41,
                            align=(Align.CENTER, Align.CENTER, Align.MIN)
                        )
                        self.assertIsNone(lid & port_probe)

    def test_closed_lid_retains_original_roof(self):
        lid = self.cases["no_screen"][1]
        self.assertAlmostEqual(lid.bounding_box().max.Z, 5.8, places=5)
        roof_probe = Pos(0, 7.6815, 4.3) * Box(
            17.58, 21.82, 1.4, align=(Align.CENTER, Align.CENTER, Align.MIN)
        )
        filled = lid & roof_probe
        self.assertAlmostEqual(sum(s.volume for s in filled.solids()), roof_probe.volume, places=5)


if __name__ == "__main__":
    unittest.main()
