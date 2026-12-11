"""The optional stylesheet restores exactly the status values the package shipped at 5698ee6."""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TONES = ("positive", "warning", "negative", "info", "neutral")
ROLES = ("tint", "border", "ink")
LIGHT = {
    "positive-tint": "rgba(34, 197, 94, 0.12)", "positive-border": "rgba(34, 197, 94, 0.30)", "positive-ink": "#15803D",
    "warning-tint": "rgba(245, 158, 11, 0.12)", "warning-border": "rgba(245, 158, 11, 0.30)", "warning-ink": "#B45309",
    "negative-tint": "rgba(239, 68, 68, 0.12)", "negative-border": "rgba(239, 68, 68, 0.30)", "negative-ink": "#B91C1C",
    "info-tint": "rgba(23, 107, 186, 0.12)", "info-border": "rgba(23, 107, 186, 0.30)", "info-ink": "#1D4ED8",
    "neutral-tint": "var(--fill-subtle)", "neutral-border": "var(--border-subtle)", "neutral-ink": "var(--ink-muted)",
}
DARK = {
    **LIGHT,
    "positive-tint": "rgba(34, 197, 94, 0.16)", "positive-ink": "#4ADE80",
    "warning-tint": "rgba(245, 158, 11, 0.16)", "warning-ink": "#FBBF24",
    "negative-tint": "rgba(239, 68, 68, 0.16)", "negative-ink": "#F87171",
    "info-tint": "rgba(23, 107, 186, 0.18)", "info-ink": "#93C5FD",
}


def blocks(css):
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    out = {}
    for selector, body in re.findall(r"([^{}]+)\{([^{}]*)\}", css):
        out[selector.strip()] = dict((k.strip(), v.strip()) for k, v in re.findall(r"(--[\w-]+)\s*:\s*([^;]+);", body))
    return out


class StatusPreviousTest(unittest.TestCase):
    def setUp(self):
        self.blocks = blocks((ROOT / "status-previous.css").read_text())

    def test_it_declares_only_the_two_theme_blocks(self):
        self.assertEqual(list(self.blocks), [":root", '[data-theme="dark"]'])

    def test_light_restores_the_fifteen_earlier_values(self):
        self.assertEqual(self.blocks[":root"], {f"--status-{k}": v for k, v in LIGHT.items()})

    def test_dark_restores_every_value_the_earlier_dark_theme_resolved_to(self):
        self.assertEqual(self.blocks['[data-theme="dark"]'], {f"--status-{k}": v for k, v in DARK.items()})

    def test_both_blocks_cover_the_same_names_so_light_never_leaks_into_dark(self):
        names = {f"--status-{t}-{r}" for t in TONES for r in ROLES}
        self.assertEqual(set(self.blocks[":root"]), names)
        self.assertEqual(set(self.blocks['[data-theme="dark"]']), names)

    def test_it_leaves_the_newer_roles_alone(self):
        text = (ROOT / "status-previous.css").read_text()
        self.assertNotRegex(re.sub(r"/\*.*?\*/", "", text, flags=re.S), r"solid|brand")

    def test_the_default_stylesheets_do_not_import_it(self):
        for name in ("styles.css", "tokens.css", "theme-bridge.css", "src/styles/index.css"):
            self.assertNotIn("status-previous", (ROOT / name).read_text())

    def test_the_package_exports_and_ships_it(self):
        import json
        pkg = json.loads((ROOT / "package.json").read_text())
        self.assertEqual(pkg["exports"]["./status-previous.css"], "./status-previous.css")
        self.assertIn("status-previous.css", pkg["files"])


if __name__ == "__main__":
    unittest.main()
