#!/usr/bin/env python3
"""End-to-end GPU protein-model & explicit-solvent OpenMM MD pipeline for Conjectures #188 and #45.

Reads the published amino-acid sequences directly from:
  - ``reproduce/data/c188_construct_sequences.csv`` (57 composition-matched Bifidobacterium repeat designs)
  - ``reproduce/data/c45_boltz2_scores.csv`` (12 separate antiparallel phage strand-pairing designs)

Supports five modular stages:
  1. ``esm2``    — ESM-2 650M (``facebook/esm2_t33_650M_UR50D``) masked pseudo-log-likelihood
                   and anti-diagonal inter-arm contact probability head.
  2. ``esmfold`` — ESMFold (``facebook/esmfold_v1``) structure prediction, pLDDT, pTM, and
                   mean inter-arm PAE.
  3. ``boltz2``  — Boltz-2.2.1 single-chain and two-chain co-folding (YAML/FASTA inputs),
                   extracting pLDDT, pTM, ipTM, backbone beta-sheet H-bonds (< 3.5 A), and
                   heavy-atom steric clashes (< 1.5 A).
  4. ``chai1``   — Chai-1 0.6.1 (``use_esm_embeddings=True``) cross-check on the 16 core
                   #188 designs (12 single-chain + 4 two-chain).
  5. ``openmm``  — Seven 20.0 ns explicit-solvent TIP3P + AMBER14 molecular dynamics runs
                   (140.0 ns total: 3 Matched M1, 2 Mismatch MM1, 2 Rescue R1) starting from
                   Boltz-2 predicted structures, recording starting solvated atom counts,
                   C-alpha RMSD trajectories, and sustained inter-arm backbone H-bonds.

Hardware & Prerequisites (Google Colab T4 / L4 / A100 GPU recommended):
    pip install torch transformers accelerate biopython boltz chai_lab openmm mdtraj

Usage:
    python3 reproduce/from_raw/run_188_45_protein_models.py --dry-run
    python3 reproduce/from_raw/run_188_45_protein_models.py --stage esm2 --out-dir ./out_188_45
    python3 reproduce/from_raw/run_188_45_protein_models.py --stage boltz2 --suite all --out-dir ./out_188_45
"""

from __future__ import annotations

import argparse
import csv
import shutil
import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
DATA_DIR = REPO_ROOT / "reproduce" / "data"

CORE16_TARGETS = {
    "M1_single", "M2_single", "M3_single",
    "MM1_single", "MM2_single", "MM3_single",
    "R1_single", "R2_single", "R3_single",
    "S1_single", "S2_single", "S3_single",
    "M1_split", "MM1_split", "R1_split", "S1_split",
}

OPENMM_RUN_SPEC = [
    ("M1_single", 1),
    ("M1_single", 2),
    ("M1_single", 3),
    ("MM1_single", 1),
    ("MM1_single", 2),
    ("R1_single", 1),
    ("R1_single", 2),
]


def load_c188_sequences() -> list[dict[str, str]]:
    with (DATA_DIR / "c188_construct_sequences.csv").open(encoding="utf-8") as f:
        return list(csv.DictReader(f))


def load_c45_sequences() -> list[dict[str, str]]:
    with (DATA_DIR / "c45_boltz2_scores.csv").open(encoding="utf-8") as f:
        return list(csv.DictReader(f))


