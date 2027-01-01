# College Scorecard data files

This folder holds data about U.S. colleges from the U.S. Department of Education's [College Scorecard](https://collegescorecard.ed.gov/data/). See the [main College Scorecard page](../README.md) for an overview and the sample lessons.

## The files

| File | One row is | Colleges included | Rows (2026) |
| --- | --- | --- | --- |
| [scorecard_campuses_2026.csv](scorecard_campuses_2026.csv) | One campus | Class set | 1,449 |
| [scorecard_all_colleges_2026.csv](scorecard_all_colleges_2026.csv) | One campus | All types | 5,109 |
| [scorecard_one_row_per_college_2026.csv](scorecard_one_row_per_college_2026.csv) | One college, with earnings and debt | Class set | 1,433 |
| [scorecard_one_row_per_college_all_types_2026.csv](scorecard_one_row_per_college_all_types_2026.csv) | One college, with earnings and debt | All types | 4,554 |
| [scorecard_data_dictionary_2026.xlsx](scorecard_data_dictionary_2026.xlsx) | Data dictionary with time periods, counts of missing values and source links | | |
| [scorecard_releases.json](scorecard_releases.json) | The Scorecard release behind each year's files | | |

The **class set** is public and private nonprofit colleges that mainly award bachelor's degrees, are not online-only, and have at least 30 students in the graduation rate.

**Not sure which to use?** Start with `scorecard_campuses_2026.csv`. The sample lessons use it.

**The year in a file name is the year the file was made.** Most columns describe earlier school years. The data dictionary file gives the time period for each column.

## Load a file

In Python, including Google Colab:

```python
import pandas as pd

url = "https://raw.githubusercontent.com/WVC-Math/data/main/college_scorecard/data/scorecard_campuses_2026.csv"
df = pd.read_csv(url)
```

For the one-row-per-college files, add `dtype={"college_id": str}` to keep the zeros at the front of the college ID. In CODAP, use *Import from URL* with the same link.

## Columns in the campus files

| Column | Type | What it holds | Values or units | Scorecard field |
| --- | --- | --- | --- | --- |
| `campus` | Label | Name of the campus. A few names repeat, so use city or unitid to tell them apart. | Text | INSTNM |
| `city` | Label | City of the campus. | Text | CITY |
| `state` | Categorical | State of the campus. | Two-letter postal code, including DC | STABBR |
| `control` | Categorical | Who runs the college. | Public (1); Private nonprofit (2); Private for-profit (3) | CONTROL |
| `highest_degree` | Categorical | Highest type of award the campus gave to at least one student that year. The source does not separate master's from doctoral degrees. | Non-degree-granting (0); Certificate (1); Associate (2); Bachelor's (3); Graduate (4) | HIGHDEG |
| `region` | Categorical | Region of the US. | New England (1); Mid East (2); Great Lakes (3); Plains (4); Southeast (5); Southwest (6); Rocky Mountains (7); Far West (8) | REGION |
| `setting` | Categorical | Type of place the campus is in. The 12 source codes are grouped by their first digit. | City (1); Suburb (2); Town (3); Rural (4) | LOCALE |
| `undergrads` | Quantitative | Undergraduates seeking a degree or certificate at this campus. | Students (count) | UGDS |
| `grad_rate` | Quantitative | Percent of full-time, first-time students who finished within 150% of normal time: 6 years for a 4-year degree, 3 years for a 2-year degree. Take care when comparing colleges of different lengths. | Percent, 0-100 | C150_4, C150_L4 |
| `retention_rate` | Quantitative | Percent of full-time, first-time students who came back for a second year. At 4-year colleges it counts only bachelor's students. | Percent, 0-100 | RET_FT4, RET_FTL4 |
| `admission_rate` | Quantitative | Percent of applicants who were admitted to this campus. Blank for most community colleges. | Percent, 0-100 | ADM_RATE |
| `pell_percent` | Quantitative | Percent of degree-seeking undergraduates who received a Pell Grant, a federal grant for lower-income students. | Percent, 0-100 | PCTPELL_DCS |
| `in_state_tuition` | Quantitative | Published yearly tuition and required fees for in-state students, before financial aid. Blank for most colleges that charge by program instead of by year. | US dollars per year | TUITIONFEE_IN |
| `students_per_faculty` | Quantitative | Undergraduate students per instructional faculty member. | Students per faculty member | STUFACR |
| `grad_cohort` | Quantitative | Number of students the graduation rate is based on. Rates from small groups are less stable. | Students (count) | D150_4, D150_L4 |
| `main_degree` | Categorical | Type of undergraduate award the campus gives most often. Used to filter types of colleges. | Certificate (1); Associate (2); Bachelor's (3); Graduate only (4) | PREDDEG |
| `online_only` | Categorical | Whether the college teaches only online. | Yes (1); No (0) | DISTANCEONLY |
| `unitid` | Label | Federal ID number, unique for each row. It is a label, so do not average it. | 6-digit ID | UNITID |

