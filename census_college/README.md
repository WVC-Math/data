# A Random Sample of 5,000 People with Some College Education 
    From 2024 ACS PUMS, last refreshed in Fall 2026

## Overview
The three CSV files hold a random sample of 5,000 people with some college education or more, taken from the American Community Survey (ACS) Public Use Microdata Sample (PUMS), with each person's field of degree, a science and engineering flag, and the household they live in.

PUMS is published by the US Census Bureau every year and covers roughly 1% of the US population, including people in group quarters such as dorms and nursing homes. The notebook census_pums_college_sample.ipynb downloads the 1-year files from the Census Bureau's download site (no API key needed), keeps people at or above the chosen education level, draws the sample, attaches household information, and writes the CSVs. The data year is recorded in the pums_vintage column and in the file names.

Field of degree exists only for people with a bachelor's degree or higher, so people whose highest education is some college or an associate's degree have blank field columns. The newest 1-year PUMS confirmed is 2024; the notebook falls back to earlier years if a file is missing.

## The files
The person and household files can be used alone, and the joined file combines them.  The three CSV files are in  [`data/`](data/). 

| File | One row is | Columns |
| --- | --- | --- |
| pums_college_persons_sample_<year>.csv | One sampled person (5,000 rows) | serialno, person_number, residence_type, state_fips, state_name, sex, race, hispanic_origin, education, field_of_degree_code, field_of_degree, second_field_of_degree_code, second_field_of_degree, science_engineering_field, science_engineering_related_field, employment_status, age, hours_worked_per_week, wages_usd, personal_income_usd, person_weight, pums_vintage |
| pums_college_households_sample_<year>.csv | One household containing at least one sampled person | serialno, household_size, household_income_usd, housing_tenure, pums_vintage |
| pums_college_persons_households_joined_<year>.csv | One sampled person, with the household columns attached (5,000 rows) | All person columns, then household_size, household_income_usd, housing_tenure |

The household file has fewer than 5,000 rows when two sampled people share a household, which is rare. Household values repeat on every person row from the same household in the joined file. To analyze household data, either use the pums_college_households_sample_<year>.csv file or filter for unique households in the pums_college_persons_households_joined_<year>.csv file.
### How the sample was drawn
People count as having some college education if their highest education (SCHL) is one of seven levels: Some college, less than 1 year (code 18); 1 or more years of college credit, no degree (19); Associate's degree (20); Bachelor's degree (21); Master's degree (22); Professional degree beyond a bachelor's (23); or Doctorate degree (24). Settings at the top of the notebook change this: MIN_SCHOOLING (for example 21 for bachelor's and above), MIN_AGE, and REQUIRE_FIELD_OF_DEGREE, which keeps only people who have a field of degree.

From everyone who qualifies in the national 1-year PUMS person file, the notebook draws 5,000 person records with equal probability and without replacement, using a fixed random seed (2026) so the same people come back on every run. Change RANDOM_SEED for a different sample.

Each person carries a weight, person_weight (PWGTP), that counts how many people in the population that record stands for. The 5,000 are drawn without regard to those weights, so unweighted averages describe the 5,000 people in the file. Weighted estimates describe college-educated people only, not the whole population.
## Data dictionary

The Census records field of degree only for people with a bachelor's degree or higher. For everyone else the four columns below are blank, and the dictionary marks them "N/A (less than bachelor's degree)".

| Column | PUMS variable | What it holds | Values |
| --- | --- | --- | --- |
| field_of_degree_code | FOD1P | Recoded field of degree, first entry | 4-character code, from 1100 (General Agriculture) to 6403 (United States History) |
| field_of_degree | FOD1P | Name for that code | For example, "Computer And Information Systems" |
| second_field_of_degree_code | FOD2P | Recoded field of degree, second entry, for people with a second major | Same codes as the first entry; blank for most people |
| second_field_of_degree | FOD2P | Name for that code | Same names |
| science_engineering_field | SCIENGP | Field of degree science and engineering flag, National Science Foundation (NSF) definition | Yes (1); No (2); blank if less than a bachelor's degree |
| science_engineering_related_field | SCIENGRLP | Field of degree science and engineering related flag, NSF definition | Yes (1); No (2); blank if less than a bachelor's degree |

