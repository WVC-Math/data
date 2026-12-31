# Instructor’s Guide for NHANES Health Data

Last updated December 2026, with data from the August 2021 to August 2023 survey cycle

The NHANES data set holds real body measurements and blood pressure readings for 5,764 U.S. adults. This guide has two 60-minute lessons for an introductory statistics course at a two-year college, a four-year college or in AP Statistics. Each lesson works in Jupyter or CODAP, with steps for StatCrunch in the slides and for a TI-83 or TI-84 here.

| **File** | **What it is** |
| --- | --- |
| `nhanesNormalDistributionLesson.ipynb` | Normal Distribution Lesson in Jupyter Notebook using Python |
| `nhanesNormalDistributionLesson.codap` | Normal Distribution Lesson for CODAP |
| `nhanes1meanInferenceLesson.ipynb` | Inference for One Mean Lesson in Jupyter Notebook using Python |
| `nhanes1meanInferenceLesson.codap` | Inference for One Mean Lesson for CODAP |
| `NHANES_Statistics_Lessons.pptx` | Slides: the data set (1 to 6), Lesson 1 (7 to 19), Lesson 2 (20 to 30), more questions (31) |

## About the data set
The National Health and Nutrition Examination Survey (NHANES) is run by the Centers for Disease Control and Prevention (CDC). It interviews people across the United States and gives them a physical exam, so height, weight and blood pressure are measured rather than self-reported.

- **Who is in it.** Adults aged 20 and older who took the exam, were not known to be pregnant, and have a value for every core variable.

- **Five files.** All five have the same 5,764 people, linked by `id`. Both lessons use the smallest file, `nhanes_adults_2023.csv`.

