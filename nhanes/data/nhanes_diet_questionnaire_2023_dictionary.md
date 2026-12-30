# Data dictionary: nhanes_diet_questionnaire_2023.csv

**Contents:** core variables + diet and questionnaires. One row is one U.S. adult aged 20 or older who took part in the NHANES physical exam. The file has 5,764 rows and 31 columns. It was built on 2026-12-30 from the 2021-2023 NHANES cycle.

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
| `calories_day1` | Quantitative | Energy eaten, kilocalories. Recall day 1. | 0 to 10446; mean 1,978, median 1,848 | 1,150 | DR1TKCAL | [DR1TOT_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DR1TOT_L.htm) |
| `calories_day2` | Quantitative | Energy eaten, kilocalories. Recall day 2. | 0 to 10233; mean 2,004, median 1,880 | 1,643 | DR2TKCAL | [DR2TOT_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DR2TOT_L.htm) |
| `sugar_g_day1` | Quantitative | Total sugars, grams. Recall day 1. | 0 to 953.9; mean 95.19, median 81 | 1,150 | DR1TSUGR | [DR1TOT_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DR1TOT_L.htm) |
| `sugar_g_day2` | Quantitative | Total sugars, grams. Recall day 2. | 0 to 716.3; mean 95.86, median 81 | 1,643 | DR2TSUGR | [DR2TOT_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DR2TOT_L.htm) |
| `sodium_mg_day1` | Quantitative | Sodium from food and drink, milligrams. Recall day 1. | 0 to 20006; mean 3,065, median 2,770 | 1,150 | DR1TSODI | [DR1TOT_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DR1TOT_L.htm) |
| `sodium_mg_day2` | Quantitative | Sodium from food and drink, milligrams. Recall day 2. | 5 to 17505; mean 3,124, median 2,876 | 1,643 | DR2TSODI | [DR2TOT_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DR2TOT_L.htm) |
| `caffeine_mg_day1` | Quantitative | Caffeine, milligrams. Recall day 1. | 0 to 2460; mean 153.8, median 112 | 1,150 | DR1TCAFF | [DR1TOT_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DR1TOT_L.htm) |
| `caffeine_mg_day2` | Quantitative | Caffeine, milligrams. Recall day 2. | 0 to 1466; mean 151.2, median 111 | 1,643 | DR2TCAFF | [DR2TOT_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DR2TOT_L.htm) |
| `water_g_day1` | Quantitative | Plain water drunk, grams (1,000 g is about 1 liter). Recall day 1. | 0 to 26880; mean 1,288, median 1,014 | 1,150 | DR1_320Z | [DR1TOT_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DR1TOT_L.htm) |
| `water_g_day2` | Quantitative | Plain water drunk, grams (1,000 g is about 1 liter). Recall day 2. | 0 to 44160; mean 1,240, median 1,014 | 1,643 | DR2_320Z | [DR2TOT_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DR2TOT_L.htm) |
| `sleep_weekday` | Quantitative | Usual hours of sleep on weekdays or workdays. 2 means less than 3, and 14 means 14 or more. | 2 to 14; mean 7.696, median 8 | 57 | SLD012 | [SLQ_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/SLQ_L.htm) |
| `sleep_weekend` | Quantitative | Usual hours of sleep on weekends or days off. 2 means less than 3, and 14 means 14 or more. | 2 to 14; mean 8.245, median 8 | 61 | SLD013 | [SLQ_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/SLQ_L.htm) |
| `moderate_activity` | Quantitative | Moderate leisure-time activity, minutes per week (calculated) | 0 to 6300; mean 221.2, median 120 | 40 | PAD790Q, PAD790U, PAD800 | [PAQ_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/PAQ_L.htm) |
| `vigorous_activity` | Quantitative | Vigorous leisure-time activity, minutes per week (calculated) | 0 to 6720; mean 70.32, median 0 | 36 | PAD810Q, PAD810U, PAD820 | [PAQ_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/PAQ_L.htm) |
| `sitting_minutes` | Quantitative | Minutes spent sitting on a typical day | 0 to 1380; mean 364.5, median 300 | 42 | PAD680 | [PAQ_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/PAQ_L.htm) |
| `diabetes` | Categorical | Ever told by a health professional that they have diabetes | No (4,732), Yes (822), Borderline (210) | 0 | DIQ010 | [DIQ_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DIQ_L.htm) |
| `told_high_bp` | Categorical | Ever told by a health professional that they have high blood pressure | No (3,572), Yes (2,188) | 4 | BPQ020 | [BPQ_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BPQ_L.htm) |
| `told_high_cholesterol` | Categorical | Ever told by a health professional that their cholesterol was high | No (3,316), Yes (2,416) | 32 | BPQ080 | [BPQ_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BPQ_L.htm) |
| `health_insurance` | Categorical | Covered by health insurance | Yes (5,288), No (469) | 7 | HIQ011 | [HIQ_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/HIQ_L.htm) |
| `oral_health` | Categorical (ordinal) | Person's own rating of their teeth and gums | Good (1,903), Very good (1,428), Fair (1,021), Excellent (730), Poor (674) | 8 | OHQ845 | [OHQ_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/OHQ_L.htm) |
| `prescriptions` | Quantitative | Prescription medicines taken in the past 30 days. 5 means 5 or more. | 0 to 5; mean 2.269, median 2 | 11 | RXQ033, RXQ050 | [RXQ_RX_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/RXQ_RX_L.htm) |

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
- **Diet is one day at a time.** Each person recalled what they ate on two separate days. One day is not a person's usual diet.
- **Self-reported answers.** People may forget or round. Reported minutes of activity include some very large values.

## Sources

- Demographics (DEMO_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DEMO_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DEMO_L.xpt)
- Body measures (BMX_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BMX_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BMX_L.xpt)
- Blood pressure and pulse (BPXO_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BPXO_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BPXO_L.xpt)
- Diet recall, day 1 (DR1TOT_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DR1TOT_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DR1TOT_L.xpt)
- Diet recall, day 2 (DR2TOT_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DR2TOT_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DR2TOT_L.xpt)
- Sleep (SLQ_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/SLQ_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/SLQ_L.xpt)
- Physical activity (PAQ_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/PAQ_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/PAQ_L.xpt)
- Diabetes (DIQ_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DIQ_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DIQ_L.xpt)
- Blood pressure and cholesterol history (BPQ_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BPQ_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BPQ_L.xpt)
- Health insurance (HIQ_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/HIQ_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/HIQ_L.xpt)
- Oral health (OHQ_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/OHQ_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/OHQ_L.xpt)
- Prescription medicines (RXQ_RX_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/RXQ_RX_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/RXQ_RX_L.xpt)
- [NHANES home page](https://www.cdc.gov/nchs/nhanes/)

Suggested citation: Centers for Disease Control and Prevention, National Center for Health Statistics. National Health and Nutrition Examination Survey Data, 2021-2023. Hyattsville, MD: U.S. Department of Health and Human Services. Downloaded 2026-12-30 from https://wwwn.cdc.gov/nchs/nhanes/.
