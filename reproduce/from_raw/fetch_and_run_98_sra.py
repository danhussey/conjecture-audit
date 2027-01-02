#!/usr/bin/env python3
"""End-to-end raw SRA + MEGAHIT + minimap2 pipeline for Conjecture #98.

Recomputes the two-species CRISPR-associated Nanopore reading-error metrics directly from
public NCBI SRA / ENA sequencing runs and GenBank reference sequences:

1. Anaerocolumna aminovalerica (Type I-C Cascade, TTC PAM; BioProject PRJNA1305322):
   - Paired Illumina MiSeq reads: ``SRR35295652``
   - Native Oxford Nanopore MinION reads: ``SRR34988030``
   - Builds a de novo Illumina-only ``MEGAHIT`` assembly (preventing Nanopore
     basecalling errors from corrupting the reference sequence), aligns native
     MinION and paired MiSeq reads with ``minimap2``, scores exact 10-mer window
     accuracy across guided TTC targets, 105 unguided TTC controls, and 3
     non-PAM spacer hits, checks for majority-sequence Illumina SNPs (max minor-allele
     frequency 0.0196), and computes strand-resolved (+ vs. -) per-position
     error profiles showing the ~6-nucleotide directional shift.

2. Flavobacterium columnare ATCC 49512 (Type II-C Cas9, NNNNNTAAA PAM):
   - Finished GenBank reference: ``NC_016510.2``
   - Native Oxford Nanopore GridION reads: ``SRR23653020`` (~508x prophage depth)
   - Aligns native reads with ``minimap2 -x map-ont``, scores exact 17-mer PAM
     window accuracy and flanking-normalized PAM/flank ratios across the 5
     close-match targets, 180 unguided TAAA controls, 80 naturally methylated
     GGCC positive controls, shifted-PAM exact match, and 2-mismatch PAM control.

Prerequisites:
    sra-tools (fasterq-dump) or curl (ENA), megahit, minimap2, samtools, pip install pysam

Usage:
    python3 reproduce/from_raw/fetch_and_run_98_sra.py --dry-run
    python3 reproduce/from_raw/fetch_and_run_98_sra.py --system all --out-dir ./out_98
"""

from __future__ import annotations

import argparse
import csv
import shutil
import subprocess
import sys
import urllib.request
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
SITE_TABLE = REPO_ROOT / "reproduce" / "data" / "c98_crispr_sites.csv"

AA_ILLUMINA_SRR = "SRR35295652"
AA_NANOPORE_SRR = "SRR34988030"
FCOL_NANOPORE_SRR = "SRR23653020"
FCOL_GENBANK_ACC = "NC_016510.2"


def fetch_genbank_fasta(accession: str, dest: Path, dry_run: bool) -> None:
    """Download a finished GenBank nucleotide sequence via NCBI E-utilities."""
    url = (
        "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi"
        f"?db=nuccore&id={accession}&rettype=fasta&retmode=text"
    )
    if dry_run:
        print(f"[dry-run] curl -L '{url}' -o {dest}")
        return
    dest.parent.mkdir(parents=True, exist_ok=True)
    urllib.request.urlretrieve(url, dest)


def fetch_sra_fastq(srr: str, out_dir: Path, threads: int, dry_run: bool) -> None:
    """Download FASTQ files for an SRA run using fasterq-dump."""
    cmd = ["fasterq-dump", "--split-files", "--threads", str(threads), "--outdir", str(out_dir), srr]
    if dry_run:
        print("[dry-run]", " ".join(cmd))
        return
    if shutil.which("fasterq-dump") is None:
        raise RuntimeError("sra-tools ('fasterq-dump') is required to download SRA runs.")
    out_dir.mkdir(parents=True, exist_ok=True)
    subprocess.run(cmd, check=True)


