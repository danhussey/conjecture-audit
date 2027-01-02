# What holds up when we test AI-generated scientific hypotheses?

These four studies examine five questions from [Claude Conjectures](https://conjectures.claude.com/). They compare model predictions with existing data and ask which explanations the evidence can support.

[Read the studies](https://danhussey.github.io/conjecture-audit/) · [Check the summary tables in Colab](https://colab.research.google.com/github/danhussey/conjecture-audit/blob/main/notebooks/reproduce_all_audits.ipynb)

### [Can MRI detect the electrical activity of a sleeping brain?](https://danhussey.github.io/conjecture-audit/#233)

Across 127 scans from 15 people, the signal moved in the predicted direction on average for each person. Blood flow, fluid movement and other factors could also explain the association. [#233 notebook](https://colab.research.google.com/github/danhussey/conjecture-audit/blob/main/notebooks/audit_233_mri.ipynb)

### [Can protein models tell which parts of a protein fit together?](https://danhussey.github.io/conjecture-audit/#188-45)

Four models recognised repeating patterns. In a separate test of six designs, two confidence scores disagreed about which pairs fit together. Physical binding remains unmeasured. [#188 + #45 notebook](https://colab.research.google.com/github/danhussey/conjecture-audit/blob/main/notebooks/audit_188_45_protein_ml.ipynb)

### [How much can a sequencing method change our picture of gut viruses?](https://danhussey.github.io/conjecture-audit/#255)

In one stool sample, PacBio detected 53 reference genomes from one virus group, including all three detected by Nanopore. The order reversed for a comparison group. Several reference matches can come from one virus. [#255 notebook](https://colab.research.google.com/github/danhussey/conjecture-audit/blob/main/notebooks/audit_255_gubaphage.ipynb)

### [Why does DNA become harder to read near bacterial immune targets?](https://danhussey.github.io/conjecture-audit/#98)

In one species, 21.37% of readings matched exactly across six candidate sites, compared with 86.15% at 105 comparison sites. Five of the six candidates accounted for the drop in accuracy. The cause remains open. [#98 notebook](https://colab.research.google.com/github/danhussey/conjecture-audit/blob/main/notebooks/audit_98_crispr.ipynb)

## What you can reproduce

Run `python3 reproduce.py` with Python 3 to check 111 assertions from the [archived tables](reproduce/data). Use `python3 reproduce.py --help` for individual studies. The [notebooks](notebooks) provide interactive versions. The public sleep checks cover the ten-recording regional analysis and awake comparison. The 127-scan analysis is an external summary whose de-identified inputs remain outside this public package. The summary checks do not regenerate raw data or rerun prediction models.

## How the site works

The briefs and chart data live in [audits.json](data/audits.json). After editing, run `python3 scripts/sync_data_js.py` and `python3 scripts/ci_check.py`. Open [index.html](index.html) locally to review the result. AI tools assisted with analysis, writing and review.

## License & Critique

- Author: **Daniel R. Hussey** · Research notes (not peer-reviewed).
- Text & figures: [**CC-BY-4.0**](LICENSE-CONTENT) · Repository code: [**MIT**](LICENSE).
- Share questions, alternative explanations and additional public data via [GitHub Issues](https://github.com/danhussey/conjecture-audit/issues).
