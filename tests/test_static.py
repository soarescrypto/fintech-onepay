import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML = (ROOT / "index.html").read_text(encoding="utf-8")
CSS = (ROOT / "css" / "style.css").read_text(encoding="utf-8")
JS = (ROOT / "js" / "app.js").read_text(encoding="utf-8")


def luminance(hex_color):
    channels = [int(hex_color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    channels = [c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
                for c in channels]
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]


def contrast(a, b):
    hi, lo = sorted((luminance(a), luminance(b)), reverse=True)
    return (hi + 0.05) / (lo + 0.05)


class OnePayStaticTest(unittest.TestCase):
    def test_css_path_matches_exact_case(self):
        self.assertIn('href="css/style.css"', HTML)
        self.assertTrue((ROOT / "css" / "style.css").is_file())
        self.assertFalse((ROOT / "CSS").exists())
        self.assertFalse((ROOT / "style.css").exists(), "CSS duplicado na raiz")

    def test_no_dead_links_or_inline_handlers(self):
        self.assertNotIn('href="#"', HTML)
        self.assertIsNone(re.search(r"\son\w+=", HTML))
        self.assertNotIn(" style=", HTML)

    def test_heading_order(self):
        self.assertEqual(re.findall(r"<(h[1-6])\b", HTML), ["h1", "h2"])

    def test_cdn_assets_have_sri(self):
        cdn_tags = [t for t in re.findall(r"<(?:link|script)\b[^>]*>", HTML)
                    if "cdn.jsdelivr.net" in t]
        self.assertEqual(len(cdn_tags), 3)
        for tag in cdn_tags:
            self.assertIn('integrity="sha384-', tag)
            self.assertIn('crossorigin="anonymous"', tag)

    def test_security_meta(self):
        self.assertIn("Content-Security-Policy", HTML)
        self.assertIn("object-src 'none'", HTML)
        self.assertIn('name="referrer"', HTML)

    def test_prototype_is_labelled(self):
        self.assertIn("Protótipo visual", HTML)
        self.assertIn("fictícios", HTML)

    def test_gradient_contrast_aa_for_white_text(self):
        for var in ("--blue-dark", "--blue-light"):
            color = re.search(rf"{var}:\s*(#[0-9a-fA-F]{{6}})", CSS).group(1)
            self.assertGreaterEqual(contrast("#ffffff", color), 4.5, var)

    def test_js_has_no_dangerous_sinks(self):
        for sink in ("innerHTML", "eval(", "document.write"):
            self.assertNotIn(sink, JS)

    def test_no_obvious_secrets(self):
        patterns = [r"BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY",
                    r"AKIA[0-9A-Z]{16}", r"gh[pousr]_[A-Za-z0-9]{20,}"]
        for path in ROOT.rglob("*"):
            if path.is_file() and ".git" not in path.parts:
                text = path.read_text(encoding="utf-8", errors="ignore")
                for pattern in patterns:
                    self.assertIsNone(re.search(pattern, text), str(path))


if __name__ == "__main__":
    unittest.main()
