# Conjecture Audit

**Live hub:** https://danhussey.github.io/conjecture-audit/

Anthropic's [*Claude Conjectures*](https://conjectures.claude.com/) is a public catalog of scientific hypotheses proposed by an AI model. This site tests four of those claims against raw public datasets (OpenNeuro, ENA, SRA), presented as preprint-style technical briefs with high-resolution figures (`3200 × 1800` PNG), verified statistics, explicit limits, and concrete wet-lab follow-ups.

## Published Audits

| Conjecture | Domain | Verdict | Key Finding | Direct Link |
| :--- | :--- | :--- | :--- | :--- |
| **`#233`** | Brain Imaging Physics (3 T MRI) | **Refuted** | Neuron-free ventricle fluid (CSF) tracked sleep slow waves better than cortical grey matter in 10 of 10 sleepers (`p = 0.002`); 3-echo fluid phase scaled linearly with echo time (`R² = 0.99`) but split 5 negative / 3 positive. | [Read `#233`](https://danhussey.github.io/conjecture-audit/#233) |
| **`#188` + `#45`** | Protein AI & Molecular Simulation | **Refuted** | Four models spot repeating proteins vs. scrambled controls (`AUROC 0.93–1.00`) but fail matched-vs-mismatch pairing (`0.00–0.67`); 140 ns simulation caught a starting-shape trap; `#45` interface score inverted to `0.00`. | [Read `#188 + #45`](https://danhussey.github.io/conjecture-audit/#188-45) |
| **`#255`** | Long-Read DNA Sequencing | **Confirmed** | Same human stool: PacBio HiFi detects 53 Gubaphage gut-virus genomes vs. 3 on Nanopore R10.4.1 (`17.7×`), while Nanopore beats HiFi `23` vs. `12` on controls; cytosine error is `24%` vs. `7%` outside GCA (`OR 4.52`) and vanishes on Illumina (`p = 0.59`). | [Read `#255`](https://danhussey.github.io/conjecture-audit/#255) |
| **`#98`** | CRISPR Biology | **Confirmed** | Type I-C Cascade (*A. aminovalerica*, 0 Illumina mutations) and Type II-C Cas9 (*F. columnare*, `p = 4.1 × 10⁻⁹`) both show Nanopore accuracy collapsing at the PAM landing tag with a `~4–6-letter` strand shift. | [Read `#98`](https://danhussey.github.io/conjecture-audit/#98) |

## Structure & Automated Checks

- `index.html` — static, zero-tracker, zero-CDN web reader (warm archival `#FAF8F4` paper + dark reading mode, local subset fonts, hover/tap term glossary tooltips, native `<dialog>` lightbox).
- `data/audits.json` & `data/audits.js` — structured brief data, glossary definitions, and verified metrics (keep in sync via `python3 scripts/sync_data_js.py`).
- `assets/cards/` & `assets/cards_hires/` — WebP display figures (`1600 × 900`) and downloadable high-res PNGs (`3200 × 1800`).
- `scripts/ci_check.py` — automated allowlist, asset-integrity, and hygiene verification run on every PR and push via `.github/workflows/pages.yml`.
- `.github/workflows/watch-catalog.yml` — weekly monitor checking `conjectures.claude.com` for version updates on audited conjectures.

## License & Critique

- Text & figures: **CC-BY-4.0** · Site code: **MIT**.
- Found a flaw, overlooked control, or better dataset? Please open a [GitHub Issue](https://github.com/danhussey/conjecture-audit/issues).
