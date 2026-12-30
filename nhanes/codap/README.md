# NHANES plugin for CODAP

**[Open the plugin in CODAP](https://codap.concord.org/app/?di=https://wvc-math.github.io/data/nhanes/codap/index.html)**

The plugin loads the [NHANES data](../data/) into [CODAP](https://codap.concord.org/). Students choose the variables, the people and the sample size, so nobody has to open a file with thousands of rows.

## How to use it

1. **Choose variables.** They are grouped by file: core, demographics, body measures, exam and lab, diet and questionnaires. You can mix variables from different files, because the plugin matches people by `id`.
2. **Choose people.** Keep everyone, or pick a sex, an age group or both. You can also leave out people with a blank in any chosen variable.
3. **Choose a sample size and a seed,** or choose **Everyone who fits**.
4. **Click Send to CODAP.** A table opens. Drag column names onto a graph as usual.

**New random sample** picks a new seed and refills the same table. Graphs of that table update, which shows how results vary from sample to sample. To keep the earlier sample, check **Put it in a new table** first. Choosing different variables always makes a new table.

## In class

- **Give each student a seed,** such as the last 3 digits of a student ID without zeros at the front. The same seed and choices always give the same people, so you can check their work.
- **To work with the [CODAP document on inference for one mean](https://codap.concord.org/app/?url=https://raw.githubusercontent.com/WVC-Math/data/main/nhanes/teach_lib/nhanes1meanInferenceLesson.codap),** in [teach_lib](teach_lib), choose age group 60+ and a sample size of 40. The same seed picks different people here than in the Jupyter notebook or the CODAP document, so the answers differ from the key.
- **Students can save their work.** The CODAP document keeps the data and the choices made in the plugin.
- **Categories appear in alphabetical order on graphs.** Drag a category label along the axis to move it.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The plugin page |
| `plugin.js` | Loads the data and sends it to CODAP |
| `sampler.js` | Reads CSV files and draws random samples (same file as in `census_college/codap`) |
| `iframe-phone.js` | Connects to CODAP; made by the Concord Consortium ([license](iframe-phone-LICENSE.txt)) |

## Updates

The plugin reads the CSV files and data dictionaries from `nhanes/data` on the `main` branch each time it opens. When the yearly GitHub Action adds a new survey cycle, a **Survey cycle** menu appears in the plugin. It finds cycles from the *Direct links* list in the [main NHANES page](../README.md), so please keep that list.

GitHub Pages must stay turned on for this repository.
