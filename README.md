# Conjecture Audit

**Live hub:** https://danhussey.github.io/conjecture-audit/

Independent, control-first empirical audits of public hypotheses from Anthropic's [*Claude Conjectures*](https://conjectures.claude.com/) catalogue — built strictly on open datasets (OpenNeuro, ENA, SRA) and presented in a clean bioRxiv-style brief format with high-resolution figures (`3200 × 1800` PNG), verified statistics, explicit scope limits, and concrete wet-lab follow-ups.

## Published Audits

| Conjecture | Domain | Verdict | Key Finding | Direct Link |
| :--- | :--- | :--- | :--- | :--- |
| **`#233`** | Neuroimaging Physics (3 T MRI) | **Refuted** | Neuron-free ventricle CSF beat cortical grey matter in 10/10 sleepers (`p = 0.002`); 3-echo fluid phase scaled linearly with TE (`R² = 0.992`) but split 5 negative / 3 positive. | [Read `#233`](https://danhussey.github.io/conjecture-audit/#233) |
| **`#188` + `#45`** | Protein ML & MD | **Refuted** | Four architectures spot repeats vs. scrambled (`0.93–1.00`) but fail causal pairing (`0.00–0.67`); 140 ns MD caught a starting-basin artifact; `#45` ipTM inverted to `0.00`. | [Read `#188 + #45`](https://danhussey.github.io/conjecture-audit/#188-45) |
| **`#255`** | Long-Read Metagenomics | **Confirmed** | Same human stool: PacBio HiFi detects 53 Gubaphage genomes vs. 3 on Nanopore R10.4.1 (`17.7×`), while Nanopore beats HiFi `23` vs. `12` on controls; CC pairs fail too; Illumina `p = 0.59`. | [Read `#255`](https://danhussey.github.io/conjecture-audit/#255) |
| **`#98`** | CRISPR Biology | **Confirmed** | Type I-C Cascade (*A. aminovalerica*, 0 Illumina SNPs) and Type II-C Cas9 (*F. columnare*, `p = 4.1 × 10⁻⁹`) both show PAM-gated Nanopore collapse and a `~6 nt` strand offset. | [Read `#98`](https://danhussey.github.io/conjecture-audit/#98) |

## Structure & Automated Checks

- `index.html` — static, zero-tracker, zero-CDN web reader (warm archival `#FAF8F4` paper + dark reading mode, local subset fonts, native `<dialog>` lightbox).
- `data/audits.json` & `data/audits.js` — structured brief data and verified metrics (keep in sync via `python3 scripts/sync_data_js.py`).
- `assets/cards/` & `assets/cards_hires/` — WebP display figures (`1600 × 900`) and downloadable high-res PNGs (`3200 × 1800`).
- `scripts/ci_check.py` — automated allowlist, asset-integrity, and hygiene verification run on every PR and push via `.github/workflows/pages.yml`.
- `.github/workflows/watch-catalog.yml` — weekly monitor checking `conjectures.claude.com` for version updates on audited conjectures.

## License & Critique

- Text & figures: **CC-BY-4.0** · Site code: **MIT**.
- Found a flaw, overlooked control, or better dataset? Please open a [GitHub Issue](https://github.com/danhussey/conjecture-audit/issues).
