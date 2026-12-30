# Reproducing All Four Conjecture Audits

This directory contains the complete empirical data tables (`reproduce/data/`) and standalone raw-accession pipeline scripts (`reproduce/from_raw/`) for all four published technical briefs on [Conjecture Audit](https://danhussey.github.io/conjecture-audit/):

- **Conjecture #233** — 3 T MRI phase during NREM sleep and awake multi-echo validation
- **Conjectures #188 + #45** — Protein language models, structure co-folding, and 140.0 ns OpenMM molecular dynamics
- **Conjecture #255** — Bacteriophage cytosine modification and Oxford Nanopore metagenomic dropout
- **Conjecture #98** — Two-genus CRISPR-associated site-specific DNA modification

Reproducibility is organized into three tiers depending on your compute budget.

---

## Tier 1: Instant Statistical Verification (< 1 Second, Python 3 Standard Library Only)

From the repository root, run:

```bash
python3 reproduce.py
```

This script verifies **108 statistical assertions** directly against the 13 CSV tables in `reproduce/data/` using only the Python 3 standard library (`csv`, `math`, `statistics`, `itertools`) — no external packages or internet access required. You can also target an individual audit or emit machine-readable JSON:

```bash
python3 reproduce.py --audit 233
python3 reproduce.py --audit 188-45
python3 reproduce.py --audit 255
python3 reproduce.py --audit 98
python3 reproduce.py --json
```

### Empirical CSV Tables (`reproduce/data/`)

| File | Audit | Rows | Description |
| --- | --- | ---: | --- |
| `c233_sleep_cohort.csv` | `#233` | 10 | Subject-level 3 T sleep EEG-MRI phase/BOLD correlations across four compartments (`ds005127`) |
| `c233_sleep_lag_curves.csv` | `#233` | 9 | Lag-resolved EEG slow-wave envelope–MRI phase curves (`-12 s` to `+12 s`, mean ± SE) |
| `c233_awake_multiecho.csv` | `#233` | 8 | Awake three-echo (`TE = 14, 34, 54 ms`) phase linear fits and `TE3/TE1` ratios (`ds008792`) |
| `c188_construct_sequences.csv` | `#188` | 57 | Full amino-acid sequences for all 57 composition-matched *Bifidobacterium* repeat designs |
| `c188_esm2_scores.csv` | `#188` | 57 | ESM-2 650M masked pseudo-log-likelihood and antiparallel contact head scores |
| `c188_esmfold_scores.csv` | `#188` | 57 | ESMFold pLDDT, pTM, and inter-arm PAE across single-chain and two-chain modes |
| `c188_boltz2_scores.csv` | `#188` | 57 | Boltz-2.2.1 pLDDT, pTM, ipTM, PAE, and backbone β-sheet H-bond counts |
| `c188_chai1_scores.csv` | `#188` | 16 | Chai-1 0.6.1 (`use_esm_embeddings=True`) cross-check on 16 core designs |
| `c188_openmm_md_summary.csv` | `#188` | 7 | Summary of 7 × 20.0 ns (140.0 ns) explicit-solvent OpenMM MD runs, box atom counts, and H-bonds |
| `c188_openmm_md_trajectories.csv` | `#188` | 700 | Time-resolved (0.2 ns step) Cα RMSD, native-contact fraction, and inter-arm H-bond trajectories |
| `c45_boltz2_scores.csv` | `#45` | 12 | Separate 12-construct Boltz-2.2.1 single-chain and two-chain scores, sequences, and clashes (`< 1.5 Å`) |
| `c255_gubaphage_basecall.csv` | `#255` | 2,553 | Sequenced-strand basecalling error counts across 5 public ENA runs and 300 UHGV gut phages |
| `c98_crispr_sites.csv` | `#98` | 390 | Site-level Nanopore accuracy, flank-normalized ratios, strand splits, and Illumina MAF across two genera |

---

## Tier 2: One-Click Google Colab Notebooks

Every notebook runs **Part 1** (full statistical verification plus matplotlib summary figures) in under 10 seconds on a free CPU Colab runtime, and includes an optional **Part 2** section to invoke the raw-accession or GPU pipelines.

| Notebook | Scope | Open in Google Colab |
| --- | --- | --- |
| `notebooks/reproduce_all_audits.ipynb` | Master verification + 4-panel overview across all audits | [Open in Colab](https://colab.research.google.com/github/danhussey/conjecture-audit/blob/main/notebooks/reproduce_all_audits.ipynb) |
| `notebooks/audit_233_mri.ipynb` | `#233` Sleep slow-wave & 3-echo MRI phase | [Open in Colab](https://colab.research.google.com/github/danhussey/conjecture-audit/blob/main/notebooks/audit_233_mri.ipynb) |
| `notebooks/audit_188_45_protein_ml.ipynb` | `#188 + #45` Protein language models, co-folding & 140 ns MD | [Open in Colab](https://colab.research.google.com/github/danhussey/conjecture-audit/blob/main/notebooks/audit_188_45_protein_ml.ipynb) |
| `notebooks/audit_255_gubaphage.ipynb` | `#255` Gubaphage cytosine modification & Nanopore dropout | [Open in Colab](https://colab.research.google.com/github/danhussey/conjecture-audit/blob/main/notebooks/audit_255_gubaphage.ipynb) |
| `notebooks/audit_98_crispr.ipynb` | `#98` Two-genus CRISPR-associated DNA modification | [Open in Colab](https://colab.research.google.com/github/danhussey/conjecture-audit/blob/main/notebooks/audit_98_crispr.ipynb) |

---

## Tier 3: End-to-End Regeneration from Raw Public Accessions & Models

The standalone scripts in `reproduce/from_raw/` document and execute the full upstream pipelines starting from public repositories and model checkpoints. Every script supports `--dry-run` to inspect exact download and processing commands before transferring multi-gigabyte archives.

| Script | Public Accessions / Models | Main Tools | Dry-Run Preview |
| --- | --- | --- | --- |
| `from_raw/fetch_and_run_233_openneuro.py` | OpenNeuro `ds005127`, `ds008792` (unsigned S3) | `awscli`, `nibabel`, `mne`, `scipy` | `python3 reproduce/from_raw/fetch_and_run_233_openneuro.py --dry-run` |
| `from_raw/run_188_45_protein_models.py` | `ESM-2 650M`, `ESMFold`, `Boltz-2.2.1`, `Chai-1 0.6.1`, `OpenMM` | `torch`, `transformers`, `boltz`, `chai_lab`, `openmm` | `python3 reproduce/from_raw/run_188_45_protein_models.py --dry-run` |
| `from_raw/fetch_and_run_255_ena.py` | ENA `PRJEB90666` (`ERR15468882`, `ERR15479330`, `ERR15463326`), `PRJEB49168` (`ERR7625372`, `ERR7625319`) | `curl`, `minimap2`, `samtools`, `pysam` | `python3 reproduce/from_raw/fetch_and_run_255_ena.py --dry-run` |
| `from_raw/fetch_and_run_98_sra.py` | SRA `PRJNA1305322` (`SRR35295652`, `SRR34988030`), `SRR23653020`, GenBank `NC_016510.2` | `fasterq-dump`, `megahit`, `minimap2`, `samtools`, `pysam` | `python3 reproduce/from_raw/fetch_and_run_98_sra.py --dry-run` |

### Notes on Upstream Determinism
- **MRI (`#233`):** Anonymous S3 sync (`aws s3 sync --no-sign-request s3://openneuro.org/...`) downloads original BIDS NIfTI and EEG files without credentials.
- **Protein Models & MD (`#188 + #45`):** Diffusion-based structure predictors (`Boltz-2`, `Chai-1`) and Langevin molecular dynamics (`OpenMM`) depend on random seeds and GPU floating-point ordering; exact numerical outputs match within sampling variance while reproducing the qualitative separation and initial-conformation effect.
- **Long-Read Genomics (`#255`, `#98`):** All raw FASTQs are downloaded directly from ENA/SRA and aligned deterministically against the published UHGV / GenBank / Illumina-only MEGAHIT references.