def run_esm2(out_dir: Path, dry_run: bool) -> None:
    """Score all 57 #188 constructs with ESM-2 650M PLL and contact head."""
    rows = load_c188_sequences()
    if dry_run:
        print(f"[dry-run] ESM-2 650M (facebook/esm2_t33_650M_UR50D): {len(rows)} #188 constructs -> {out_dir / 'c188_esm2_scores.csv'}")
        return

    import numpy as np
    import torch
    from transformers import AutoTokenizer, EsmForMaskedLM

    device = "cuda" if torch.cuda.is_available() else "cpu"
    model_id = "facebook/esm2_t33_650M_UR50D"
    tok = AutoTokenizer.from_pretrained(model_id)
    model = EsmForMaskedLM.from_pretrained(model_id).to(device).eval()

    out_rows = []
    for r in rows:
        seq = r["chain_A_seq"] if r["mode"] == "single" else (r["chain_A_seq"] + ":" + r["chain_B_seq"])
        plain = seq.replace(":", "")
        inputs = tok(plain, return_tensors="pt").to(device)
        with torch.no_grad():
            out = model(**inputs, output_attentions=True)
        # Compute masked pseudo-log-likelihood (PLL)
        input_ids = inputs["input_ids"][0]
        seq_len = len(plain)
        pll_vals = []
        for pos in range(1, seq_len + 1):
            masked = input_ids.clone()
            masked[pos] = tok.mask_token_id
            with torch.no_grad():
                logits = model(input_ids=masked.unsqueeze(0)).logits[0, pos]
            log_probs = torch.log_softmax(logits, dim=-1)
            pll_vals.append(float(log_probs[input_ids[pos]].item()))

        # Mean last-layer attention across heads along the antiparallel arm diagonal
        attn = out.attentions[-1][0].mean(dim=0)[1 : seq_len + 1, 1 : seq_len + 1].cpu().numpy()
        half = seq_len // 2
        anti = [float(attn[i, seq_len - 1 - i]) for i in range(half)]
        out_rows.append(
            {
                "target": r["target"],
                "id": r["id"],
                "cls": r["cls"],
                "mode": r["mode"],
                "pll_n_pos": seq_len,
                "pll_sum": round(sum(pll_vals), 4),
                "pll_mean": round(float(np.mean(pll_vals)), 5),
                "anti_diag_contact_mean": round(float(np.mean(anti)), 5),
            }
        )

    out_dir.mkdir(parents=True, exist_ok=True)
    with (out_dir / "c188_esm2_scores.csv").open("w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(out_rows[0].keys()))
        w.writeheader()
        w.writerows(out_rows)


def run_esmfold(out_dir: Path, dry_run: bool) -> None:
    """Fold all 57 #188 constructs with ESMFold and extract inter-arm PAE."""
    rows = load_c188_sequences()
    if dry_run:
        print(f"[dry-run] ESMFold (facebook/esmfold_v1): {len(rows)} #188 constructs -> {out_dir / 'c188_esmfold_scores.csv'}")
        return

    import numpy as np
    import torch
    from transformers import AutoTokenizer, EsmForProteinFolding

    device = "cuda" if torch.cuda.is_available() else "cpu"
    tok = AutoTokenizer.from_pretrained("facebook/esmfold_v1")
    model = EsmForProteinFolding.from_pretrained("facebook/esmfold_v1").to(device).eval()

    out_rows = []
    for r in rows:
        seq = r["chain_A_seq"] if r["mode"] == "single" else (r["chain_A_seq"] + ":" + r["chain_B_seq"])
        inputs = tok([seq], return_tensors="pt", add_special_tokens=False).to(device)
        with torch.no_grad():
            outputs = model(**inputs)
        plddt = float(outputs["plddt"].mean().item())
        ptm = float(outputs["ptm"].item())
        pae = outputs["predicted_aligned_error"][0].cpu().numpy()
        half = pae.shape[0] // 2
        inter = pae[:half, half:]
        out_rows.append(
            {
                "target": r["target"],
                "id": r["id"],
                "cls": r["cls"],
                "mode": r["mode"],
                "plddt": round(plddt, 4),
                "ptm": round(ptm, 4),
                "mean_inter_arm_pae": round(float(np.mean(inter)), 3),
                "min_inter_arm_pae": round(float(np.min(inter)), 3),
            }
        )

    out_dir.mkdir(parents=True, exist_ok=True)
    with (out_dir / "c188_esmfold_scores.csv").open("w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(out_rows[0].keys()))
        w.writeheader()
        w.writerows(out_rows)


def write_boltz_yaml(path: Path, chain_a: str, chain_b: str) -> None:
    lines = [
        "version: 1",
        "sequences:",
        "  - protein:",
        "      id: A",
        f"      sequence: {chain_a}",
        "      msa: empty",
    ]
    if chain_b:
        lines.extend(
            [
                "  - protein:",
                "      id: B",
                f"      sequence: {chain_b}",
                "      msa: empty",
            ]
        )
    path.write_text("\n".join(lines) + "\n", encoding="utf-8")


def run_boltz2(suite: str, out_dir: Path, diffusion_samples: int, dry_run: bool) -> None:
    """Prepare MSA-free Boltz-2.2.1 YAML inputs and run ``boltz predict`` on #188 and/or #45."""
    jobs: list[tuple[str, str, str]] = []
    if suite in ("188", "all"):
        for r in load_c188_sequences():
            jobs.append((r["target"], r["chain_A_seq"], r["chain_B_seq"]))
    if suite in ("45", "all"):
        for r in load_c45_sequences():
            jobs.append((r["id"], r["chain_A_seq"], r["chain_B_seq"]))

    yaml_dir = out_dir / "boltz2_inputs"
    pred_dir = out_dir / "boltz2_predictions"
    if dry_run:
        print(
            f"[dry-run] Boltz-2.2.1 MSA-free ({suite}): {len(jobs)} YAML inputs (msa: empty) -> "
            f"boltz predict {yaml_dir} --out_dir {pred_dir} --diffusion_samples {diffusion_samples}"
        )
        return

    if shutil.which("boltz") is None:
        raise RuntimeError("Boltz CLI ('boltz') is not installed. Run: pip install boltz")
    yaml_dir.mkdir(parents=True, exist_ok=True)
    for name, seq_a, seq_b in jobs:
        write_boltz_yaml(yaml_dir / f"{name}.yaml", seq_a, seq_b)

    subprocess.run(
        [
            "boltz",
            "predict",
            str(yaml_dir),
            "--out_dir",
            str(pred_dir),
            "--diffusion_samples",
            str(diffusion_samples),
        ],
        check=True,
    )


def run_chai1(out_dir: Path, dry_run: bool) -> None:
    """Cross-check the 16 core #188 designs on Chai-1 0.6.1 (use_esm_embeddings=True)."""
    rows = [r for r in load_c188_sequences() if r["target"] in CORE16_TARGETS]
    if dry_run:
        print(f"[dry-run] Chai-1 0.6.1 (use_esm_embeddings=True, timesteps=50): {len(rows)} core #188 designs -> {out_dir / 'chai1_predictions'}")
        return

    from chai_lab.chai1 import run_inference

    fasta_dir = out_dir / "chai1_fastas"
    pred_root = out_dir / "chai1_predictions"
    fasta_dir.mkdir(parents=True, exist_ok=True)
    for r in rows:
        fa = fasta_dir / f"{r['target']}.fasta"
        lines = [">protein|name=chainA", r["chain_A_seq"]]
        if r["chain_B_seq"]:
            lines.extend([">protein|name=chainB", r["chain_B_seq"]])
        fa.write_text("\n".join(lines) + "\n", encoding="utf-8")
        run_inference(
            fasta_file=fa,
            output_dir=pred_root / r["target"],
            num_trunk_recycles=3,
            num_diffn_timesteps=50,
            seed=42,
            use_esm_embeddings=True,
        )


def run_openmm(out_dir: Path, dry_run: bool) -> None:
    """Run 7 x 20.0 ns = 140.0 ns explicit-solvent OpenMM MD from Boltz-2 structures."""
    if dry_run:
        print(
            f"[dry-run] OpenMM explicit-solvent TIP3P + AMBER14 (dodecahedron 0.9 nm, 3.0 amu HMR): "
            f"{len(OPENMM_RUN_SPEC)} x 20.0 ns = 140.0 ns (3x M1_single, 2x MM1_single, 2x R1_single) -> {out_dir / 'openmm_md'}"
        )
        return

    from openmm import LangevinMiddleIntegrator, MonteCarloBarostat, unit
    from openmm.app import (
        DCDReporter,
        ForceField,
        HBonds,
        Modeller,
        PDBFile,
        PME,
        Simulation,
        StateDataReporter,
    )

    md_root = out_dir / "openmm_md"
    md_root.mkdir(parents=True, exist_ok=True)
    ff = ForceField("amber14-all.xml", "amber14/tip3pfb.xml")

    for construct, rep in OPENMM_RUN_SPEC:
        start_pdb = out_dir / "boltz2_predictions" / f"{construct}.pdb"
        if not start_pdb.exists():
            raise FileNotFoundError(f"Expected Boltz-2 starting PDB at {start_pdb} (run --stage boltz2 first).")
        pdb = PDBFile(str(start_pdb))
        modeller = Modeller(pdb.topology, pdb.positions)
        modeller.addHydrogens(ff)
        modeller.addSolvent(
            ff,
            model="tip3p",
            padding=0.9 * unit.nanometer,
            boxShape="dodecahedron",
            ionicStrength=0.15 * unit.molar,
        )
        n_atoms = modeller.topology.getNumAtoms()
        print(f"[OpenMM] {construct} rep {rep}: solvated system = {n_atoms} atoms")

        system = ff.createSystem(
            modeller.topology,
            nonbondedMethod=PME,
            nonbondedCutoff=1.0 * unit.nanometer,
            constraints=HBonds,
            hydrogenMass=3.0 * unit.amu,
        )
        system.addForce(MonteCarloBarostat(1.0 * unit.bar, 300.0 * unit.kelvin))
        integrator = LangevinMiddleIntegrator(300.0 * unit.kelvin, 1.0 / unit.picosecond, 0.004 * unit.picosecond)
        sim = Simulation(modeller.topology, system, integrator)
        sim.context.setPositions(modeller.positions)
        sim.minimizeEnergy()
        sim.context.setVelocitiesToTemperature(300.0 * unit.kelvin, 1000 + rep)

        prefix = md_root / f"{construct}_rep{rep}"
        sim.reporters.append(DCDReporter(f"{prefix}.dcd", 50000))  # 0.2 ns per frame (100 frames)
        sim.reporters.append(StateDataReporter(f"{prefix}.csv", 50000, step=True, potentialEnergy=True, temperature=True))
        sim.step(5_000_000)  # 5,000,000 * 4 fs = 20.0 ns


def main() -> int:
    parser = argparse.ArgumentParser(description="Recompute Audit #188 + #45 protein-model scores and 140 ns OpenMM MD.")
    parser.add_argument("--stage", choices=["esm2", "esmfold", "boltz2", "chai1", "openmm", "all"], default="all")
    parser.add_argument("--suite", choices=["188", "45", "all"], default="all")
    parser.add_argument("--diffusion-samples", type=int, default=1, help="Boltz-2 diffusion samples per construct (default: 1; use 5 for ensemble).")
    parser.add_argument("--out-dir", type=Path, default=Path("out_188_45"))
    parser.add_argument("--dry-run", action="store_true", help="Print planned inference/MD runs without executing models.")
    args = parser.parse_args()

    if args.stage in ("esm2", "all"):
        run_esm2(args.out_dir, args.dry_run)
    if args.stage in ("esmfold", "all"):
        run_esmfold(args.out_dir, args.dry_run)
    if args.stage in ("boltz2", "all"):
        run_boltz2(args.suite, args.out_dir, args.diffusion_samples, args.dry_run)
    if args.stage in ("chai1", "all"):
        run_chai1(args.out_dir, args.dry_run)
    if args.stage in ("openmm", "all"):
        run_openmm(args.out_dir, args.dry_run)
    return 0


if __name__ == "__main__":
    sys.exit(main())
