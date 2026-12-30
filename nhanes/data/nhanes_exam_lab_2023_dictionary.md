# Data dictionary: nhanes_exam_lab_2023.csv

**Contents:** core variables + exam and lab. One row is one U.S. adult aged 20 or older who took part in the NHANES physical exam. The file has 5,764 rows and 26 columns. It was built on 2026-12-30 from the 2021-2023 NHANES cycle.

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
| `pulse` | Quantitative | Pulse, beats per minute. Mean of up to 3 readings. | 34 to 129.3; mean 71.35, median 70.3 | 0 | BPXOPLS1 to BPXOPLS3 | [BPXO_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BPXO_L.htm) |
| `total_cholesterol` | Quantitative | Total cholesterol, mg/dL | 62 to 438; mean 188.3, median 185 | 514 | LBXTC | [TCHOL_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/TCHOL_L.htm) |
| `hdl_cholesterol` | Quantitative | HDL (good) cholesterol, mg/dL | 22 to 138; mean 54.51, median 52 | 514 | LBDHDD | [HDL_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/HDL_L.htm) |
| `triglycerides` | Quantitative | Triglycerides, mg/dL. Fasting group only. | 25 to 1745; mean 121.1, median 100 | 2,831 | LBXTLG | [TRIGLY_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/TRIGLY_L.htm) |
| `fasting_glucose` | Quantitative | Fasting blood glucose, mg/dL. Fasting group only. | 59 to 561; mean 109.9, median 101 | 2,709 | LBXGLU | [GLU_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/GLU_L.htm) |
| `hba1c` | Quantitative | Glycohemoglobin (HbA1c), percent. Reflects average blood sugar over about 3 months. | 3.2 to 17.1; mean 5.791, median 5.5 | 265 | LBXGH | [GHB_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/GHB_L.htm) |
| `white_blood_cells` | Quantitative | White blood cell count, 1,000 cells per microliter | 2.1 to 18.4; mean 6.891, median 6.6 | 265 | LBXWBCSI | [CBC_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/CBC_L.htm) |
| `red_blood_cells` | Quantitative | Red blood cell count, million cells per microliter | 2.44 to 7.08; mean 4.654, median 4.64 | 265 | LBXRBCSI | [CBC_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/CBC_L.htm) |
| `hemoglobin` | Quantitative | Hemoglobin, g/dL | 6.3 to 18.6; mean 13.91, median 14 | 265 | LBXHGB | [CBC_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/CBC_L.htm) |
| `platelets` | Quantitative | Platelet count, 1,000 cells per microliter | 46 to 787; mean 255.5, median 249 | 265 | LBXPLTSI | [CBC_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/CBC_L.htm) |
| `vitamin_d` | Quantitative | Vitamin D (25-hydroxyvitamin D2 + D3), nmol/L | 9.1 to 424; mean 82.12, median 77.4 | 419 | LBXVIDMS | [VID_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/VID_L.htm) |
| `blood_lead` | Quantitative | Lead in blood, micrograms per deciliter | 0.09 to 48.07; mean 0.9926, median 0.75 | 261 | LBXBPB | [PBCD_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/PBCD_L.htm) |
| `blood_cadmium` | Quantitative | Cadmium in blood, micrograms per liter | 0.046 to 8.379; mean 0.4235, median 0.269 | 261 | LBXBCD | [PBCD_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/PBCD_L.htm) |
| `blood_mercury` | Quantitative | Total mercury in blood, micrograms per liter | 0.12 to 42.49; mean 1.193, median 0.56 | 261 | LBXTHG | [PBCD_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/PBCD_L.htm) |
| `blood_selenium` | Quantitative | Selenium in blood, micrograms per liter | 86 to 867.7; mean 181, median 177.8 | 261 | LBXBSE | [PBCD_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/PBCD_L.htm) |
| `blood_manganese` | Quantitative | Manganese in blood, micrograms per liter | 2.48 to 63.17; mean 9.462, median 8.8 | 261 | LBXBMN | [PBCD_L](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/PBCD_L.htm) |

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
- **Fasting group.** Only some participants were asked to fast before a morning exam, so triglycerides and fasting glucose are blank for about half of the rows.
- **Very low lab values.** When a result is too low for the lab to measure, the CDC fills in a small fixed number. This can create a spike at the low end, most often for mercury.

## Sources

- Demographics (DEMO_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DEMO_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DEMO_L.xpt)
- Body measures (BMX_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BMX_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BMX_L.xpt)
- Blood pressure and pulse (BPXO_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BPXO_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/BPXO_L.xpt)
- Total cholesterol (TCHOL_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/TCHOL_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/TCHOL_L.xpt)
- HDL cholesterol (HDL_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/HDL_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/HDL_L.xpt)
- Triglycerides (TRIGLY_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/TRIGLY_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/TRIGLY_L.xpt)
- Fasting glucose (GLU_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/GLU_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/GLU_L.xpt)
- Glycohemoglobin (HbA1c) (GHB_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/GHB_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/GHB_L.xpt)
- Complete blood count (CBC_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/CBC_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/CBC_L.xpt)
- Vitamin D (VID_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/VID_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/VID_L.xpt)
- Lead, cadmium, mercury, selenium and manganese (PBCD_L): [codebook](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/PBCD_L.htm), [data file](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/PBCD_L.xpt)
- [NHANES home page](https://www.cdc.gov/nchs/nhanes/)

Suggested citation: Centers for Disease Control and Prevention, National Center for Health Statistics. National Health and Nutrition Examination Survey Data, 2021-2023. Hyattsville, MD: U.S. Department of Health and Human Services. Downloaded 2026-12-30 from https://wwwn.cdc.gov/nchs/nhanes/.
