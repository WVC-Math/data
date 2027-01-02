# Welcome to a real-world data repository
This is a periodically refreshed repository of data sets, for teaching introductory statistics courses.

License: CC-BY-SA-4.0

The repo includes an `index.html` file (so it can render a web page), two GitHub Actions workflows (to update the data files), and a CSS stylesheet dependency.

Each data set contains the following branches:
- codap: contains the index.html page used in the plugin for accessing the data from CODAP (Common Online Data Analysis Platform: https://codap.concord.org/).  The URL link for the CODAP plug in is on the Readme page in the branch for each data set.
- data: csv files
- teach_lib: resourses for instructors to use the data set
    - Instructors' guide with data dictionary and suggested classroom activities
    - Slide deck introducing the data set and sample lessons for Jupyter Notebook, CODAP, and graphing calculator
    - Sample Juypter Notebooks in Python and R for both summary and inferential statistics lessons.
    - CODAP documents for both summary and inferential statistics concepts.
    - Instructions for StatCrunch and graphing calculators.

## Data sets
Each data set below are in CSV form and comes with an instructor's guide, sample lessons in both summary and inferential statistics, in Jupyter Notebooks using Python, CODAP (Common Online Data Analysis Platform) documents, CODAP plugin, a slide deck, and instructions for use in StatCrunch and graphing calculators.
- [American Community Survey Individuals with Some College Education](census_college/): 3 data files about 5000 records each: individual, household, and combined individual and household information. This is a random sample of 5000 individual, along with their household information. Refresh attempted every fall starting on October 15 for new data release by the US Census Bureau.
- [College Scorecard](college_scorecard/)  CSV data files about U.S. colleges: graduation rates, enrollment, tuition, admission rates, Pell Grants, earnings and debt. The data come from the U.S. Department of Education's [College Scorecard](https://collegescorecard.ed.gov/data/) and are updated every summer.
- [Netflix Top 10](netflix-top10/): Netflix's official global weekly Top 10, refreshed every Wednesday.
- [National Health and Nutrition Examination Survey (NHANES)](nhanes/): Released by CDC's Center for Health Statistics.  Contains over five thousand records.  Multiple data files that cover different aspects of the subject, such as demographics, body measurements, and diet. Update is attempted on Dec. 15 every year as new data seem to be released in fall in the past.
