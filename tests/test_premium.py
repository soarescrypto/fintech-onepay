import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML = (ROOT / "premium.html").read_text(encoding="utf-8")
CSS = (ROOT / "css" / "premium.css").read_text(encoding="utf-8")
JS = (ROOT / "js" / "premium.js").read_text(encoding="utf-8")
INDEX = (ROOT / "index.html").read_text(encoding="utf-8")


class OnePayPremiumTest(unittest.TestCase):
    def test_assets_exist_and_are_referenced(self):
        self.assertIn('href="css/premium.css"', HTML)
        self.assertIn('src="js/premium.js"', HTML)
        self.assertTrue((ROOT / "css" / "premium.css").is_file())
        self.assertTrue((ROOT / "js" / "premium.js").is_file())

    def test_dashboard_links_to_premium(self):
        self.assertIn('href="premium.html"', INDEX)

    def test_no_dead_links_inline_code_or_external_scripts(self):
        self.assertNotIn('href="#"', HTML)
        self.assertIsNone(re.search(r"\son\w+=", HTML))
        self.assertNotIn(" style=", HTML)
        scripts = re.findall(r'<script[^>]+src="([^"]+)"', HTML)
        self.assertEqual(scripts, ["js/premium.js"])

    def test_security_and_prototype_label(self):
        self.assertIn("Content-Security-Policy", HTML)
        self.assertIn("object-src 'none'", HTML)
        self.assertIn("Protótipo visual", HTML)
        self.assertIn("fictícias", HTML)

    def test_heading_order_and_landmarks(self):
        self.assertEqual(re.findall(r"<(h[1-6])\b", HTML),
                         ["h1", "h2", "h3", "h3", "h3", "h2", "h3", "h3", "h3", "h2", "h2", "h2", "h2"])
        self.assertIn('class="skip-link"', HTML)
        self.assertIn('id="conteudo"', HTML)

    def test_simulators_present(self):
        for marker in ('id="subs"', 'id="save"', 'id="range"',
                       'id="products"', 'id="plans"',
                       'id="monthlyBtn"', 'id="annualBtn"'):
            self.assertIn(marker, HTML)
        for marker in ("SUBSCRIPTIONS", "PRODUCTS", "PLANS",
                       "calcSavings", "renderPlans"):
            self.assertIn(marker, JS)

    def test_js_has_no_dangerous_sinks(self):
        for sink in ("innerHTML", "eval(", "document.write"):
            self.assertNotIn(sink, JS)

    def test_normal_premium_and_simple_mode(self):
        for marker in ("OnePay Normal", "OnePay Premium", "Modo simples",
                       'id="youngModeBtn"', 'id="simpleModeBtn"'):
            self.assertIn(marker, HTML)
        self.assertIn("body.simple", CSS)
        self.assertIn("setMode", JS)

    def test_accessibility_css(self):
        self.assertIn(":focus-visible", CSS)
        self.assertIn("prefers-reduced-motion", CSS)


if __name__ == "__main__":
    unittest.main()
