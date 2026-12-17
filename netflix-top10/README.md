# Netflix Top 10 data

Netflix's official global weekly Top 10 (every week since late June 2021), refreshed automatically.

## Where the data is

The dated files are in [`netflix_data/`](netflix_data/). Use the newest
`netflix_top10_teaching_through_YYYY-MM-DD_downloaded_YYYY-MM-DD.csv` for class.
It has all of Netflix's columns plus two derived ones, `format` (Film/TV) and
`language` (English/Non-English).

| File | Contents |
| --- | --- |
| `netflix_top10_global_through_…_downloaded_….tsv` | Netflix's file exactly as published |
| `netflix_top10_global_through_…_downloaded_….csv` | Same data as CSV |
| `netflix_top10_teaching_through_…_downloaded_….csv` | Same data plus `format` and `language` |
| `netflix_top10_teaching_latest.csv` | Newest teaching CSV under a fixed name |
| `download_log.csv` | One row per saved download |

**through** is the last Sunday in the data; **downloaded** is the day it was fetched.

## Data dictionary

Each row is one title on one list in one week (a "title-week"). The teaching CSV has 11 columns:
9 from Netflix and 2 derived ones.

| Column | Description | Type | Values / units | Example | Missing |
| --- | --- | --- | --- | --- | --- |
| `week` | Last day (Sunday) of the Monday–Sunday week | Date | YYYY-MM-DD, from 2021-07-04 | 2026-12-06 | None |
| `category` | Which of Netflix's 4 global lists the row is on | Categorical (nominal) | Films (English), Films (Non-English), TV (English), TV (Non-English) | TV (English) | None |
| `weekly_rank` | Position on that list that week | Ordinal | 1 (top) to 10 | 1 | None |
| `show_title` | Film or series name | Categorical (identifier) | Text | Trinity | None |
| `season_title` | Season name | Categorical (identifier) | Text | Trinity: Season 1 | Blank for films and some TV titles |
| `weekly_hours_viewed` | Total hours watched that week | Quantitative | Hours, rounded by Netflix | 59,600,000 | None |
| `runtime` | Length of the film or season | Quantitative | Hours | 4.4167 | Weeks before 2023-06-18 |
| `weekly_views` | Hours viewed ÷ runtime | Quantitative | Views, rounded by Netflix | 13,500,000 | Weeks before 2023-06-18 |
| `cumulative_weeks_in_top_10` | Weeks on the list so far, including this one | Quantitative (count) | Weeks, 1 or more | 1 | None |
| `format` | Derived from `category` | Categorical (binary) | Film, TV | TV | None |
| `language` | Derived from `category` | Categorical (binary) | English, Non-English | English | None |

Notes for analysis:
Each row is one title in one week. A title gets a new row for every week it stays in the Top 10. In the latest week, for example, Dr. Seuss' The Grinch has cumulative_weeks_in_top_10 = 18, so that one film has 18 rows in the file: one for each of its 18 weeks on the list.

Many statistical methods, such as t-tests and chi-square tests, assume each row is a separate, unrelated observation. Here that isn't true: A hit that stays for 18 weeks counts 18 times, while a title that lasts one week counts once. Long-running hits dominate the results. A title's weeks are related to each other. If it had high views last week, it probably has high views this week. So 18 rows of the same film carry much less information than 18 different films.

The simplest way is to keep only one row per title, use each title's first week in the Top 10, which is the row where cumulative_weeks_in_top_10 equals 1, or the "debut week". cumulative_weeks_in_top_10 == 1 is Python's way of testing for the debut week. That filter leaves each title exactly once, which is what the CODAP plugin's "Debut week only" option do.

- Every week has 40 rows: 10 titles on each of the 4 lists.
- Only Top 10 titles appear, so the data describes hits, not typical Netflix viewing.
- `weekly_rank` is ordinal; avoid averaging it.
- The CODAP plugin renames some columns: `rank`, `hours_viewed`, `views`, `weeks_in_top10`, and
  `title` (the season title when there is one, otherwise the show title).

## Use it in CODAP

