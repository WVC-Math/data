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
    - Sample Juypter Notebooks (tested in Google Colab) in Python for both summary and inferential statistics lessons.
    - CODAP documents for both summary and inferential statistics concepts.

## Data sets
- [Netflix Top 10](netflix-top10/): Netflix's official global weekly Top 10, refreshed every Wednesday by GitHub Actions, with a CODAP plugin.
