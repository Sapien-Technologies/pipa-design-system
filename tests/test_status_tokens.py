"""Measure the actual semantic colors; no palette values are duplicated here."""
import json
import hashlib
from pathlib import Path
import re
import subprocess
import sys
import unittest

ROOT = Path(__file__).resolve().parents[1]
FAMILIES = ("positive", "negative", "warning", "info", "neutral", "brand")
ROLES = ("tint", "border", "ink", "solid", "on-solid")


def declarations(css):
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    return dict(re.findall(r"(--[\w-]+):\s*([^;]+);", css))


def themes(css):
    light, dark = css.split('[data-theme="dark"] {', 1)
    base = declarations(light)
    return {"light": base, "dark": base | declarations(dark)}


def resolve(name, values, seen=()):
    if name in seen:
        raise ValueError(f"cyclic alias: {name}")
    value = values[name].strip()
    alias = re.fullmatch(r"var\((--[\w-]+)\)", value)
    return resolve(alias[1], values, (*seen, name)) if alias else value


def color(value):
    if re.fullmatch(r"#[\da-fA-F]{6}", value):
        return tuple(int(value[i:i + 2], 16) / 255 for i in (1, 3, 5)) + (1,)
    match = re.fullmatch(r"rgba?\(([^)]+)\)", value)
    if not match:
        raise ValueError(f"unsupported color: {value}")
    parts = tuple(float(part.strip()) for part in match[1].split(","))
    if len(parts) not in (3, 4) or any(not 0 <= x <= 255 for x in parts[:3]):
        raise ValueError(f"invalid channels: {value}")
    alpha = parts[3] if len(parts) == 4 else 1
    if not 0 <= alpha <= 1:
        raise ValueError(f"invalid alpha: {value}")
    return tuple(x / 255 for x in parts[:3]) + (alpha,)


def over(foreground, background):
    alpha = foreground[3] + background[3] * (1 - foreground[3])
    if not alpha:
        raise ValueError("no opaque background")
    rgb = tuple((foreground[i] * foreground[3] + background[i] * background[3]
                 * (1 - foreground[3])) / alpha for i in range(3))
    return rgb + (alpha,)


def luminance(rgba):
    channels = [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4
                for x in rgba[:3]]
    return sum(x * weight for x, weight in zip(channels, (0.2126, 0.7152, 0.0722)))


def contrast(ink, background):
    a, b = sorted((luminance(over(ink, background)), luminance(background)))
    return (b + 0.05) / (a + 0.05)


def measurements():
    rows = []
    for theme, values in themes((ROOT / "tokens.css").read_text()).items():
        for family in FAMILIES:
            colors = {role: color(resolve(f"--status-{family}-{role}", values)) for role in ROLES}
            for treatment, fill, ink in (("soft", "tint", "ink"), ("solid", "solid", "on-solid")):
                # Opaque fills give the same composited result on every host surface.
                if colors[fill][3] != 1:
                    raise ValueError(f"{theme} {family} {fill} must be opaque")
                rows.append({"theme": theme, "family": family, "treatment": treatment,
                             "background": resolve(f"--status-{family}-{fill}", values),
                             "ink": resolve(f"--status-{family}-{ink}", values),
                             "ratio": contrast(colors[ink], colors[fill])})
    return rows


class StatusTokens(unittest.TestCase):
    def test_complete_families_and_bridge(self):
        css = (ROOT / "tokens.css").read_text()
        bridge = (ROOT / "theme-bridge.css").read_text()
        dark = declarations(css.split('[data-theme="dark"] {', 1)[1])
        for values in themes(css).values():
            for family in FAMILIES:
                for role in ROLES:
                    name = f"--status-{family}-{role}"
                    self.assertIn(name, values)
                    self.assertIn(name, dark)
                    self.assertIn(f"--color-{name[2:]}: var({name});", bridge)
                    color(resolve(name, values))

    def test_soft_and_solid_contrast(self):
        rows = measurements()
        self.assertEqual(len(rows), 24)
        for row in rows:
            with self.subTest(**row):
                self.assertGreaterEqual(row["ratio"], 4.5)

    def test_unrelated_contract_preserved(self):
        before = subprocess.check_output(["git", "show", "9452279:tokens.css"], cwd=ROOT, text=True)
        current = (ROOT / "tokens.css").read_text()
        for theme, old in themes(before).items():
            now = themes(current)[theme]
            for name, value in old.items():
                if not any(name.startswith(f"--status-{family}-") for family in FAMILIES):
                    self.assertEqual(now[name], value, name)
        baseline = subprocess.check_output(["git", "show", "9452279:package.json"], cwd=ROOT, text=True)
        old_exports = json.loads(baseline)["exports"]
        new_manifest = json.loads((ROOT / "package.json").read_text())
        for name, target in old_exports.items():
            self.assertEqual(new_manifest["exports"][name], target)
            self.assertIn(target.removeprefix("./"), new_manifest["files"])
        self.assertNotIn("@media", current)
        self.assertIn("Do not wire this package into pipa-web", (ROOT / "README.md").read_text())

    def test_color_parser_rejects_invalid_input(self):
        for bad in ("transparent", "red", "rgb(256, 0, 0)", "rgba(0, 0, 0, 2)", "rgb(nan, 0, 0)"):
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                color(bad)
        with self.assertRaises(ValueError):
            resolve("--a", {"--a": "var(--b)", "--b": "var(--a)"})

    def test_measurement_math(self):
        self.assertEqual(contrast((0, 0, 0, 1), (1, 1, 1, 1)), 21)
        self.assertEqual(contrast((1, 1, 1, 1), (1, 1, 1, 1)), 1)
        self.assertEqual(over((0, 0, 0, 0.5), (1, 1, 1, 1)), (0.5, 0.5, 0.5, 1))

    def test_distinct_tones_and_borders(self):
        for values in themes((ROOT / "tokens.css").read_text()).values():
            accents = [resolve(f"--status-{family}-solid", values) for family in FAMILIES]
            self.assertEqual(len(set(accents)), len(FAMILIES))
            for family in FAMILIES:
                border = color(resolve(f"--status-{family}-border", values))
                tint = color(resolve(f"--status-{family}-tint", values))
                self.assertGreater(contrast(border, tint), 1.5)

    def test_candidate_evidence_contract(self):
        reference = (ROOT / ".claude/skills/pipa-design-system-kb/references/tokens-and-themes.md").read_text()
        for text in ("on-solid", "opaque", "4.5:1", "Atlas", "design approval"):
            self.assertIn(text, reference)
        report = json.loads((ROOT / "docs/validation/audits/2026-12-06-brighter-status-tokens-contrast.json").read_text())
        self.assertRegex(report["candidate_sha"], r"^[0-9a-f]{40}$")
        self.assertEqual(report["measurements"], measurements())
        for name, digest in report["source_sha256"].items():
            self.assertEqual(hashlib.sha256((ROOT / name).read_bytes()).hexdigest(), digest)
        self.assertEqual(set(report["source_sha256"]), {"tokens.css", "theme-bridge.css"})
        self.assertIn("not granted", report["design_approval"])


if __name__ == "__main__":
    if "--report" in sys.argv:
        rows = measurements()
        print(json.dumps({"method": "WCAG normal text, sRGB 0.04045, unrounded threshold 4.5",
                          "compositing": "opaque fills; host-independent", "measurements": rows}, indent=2))
        sys.exit(0 if all(row["ratio"] >= 4.5 for row in rows) else 1)
    unittest.main()
