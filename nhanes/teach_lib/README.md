# NHANES teaching materials

An instructor's guide, a slide deck and two sample lessons to get you started with the [NHANES data](../README.md). Each lesson is planned for a 60-minute class and comes as a Jupyter notebook and a CODAP document. **New here? Start with the instructor's guide.**

## Files in this folder

| File | What it is | Open |
| --- | --- | --- |
| [nhanesInstructorsGuide.docx](nhanesInstructorsGuide.docx) | Instructor's guide: the data set, data dictionary, cautions, two timed lesson plans with answers, TI-83 and TI-84 steps, and more classroom activities | Word |
| [NHANES_Statistics_Lessons.pptx](NHANES_Statistics_Lessons.pptx) | Slide deck: introduction to the data set, then both lessons in Jupyter, CODAP, StatCrunch and on a TI-83 or TI-84 | PowerPoint |
| [nhanesNormalDistributionLesson.ipynb](nhanesNormalDistributionLesson.ipynb) | Lesson 1, Jupyter notebook: shape and center, checking a normal model, z-scores, areas and percentiles for women's heights, and why the model fails for BMI | [Open in Colab](https://colab.research.google.com/github/WVC-Math/data/blob/main/nhanes/teach_lib/nhanesNormalDistributionLesson.ipynb) |
| [nhanesNormalDistributionLesson.codap](nhanesNormalDistributionLesson.codap) | Lesson 1, CODAP document: the same lesson with graphs, sliders and calculators | [Open in CODAP](https://codap.concord.org/app/?url=https://raw.githubusercontent.com/WVC-Math/data/main/nhanes/teach_lib/nhanesNormalDistributionLesson.codap) |
| [nhanes1meanInferenceLesson.ipynb](nhanes1meanInferenceLesson.ipynb) | Lesson 2, Jupyter notebook: a random sample, a 95% confidence interval and a one-sample t-test for mean systolic blood pressure | [Open in Colab](https://colab.research.google.com/github/WVC-Math/data/blob/main/nhanes/teach_lib/nhanes1meanInferenceLesson.ipynb) |
| [nhanes1meanInferenceLesson.codap](nhanes1meanInferenceLesson.codap) | Lesson 2, CODAP document: the same lesson with 100 intervals to compare | [Open in CODAP](https://codap.concord.org/app/?url=https://raw.githubusercontent.com/WVC-Math/data/main/nhanes/teach_lib/nhanes1meanInferenceLesson.codap) |

## Before you teach

- **In Colab,** ask students to choose **Edit > Notebook Settings** and uncheck the box before "Omit code cell output when saving this notebook" **to save students' work**, and **File > Save a copy in Drive** before they start, so their answers are saved.
- **"Your Turn" cells have blanks.** A code cell in the inference for one mean Jupyter Notebook gives an error until the student types a number. This is intentional.
- **The CODAP documents hold their own copy of the data.** The notebooks read it from [`data/`](../data/).
- **Results match across tools for the class examples.** In the "Your Turn" section of the inference for one mean lesson, the same student number gives a different sample in CODAP than in the notebook.
- **All materials use the 2023 files,** so the answers stay the same when a newer survey cycle is added.
- **The instructor's guide includes answers,** and this folder is public.

The "Open" links work once these files are in `nhanes/teach_lib/` on the `main` branch.