[Open the Netflix Top 10 plugin in CODAP](https://codap.concord.org/app/?di=https://wvc-math.github.io/data/netflix-top10/codap/index.html)

The plugin ([`codap/index.html`](codap/index.html)) loads the latest data and lets students
choose weeks, lists (Films/TV × English/Non-English), every week or debut week only, and a flat or
grouped table, then sends the cases to a CODAP table. It needs GitHub Pages turned on for this
repository (Settings → Pages → Deploy from branch `main`, folder `/ (root)`).

For a direct link that never changes, use
`https://raw.githubusercontent.com/WVC-Math/data/main/netflix-top10/netflix_data/netflix_top10_teaching_latest.csv`
in Colab (`pd.read_csv(url)`), Google Sheets or CODAP's *Import from URL*.

## Teaching materials

Ready-to-use activities built on this data. The notebooks read the fixed "latest" link, so they
always use the newest week. The CODAP documents hold a snapshot of the debut-week titles
(June 2023 to the week ending 2026-12-13).

| Activity | Jupyter / Colab | CODAP |
| --- | --- | --- |
| Summary statistics and graphs | [Open in Colab](https://colab.research.google.com/github/WVC-Math/data/blob/main/netflix-top10/notebooks/Netflix_Top10_Summary_Statistics.ipynb) · [file](notebooks/Netflix_Top10_Summary_Statistics.ipynb) | [Open in CODAP](https://codap.concord.org/app/?url=https://raw.githubusercontent.com/WVC-Math/data/main/netflix-top10/codap/Netflix_Top10_Summary_Statistics.codap) · [file](codap/Netflix_Top10_Summary_Statistics.codap) |
| Confidence interval for a proportion | [Open in Colab](https://colab.research.google.com/github/WVC-Math/data/blob/main/netflix-top10/notebooks/Netflix_Top10_Proportion_Confidence_Interval.ipynb) · [file](notebooks/Netflix_Top10_Proportion_Confidence_Interval.ipynb) | |
| Inference for two means | | [Open in CODAP](https://codap.concord.org/app/?url=https://raw.githubusercontent.com/WVC-Math/data/main/netflix-top10/codap/Netflix_Top10_Inference.codap) · [file](codap/Netflix_Top10_Inference.codap) |

## Data file links

<!-- weekly-links:start -->
**Latest (fixed link, always the newest week):**
<https://raw.githubusercontent.com/WVC-Math/data/main/netflix-top10/netflix_data/netflix_top10_teaching_latest.csv>

**Every saved week, newest first.** Each file holds the full history up to its week.

| Data through (week ending) | Downloaded | Teaching CSV | Netflix CSV | Netflix TSV (original) |
| --- | --- | --- | --- | --- |
| 2026-12-13 | 2026-12-16 | [teaching](https://raw.githubusercontent.com/WVC-Math/data/main/netflix-top10/netflix_data/netflix_top10_teaching_through_2026-12-13_downloaded_2026-12-16.csv) | [csv](https://raw.githubusercontent.com/WVC-Math/data/main/netflix-top10/netflix_data/netflix_top10_global_through_2026-12-13_downloaded_2026-12-16.csv) | [tsv](https://raw.githubusercontent.com/WVC-Math/data/main/netflix-top10/netflix_data/netflix_top10_global_through_2026-12-13_downloaded_2026-12-16.tsv) |
| 2026-12-06 | 2026-12-15 | [teaching](https://raw.githubusercontent.com/WVC-Math/data/main/netflix-top10/netflix_data/netflix_top10_teaching_through_2026-12-06_downloaded_2026-12-15.csv) | [csv](https://raw.githubusercontent.com/WVC-Math/data/main/netflix-top10/netflix_data/netflix_top10_global_through_2026-12-06_downloaded_2026-12-15.csv) | [tsv](https://raw.githubusercontent.com/WVC-Math/data/main/netflix-top10/netflix_data/netflix_top10_global_through_2026-12-06_downloaded_2026-12-15.tsv) |
<!-- weekly-links:end -->

The weekly workflow rewrites this list each time it saves a new week.

## How it refreshes

The workflow in `.github/workflows/netflix-top10.yml` runs
`Netflix_Top10_Downloader.ipynb` every Wednesday and commits the files only when a new week
has appeared. It then runs `update_readme_links.py` to refresh the list in the section above. To refresh right away: **Actions → Netflix Top 10 weekly download → Run workflow**.

To run the notebook on your own computer, open it in Jupyter and choose
**Restart & Run All**. It prints the full path of every file it saves. In Google Colab,
it also sends the new CSV files to your browser's Downloads folder. Set
`PUSH_TO_GITHUB = True` in its Settings cell to push from your computer instead.

## Source

Netflix, *Global Top 10*, https://top10.netflix.com. Cite Netflix as the source and the
download date from the file name.
