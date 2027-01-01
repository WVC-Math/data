# College Scorecard data

Data about U.S. colleges for introductory statistics: graduation rates, enrollment, tuition, admission rates, Pell Grants, earnings and debt. The data come from the U.S. Department of Education's [College Scorecard](https://collegescorecard.ed.gov/data/) and are updated every summer.

## What is in this folder

| Item | What it is |
| --- | --- |
| [`data/`](data/) | The CSV files, with a full [data dictionary](data/README.md) |
| [`teach_lib/`](teach_lib/) | Two sample lessons as Jupyter notebooks for Google Colab |
| [refresh_scorecard_data.ipynb](refresh_scorecard_data.ipynb) | The notebook that downloads the newest release and makes the data files ([open in Colab](https://colab.research.google.com/github/WVC-Math/data/blob/main/college_scorecard/refresh_scorecard_data.ipynb)) |

**New here?** Start with [scorecard_campuses_2026.csv](data/scorecard_campuses_2026.csv). Each of its 1,449 rows is one campus that mainly awards bachelor's degrees.

## Sample lessons

| Lesson | Open |
| --- | --- |
| Shape and spread of a distribution, and when a normal model fits | [Open in Colab](https://colab.research.google.com/github/WVC-Math/data/blob/main/college_scorecard/teach_lib/lesson1_shape_and_spread.ipynb) |
| Confidence interval and hypothesis test for a difference of two means | [Open in Colab](https://colab.research.google.com/github/WVC-Math/data/blob/main/college_scorecard/teach_lib/lesson2_two_means.ipynb) |

## Variables for class

- **Categorical:** public or private, region, campus setting, highest degree, degree mainly awarded
- **Roughly symmetric:** graduation rate
- **Strongly skewed right:** number of undergraduates

## How the data refresh

The workflow in `.github/workflows/college-scorecard.yml` runs `refresh_scorecard_data.ipynb` on June 15, July 15 and August 15. The first run that finds a new release adds that year's files, such as `scorecard_campuses_2027.csv`, and the later runs then do nothing. Files from earlier years never change. If there is no new release, no files are added.

To check right away: **Actions → College Scorecard refresh → Run workflow**.

To choose other types of colleges or states, open the notebook in Colab and change the settings in Step 3. Your files are saved in Colab only, and the class files stay the same.

## Source

U.S. Department of Education, *College Scorecard*, <https://collegescorecard.ed.gov/data/>. The release date for each year's files is in [scorecard_releases.json](data/scorecard_releases.json).

- [Technical documentation](https://collegescorecard.ed.gov/files/InstitutionDataDocumentation.pdf)
- [Official data dictionary](https://collegescorecard.ed.gov/files/CollegeScorecardDataDictionary.xlsx)
