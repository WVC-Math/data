# College Scorecard plugin for CODAP

**[Open the plugin in CODAP](https://codap.concord.org/app/?di=https://wvc-math.github.io/data/college_scorecard/codap/index.html)**

The plugin loads the [College Scorecard data](../data/) into [CODAP](https://codap.concord.org/). Students choose the colleges, the variables and the sample size, so nobody has to open a file with thousands of rows.

## How to use it

1. **Choose what one row is.** Pick one campus, or one college with its earnings and debt.
2. **Choose the types of colleges.** The class set has public and nonprofit colleges that mainly award bachelor's degrees. The other choice adds 2-year, certificate and for-profit colleges.
3. **Choose variables.** They are grouped into numbers, categories, and labels and ID numbers. The name is always included.
4. **Choose which ones.** Keep them all, or pick public or private, a region, or the degree mainly awarded. You can also leave out rows with a blank in any chosen variable.
5. **Choose a sample size and a seed,** or choose **Every one that fits**.
6. **Click Send to CODAP.** A table opens. Drag column names onto a graph as usual.

**New random sample** picks a new seed and refills the same table. Graphs of that table update, which shows how results vary from sample to sample. To keep the earlier sample, check **Put it in a new table** first. Choosing different variables always makes a new table.

## In class

- **Give each student a seed,** such as the last 3 digits of a student ID without zeros at the front. The same seed and choices always give the same colleges, so you can check their work.
- **To compare two groups,** keep `control` and `grad_rate`, choose a sample of 100, and drag both onto one graph.
- **Samples differ from the lesson notebooks.** The same seed picks different colleges here than in Python or R.
- **Students can save their work.** The CODAP document keeps the data and the choices made in the plugin.
- **CODAP drops zeros at the front of `college_id`.** Use it as a label only.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The plugin page |
| `plugin.js` | Loads the data and sends it to CODAP |
| `sampler.js` | Reads CSV files and draws random samples (same file as in `nhanes/codap` and `census_college/codap`) |
| `iframe-phone.js` | Connects to CODAP; made by the Concord Consortium ([license](iframe-phone-LICENSE.txt)) |

## Updates

The plugin reads the CSV files from `college_scorecard/data` on the `main` branch each time it opens. When the summer workflow adds a new year, a **Year of the data files** menu appears in the plugin. It finds the years in [scorecard_releases.json](../data/scorecard_releases.json), so please keep that file.

GitHub Pages must stay turned on for this repository.
