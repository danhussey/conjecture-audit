#!/usr/bin/env python3
"""End-to-end raw ENA FASTQ + minimap2 pipeline for Conjecture #255.

Downloads public metagenomic FASTQ reads from the European Nucleotide Archive
(ENA) for five sequencing runs spanning Oxford Nanopore R9.4.1, Oxford Nanopore
R10.4.1, PacBio Revio HiFi, and PCR-amplified Illumina NextSeq 2000:

  Paired human stool 21BR240s1 (ENA PRJEB90666):
    - ERR15468882 : Oxford Nanopore R10.4.1 PromethION
    - ERR15479330 : PacBio Revio HiFi
    - ERR15463326 : Illumina NextSeq 2000 (paired-end R1)

  Historical Nanopore gut metagenomes (ENA PRJEB49168):
    - ERR7625372  : Oxford Nanopore R9.4.1 MinION (sample N277)
    - ERR7625319  : Oxford Nanopore R9.4.1 PromethION (sample N269_BC17)

Aligns reads with ``minimap2`` (``-x map-ont``, ``-x map-hifi``, or ``-x sr``)
against the 300-genome UHGV reference panel (141 Flandersviridae / Gubaphages
plus 159 GC-matched 27–42% GC control phages), filters primary alignments at
``MAPQ >= 20``, counts detected reference genomes (>= 2,000 aligned bases), and
tallies sequenced-strand basecalling error (mismatches + indels) stratified by
trinucleotide/dinucleotide context (``GCA_C``, ``CC_C``, ``non_GCA_C``, ``A``,
``T``, ``G``) and regional AT density (inside vs. outside each genome's most
AT-rich 1-kb window).

Prerequisites:
    minimap2, samtools, curl, pip install pysam

Usage:
    python3 reproduce/from_raw/fetch_and_run_255_ena.py --dry-run
    python3 reproduce/from_raw/fetch_and_run_255_ena.py --uhgv-fasta uhgv_panel300.fa --out-dir ./out_255
"""

from __future__ import annotations

import argparse
import csv
import json
import shutil
import subprocess
import sys
import urllib.request
from pathlib import Path

ENA_RUNS: list[dict[str, str]] = [
    {
        "run_accession": "ERR15468882",
        "project": "PRJEB90666",
        "sample_alias": "21BR240s1",
        "platform": "OXFORD_NANOPORE",
        "chemistry": "R10.4.1_PromethION",
        "preset": "map-ont",
    },
    {
        "run_accession": "ERR15479330",
        "project": "PRJEB90666",
        "sample_alias": "21BR240s1",
        "platform": "PACBIO_SMRT",
        "chemistry": "Revio_HiFi",
        "preset": "map-hifi",
    },
    {
        "run_accession": "ERR15463326",
        "project": "PRJEB90666",
        "sample_alias": "21BR240s1",
        "platform": "ILLUMINA",
        "chemistry": "NextSeq2000_PE_R1",
        "preset": "sr",
    },
    {
        "run_accession": "ERR7625372",
        "project": "PRJEB49168",
        "sample_alias": "N277",
        "platform": "OXFORD_NANOPORE",
        "chemistry": "R9.4.1_MinION",
        "preset": "map-ont",
    },
    {
        "run_accession": "ERR7625319",
        "project": "PRJEB49168",
        "sample_alias": "N269_BC17",
        "platform": "OXFORD_NANOPORE",
        "chemistry": "R9.4.1_PromethION",
        "preset": "map-ont",
    },
]

COMPLEMENT = str.maketrans("ACGTNacgtn", "TGCANtgcan")


def query_ena_fastq_urls(run_accession: str) -> list[str]:
    """Resolve HTTPS FASTQ URLs from the public ENA Portal API."""
    url = (
        "https://www.ebi.ac.uk/ena/portal/api/filereport"
        f"?accession={run_accession}&result=read_run&fields=run_accession,fastq_ftp&format=json"
    )
    with urllib.request.urlopen(url, timeout=30) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
    if not payload or not payload[0].get("fastq_ftp"):
        raise RuntimeError(f"No FASTQ links returned by ENA for {run_accession}")
    return ["https://" + p for p in payload[0]["fastq_ftp"].split(";") if p]


