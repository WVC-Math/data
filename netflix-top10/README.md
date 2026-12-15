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

## Use it in CODAP

[Open the Netflix Top 10 plugin in CODAP](https://codap.concord.org/app/?di=https://wvc-math.github.io/data/netflix-top10/codap/index.html)

The plugin ([`codap/index.html`](codap/index.html)) loads the latest data and lets students
choose weeks, lists (Films/TV × English/Non-English), every week or debut week only, and a flat or
grouped table, then sends the cases to a CODAP table. It needs GitHub Pages turned on for this
repository (Settings → Pages → Deploy from branch `main`, folder `/ (root)`).

For a direct link that never changes, use
`https://raw.githubusercontent.com/WVC-Math/data/main/netflix-top10/netflix_data/netflix_top10_teaching_latest.csv`
in Colab (`pd.read_csv(url)`), Google Sheets or CODAP's *Import from URL*.

## How it refreshes

The workflow in `.github/workflows/netflix-top10.yml` runs
`Netflix_Top10_Downloader.ipynb` every Wednesday and commits the files only when a new week
has appeared. To refresh right away: **Actions → Netflix Top 10 weekly download → Run workflow**.

To run the notebook on your own computer, open it in Jupyter and choose
**Restart & Run All**. It prints the full path of every file it saves. In Google Colab,
it also sends the new CSV files to your browser's Downloads folder. Set
`PUSH_TO_GITHUB = True` in its Settings cell to push from your computer instead.

## Source

Netflix, *Global Top 10*, https://top10.netflix.com. Cite Netflix as the source and the
download date from the file name.