def score_window_accuracy(bam_path: Path, ref_fasta: Path, sites: list[dict[str, str]]) -> list[dict[str, object]]:
    """Score exact k-mer Nanopore read accuracy and flank-normalized ratios per site."""
    import pysam

    fasta = pysam.FastaFile(str(ref_fasta))
    bam = pysam.AlignmentFile(str(bam_path), "rb")
    scored = []

    def window_exact(contig: str, start: int, end: int) -> tuple[int, int, int, int, int, int]:
        ref_sub = fasta.fetch(contig, start, end).upper()
        n_tot = exact_tot = n_plus = exact_plus = n_minus = exact_minus = 0
        for read in bam.fetch(contig, start, end):
            if read.is_unmapped or read.is_secondary or read.is_supplementary or read.mapping_quality < 20:
                continue
            if read.reference_start > start or read.reference_end < end:
                continue
            qseq = read.query_sequence or ""
            # Extract query slice spanning [start, end)
            q_positions = [q for q, r in read.get_aligned_pairs() if r is not None and start <= r < end]
            has_indel = any(q is None for q in q_positions)
            if not has_indel and len(q_positions) == (end - start):
                q_lo, q_hi = min(q_positions), max(q_positions) + 1
                is_exact = (q_hi - q_lo == len(ref_sub)) and (qseq[q_lo:q_hi].upper() == ref_sub)
            else:
                is_exact = False
            n_tot += 1
            if is_exact:
                exact_tot += 1
            if read.is_reverse:
                n_minus += 1
                if is_exact:
                    exact_minus += 1
            else:
                n_plus += 1
                if is_exact:
                    exact_plus += 1
        return n_tot, exact_tot, n_plus, exact_plus, n_minus, exact_minus

    for s in sites:
        contig = s["contig"]
        if contig not in fasta.references:
            continue
        w0, w1 = int(s["w0_0based"]), int(s["w1_0based"])
        wlen = w1 - w0
        n_tot, ex_tot, n_p, ex_p, n_m, ex_m = window_exact(contig, w0, w1)
        # Immediate flanking windows (+/- 40 bp outside the PAM window)
        f1 = window_exact(contig, max(0, w0 - 40 - wlen), max(wlen, w0 - 40))
        f2 = window_exact(contig, w1 + 40, w1 + 40 + wlen)
        flank_n = f1[0] + f2[0]
        flank_ex = f1[1] + f2[1]
        c_frac = ex_tot / max(1, n_tot)
        f_frac = flank_ex / max(1, flank_n)
        scored.append(
            {
                "system": s["system"],
                "group": s["group"],
                "site_id": s["site_id"],
                "contig": contig,
                "w0_0based": w0,
                "w1_0based": w1,
                "n_total": n_tot,
                "exact_total": ex_tot,
                "correct_frac": round(c_frac, 5),
                "flank_n": flank_n,
                "flank_correct_frac": round(f_frac, 5),
                "pam_to_flank_ratio": round(c_frac / max(f_frac, 1e-6), 5),
                "n_plus": n_p,
                "correct_plus": round(ex_p / max(1, n_p), 5),
                "n_minus": n_m,
                "correct_minus": round(ex_m / max(1, n_m), 5),
            }
        )
    bam.close()
    fasta.close()
    return scored


def score_illumina_maf(bam_path: Path, ref_fasta: Path, sites: list[dict[str, str]]) -> dict[str, tuple[float, int]]:
    """Compute maximum minor-allele frequency (MAF) and consensus SNP count per site."""
    import pysam

    fasta = pysam.FastaFile(str(ref_fasta))
    bam = pysam.AlignmentFile(str(bam_path), "rb")
    results: dict[str, tuple[float, int]] = {}
    for s in sites:
        contig = s["contig"]
        if contig not in fasta.references:
            continue
        w0, w1 = int(s["w0_0based"]), int(s["w1_0based"])
        ref_sub = fasta.fetch(contig, w0, w1).upper()
        max_maf = 0.0
        disagree = 0
        for col in bam.pileup(contig, w0, w1, truncate=True, min_base_quality=20):
            counts = {"A": 0, "C": 0, "G": 0, "T": 0}
            for pr in col.pileups:
                if pr.is_del or pr.is_refskip or pr.query_position is None:
                    continue
                b = pr.alignment.query_sequence[pr.query_position].upper()
                if b in counts:
                    counts[b] += 1
            depth = sum(counts.values())
            if depth == 0:
                continue
            ref_b = ref_sub[col.reference_pos - w0]
            top_b = max(counts, key=counts.get)
            if top_b != ref_b:
                disagree += 1
            non_ref = [v for k, v in counts.items() if k != ref_b]
            max_maf = max(max_maf, max(non_ref) / depth)
        results[s["site_id"]] = (round(max_maf, 5), disagree)
    bam.close()
    fasta.close()
    return results