def find_at_rich_1kb_window(seq: str, win: int = 1000) -> tuple[int, int, float]:
    """Locate the 1-kb window with the highest A+T fraction along a reference genome."""
    s = seq.upper()
    if len(s) <= win:
        at = sum(1 for b in s if b in ("A", "T"))
        return 0, len(s), at / max(1, len(s))
    prefix = [0] * (len(s) + 1)
    for i, ch in enumerate(s):
        prefix[i + 1] = prefix[i] + (1 if ch in ("A", "T") else 0)
    best_start, best_at = 0, -1
    for start in range(0, len(s) - win + 1, 100):
        at = prefix[start + win] - prefix[start]
        if at > best_at:
            best_at = at
            best_start = start
    return best_start, best_start + win, best_at / win


def classify_sequenced_strand_base(ref_seq: str, ref_pos: int, is_reverse: bool) -> tuple[str, list[str]]:
    """Classify a reference base on the sequenced DNA strand (flipping reverse reads)."""
    if ref_pos <= 0 or ref_pos >= len(ref_seq) - 1:
        return "N", []
    tri = ref_seq[ref_pos - 1 : ref_pos + 2].upper()
    if is_reverse:
        tri = tri.translate(COMPLEMENT)[::-1]
    center = tri[1]
    if center in ("A", "T", "G"):
        return center, [center]
    if center != "C":
        return "N", []

    # Sequenced-strand cytosine motif contexts
    contexts = ["all_C"]
    if tri == "GCA":
        contexts.append("GCA_C")
    else:
        contexts.append("non_GCA_C")
        if tri[0] == "C" or tri[2] == "C":
            contexts.append("CC_C")
        else:
            contexts.append("other_non_GCA_C")
    return "C", contexts


