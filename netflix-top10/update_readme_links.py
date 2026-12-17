"""Rewrite the 'Data file links' section of README.md from the files in netflix_data/.

Run by the weekly GitHub Actions workflow after the notebook, so the list of
weekly files stays current. Safe to run by hand: python update_readme_links.py
"""
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
RAW = "https://raw.githubusercontent.com/WVC-Math/data/main/netflix-top10/netflix_data/"
START, END = "<!-- weekly-links:start -->", "<!-- weekly-links:end -->"
PATTERN = re.compile(r"netflix_top10_(teaching|global)_through_(\d{4}-\d{2}-\d{2})_downloaded_(\d{4}-\d{2}-\d{2})\.(csv|tsv)$")

# {(through, downloaded): {"teaching csv": name, "global csv": name, "global tsv": name}}
downloads = {}
for path in (HERE / "netflix_data").iterdir():
    m = PATTERN.match(path.name)
    if m:
        kind, through, downloaded, ext = m.groups()
        downloads.setdefault((through, downloaded), {})[f"{kind} {ext}"] = path.name


def link(files, key, label):
    return f"[{label}]({RAW}{files[key]})" if key in files else ""


lines = [
    START,
    "**Latest (fixed link, always the newest week):**",
    f"<{RAW}netflix_top10_teaching_latest.csv>",
    "",
    "**Every saved week, newest first.** Each file holds the full history up to its week.",
    "",
    "| Data through (week ending) | Downloaded | Teaching CSV | Netflix CSV | Netflix TSV (original) |",
    "| --- | --- | --- | --- | --- |",
]
for (through, downloaded), files in sorted(downloads.items(), reverse=True):
    lines.append(
        f"| {through} | {downloaded} | {link(files, 'teaching csv', 'teaching')} | "
        f"{link(files, 'global csv', 'csv')} | {link(files, 'global tsv', 'tsv')} |"
    )
lines.append(END)

readme = HERE / "README.md"
text = readme.read_text(encoding="utf-8")
if START not in text or END not in text:
    raise SystemExit("README.md is missing the weekly-links markers")
before, rest = text.split(START, 1)
after = rest.split(END, 1)[1]
readme.write_text(before + "\n".join(lines) + after, encoding="utf-8")
print(f"Listed {len(downloads)} saved week(s) in README.md")
