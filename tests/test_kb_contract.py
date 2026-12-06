"""Executable checks for the package facts the new knowledge base promises."""
import json
from pathlib import Path
import re
import subprocess
import unittest


ROOT = Path(__file__).resolve().parents[1]
KB = ROOT / ".claude/skills/pipa-design-system-kb"


class KnowledgeContract(unittest.TestCase):
    def test_theme_claims_against_css(self):
        css = (ROOT / "tokens.css").read_text()
        root, dark = css.split('[data-theme="dark"] {', 1)
        properties = lambda text: dict(re.findall(r"(--[\w-]+):\s*([^;]+);", text))
        light_values, dark_values = properties(root), properties(dark)
        self.assertIn(":root {", root)
        self.assertNotIn("@media", css)
        self.assertIn("--status-positive-ink", dark_values)
        self.assertNotIn("--status-positive-border", dark_values)
        self.assertIn("--status-positive-border", light_values)
        self.assertNotIn("--ink-on-brand", dark_values)
        self.assertTrue(any(name.startswith("--pipa-") for name in light_values))
        bridge = (ROOT / "theme-bridge.css").read_text()
        aliases = re.findall(r"--color-[\w-]+:\s*var\((--[\w-]+)\)", bridge)
        self.assertTrue(aliases)
        self.assertLess(set(aliases), set(light_values))
        self.assertNotIn("--overlay-scrim", aliases)

    def test_standing_pages_and_measured_evaluation(self):
        manifest = json.loads((ROOT / "package.json").read_text())
        for field in ("dependencies", "devDependencies", "scripts"):
            self.assertFalse(manifest.get(field))
        for page in ("dependencies", "connections", "access", "components", "release"):
            self.assertTrue((KB / f"references/{page}.md").is_file())
        for engine in ("codex", "claude"):
            path = KB / f"evals/results/2026-12-06/{engine}/results.json"
            report = json.loads(path.read_text())
            result = report["engines"][engine]
            self.assertEqual(len(result["rows"]), 10)
            self.assertEqual(result["verdict"]["excluded"], [])
            self.assertIn(result["verdict"]["verdict"], ("PASS", "FAIL"))
            self.assertTrue(path.with_name("answers.json").is_file())
        release = (KB / "references/release.md").read_text()
        self.assertRegex(release, r"(?m)^none:.*deploys no service")

    def test_entry_links_and_unchanged_package(self):
        for filename in ("README.md", "AGENTS.md", "CLAUDE.md"):
            content = (ROOT / filename).read_text()
            self.assertIn(".claude/skills/pipa-design-system-kb/SKILL.md", content)
        for filename in ("AGENTS.md", "CLAUDE.md"):
            content = (ROOT / filename).read_text()
            self.assertIn("exact checkout path", content)
            self.assertIn("Do NOT wire this package into pipa-web", content)
        for filename in ("tokens.css", "theme-bridge.css", "package.json"):
            baseline = subprocess.check_output(["git", "show", f"a3ef894:{filename}"], cwd=ROOT)
            self.assertEqual((ROOT / filename).read_bytes(), baseline)
        for path in [KB / "SKILL.md", *KB.glob("references/*.md"), *KB.glob("decisions/*.md")]:
            for target in re.findall(r"\]\(([^)#]+)(?:#[^)]*)?\)", path.read_text()):
                if "://" not in target:
                    self.assertTrue((path.parent / target).exists(), f"{path}: {target}")


if __name__ == "__main__":
    unittest.main()