def align_and_score_run(
    run_meta: dict[str, str],
    uhgv_fasta: Path,
    work_dir: Path,
    threads: int,
    dry_run: bool,
) -> list[dict[str, object]]:
    """Fetch FASTQ, align with minimap2, filter MAPQ >= 20, and tabulate cytosine errors."""
    acc = run_meta["run_accession"]
    bam_path = work_dir / f"{acc}.sorted.bam"
    if dry_run:
        print(
            f"[dry-run] {acc} ({run_meta['platform']} / {run_meta['chemistry']}): "
            f"ENA filereport -> minimap2 -a -x {run_meta['preset']} -t {threads} {uhgv_fasta} <fastq> "
            f"| samtools view -b -q 20 -F 2308 | samtools sort -o {bam_path}"
        )
        return []

    for tool in ("minimap2", "samtools", "curl"):
        if shutil.which(tool) is None:
            raise RuntimeError(f"Required bioinformatics tool not found on PATH: {tool}")
    import pysam

    work_dir.mkdir(parents=True, exist_ok=True)
    fastq_urls = query_ena_fastq_urls(acc)
    # Use R1 for paired-end Illumina to avoid double-counting overlapping pairs
    fq_url = fastq_urls[0]
    fq_path = work_dir / f"{acc}.fastq.gz"
    if not fq_path.exists():
        subprocess.run(["curl", "-L", "-o", str(fq_path), fq_url], check=True)

    # Align and retain primary mapped reads with MAPQ >= 20
    cmd = (
        f"minimap2 -a -x {run_meta['preset']} -t {threads} --MD {uhgv_fasta} {fq_path} "
        f"| samtools view -b -q 20 -F 2308 - | samtools sort -@ {threads} -o {bam_path}"
    )
    subprocess.run(cmd, shell=True, check=True)
    subprocess.run(["samtools", "index", str(bam_path)], check=True)

    fasta = pysam.FastaFile(str(uhgv_fasta))
    bam = pysam.AlignmentFile(str(bam_path), "rb")
    out_rows: list[dict[str, object]] = []

    for contig in fasta.references:
        ref_seq = fasta.fetch(contig).upper()
        at_start, at_end, at_frac = find_at_rich_1kb_window(ref_seq)
        aligned_bases = 0
        mapped_reads = 0
        # tallies[(region, context)] = [cov, mismatches, deletions, insertions]
        tallies: dict[tuple[str, str], list[int]] = {}

        for read in bam.fetch(contig):
            if read.mapping_quality < 20 or read.is_secondary or read.is_supplementary or read.is_unmapped:
                continue
            mapped_reads += 1
            aligned_bases += read.query_alignment_length
            qseq = read.query_sequence or ""
            is_rev = read.is_reverse

            for qpos, rpos in read.get_aligned_pairs(matches_only=False):
                if rpos is None:
                    continue
                _, ctxs = classify_sequenced_strand_base(ref_seq, rpos, is_rev)
                if not ctxs:
                    continue
                in_at = at_start <= rpos < at_end
                regions = ("all", "inside_AT_1kb" if in_at else "outside_AT_1kb")
                is_del = qpos is None
                is_mm = (not is_del) and (qseq[qpos].upper() != ref_seq[rpos])
                for reg in regions:
                    for ctx in ctxs:
                        rec = tallies.setdefault((reg, ctx), [0, 0, 0, 0])
                        rec[0] += 1
                        if is_del:
                            rec[2] += 1
                        elif is_mm:
                            rec[1] += 1

        # Detection threshold: >= 2,000 aligned bases at MAPQ >= 20
        if aligned_bases < 2000:
            continue

        gc_frac = (ref_seq.count("G") + ref_seq.count("C")) / max(1, len(ref_seq))
        for (reg, ctx), (cov, mm, dels, ins) in sorted(tallies.items()):
            err = mm + dels + ins
            out_rows.append(
                {
                    "run_accession": acc,
                    "project": run_meta["project"],
                    "sample_alias": run_meta["sample_alias"],
                    "platform": run_meta["platform"],
                    "chemistry": run_meta["chemistry"],
                    "uhgv_id": contig,
                    "genome_length": len(ref_seq),
                    "gc_frac": round(gc_frac, 4),
                    "at_win_start": at_start,
                    "at_win_end": at_end,
                    "at_win_at_frac": round(at_frac, 4),
                    "mapped_reads": mapped_reads,
                    "mean_depth": round(aligned_bases / max(1, len(ref_seq)), 4),
                    "region": reg,
                    "context": ctx,
                    "cov_bases": cov,
                    "mismatches": mm,
                    "deletions": dels,
                    "insertions": ins,
                    "err_rate_mm_indel": round(err / max(1, cov), 6),
                }
            )
    bam.close()
    fasta.close()
    return out_rows


def main() -> int:
    parser = argparse.ArgumentParser(description="Fetch raw ENA runs and recompute Audit #255 Gubaphage basecalling table.")
    parser.add_argument("--uhgv-fasta", type=Path, default=Path("uhgv_panel300.fa"), help="300-genome UHGV reference FASTA.")
    parser.add_argument("--runs", nargs="*", default=[r["run_accession"] for r in ENA_RUNS])
    parser.add_argument("--threads", type=int, default=4)
    parser.add_argument("--out-dir", type=Path, default=Path("out_255"))
    parser.add_argument("--dry-run", action="store_true", help="Print ENA download and minimap2 commands without executing.")
    args = parser.parse_args()

    selected = [r for r in ENA_RUNS if r["run_accession"] in set(args.runs)]
    all_rows: list[dict[str, object]] = []
    for meta in selected:
        all_rows.extend(align_and_score_run(meta, args.uhgv_fasta, args.out_dir / "work", args.threads, args.dry_run))

    if not args.dry_run and all_rows:
        args.out_dir.mkdir(parents=True, exist_ok=True)
        out_csv = args.out_dir / "c255_gubaphage_basecall.csv"
        with out_csv.open("w", encoding="utf-8", newline="") as f:
            writer = csv.DictWriter(f, fieldnames=list(all_rows[0].keys()))
            writer.writeheader()
            writer.writerows(all_rows)
        print(f"Wrote {len(all_rows)} rows to {out_csv}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