[Under the National Center for Science and Engineering (NCSES) Taxonomy of Disciplines (TOD)](https://ncses.nsf.gov/pubs/nsb202332/introduction#revisions-to-classification-of-ipeds-degree-data-under-the-ncses-taxonomy-of-disciplines):

**Science and engineering (S&E) degree fields:** include agricultural sciences and natural resources; biological and biomedical sciences; computer and information sciences; engineering; geosciences, atmospheric sciences, and ocean sciences; mathematics and statistics; multidisciplinary and interdisciplinary sciences; physical sciences; psychology; and social sciences.  At the doctoral level only, health sciences are also included in S&E fields of study.

**Science and engineering (S&E)-related degree fields:** include health professions and related programs; homeland security and fire protection; science and mathematics teacher education; technology and technical fields; and other science and engineering related fields. 

The notebook reads the names from the Census data dictionary CSV each time it runs. If that file cannot be reached, it prints a note and leaves the name columns blank; the codes are always kept, and the names can be added later from the dictionary.
### Joining persons to households
The shared key is serialno, a 13-character text code that identifies a housing unit (it contains HU, for example 2024HU0000001) or a group quarters facility (it contains GQ). Several people in the same household share one serialno, and person_number (SPORDER) numbers them within it, so serialno plus person_number is unique for each person.

The join is many-to-one and keeps all 5,000 people. People who live in group quarters (dorms, nursing homes and similar) have no household record of their own, so their household_size, household_income_usd and housing_tenure are blank, and residence_type shows Group quarters. Keep serialno as text.
### Numeric person and household variables
All are quantitative. Blank cells mean not applicable (for example, wages for a child), not zero.
| Column | PUMS variable | What it measures | Unit | Values and rules |
| --- | --- | --- | --- | --- |
| age | AGEP | Age at the survey | Years | 0 means under 1 year; 1 to 99; top-coded at 99 |
| hours_worked_per_week | WKHP | Usual hours worked per week in the past 12 months | Hours | 1 to 98; 99 means 99 or more; blank for people under 16 or who did not work in the past 12 months |
| wages_usd | WAGP | Wages or salary income in the past 12 months | US dollars | 0 means none; top-coded at $999,999; blank for people under 15 |
| personal_income_usd | PINCP | Total personal income in the past 12 months, including losses | US dollars | Negative values are losses; 0 means none; blank for people under 15 |
| person_weight | PWGTP | Number of people in the population this record stands for | People | Integer from 1 to 9999 |
| household_size | NP | Number of people in the household | People | 1 to 20; blank for people in group quarters |
| household_income_usd | HINCP | Household income in the past 12 months | US dollars | 0 means none; negative values are losses (a loss of $59,999 or more is coded -59999); blank for people in group quarters |
### Categorical variables
| Column | PUMS variable | Values |
| --- | --- | --- |
| state_fips, state_name | STATE | 2-digit state code on 2020 Census definitions (01 Alabama through 56 Wyoming, plus 11 District of Columbia and 72 Puerto Rico), and the state name |
| sex | SEX | Male (1); Female (2) |
| race | RAC1P | White alone; Black or African American alone; American Indian alone; Alaska Native alone; American Indian and Alaska Native tribes specified, or not specified and no other races; Asian alone; Native Hawaiian and Other Pacific Islander alone; Some other race alone; Two or More Races (codes 1 to 9) |
| hispanic_origin | HISP | Hispanic or Latino; Not Hispanic or Latino. Code 01 is Not Spanish/Hispanic/Latino; codes 02 to 24 are specific origins, from Mexican to All Other Spanish/Hispanic/Latino |
| education | SCHL | Some college, less than 1 year; 1 or more years of college credit, no degree; Associate's degree; Bachelor's degree; Master's degree; Professional degree beyond a bachelor's; Doctorate degree (codes 18 to 24) |
| field_of_degree, second_field_of_degree | FOD1P, FOD2P | Names of the first and the second fields of degree; see Field of degree |
| science_engineering_field, science_engineering_related_field | SCIENGP, SCIENGRLP | Yes; No; blank if less than a bachelor's degree |
| employment_status | ESR | Civilian employed, at work; Civilian employed, with a job but not at work; Unemployed; Armed forces, at work; Armed forces, with a job but not at work; Not in labor force; people under 16 are blank |
| residence_type | from SERIALNO | Housing unit or Group quarters |
| housing_tenure | TEN | Owned with mortgage or loan (includes home equity loans); Owned free and clear; Rented; Occupied without payment of rent; blank for people in group quarters |
## Notes

- **Income is** **restated** **to 2024 dollars.** Compare values from different years only after adjusting them to a common year.  Dollar amounts are multiplied by the Census factor ADJINC divided by 1,000,000 (1.015250 for 2024), which restates them in 2024 dollars. This is already done for the data set, so do not apply it again.

- **Top-coding hides extremes.** To protect privacy, the Census replaces the highest values of some variables with an average of the top-coded records, using thresholds set separately for each state. Wages stop at $999,999 and age at 99.

- **Losses are negative.** personal_income_usd and household_income_usd can be negative.

- **Field of degree covers only part of the sample.** People with some college or an associate's degree have blank field columns, so counts and shares by field describe only the bachelor's-and-above part of the 5,000. Use REQUIRE_FIELD_OF_DEGREE to sample only that group.

- **Weights matter.** The 5,000 people are drawn without regard to person_weight, so unweighted means describe the sample, not the college-educated population.  For further detail on weights please see PUMS handbook, [chapter 5](https://www.census.gov/content/dam/Census/library/publications/2020/acs/acs_pums_handbook_2020_ch05.pdf) and [chapter 4](https://www.census.gov/content/dam/Census/library/publications/2021/acs/acs_pums_handbook_2021_ch04.pdf)

- **Blank is not zero.** Blank means not applicable (a child's wages, a degree that was not completed) or, for household columns, a person in group quarters.

- **Small groups are tiny.** In 5,000 people, a single field of degree, or a group such as Alaska Natives, may have only a handful of rows.
## CODAP
[Open the data file in CODAP](https://codap.concord.org/app/?di=https://wvc-math.github.io/data/census_college/codap/index.html)
## Source URLs
Data the notebook downloads (the national 2024 1-year person and housing files csv_pus.zip and csv_hus.zip):

- Download folder: [https://www2.census.gov/programs-surveys/acs/data/pums/2024/1-Year/](https://www2.census.gov/programs-surveys/acs/data/pums/2024/1-Year/)

- Person file: [https://www2.census.gov/programs-surveys/acs/data/pums/2024/1-Year/csv_pus.zip](https://www2.census.gov/programs-surveys/acs/data/pums/2024/1-Year/csv_pus.zip)

- Housing file: [https://www2.census.gov/programs-surveys/acs/data/pums/2024/1-Year/csv_hus.zip](https://www2.census.gov/programs-surveys/acs/data/pums/2024/1-Year/csv_hus.zip)

Data dictionary used for the field-of-degree names (the notebook reads this CSV each run; its layout, VAL,<variable>,<type>,<length>,"<min>","<max>","<label>", was confirmed from its first rows):

- 2024 PUMS data dictionary, CSV version: [https://www2.census.gov/programs-surveys/acs/tech_docs/pums/data_dict/PUMS_Data_Dictionary_2024.csv](https://www2.census.gov/programs-surveys/acs/tech_docs/pums/data_dict/PUMS_Data_Dictionary_2024.csv)

Sources for this dictionary:

- 2024 PUMS data dictionary, PDF (source for FOD1P, FOD2P, SCIENGP, SCIENGRLP and HISP): [https://www2.census.gov/programs-surveys/acs/tech_docs/pums/data_dict/PUMS_Data_Dictionary_2024.pdf](https://www2.census.gov/programs-surveys/acs/tech_docs/pums/data_dict/PUMS_Data_Dictionary_2024.pdf)

- 2024 PUMS data dictionary, text version: [https://www2.census.gov/programs-surveys/acs/tech_docs/pums/data_dict/PUMS_Data_Dictionary_2024.txt](https://www2.census.gov/programs-surveys/acs/tech_docs/pums/data_dict/PUMS_Data_Dictionary_2024.txt)

- PUMS documentation page: [https://www.census.gov/programs-surveys/acs/microdata/documentation.html](https://www.census.gov/programs-surveys/acs/microdata/documentation.html)

- 2024 PUMS user guide: [https://www2.census.gov/programs-surveys/acs/tech_docs/pums/2024ACS_PUMS_User_Guide.pdf](https://www2.census.gov/programs-surveys/acs/tech_docs/pums/2024ACS_PUMS_User_Guide.pdf)

- Race codes (RAC1P), 2024: [https://api.census.gov/data/2024/acs/acs1/pums/variables/RAC1P.json](https://api.census.gov/data/2024/acs/acs1/pums/variables/RAC1P.json)

- Personal income (PINCP) variable page, 2019 (the 2024 page could not be opened, so its limits may differ): [https://api.census.gov/data/2019/acs/acs1/pums/variables/PINCP.json](https://api.census.gov/data/2019/acs/acs1/pums/variables/PINCP.json)

- 2024 PUMS dataset description: [https://catalog.data.gov/dataset/2024-american-community-survey-1-year-estimates-public-use-microdata-sample](https://catalog.data.gov/dataset/2024-american-community-survey-1-year-estimates-public-use-microdata-sample)

- 2024 PUMS release announcement: [https://content.govdelivery.com/accounts/USCENSUS/bulletins/3fdcb20](https://content.govdelivery.com/accounts/USCENSUS/bulletins/3fdcb20)

- 2025 ACS release schedule (the 2025 1-year PUMS date is listed as to be determined): [https://www.census.gov/programs-surveys/acs/news/data-releases/2025/release-schedule.html](https://www.census.gov/programs-surveys/acs/news/data-releases/2025/release-schedule.html)

- 2021 PUMS access page (source of the download folder pattern): [https://www.census.gov/programs-surveys/acs/microdata/access.2021.html](https://www.census.gov/programs-surveys/acs/microdata/access.2021.html)

Update is attempted every fall on the 15th of October, November, December, and January looking for possible new data release by the Census Bureau.