## Columns in the college files

These columns mean the same as in the campus files: `city`, `state`, `control`, `highest_degree`, `region`, `setting`, `main_degree`, `online_only`. The others are:

| Column | Type | What it holds | Values or units | Scorecard field |
| --- | --- | --- | --- | --- |
| `college` | Label | Name of the main campus. | Text | INSTNM |
| `campuses` | Quantitative | Number of open campuses listed in the source under the same college ID. | Campuses (count) | OPEID6 |
| `undergrads` | Quantitative | Undergraduates seeking a degree or certificate, added up across all campuses. | Students (count) | UGDS |
| `grad_rate` | Quantitative | Recalculated for all campuses together, weighting each campus by the number of students in its rate. Percent of full-time, first-time students who finished within 150% of normal time: 6 years for a 4-year degree, 3 years for a 2-year degree. Take care when comparing colleges of different lengths. | Percent, 0-100 | C150_4, C150_L4 |
| `admission_rate` | Quantitative | One value for the whole college. Percent of applicants who were admitted. | Percent, 0-100 | ADM_RATE_ALL |
| `pell_percent` | Quantitative | Average across campuses, weighted by number of undergraduates, so it is approximate for colleges with several campuses. Percent of degree-seeking undergraduates who received a Pell Grant, a federal grant for lower-income students. | Percent, 0-100 | PCTPELL_DCS |
| `in_state_tuition` | Quantitative | Main campus only. Published yearly tuition and required fees for in-state students, before financial aid. Blank for most colleges that charge by program instead of by year. | US dollars per year | TUITIONFEE_IN |
| `earnings_10yr_after_start` | Quantitative | One value for the whole college. Median yearly earnings of students who received federal aid, 10 years after they started college, whether or not they finished. Counts people who are working and not in school. | US dollars per year, adjusted for inflation | MD_EARN_WNE_P10 |
| `earnings_4yr_after_degree` | Quantitative | One value for the whole college. Median yearly earnings of graduates who received federal aid, 4 years after they finished. Counts people who are working and not in school. | US dollars per year, adjusted for inflation | MD_EARN_WNE_4YR |
| `median_debt` | Quantitative | One value for the whole college. Median federal student loan debt of borrowers who finished. Does not include private loans or loans to parents. | US dollars | GRAD_DEBT_MDN |
| `grad_cohort` | Quantitative | Number of students the graduation rate is based on, added up across campuses. | Students (count) | D150_4, D150_L4 |
| `main_unitid` | Label | ID of the main campus. Matches unitid in the campus files. | 6-digit ID | UNITID |
| `college_id` | Label | Federal ID shared by all campuses of a college, unique for each row. | ID number | OPEID6 |

## Before you analyze

- **Blank means missing, not zero.** The Scorecard did not have the number or hid it to protect privacy.
- **These are nearly all colleges of each type, not a random sample.** For confidence intervals and tests, have students draw random samples.
- **Each college counts once, whatever its size.** An average graduation rate is an average of colleges, not the chance that a student graduates.
- **Don't mix types when you study graduation rates.** Bachelor's colleges get 6 years, and 2-year colleges get 3 years.
- **Earnings and debt cover only students who received federal aid.** They are published for a whole college, so the campus files leave them out.

## Updates

A GitHub workflow looks for a new release on June 15, July 15 and August 15. New data get their own files with a new year in the name, and the older files stay as they are. Please don't rename the files, because the lessons depend on their names.
