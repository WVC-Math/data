# NHANES data files

This folder holds five CSV files of health data for U.S. adults aged 20 and older, each with its own data dictionary. The data come from the CDC's National Health and Nutrition Examination Survey (NHANES). See the [main NHANES page](../README.md) for the full overview, sample lessons and CDC sources.

## The files

Each 2023 file has 5,764 rows, and one row is one person.

| CSV file | What it holds | Columns | Rows with no blanks | Data dictionary |
| --- | --- | --- | --- | --- |
| [nhanes_adults_2023.csv](nhanes_adults_2023.csv) | The 9 core variables. The sample lessons use this file. | 10 | 5,764 | [Dictionary](nhanes_adults_2023_dictionary.md) |
| [nhanes_demographics_2023.csv](nhanes_demographics_2023.csv) | Core variables + demographics: race and ethnicity, marital status, birth country, military service, household size, income ratio | 16 | 5,019 | [Dictionary](nhanes_demographics_2023_dictionary.md) |
| [nhanes_body_measures_2023.csv](nhanes_body_measures_2023.csv) | Core variables + body measures: waist, hip and arm circumference, arm and leg length | 15 | 5,503 | [Dictionary](nhanes_body_measures_2023_dictionary.md) |
| [nhanes_exam_lab_2023.csv](nhanes_exam_lab_2023.csv) | Core variables + exam and lab results: pulse, cholesterol, triglycerides, glucose, HbA1c, blood counts, vitamin D, lead and other metals | 26 | 2,918 | [Dictionary](nhanes_exam_lab_2023_dictionary.md) |
| [nhanes_diet_questionnaire_2023.csv](nhanes_diet_questionnaire_2023.csv) | Core variables + two days of diet, sleep, activity, health history, health insurance, oral health and prescriptions | 31 | 3,984 | [Dictionary](nhanes_diet_questionnaire_2023_dictionary.md) |

**Not sure which to use?** Start with `nhanes_adults_2023.csv`. It is the smallest file and has no blank cells.

The **9 core variables** are `sex`, `age_group`, `education`, `age`, `height_cm`, `weight_kg`, `bmi`, `systolic_bp` and `diastolic_bp`. They are in every file, along with `id`.

## What the year means

The year in our file names is the **last** year of the survey cycle, so `2023` means August 2021 to August 2023. The CDC's own web addresses use the **first** year, so links to the original files contain `2021`. Both refer to the same data.

A newer survey cycle gets its own files with a new year in the name. The older files stay here.

## Load a file

In Python, including Google Colab:

```python
import pandas as pd

url = "https://raw.githubusercontent.com/WVC-Math/data/main/nhanes/data/nhanes_adults_2023.csv"
df = pd.read_csv(url)
```

In CODAP, use *Import from URL* with the same link. For another file, change the file name at the end.

## Combine two files

Within one survey cycle, all five files have the same people in the same order, and `id` identifies each person. To use variables from two files together, match them by `id`:

```python
base = "https://raw.githubusercontent.com/WVC-Math/data/main/nhanes/data/"
body = pd.read_csv(base + "nhanes_body_measures_2023.csv")
lab = pd.read_csv(base + "nhanes_exam_lab_2023.csv")

both = body.merge(lab[["id", "pulse", "total_cholesterol"]], on="id")
```

Different cycles have different people, so don't match files from different years.

## Before you analyze

- **Blank means missing, not zero.** Only the added variables have blanks. Triglycerides and fasting glucose are blank for about half the people, because only some were asked to fast.
- **These are not official U.S. estimates.** The files leave out the survey weights, so results describe the people in the file.
- **It is not a simple random sample.** In class, treat the file as the population and draw random samples from it.

## Updates

A GitHub Action checks the CDC for new or corrected data every December 15 and saves any changes in this folder. Please don't rename the files, because the lessons and the Action depend on their names.
