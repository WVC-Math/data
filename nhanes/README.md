# NHANES: Health Data for 5,764 U.S. Adults

    From the August 2021 to August 2023 survey cycle, last refreshed in December 2026

## Overview

These five CSV files hold health data for 5,764 adults aged 20 and older, for use in introductory statistics courses. The data come from the National Health and Nutrition Examination Survey (NHANES), run by the National Center for Health Statistics at the Centers for Disease Control and Prevention (CDC). NHANES interviews people across the United States and gives them a physical exam.

Heights within one sex are close to normal, while BMI and blood pressure are skewed right. That makes the data useful for lessons on shape and center, the normal distribution, and inference for a mean.

## The files

The CSV files and their data dictionaries are in [`data/`](data/). The year in each name is the last year of the survey cycle. Every file has the **same people in the same order**. The `id` column links them, and each file can also be used alone.

| File | What it holds | Columns | Rows with no blanks | Data dictionary |
| --- | --- | --- | --- | --- |
| [nhanes_adults_2023.csv](data/nhanes_adults_2023.csv) | The 9 core variables | 10 | 5,764 | [Dictionary](data/nhanes_adults_2023_dictionary.md) |
| [nhanes_demographics_2023.csv](data/nhanes_demographics_2023.csv) | Core + demographics | 16 | 5,019 | [Dictionary](data/nhanes_demographics_2023_dictionary.md) |
| [nhanes_body_measures_2023.csv](data/nhanes_body_measures_2023.csv) | Core + body measures | 15 | 5,503 | [Dictionary](data/nhanes_body_measures_2023_dictionary.md) |
| [nhanes_exam_lab_2023.csv](data/nhanes_exam_lab_2023.csv) | Core + exam and lab | 26 | 2,918 | [Dictionary](data/nhanes_exam_lab_2023_dictionary.md) |
| [nhanes_diet_questionnaire_2023.csv](data/nhanes_diet_questionnaire_2023.csv) | Core + diet and questionnaires | 31 | 3,984 | [Dictionary](data/nhanes_diet_questionnaire_2023_dictionary.md) |

One row is one person, and each file has 5,764 rows.

### Direct links

Use these in Python (`pd.read_csv()`), Google Sheets, or CODAP's *Import from URL*. A newer survey cycle gets its own files, so these links keep working.

<!-- data-links:start -->
**Survey cycle ending in 2023**

- <https://raw.githubusercontent.com/WVC-Math/data/main/nhanes/data/nhanes_adults_2023.csv>
- <https://raw.githubusercontent.com/WVC-Math/data/main/nhanes/data/nhanes_demographics_2023.csv>
- <https://raw.githubusercontent.com/WVC-Math/data/main/nhanes/data/nhanes_body_measures_2023.csv>
- <https://raw.githubusercontent.com/WVC-Math/data/main/nhanes/data/nhanes_exam_lab_2023.csv>
- <https://raw.githubusercontent.com/WVC-Math/data/main/nhanes/data/nhanes_diet_questionnaire_2023.csv>

<!-- data-links:end -->

## Data dictionary

### Core variables (in all five files)

| Column | Type | What it holds | Values or range |
| --- | --- | --- | --- |
| `id` | Identifier | Participant number, not a measurement | |
| `sex` | Categorical | Recorded as gender in the CDC file | Female (3,146); Male (2,618) |
| `age_group` | Categorical (ordinal) | Made from age | 60+ (2,654); 40-59 (1,666); 20-39 (1,444) |
| `education` | Categorical (ordinal) | Highest level completed | College graduate (2,063); Some college or AA (1,761); High school or GED (1,218); Less than high school (722) |
| `age` | Quantitative | Years; 80 means 80 or older | 20 to 80 |
| `height_cm` | Quantitative | Standing height, centimeters | 133 to 200.7 |
| `weight_kg` | Quantitative | Weight, kilograms | 27.9 to 248.2 |
| `bmi` | Quantitative | Body mass index, kg/m² | 11.1 to 68.9 |
| `systolic_bp` | Quantitative | Systolic blood pressure, mm Hg; mean of up to 3 readings | 70 to 215 |
| `diastolic_bp` | Quantitative | Diastolic blood pressure, mm Hg; mean of up to 3 readings | 34 to 139 |

