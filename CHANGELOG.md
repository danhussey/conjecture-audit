# Changelog

All notable scientific, figure, and site corrections to `conjecture-audit`.

## Unreleased (`fix/pharma-audit-qc`)
- **Figures aligned to Jan 2 briefs:** Updated all 16 desktop cards and 4 mobile explainers to remove pre-correction overclaims.
  - `#98`: Fixed `c98_card1_two_systems.png` so `OR = 0.044` sits beside the 6-site pooled rate (`21.37%`), added 5-site `OR = 0.011` (`74/1,157 = 6.40%`), labeled `p = 4.1 × 10⁻⁹` as one-sided, added `n = 80` for `GGCC`, replaced `"ILLUMINA KILL-TEST"` with `"ILLUMINA CROSS-CHECK"`, added zoomed `MAF 0.00–0.05` inset on `c98_card2`, noted 4 clean-Illumina unguided sites `<60%` exact (down to `33.0%`), and documented that `aa_sp3_mm6_4` and `aa_sp20_mm6_5` both have 6 mismatches.
  - `#233`: Fixed `c233_card3_multiecho_fan.png` (`"Blood flow 1.00×"` → `"Inflow offset 1.00×"` with TE-linear BOLD/`B₀` note), added `air_mean_abs_r` (`0.04107` dip at `0 s`) to `c233_card2_lag_wave.png`, flagged outlier `sub-00067` (`FD = 0.143 mm`, `112/402` vols kept) and medians on `c233_card1_slopegraph.png`, removed unverified `0.053 → 0.047 / 70% Z drop` from `c233_card0`, and explicitly marked the 127-scan table as an external summary not reproducible from public CSVs.
  - `#188 + #45`: Replaced `"None can tell"` and `"causal"` labels; added `ESM-2 pll_mean = 0.653` and `Boltz-2 split ipTM = 0.528` to Figure 2; added exact unblocked permutation `p_2s` values (`#45` `split`: `pLDDT p_2s = 0.2667`, `ipTM p_2s = 0.1333`; `single`: `0.3333` / `1.0`) and `cycle` blocking note; separated `MM1` vs `R1` trajectories on `card3_md_starting_basin.png`.
  - `#255`: Added `141` / `159` reference panel denominators, Wilson 95% CIs, `n_gen`/`cov_bases`, and explicit `n = 1 genome` labels on R10.4.1 `inside_AT_1kb` (`14/242`) and R9.4.1 PromethION; softened `"except inside GCA"` (`R9.4.1 GCA` = `16.3–21.1%`); added `reproduce/data/c255_uhgv_detected_ids.txt` (92 detected IDs present in CSV).
- **UI, Search & Copy:** Fixed `renderFeed()` search to cover organisms, models, accessions, and methods; wired `explainerHtml`/`figsHtml` inline on the `Audit Brief` tab; updated `#methods` Principles 01–03 and 23 stale glossary entries (incl. 5 live on `#methods`); added inline non-peer-reviewed + AI-assistance disclaimer inside every brief view; fixed mobile nav/tab fade cue, `.cli-pre` horizontal scroll, `c233-mobile` bold spacing, and `c255-mobile` `"53"` bar label; added `LICENSE`, `LICENSE-CONTENT`, `.gitignore`, `CITATION.cff`, `requirements.txt`, `favicon.ico`, `robots.txt`, `sitemap.xml`, and neutral `og:image`.
- **Standardized author name:** `"Daniel R. Hussey"`.

## 2027-01-02 (`012b597`, `40babed`)
- Rewrote all four briefs and five notebooks to present sample sizes, denominators, and evidentiary limits directly.
- Expanded `scripts/ci_check.py` publication scope and summary-alignment checks.

## 2026-12-31 (`10f6eb7`)
- Corrected `#233` verdict and redrew two sleep regional figures; separated summary checks from full replication; added `data/catalog_state.json` baseline tracking.

## 2026-12-30 (`ee463e0`–`712ae25`)
- Initial public release of Conjecture Audit hub (`#233`, `#188 + #45`, `#255`, `#98`), reproducibility CLI/notebooks, mobile explainers, and glossary.
