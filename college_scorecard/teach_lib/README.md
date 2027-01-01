# College Scorecard teaching materials

Two sample lessons to get you started with the [College Scorecard data](../README.md). Each is a Jupyter notebook for Google Colab, and students need no coding experience.

## Files in this folder

| File | What it is | Open |
| --- | --- | --- |
| [lesson1_shape_and_spread.ipynb](lesson1_shape_and_spread.ipynb) | Shape and spread of a distribution: histograms, box plots, mean and SD or median and IQR, outliers, checking a normal model, and normal probabilities for graduation rates | [Open in Colab](https://colab.research.google.com/github/WVC-Math/data/blob/main/college_scorecard/teach_lib/lesson1_shape_and_spread.ipynb) |
| [lesson2_two_means.ipynb](lesson2_two_means.ipynb) | Comparing two means: random samples of private nonprofit and public colleges, a 95% confidence interval, a two-sample t test, and 1,000 repeated studies to show what "95% confident" means | [Open in Colab](https://colab.research.google.com/github/WVC-Math/data/blob/main/college_scorecard/teach_lib/lesson2_two_means.ipynb) |

## Before you teach

- **In Colab,** ask students to choose **File > Save a copy in Drive** before they start, so their answers are saved.
- **Nothing to download.** The notebooks read the data from [`data/`](../data/).
- **The lessons use the 2026 files,** so the answers stay the same when a new year is added. To use a newer year, change `data_year` in the *Load the data* cell.
- **In Lesson 2, everyone gets the same samples at first.** Students change `seed` near the end to draw their own.

The "Open" links work once these files are in `college_scorecard/teach_lib/` on the `main` branch.