### Added variables

| File | Added columns |
| --- | --- |
| nhanes_demographics_2023.csv | `race_ethnicity`, `marital_status`, `birth_country`, `military_service`, `household_size`, `income_poverty_ratio` |
| nhanes_body_measures_2023.csv | `waist_cm`, `hip_cm`, `arm_circumference_cm`, `upper_arm_length_cm`, `upper_leg_length_cm` |
| nhanes_exam_lab_2023.csv | `pulse`, `total_cholesterol`, `hdl_cholesterol`, `triglycerides`, `fasting_glucose`, `hba1c`, `white_blood_cells`, `red_blood_cells`, `hemoglobin`, `platelets`, `vitamin_d`, `blood_lead`, `blood_cadmium`, `blood_mercury`, `blood_selenium`, `blood_manganese` |
| nhanes_diet_questionnaire_2023.csv | `calories_day1`, `calories_day2`, `sugar_g_day1`, `sugar_g_day2`, `sodium_mg_day1`, `sodium_mg_day2`, `caffeine_mg_day1`, `caffeine_mg_day2`, `water_g_day1`, `water_g_day2`, `sleep_weekday`, `sleep_weekend`, `moderate_activity`, `vigorous_activity`, `sitting_minutes`, `diabetes`, `told_high_bp`, `told_high_cholesterol`, `health_insurance`, `oral_health`, `prescriptions` |

Units, values, blank counts and CDC variable names for every column are in each file's data dictionary, linked above.

## How people were chosen

The notebook starts with the 8,860 people who took the physical exam. It keeps adults aged 20 and older (6,064), leaves out those known to be pregnant (6,023 remain), and keeps people with a value for every core variable (5,764).

## Notes

- **These are not official U.S. estimates.** NHANES samples some groups at higher rates and supplies weights to correct for it. These files leave out the weights, so results describe the people in the file.
- **It is not a simple random sample.** NHANES selects people in clusters. In class, treat the file as the population and draw random samples from it.
- **Blank is not zero.** The core variables have no blanks. In the added columns, a blank means no value was recorded, or the person refused or did not know.
- **Two lab tests cover about half the people.** Triglycerides and fasting glucose were measured only for a group asked to fast.
- **Some values are capped.** For example, `household_size` stops at 7 and `income_poverty_ratio` stops at 5.
- **The data are not for diagnosis.** They are for practicing statistics.

## Sample lessons

