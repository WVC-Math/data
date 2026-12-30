# Data dictionary: nhanes_demographics_2023.csv

**Contents:** core variables + demographics. One row is one U.S. adult aged 20 or older who took part in the NHANES physical exam. The file has 5,764 rows and 16 columns. It was built on 2026-12-30 from the 2021-2023 NHANES cycle.

## Columns

| Column | Type | Meaning and units | Values | Blank | CDC variable | Source |
|---|---|---|---|---|---|---|
| `id` | Identifier | Participant number. Not a measurement. Links the five files. |  | 0 | SEQN | [DEMO_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DEMO_L.htm) |
| `sex` | Categorical | Recorded as gender in the CDC file | Female (3,146), Male (2,618) | 0 | RIAGENDR | [DEMO_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DEMO_L.htm) |
| `age_group` | Categorical (ordinal) | Made from age | 60+ (2,654), 40-59 (1,666), 20-39 (1,444) | 0 | RIDAGEYR | [DEMO_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DEMO_L.htm) |
| `education` | Categorical (ordinal) | Highest level completed. The two lowest CDC levels are combined. | College graduate (2,063), Some college or AA (1,761), High school or GED (1,218), Less than high school (722) | 0 | DMDEDUC2 | [DEMO_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DEMO_L.htm) |
| `age` | Quantitative | Years. Everyone 80 or older is recorded as 80. | 20 to 80; mean 54.02, median 58 | 0 | RIDAGEYR | [DEMO_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DEMO_L.htm) |
| `height_cm` | Quantitative | Standing height, centimeters | 133 to 200.7; mean 167, median 166.6 | 0 | BMXHT | [BMX_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BMX_L.htm) |
| `weight_kg` | Quantitative | Weight, kilograms | 27.9 to 248.2; mean 83.14, median 79.9 | 0 | BMXWT | [BMX_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BMX_L.htm) |
| `bmi` | Quantitative | Body mass index: kilograms divided by meters squared | 11.1 to 68.9; mean 29.73, median 28.4 | 0 | BMXBMI | [BMX_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BMX_L.htm) |
| `systolic_bp` | Quantitative | Systolic blood pressure, mm Hg. Mean of up to 3 readings. | 70 to 215; mean 123, median 120.7 | 0 | BPXOSY1 to BPXOSY3 | [BPXO_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BPXO_L.htm) |
| `diastolic_bp` | Quantitative | Diastolic blood pressure, mm Hg. Mean of up to 3 readings. | 34 to 139; mean 74.82, median 74 | 0 | BPXODI1 to BPXODI3 | [BPXO_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BPXO_L.htm) |
| `race_ethnicity` | Categorical | Race and Hispanic origin, as grouped by the CDC | Non-Hispanic White (3,432), Non-Hispanic Black (679), Other Hispanic (574), Mexican American (385), Other or multiracial (372), Non-Hispanic Asian (322) | 0 | RIDRETH3 | [DEMO_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DEMO_L.htm) |
| `marital_status` | Categorical | Marital status | Married or living with partner (3,153), Widowed, divorced or separated (1,432), Never married (1,174) | 5 | DMDMARTZ | [DEMO_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DEMO_L.htm) |
| `birth_country` | Categorical | Where the person was born. United States means the 50 states or Washington, DC. | United States (4,591), Other (1,173) | 0 | DMDBORN4 | [DEMO_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DEMO_L.htm) |
| `military_service` | Categorical | Ever served on active duty in the U.S. Armed Forces, Reserves or National Guard | No (5,239), Yes (525) | 0 | DMQMILIZ | [DEMO_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DEMO_L.htm) |
| `household_size` | Quantitative | Number of people in the household. 7 means 7 or more. | 1 to 7; mean 2.544, median 2 | 0 | DMDHHSIZ | [DEMO_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DEMO_L.htm) |
| `income_poverty_ratio` | Quantitative | Family income divided by the poverty level. 1 is at the poverty level. 5 means 5 or more. | 0 to 5; mean 2.949, median 2.86 | 741 | INDFMPIR | [DEMO_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DEMO_L.htm) |

## How rows were chosen

| Step | People left |
|---|---|
| Took part in the physical exam | 8,860 |
| Aged 20 or older | 6,064 |
| Not known to be pregnant | 6,023 |
| Complete on every core column | 5,764 |

## Cautions

- **Not official estimates.** NHANES samples some groups at higher rates and supplies weights to correct for it. This file leaves out the weights, so its results describe these participants and are not official U.S. figures.
- **Not a simple random sample.** NHANES selects people in clusters. In lessons, treat this file as the population and draw random samples from it.
- **Core rows are complete.** People missing any core measurement were removed, and they may differ from those who remain. In the added columns, a blank cell means no value was recorded, or the answer was refused or don't know.
- **Not for diagnosis.** The health measures here are for practicing statistics.
- **Capped values.** Household size stops at 7 and the income ratio stops at 5, so their graphs have a pile-up at the top value.

## Sources

- Demographics (DEMO_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DEMO_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DEMO_L.xpt)
- Body measures (BMX_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BMX_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BMX_L.xpt)
- Blood pressure and pulse (BPXO_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BPXO_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BPXO_L.xpt)
- [NHANES home page](https://www.cdc.gov/nchs/nhanes/)

Suggested citation: Centers for Disease Control and Prevention, National Center for Health Statistics. National Health and Nutrition Examination Survey Data, 2021-2023. Hyattsville, MD: U.S. Department of Health and Human Services. Downloaded 2026-12-30 from https://wwwn.cdc.gov/nchs/nhanes/.
