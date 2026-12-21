import unittest
from python.kavel_seedance import build_motion_prompt

class TestSeedance(unittest.TestCase):
    def test_prompt(self):
        p = build_motion_prompt("golden retriever in autumn leaves", "runs toward camera", "handheld_doc", "16:9", 5)
        self.assertIn("golden retriever", p.prompt)
        self.assertEqual(p.duration_sec, 5)

if __name__ == "__main__":
    unittest.main()