The lessons are in [`teach_lib/`](teach_lib/), each as a Jupyter notebook and a CODAP document. Each is planned for a 60-minute class and follows the layout of the [APEX STATS modules](https://github.com/vectrlab/apex-stats-modules) from San José State University.

| Lesson | What students do | Jupyter | CODAP |
| --- | --- | --- | --- |
| Lesson 1: The Normal Distribution | Compare the shape and center of height and BMI, check a normal model, and find z-scores, areas and percentiles | [Open in Colab](https://colab.research.google.com/github/WVC-Math/data/blob/main/nhanes/teach_lib/Lesson1_Normal_Distribution.ipynb) | [Open in CODAP](https://codap.concord.org/app/?url=https://raw.githubusercontent.com/WVC-Math/data/main/nhanes/teach_lib/Lesson1_Normal_Distribution.codap) |
| Lesson 2: Inference for One Mean | Draw a random sample, build a confidence interval for mean blood pressure, and carry out a t-test | [Open in Colab](https://colab.research.google.com/github/WVC-Math/data/blob/main/nhanes/teach_lib/Lesson2_One_Mean_Inference.ipynb) | [Open in CODAP](https://codap.concord.org/app/?url=https://raw.githubusercontent.com/WVC-Math/data/main/nhanes/teach_lib/Lesson2_One_Mean_Inference.codap) |

## How it refreshes

NHANES comes out in cycles of about two years. The workflow in `.github/workflows/nhanes.yml` runs [`NHANES_Build_Data.ipynb`](NHANES_Build_Data.ipynb) every December 15. It uses the newest cycle that has every file it needs.

- **New cycle:** the workflow adds five CSV files and their data dictionaries with the new year in their names, and lists them under Direct links. The older files stay.
- **Correction to a cycle:** if the CDC changed the data, the workflow replaces that year's files.
- **No change:** nothing is committed.

To check right away: **Actions → NHANES yearly update check → Run workflow**. You can also [run the notebook in Colab](https://colab.research.google.com/github/WVC-Math/data/blob/main/nhanes/NHANES_Build_Data.ipynb).

The counts and ranges in this README describe the 2023 files. The sample lessons also use the 2023 files, so their answers don't change when a new cycle arrives.

## Sources

All files come from the CDC, August 2021 to August 2023 cycle. Please note that the file names include the starting year of the cycle 2021 not the ending year of the cycle (2023).

| Topic | Codebook | Data file |
| --- | --- | --- |
| Demographics | [DEMO_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DEMO_L.htm) | [DEMO_L.xpt](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DEMO_L.xpt) |
| Body measures | [BMX_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BMX_L.htm) | [BMX_L.xpt](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BMX_L.xpt) |
| Blood pressure and pulse | [BPXO_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BPXO_L.htm) | [BPXO_L.xpt](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BPXO_L.xpt) |
| Total cholesterol | [TCHOL_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/TCHOL_L.htm) | [TCHOL_L.xpt](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/TCHOL_L.xpt) |
| HDL cholesterol | [HDL_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/HDL_L.htm) | [HDL_L.xpt](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/HDL_L.xpt) |
| Triglycerides | [TRIGLY_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/TRIGLY_L.htm) | [TRIGLY_L.xpt](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/TRIGLY_L.xpt) |
| Fasting glucose | [GLU_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/GLU_L.htm) | [GLU_L.xpt](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/GLU_L.xpt) |
| Glycohemoglobin (HbA1c) | [GHB_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/GHB_L.htm) | [GHB_L.xpt](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/GHB_L.xpt) |
| Complete blood count | [CBC_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/CBC_L.htm) | [CBC_L.xpt](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/CBC_L.xpt) |
| Vitamin D | [VID_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/VID_L.htm) | [VID_L.xpt](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/VID_L.xpt) |
| Lead, cadmium, mercury, selenium and manganese | [PBCD_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/PBCD_L.htm) | [PBCD_L.xpt](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/PBCD_L.xpt) |
| Diet recall, day 1 | [DR1TOT_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DR1TOT_L.htm) | [DR1TOT_L.xpt](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DR1TOT_L.xpt) |
| Diet recall, day 2 | [DR2TOT_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DR2TOT_L.htm) | [DR2TOT_L.xpt](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DR2TOT_L.xpt) |
| Sleep | [SLQ_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/SLQ_L.htm) | [SLQ_L.xpt](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/SLQ_L.xpt) |
| Physical activity | [PAQ_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/PAQ_L.htm) | [PAQ_L.xpt](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/PAQ_L.xpt) |
| Diabetes | [DIQ_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DIQ_L.htm) | [DIQ_L.xpt](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DIQ_L.xpt) |
| Blood pressure and cholesterol history | [BPQ_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BPQ_L.htm) | [BPQ_L.xpt](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BPQ_L.xpt) |
| Health insurance | [HIQ_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/HIQ_L.htm) | [HIQ_L.xpt](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/HIQ_L.xpt) |
| Oral health | [OHQ_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/OHQ_L.htm) | [OHQ_L.xpt](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/OHQ_L.xpt) |
| Prescription medicines | [RXQ_RX_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/RXQ_RX_L.htm) | [RXQ_RX_L.xpt](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/RXQ_RX_L.xpt) |

- [NHANES home page](https://www.cdc.gov/nchs/nhanes/)

**Suggested citation:** Centers for Disease Control and Prevention, National Center for Health Statistics. National Health and Nutrition Examination Survey Data, August 2021 to August 2023. Hyattsville, MD: U.S. Department of Health and Human Services. Downloaded December 30, 2026 from https://wwwn.cdc.gov/nchs/nhanes/.
