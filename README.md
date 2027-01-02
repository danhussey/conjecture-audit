# What holds up when we test AI-generated scientific hypotheses?

These four studies examine five questions from [Claude Conjectures](https://conjectures.claude.com/). They compare model predictions with existing data and ask which explanations the evidence can support.

[Read the studies](https://danhussey.github.io/conjecture-audit/) · [Check the summary tables in Colab](https://colab.research.google.com/github/danhussey/conjecture-audit/blob/main/notebooks/reproduce_all_audits.ipynb)

### [Can MRI detect the electrical activity of a sleeping brain?](https://danhussey.github.io/conjecture-audit/#233)

The signal moved in the predicted direction in all 15 people. Its physical source remains uncertain. Each person contributed repeated scans. Positive estimates can still be uncertain. [#233 notebook](https://colab.research.google.com/github/danhussey/conjecture-audit/blob/main/notebooks/audit_233_mri.ipynb)

### [Can protein models tell which parts of a protein fit together?](https://danhussey.github.io/conjecture-audit/#188-45)

Four models recognised repeating patterns. The scores gave no reliable answer about which parts actually pair up. The physical question remains open. The same six designs contributed to eight comparisons. [#188 + #45 notebook](https://colab.research.google.com/github/danhussey/conjecture-audit/blob/main/notebooks/audit_188_45_protein_ml.ipynb)

### [How much can a sequencing method change our picture of gut viruses?](https://danhussey.github.io/conjecture-audit/#255)

Two platforms detected 53 versus 3 reference genomes from the same virus group in one stool sample. For a comparison group, the order reversed. A single virus can match several references. [#255 notebook](https://colab.research.google.com/github/danhussey/conjecture-audit/blob/main/notebooks/audit_255_gubaphage.ipynb)

### [Why does DNA become harder to read near bacterial immune targets?](https://danhussey.github.io/conjecture-audit/#98)

In two bacterial species, sequencing errors clustered near sites recognised by a bacterial defence system. The cause remains unknown. One candidate site read normally. Leaving it out makes the difference look larger. [#98 notebook](https://colab.research.google.com/github/danhussey/conjecture-audit/blob/main/notebooks/audit_98_crispr.ipynb)

## Corrections · 2 January 2027

- **Sleep imaging.** A regional comparison in ten recordings could not settle the proposed electrical explanation. A later analysis of 127 scans in 15 people found an association in the predicted direction. Its source remains unclear.
- **Protein pairing.** We withdraw the earlier refutation. Model confidence provides no direct measurement of physical pairing.
- **Gut viruses.** All three Nanopore reference matches were also found among the 53 PacBio matches. The difference of 50 counts reference identifiers. Several identifiers could represent the same virus.
- **Bacterial immunity.** Across all six candidate sites, 303 of 1,418 readings matched exactly (21.37%). The earlier 6.40% described five sites (74 of 1,157). Both sequencing studies leave the proposed chemical mechanisms unresolved.

Earlier illustrations and [the original technical record](https://github.com/danhussey/conjecture-audit/tree/10f6eb7cd21b871c9a0de95c3df223a4da7514d7) are retained for comparison. The revised text supersedes earlier conclusions.

## What you can reproduce

Run `python3 reproduce.py` with Python 3 to check 111 assertions from the [archived tables](reproduce/data). Use `python3 reproduce.py --help` for individual studies. The [notebooks](notebooks) provide interactive versions. The public sleep checks cover the earlier regional analysis and awake comparison. The 127-scan result is reported separately and cannot be reproduced from this package. The summary checks do not regenerate raw data or rerun prediction models.

## How the site works

The briefs and chart data live in [audits.json](data/audits.json). After editing, run `python3 scripts/sync_data_js.py` and `python3 scripts/ci_check.py`. Open [index.html](index.html) locally to review the result. AI tools assisted with analysis, writing and review.

## License & Critique

- Text & figures: **CC-BY-4.0** · Repository code: **MIT**.
- Corrections, alternative physiological or biochemical interpretations, and additional public control datasets are welcome via [GitHub Issues](https://github.com/danhussey/conjecture-audit/issues).
