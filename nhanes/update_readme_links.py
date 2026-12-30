"""Rewrite the 'Direct links' list in README.md from the CSV files in data/.

Run by the yearly GitHub Actions workflow after the notebook, so a new survey
cycle appears in the README. Safe to run by hand: python update_readme_links.py
"""
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
RAW = "https://raw.githubusercontent.com/WVC-Math/data/main/nhanes/data/"
START, END = "<!-- data-links:start -->", "<!-- data-links:end -->"
ORDER = ["adults", "demographics", "body_measures", "exam_lab", "diet_questionnaire"]

cycles = {}   # {"2023": {"adults", "demographics", ...}}
for path in (HERE / "data").glob("nhanes_*.csv"):
    m = re.fullmatch(r"nhanes_(\w+)_(\d{4})\.csv", path.name)
    if m and m.group(1) in ORDER:
        cycles.setdefault(m.group(2), set()).add(m.group(1))

lines = [START]
for year in sorted(cycles, reverse=True):
    lines += [f"**Survey cycle ending in {year}**", ""]
    lines += [f"- <{RAW}nhanes_{name}_{year}.csv>" for name in ORDER if name in cycles[year]]
    lines.append("")
lines.append(END)

readme = HERE / "README.md"
text = readme.read_text(encoding="utf-8")
if START not in text or END not in text:
    raise SystemExit("README.md is missing the data-links markers")
before, rest = text.split(START, 1)
after = rest.split(END, 1)[1]
readme.write_text(before + "\n".join(lines) + after, encoding="utf-8")
print(f"Listed {len(cycles)} survey cycle(s) in README.md")