- **Where it lives.** The [nhanes folder](https://github.com/WVC-Math/data/tree/main/nhanes) of the GitHub repository WVC-Math/data.

- **How it refreshes.** A scheduled job checks on the CDC website every December 15.  A new survey cycle gets new files with its own year in the name. The 2023 files stay, so the answers in this guide keep working.

| **File** | **What it adds to the core variables** | **Rows with no blanks** |
| --- | --- | --- |
| [nhanes_adults_2023.csv](https://raw.githubusercontent.com/WVC-Math/data/main/nhanes/data/nhanes_adults_2023.csv) | Core variables only | 5,764 |
| [nhanes_demographics_2023.csv](https://raw.githubusercontent.com/WVC-Math/data/main/nhanes/data/nhanes_demographics_2023.csv) | Race and ethnicity, marital status, income ratio and more | 5,019 |
| [nhanes_body_measures_2023.csv](https://raw.githubusercontent.com/WVC-Math/data/main/nhanes/data/nhanes_body_measures_2023.csv) | Waist, hip and arm circumference, arm and leg length | 5,503 |
| [nhanes_exam_lab_2023.csv](https://raw.githubusercontent.com/WVC-Math/data/main/nhanes/data/nhanes_exam_lab_2023.csv) | Pulse, cholesterol, glucose, blood counts, vitamin D, metals | 2,918 |
| [nhanes_diet_questionnaire_2023.csv](https://raw.githubusercontent.com/WVC-Math/data/main/nhanes/data/nhanes_diet_questionnaire_2023.csv) | Two days of diet, sleep, activity, health history | 3,984 |

## Opening the data
Nothing needs to be installed.

| **Tool** | **How to open it** | **Notes** |
| --- | --- | --- |
| Google Colab | Open the lesson notebook with the link in the folder’s [README](https://github.com/WVC-Math/data/blob/main/nhanes/README.md#sample-lessons), then choose File > Save a copy in Drive | The first code cell loads the data. Students need a free Google account. |
| CODAP | Open the lesson document with the link in the [README](https://github.com/WVC-Math/data/blob/main/nhanes/README.md#sample-lessons), or go to [codap.concord.org/app](https://codap.concord.org/app/) and choose File > OpenCan also choose variables and filters to load the desired subset of data using: [https://codap.concord.org/app/?di=https://wvc-math.github.io/data/nhanes/codap/index.html](https://codap.concord.org/app/?di=https://wvc-math.github.io/data/nhanes/codap/index.html)  | The data are stored inside the document. No account is needed. |
| StatCrunch | Data > Load > From file > On the Web, then paste the CSV link | [Slides](https://github.com/WVC-Math/data/blob/main/nhanes/teach_lib/NHANES_Statistics_Lesson_slides.pdf) 15 to 17 and 27 to 28 show the steps. StatCrunch needs a subscription. |
| TI-83 or TI-84 | Enter summary statistics, or type in one of the small samples in this guide | The calculator cannot hold 5,764 rows. |

## Data dictionary: core variables

| **Column** | **Type** | **What it holds** | **Mean and median** |
| --- | --- | --- | --- |
| `id` | Identifier | Participant number; do not average it |  |
| `sex` | Categorical | Female (3,146) or Male (2,618), recorded as gender by the CDC |  |
| `age_group` | Categorical, ordered | 20-39 (1,444), 40-59 (1,666), 60+ (2,654) |  |
| `education` | Categorical, ordered | Four levels, from Less than high school to College graduate |  |
| `age` | Quantitative | Years; everyone 80 or older is recorded as 80 | 54.0 and 58 |
| `height_cm` | Quantitative | Standing height, centimeters | 167.0 and 166.6 |
| `weight_kg` | Quantitative | Weight, kilograms | 83.1 and 79.9 |
| `bmi` | Quantitative | Body mass index, kg/m² | 29.7 and 28.4 |
| `systolic_bp` | Quantitative | Systolic (top number) blood pressure, mm Hg; mean of up to 3 readings | 123.0 and 120.7 |
| `diastolic_bp` | Quantitative | Diastolic (bottom number) blood pressure, mm Hg; mean of up to 3 readings | 74.8 and 74.0 |

Each CSV has its own full dictionary in the [data folder](https://github.com/WVC-Math/data/tree/main/nhanes/data).

## Caution
- **These are not official U.S. estimates.** NHANES samples some groups at higher rates and supplies weights to correct for it. These files leave the weights out. Say “adults in this file”, not “Americans”.

- **It is not a simple random sample.** NHANES selects people in clusters. The lessons treat the file as the population and draw random samples from it, so the inference conditions are met.

- **Blank is not zero.** The core variables have no blanks. In the larger files, a blank means the value is missing.

- **Weight and BMI can be sensitive.** Keep discussion on the shape of the distribution. Don’t ask students to share or compare their own measurements.

- **The data are not for diagnosis,** but for statistical learning.

## Lesson 1: the normal distribution
**Lesson goals:** describe shape and center, decide if a normal model fits, find and interpret a z-score, use the model to find a proportion and a percentile, and explain what goes wrong on skewed data.

**Before this lesson:** histograms, mean, median, and standard deviation.

**Materials:** [`nhanesNormalDistributionLesson.ipynb`](https://colab.research.google.com/github/WVC-Math/data/blob/main/nhanes/teach_lib/Lesson1_Normal_Distribution.ipynb) or [`nhanesNormalDistributionLesson.codap`](https://codap.concord.org/app/?url=https://raw.githubusercontent.com/WVC-Math/data/main/nhanes/teach_lib/Lesson1_Normal_Distribution.codap), and [slides](https://github.com/WVC-Math/data/blob/main/nhanes/teach_lib/NHANES_Statistics_Lesson_slides.pdf) 7 to 19. Either tool covers the whole lesson.

| **Minutes** | **Activity** | **Notes** |
| --- | --- | --- |
| 0-5 | Get the data | Ask what one row describes, and for one categorical and one quantitative variable |
| 5-17 | Shape and center: women’s height and BMI | Have students predict which mean and median will be far apart before they look |
| 17-27 | Does a normal model fit? | Check the 68-95-99.7 rule against the data. In CODAP, students drag slider k |
| 27-35 | z-scores | Students change the height and explain the sign in words |
| 35-50 | Area under the normal curve; “Your Turn” with men’s heights | Students sketch and shade first, then compare with the graphs. If time is short, assign “Your Turn” as homework |
| 50-55 | When the model fails: BMI | The software gives an answer either way. Ask why that is a trap |
| 55-60 | Summary and exit ticket | “What should you check before using a normal model for blood pressure?” |

### Characteristics of a subset of data

| **Measure (3,146 women)** | **Height (cm)** | **BMI (kg/m²)** |
| --- | --- | --- |
| Mean | 160.80 | 30.14 |
| Median | 160.7 | 28.7 |
| Standard deviation | 7.05 | 7.73 |
| Shape | Roughly symmetric | Skewed right |


| **Women’s heights** | **Normal model** | **Data** |
| --- | --- | --- |
| Within 1, 2 and 3 SD | 68%, 95%, 99.7% | 68.0%, 95.7%, 99.7% |
| Shorter than 155 cm | 0.2053 | 0.2057 |
| Taller than 170 cm | 0.0960 | 0.0954 |
| Between 155 and 170 cm | 0.6987 | 0.6933 |
| 90th percentile | 169.8 cm | 169.9 cm |

### Key points to say aloud

- Look at the shape before you choose a model.

- The area under the curve is a proportion. A cumulative function gives the area to the left, so subtract from 1 for “taller than”.

- A z-score puts values from different groups on one scale.

- A normal model on skewed data goes wrong most in the tails. For BMI below 17, it predicts 4.5% and the data show 0.4%.

### On a TI-83 or TI-84

Use the mean 160.8 and SD 7.05. The distribution menu is `2nd` `VARS` (DISTR).

| **Question** | **Keystrokes** | **Answer** |
| --- | --- | --- |
| z-score for 170 cm | `(170-160.8)/7.05` | 1.30 |
| Shorter than 155 cm | `normalcdf(-1E99,155,160.8,7.05)` | 0.2053 |
| Taller than 170 cm | `normalcdf(170,1E99,160.8,7.05)` | 0.0960 |
| Between 155 and 170 cm | `normalcdf(155,170,160.8,7.05)` | 0.6987 |
| 90th percentile | `invNorm(.90,160.8,7.05)` | 169.8 |

**To practice with a list,** enter the heights of these 20 randomly chosen women in L1:

159.8, 155.5, 160.0, 160.9, 167.3, 165.3, 181.6, 147.9, 154.1, 164.6, 142.0, 158.9, 166.9, 157.4, 150.8, 170.4, 158.4, 162.0, 169.6, 159.5

`STAT` > CALC > 1-Var Stats gives a mean of 160.65, Sx = 8.69, minX = 142, Q1 = 156.45, Med = 159.9, Q3 = 166.1 and maxX = 181.6. Ask why these differ from the values for all 3,146 women.

### Notes

- Even a large data set is not necessarily normally distributed.  The BMI histogram has 3,146 values and is clearly skewed.

- A negative z-score means the value is below the mean.

- A useful model is close, may not be perfectly matched.

## Lesson 2: confidence interval and hypothesis test for one mean

**Lesson goals:** to tell a parameter from a statistic, check the conditions for a t procedure, build and interpret a confidence interval, carry out a one-sample t-test and interpret the result, and explain confidence level and Type I and Type II errors.

**Before this lesson:** the sampling distribution of sample means.

**Materials:** [`nhanes1meanInferenceLesson.ipynb`](https://colab.research.google.com/github/WVC-Math/data/blob/main/nhanes/teach_lib/nhanes1meanInferenceLesson.ipynb) or [`nhanes1meanInferenceLesson.codap`](https://codap.concord.org/app/?url=https://raw.githubusercontent.com/WVC-Math/data/main/nhanes/teach_lib/nhanes1meanInferenceLesson.codap), and [slides](https://github.com/WVC-Math/data/blob/main/nhanes/teach_lib/NHANES_Statistics_Lesson_slides.pdf) 20 to 30.

**The question:** is the mean systolic blood pressure of adults aged 60 and older different from 120 mm Hg? The 2,654 people in that age group are the population, so students can check their conclusions against the population parameter.

| **Minutes** | **Activity** | **Notes** |
| --- | --- | --- |
| 0-5 | Get the data | Skip the questions if students did Lesson 1 recently |
| 5-13 | Population and sample | Keep the population mean a secret until the end |
| 13-20 | Check the conditions | Ask for a reason, not only “yes” |
| 20-32 | Confidence interval | Students build it in steps: standard error, t*, margin of error |
| 32-40 | What does 95% confident mean? | 100 samples and 100 intervals. Count the red ones |
| 40-52 | Hypothesis test; “Your Turn” with ages 40 to 59 | Each student uses the last 3 digits of an ID as the seed. Collect decisions on the board |
| 52-55 | Reveal the truth | Compare the class’s decisions with the true mean |
| 55-60 | Summary and exit ticket | “A 95% interval is (118, 126). What happens in a test of μ = 120?” |

### What students should find: the class sample


| **Quantity (n = 40, seed 2026)** | **Value** |
| --- | --- |
| Sample mean and SD | 132.12 and 17.48 |
| Standard error | 2.763 |
| t* with 39 degrees of freedom | 2.023 |
| 95% confidence interval | (126.53, 137.71) |
| t statistic | 4.385 |
| P-value | 0.0001 (0.0000851) |
| Intervals that capture the mean, out of 100 | 95 |
| Population mean, ages 60+ | 129.10 |
| Population mean, ages 40 to 59 | 121.45 |

### What to expect from “Your Turn”

For ages 40 to 59 the true mean, 121.45, is very close to 120. In 1,000 simulated samples of 40, only 72 rejected μ = 120. **Expect almost everyone to fail to reject a false null hypothesis,** which is a Type II error. For ages 60 and older, 846 of 1,000 samples rejected it.

The same ID number gives a different sample in CODAP than in the notebook. For example, seed 123 gives a mean of 116.59 in the notebook and 118.67 in CODAP.

### Key points to say aloud

- 95% describes the method, not one finished interval.

- A small P-value means the sample would be surprising if the null hypothesis were true. It is not the probability that the null hypothesis is true.

- Failing to reject the null hypothesis is not proof.  A hypothesis test involves a random sample and uncertainty.

- A two-sided test at α = 0.05 and a 95% interval for a mean always agree when using the same sample.

### On a TI-83 or TI-84

1. Test: `STAT` > TESTS > 2:T-Test. Set Inpt to Stats. Enter μ₀ = 120, x̄ = 132.12, Sx = 17.48, n = 40 and choose ≠μ₀. Calculate gives t = 4.385 and p = 8.5E-5, which means 0.000085.

2. Interval: `STAT` > TESTS > 8:TInterval. Set Inpt to Stats, enter the same x̄, Sx and n, and set C-Level to .95. Calculate gives (126.53, 137.71).

**To start from data,** enter the class sample of 40 blood pressures in L1, and set Inpt to Data:

130.0, 151.3, 119.3, 145.7, 126.0, 129.0, 135.7, 152.7, 139.0, 103.7, 154.0, 129.3, 140.0, 132.3, 182.0, 118.7, 166.7, 122.3, 130.3, 151.0, 114.0, 137.0, 140.3, 126.7, 110.0, 116.7, 125.0, 95.0, 134.7, 130.0, 116.0, 115.3, 111.0, 140.3, 144.0, 142.7, 109.0, 124.0, 149.7, 144.3

### Common misconceptions

- “There is a 95% chance that the mean is in my interval.” The mean is fixed. The method works for about 95% of random samples.

- “P = 0.0001 means the difference is large.” It measures evidence, not size. The interval shows the size.

- “Fail to reject the null hypothesis indicates the population mean is 120.” The reveal shows that it isn’t.

## Answers to the lesson questions

Question numbers are the same in the Jupyter notebook and the CODAP document. This guide is in a public repository, so students may be able to find these answers.

### Lesson 1 Normal Distribution


| **Question** | **Answer** |
| --- | --- |
| Q1. Who or what does one row describe? | One adult aged 20 or older who took part in the NHANES exam. |
| Q2. Name one categorical variable and one quantitative variable. | Categorical: sex, age_group or education. Quantitative: age, height_cm, weight_kg, bmi, systolic_bp or diastolic_bp. (id is a label, not a measurement.) |
| Q3. Describe the shape of each histogram: symmetric, skewed left or skewed right? | Height is roughly symmetric with one peak. BMI is skewed right. |
| Q4. For which variable are the mean and median almost equal? Why? | Height: the mean is 160.8 cm and the median is 160.7 cm. In a symmetric distribution, the two sides balance around the middle. |
| Q5. For BMI, which is larger, the mean or the median? What pulls it that way? | The mean (30.14) is larger than the median (28.7). The long right tail of high values pulls the mean up. |
| Q6. Which measure of center better describes a typical woman's BMI? | The median, because the median is resistant to outliers or extreme values affect the median less. |
| Q7. Is a normal model reasonable for women's heights? Give two pieces of evidence. | Yes. The histogram is close to the bell curve, and 68.0%, 95.7% and 99.7% of heights are within 1, 2 and 3 SDs, very near the empirical rule. The nearly equal mean and median also support it. |
| Q8. What is the z-score for 170 cm? Say what it means in a sentence. | z = (170 − 160.8) / 7.05 = 1.30. A woman who is 170 cm tall is 1.30 standard deviations taller than the mean. |
| Q9. What is the z-score for 150 cm? What does the sign tell you? | z = (150 − 160.8) / 7.05 = −1.53. The negative sign means the height is below the mean. |
| Q10. According to the model, what percent of women are taller than 170 cm? | About 9.6%. The data gives 9.5%. |
| Q11. How close are the model and the data? Why don't they match exactly? | They agree to within about 1 percentage point. A model is a smooth simplification, and real heights are recorded to the nearest 0.1 cm and are only approximately normal. |
| Q12. Who is more unusual for their sex: a woman who is 175 cm tall or a man who is 188 cm tall? Use z-scores. | The woman. Her z-score is (175 − 160.8) / 7.05 = 2.01. The man's is (188 − 174.48) / 7.73 = 1.75. |
| Q13. Where does the model predict too many women, and where too few? Connect your answer to the shape of the BMI histogram. | Too many at the low end (4.5% predicted, 0.4% actual) and too few at the high end (0.5% predicted, 2.0% actual). BMI is skewed right: it has a short left tail and a long right tail, but the normal curve gives both tails the same length. |
| Exit ticket. A classmate uses a normal model to find the proportion of adults with systolic blood pressure above 160. What should they check first, and how? | The shape. They should draw a histogram and compare the mean with the median, or check the empirical rule. Systolic blood pressure is skewed right in this data, so the model could be wrong in the upper tail. |

**Your Turn, men’s heights:** mean 174.48 and SD 7.73. Taller than 180 cm: 0.2376. 25th percentile: 169.3 cm.

### Lesson 2 Inference for One Mean


| **Question** | **Answer** |
| --- | --- |
| Q1. Is x̄ a parameter or a statistic? What does it estimate? | A statistic. It estimates μ, the mean systolic blood pressure of everyone aged 60 and older in the file. |
| Q2. If a classmate drew a different sample, would they get the same x̄? Would μ change? | Their x̄ would almost surely be different. μ would stay the same, because the population does not change. |
| Q3. Are the three conditions met? Give a reason for each. | Yes. Random: the computer chose 40 people at random. Independent: 40 is less than 10% of 2,654. Normal or large: n = 40 is at least 30, so the sampling distribution of x̄ is approximately normal even if the data are somewhat skewed. |
| Q4. Interpret the interval in context. | We are 95% confident that the interval from 126.5 to 137.7 mm Hg contains the mean systolic blood pressure of all adults aged 60 and older in the file. |
| Q5. Is 120 inside the interval? What does that suggest? | No. 120 is below the whole interval, which suggests that the population mean is higher than 120. |
| Q6. Would a 99% interval be wider or narrower? Change 0.975 to 0.995 to check, then change it back. | Wider. More confidence needs a larger t*, so the margin of error grows. The 99% interval is (124.64, 139.60). |
| Q7. How many of the 100 intervals captured the true mean? Use this to explain what 95% confident means. | 95 of 100. The 95% describes the method: over many random samples, about 95% of the intervals built this way capture the true mean. It is not the probability that one finished interval is right. |
| Q8. What is your decision at α = 0.05? Compare the P-value with α. | The P-value is about 0.0001, which is less than 0.05, so we reject H₀. |
| Q9. Write a conclusion in context. | There is convincing evidence that the mean systolic blood pressure of adults aged 60 and older in the file is different from 120 mm Hg. The sample mean suggests that it is higher. |
| Q10. How does the test agree with the confidence interval? | The 95% interval does not contain 120, and the two-sided test at α = 0.05 rejects 120. For a mean, these two always agree. |
| Q11. State your decision and conclusion. If you did not reject H₀, does that prove the mean is 120? | Answers vary. For seed 123, P = 0.157, so we fail to reject H₀: there is not convincing evidence that the mean differs from 120. This does not prove that the mean is 120. Other values in the interval (111.8 to 121.4) are also plausible. |
| Q12. For adults aged 40 to 59, was your decision correct? If not, was it a Type I or a Type II error? | The true mean is 121.45, so H₀ (μ = 120) is false. Students who rejected H₀ were correct. Students who failed to reject it made a Type II error. The true mean is very close to 120, so a sample of 40 will often miss the difference. A Type I error is impossible here, because it means rejecting a true H₀. |
| Exit ticket. A 95% confidence interval for a mean is (118, 126). Without calculating, what happens in a two-sided test of H₀: μ = 120 at α = 0.05? Explain. | Fail to reject H₀, because 120 is inside the interval and is a plausible value for the mean. |
 
## More classroom activities

Results describe everyone in the file. For inference activities, have students draw their own random samples.

| **Topic** | **Question to ask** | **Variables and file** |
| --- | --- | --- |
| Regression, strong | How well does waist size predict BMI? (r = 0.90) | `waist_cm`, `bmi`; body measures file |
| Regression, moderate | How well does height predict weight? (r = 0.42) | `height_cm`, `weight_kg`; adults file |
| Two means | Do men and women differ in mean systolic blood pressure? (125.3 and 121.1) | `sex`, `systolic_bp`; adults file |
| Paired data | Did people report eating the same amount on two days? (4,121 people; means 1,970 and 2,004 kcal) | `calories_day1`, `calories_day2`; diet and questionnaire file |
| Two categorical variables | Is having been told you have high blood pressure related to age group? (Yes: 11%, 35% and 55%, youngest to oldest) | `age_group`, `told_high_bp`; diet and questionnaire file |
| Skewed data | Why is the mean triglyceride level (121) so far above the median (100)? | `triglycerides`; exam and lab file |
| Sampling and bias | NHANES samples some groups at higher rates. What goes wrong if we call our results “U.S. averages”? | Discussion |

## Using the data responsibly

- **Association is not causation.**

- **Do not try to identify anyone.** These are real people, and the CDC removed identifying details.

- **Preview the diet and questionnaire file** before class, since it includes health history.

## Sources

The numbers in this guide were computed from the 2023 files in the nhanes/data folder.

- Data files, dictionaries, build notebook and CDC source links: [WVC-Math/data, nhanes](https://github.com/WVC-Math/data/tree/main/nhanes)

- CDC: [NHANES home page](https://www.cdc.gov/nchs/nhanes/)

- CODAP, the Common Online Data Analysis Platform: [codap.concord.org](https://codap.concord.org/)

**Suggested citation:** Centers for Disease Control and Prevention, National Center for Health Statistics. National Health and Nutrition Examination Survey Data, August 2021 to August 2023. Hyattsville, MD: U.S. Department of Health and Human Services. Downloaded December 30, 2026 from https://wwwn.cdc.gov/nchs/nhanes/.