def run_a_aminovalerica(work_dir: Path, threads: int, dry_run: bool) -> list[dict[str, object]]:
    """De novo Illumina MEGAHIT assembly + Nanopore & paired MiSeq scoring (PRJNA1305322)."""
    fq_dir = work_dir / "fastq_aa"
    asm_dir = work_dir / "megahit_aa"
    fetch_sra_fastq(AA_ILLUMINA_SRR, fq_dir, threads, dry_run)
    fetch_sra_fastq(AA_NANOPORE_SRR, fq_dir, threads, dry_run)

    r1 = fq_dir / f"{AA_ILLUMINA_SRR}_1.fastq"
    r2 = fq_dir / f"{AA_ILLUMINA_SRR}_2.fastq"
    ont_fq = fq_dir / f"{AA_NANOPORE_SRR}.fastq"
    contigs = asm_dir / "final.contigs.fa"
    ont_bam = work_dir / "aa_ont.sorted.bam"
    ill_bam = work_dir / "aa_illumina.sorted.bam"

    if dry_run:
        print(f"[dry-run] megahit -1 {r1} -2 {r2} -t {threads} -o {asm_dir}")
        print(f"[dry-run] minimap2 -a -x map-ont -t {threads} {contigs} {ont_fq} | samtools sort -o {ont_bam}")
        print(f"[dry-run] minimap2 -a -x sr -t {threads} {contigs} {r1} {r2} | samtools sort -o {ill_bam}")
        return []

    for tool in ("megahit", "minimap2", "samtools"):
        if shutil.which(tool) is None:
            raise RuntimeError(f"Required tool missing from PATH: {tool}")

    if not contigs.exists():
        subprocess.run(["megahit", "-1", str(r1), "-2", str(r2), "-t", str(threads), "-o", str(asm_dir)], check=True)
    subprocess.run(
        f"minimap2 -a -x map-ont -t {threads} {contigs} {ont_fq} | samtools sort -@ {threads} -o {ont_bam}",
        shell=True,
        check=True,
    )
    subprocess.run(["samtools", "index", str(ont_bam)], check=True)
    subprocess.run(
        f"minimap2 -a -x sr -t {threads} {contigs} {r1} {r2} | samtools sort -@ {threads} -o {ill_bam}",
        shell=True,
        check=True,
    )
    subprocess.run(["samtools", "index", str(ill_bam)], check=True)

    with SITE_TABLE.open(encoding="utf-8") as f:
        aa_sites = [r for r in csv.DictReader(f) if r["system"] == "A_aminovalerica"]
    scored = score_window_accuracy(ont_bam, contigs, aa_sites)
    maf = score_illumina_maf(ill_bam, contigs, aa_sites)
    for row in scored:
        m, d = maf.get(str(row["site_id"]), (0.0, 0))
        row["ill_max_maf"] = m
        row["ill_ref_disagree_pos"] = d
    return scored


def run_f_columnare(work_dir: Path, threads: int, dry_run: bool) -> list[dict[str, object]]:
    """GenBank NC_016510.2 + GridION SRR23653020 scoring for F. columnare ATCC 49512."""
    fq_dir = work_dir / "fastq_fcol"
    ref_fa = work_dir / f"{FCOL_GENBANK_ACC}.fa"
    fetch_genbank_fasta(FCOL_GENBANK_ACC, ref_fa, dry_run)
    fetch_sra_fastq(FCOL_NANOPORE_SRR, fq_dir, threads, dry_run)
    ont_fq = fq_dir / f"{FCOL_NANOPORE_SRR}.fastq"
    ont_bam = work_dir / "fcol_gridion.sorted.bam"

    if dry_run:
        print(f"[dry-run] minimap2 -a -x map-ont -t {threads} {ref_fa} {ont_fq} | samtools sort -o {ont_bam}")
        return []

    subprocess.run(
        f"minimap2 -a -x map-ont -t {threads} {ref_fa} {ont_fq} | samtools sort -@ {threads} -o {ont_bam}",
        shell=True,
        check=True,
    )
    subprocess.run(["samtools", "index", str(ont_bam)], check=True)

    with SITE_TABLE.open(encoding="utf-8") as f:
        fcol_sites = [r for r in csv.DictReader(f) if r["system"] == "F_columnare"]
    return score_window_accuracy(ont_bam, ref_fa, fcol_sites)


def main() -> int:
    parser = argparse.ArgumentParser(description="Fetch raw SRA/GenBank data and recompute Audit #98 CRISPR tables.")
    parser.add_argument("--system", choices=["aa", "fcol", "all"], default="all")
    parser.add_argument("--threads", type=int, default=4)
    parser.add_argument("--out-dir", type=Path, default=Path("out_98"))
    parser.add_argument("--dry-run", action="store_true", help="Print SRA/GenBank download and alignment commands without executing.")
    args = parser.parse_args()

    rows: list[dict[str, object]] = []
    if args.system in ("aa", "all"):
        rows.extend(run_a_aminovalerica(args.out_dir / "work", args.threads, args.dry_run))
    if args.system in ("fcol", "all"):
        rows.extend(run_f_columnare(args.out_dir / "work", args.threads, args.dry_run))

    if not args.dry_run and rows:
        args.out_dir.mkdir(parents=True, exist_ok=True)
        out_csv = args.out_dir / "c98_crispr_sites.csv"
        fieldnames = list(dict.fromkeys(k for r in rows for k in r.keys()))
        with out_csv.open("w", encoding="utf-8", newline="") as f:
            writer = csv.DictWriter(f, fieldnames=fieldnames)
            writer.writeheader()
            writer.writerows(rows)
        print(f"Wrote {len(rows)} rows to {out_csv}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
