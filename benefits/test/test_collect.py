import sys, unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from collect import income

class T(unittest.TestCase):
    def test_income(self):
        self.assertIn("6천만원 이하(귀속연도 2024년)", income({"선정기준": "- 소득: 연소득 6천만원 이하(귀속연도 2024년)\n- 주택: 1채"})[0])
        self.assertTrue(income({"지원대상": "연소득(부부합산) 7천만 원 이하인 자"}))
        self.assertTrue(income({"지원대상": "총급여 3,600만원 이하"}))
        self.assertEqual(income({"지원내용": "급여 월 200만원 이하 지급, 보증금 3억원 이하"}), [])
        self.assertEqual(income({"지원대상": None}), [])

unittest.main()
