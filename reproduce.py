#!/usr/bin/env python3
"""One-click statistical reproduction for all four published Conjecture Audit briefs.

Usage:
    python3 reproduce.py                 # recompute & verify all 4 audits (#233, #188+#45, #255, #98)
    python3 reproduce.py --audit 233     # recompute a single audit (233 | 188-45 | 255 | 98)
    python3 reproduce.py --quiet         # silent assertion mode for CI checks

Uses only the Python 3 standard library so anyone can run it in one command on any machine
or inside Google Colab without installing external packages.
"""

from __future__ import annotations

import argparse
import csv
import itertools
import json
import math
import statistics
import sys
from pathlib import Path
from typing import Iterable

ROOT = Path(__file__).resolve().parent
DATA_DIR = ROOT / "reproduce" / "data"


# ---------------------------------------------------------------------------
# Pure-stdlib exact statistical helpers
# ---------------------------------------------------------------------------

def load_csv(name: str) -> list[dict[str, str]]:
    path = DATA_DIR / name
    if not path.exists():
        raise FileNotFoundError(f"Missing data table: {path}")
    with path.open(encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))


def rankdata(values: list[float]) -> list[float]:
    n = len(values)
    order = sorted(range(n), key=lambda i: values[i])
    ranks = [0.0] * n
    i = 0
    while i < n:
        j = i
        while j + 1 < n and values[order[j + 1]] == values[order[i]]:
            j += 1
        avg_rank = 0.5 * (i + j) + 1.0
        for k in range(i, j + 1):
            ranks[order[k]] = avg_rank
        i = j + 1
    return ranks


def wilcoxon_signed_rank_exact_two_sided(diffs: Iterable[float]) -> tuple[float, float]:
    """Exact two-sided Wilcoxon signed-rank p-value via 2^n sign enumeration (for n <= 20)."""
    nz = [d for d in diffs if d != 0.0]
    n = len(nz)
    if n == 0:
        return 0.0, 1.0
    abs_ranks = rankdata([abs(d) for d in nz])
    w_pos = sum(r for d, r in zip(nz, abs_ranks) if d > 0)
    w_neg = sum(r for d, r in zip(nz, abs_ranks) if d < 0)
    w_obs = min(w_pos, w_neg)
    total_rank = n * (n + 1) / 2.0
    extreme = 0
    for signs in itertools.product((0, 1), repeat=n):
        wp = sum(r for s, r in zip(signs, abs_ranks) if s == 1)
        wm = min(wp, total_rank - wp)
        if wm <= w_obs + 1e-12:
            extreme += 1
    return w_pos, min(1.0, extreme / (2 ** n))


def auroc_and_mwu(pos: list[float], neg: list[float], higher_is_better: bool = True) -> tuple[float, float]:
    """Exact AUROC (Mann-Whitney U / (n_pos * n_neg)) and normal-approx one-sided MWU p-value."""
    if not higher_is_better:
        pos = [-x for x in pos]
        neg = [-x for x in neg]
    n1, n2 = len(pos), len(neg)
    u = 0.0
    for x in pos:
        for y in neg:
            if x > y:
                u += 1.0
            elif x == y:
                u += 0.5
    auroc = u / (n1 * n2)
    # Tie-corrected normal approximation for MWU p-value (for large-N reporting)
    all_vals = pos + neg
    n = n1 + n2
    ranks = rankdata(all_vals)
    # Tie correction
    counts: dict[float, int] = {}
    for v in all_vals:
        counts[v] = counts.get(v, 0) + 1
    tie_term = sum(t ** 3 - t for t in counts.values())
    mu = 0.5 * n1 * n2
    var = (n1 * n2 / 12.0) * ((n + 1) - tie_term / (n * (n - 1)))
    if var <= 0:
        return auroc, 1.0
    # Continuity correction for one-sided greater test
    z = (u - mu - 0.5) / math.sqrt(var)
    p_one_sided = 0.5 * math.erfc(z / math.sqrt(2.0))
    return auroc, p_one_sided


def odds_ratio_2x2(a_err: int, a_ok: int, b_err: int, b_ok: int) -> float:
    return (a_err * b_ok) / (a_ok * b_err)


def fisher_exact_two_sided(a: int, b: int, c: int, d: int) -> float:
    """Exact two-sided Fisher's test p-value for a 2x2 table [[a, b], [c, d]]."""
    n = a + b + c + d
    r1 = a + b
    c1 = a + c

    def log_prob(x: int) -> float:
        return (
            math.lgamma(r1 + 1)
            + math.lgamma(n - r1 + 1)
            + math.lgamma(c1 + 1)
            + math.lgamma(n - c1 + 1)
            - math.lgamma(n + 1)
            - math.lgamma(x + 1)
            - math.lgamma(r1 - x + 1)
            - math.lgamma(c1 - x + 1)
            - math.lgamma(n - r1 - c1 + x + 1)
        )

    p_obs = math.exp(log_prob(a))
    lo = max(0, r1 + c1 - n)
    hi = min(r1, c1)
    p_sum = 0.0
    for x in range(lo, hi + 1):
        px = math.exp(log_prob(x))
        if px <= p_obs * (1.0 + 1e-12):
            p_sum += px
    return min(1.0, p_sum)


def exact_mwu_one_sided_less(low_vals: list[float], high_vals: list[float]) -> tuple[float, float]:
    """Exact one-sided Mann-Whitney U p-value testing low_vals < high_vals (no ties)."""
    n1, n2 = len(low_vals), len(high_vals)
    u = 0.0
    for x in low_vals:
        for y in high_vals:
            if y > x:
                u += 1.0
            elif y == x:
                u += 0.5
    k = int(round(n1 * n2 - u))
    poly = [[0] * (k + 1) for _ in range(n1 + 1)]
    poly[0][0] = 1
    for item in range(n1 + n2):
        for j in range(min(item + 1, n1), 0, -1):
            shift = item - (j - 1)
            if shift <= k:
                for s in range(k, shift - 1, -1):
                    poly[j][s] += poly[j - 1][s - shift]
    return u, sum(poly[n1]) / math.comb(n1 + n2, n1)


def check_close(label: str, actual: float, expected: float, tol: float, checks: list[dict]) -> None:
    ok = abs(actual - expected) <= tol
    checks.append({
        "label": label,
        "actual": actual,
        "expected": expected,
        "tol": tol,
        "ok": ok,
    })
    if not ok:
        raise AssertionError(f"[FAIL] {label}: actual={actual:.6g}, expected={expected:.6g} (tol={tol})")


# ---------------------------------------------------------------------------
# Audit #233 — Sleep Slow-Wave & Multi-Echo 3 T MRI Phase
# ---------------------------------------------------------------------------

def reproduce_233(checks: list[dict]) -> list[str]:
    lines: list[str] = []
    sleep = load_csv("c233_sleep_cohort.csv")
    lags = load_csv("c233_sleep_lag_curves.csv")
    vob = load_csv("c233_awake_multiecho.csv")

    assert len(sleep) == 10, f"Expected 10 sleep subjects, got {len(sleep)}"
    assert len(lags) == 9, f"Expected 9 lag bins, got {len(lags)}"
    assert len(vob) == 8, f"Expected 8 multi-echo subjects, got {len(vob)}"

    # The group maximum is distinct from the individual peak distribution.
    delays = [int(r["env_phi_csf_peak_lag_s"]) for r in sleep]
    check_close("#233 individual fluid peaks at +9 s", delays.count(9), 1, 0, checks)
    check_close("#233 median fluid peak lag", statistics.median(delays), -3, 0, checks)
    check_close("#233 cortical mean absolute voltage correlation after screening",
                statistics.mean(float(r["sw_gm_abs_r"]) for r in sleep), 0.04721, 1e-5, checks)

    # 1. Peak slow-wave envelope -> MRI phase: Ventricular CSF vs Cortical GM (N = 10)
    csf_peak = [float(r["env_phi_csf_peak_abs_r"]) for r in sleep]
    gm_peak = [float(r["env_phi_gm_peak_abs_r"]) for r in sleep]
    diffs_peak = [c - g for c, g in zip(csf_peak, gm_peak)]
    n_csf_gt_gm_peak = sum(1 for d in diffs_peak if d > 0)
    _, p_peak = wilcoxon_signed_rank_exact_two_sided(diffs_peak)

    check_close("#233 sleep peak CSF mean |r|", statistics.mean(csf_peak), 0.07305, 1e-4, checks)
    check_close("#233 sleep peak GM mean |r|", statistics.mean(gm_peak), 0.05888, 1e-4, checks)
    check_close("#233 sleep peak CSF > GM count", float(n_csf_gt_gm_peak), 10.0, 0.0, checks)
    check_close("#233 sleep peak Wilcoxon p", p_peak, 0.001953, 1e-5, checks)

    # 2. Lag-0 slow-wave envelope -> MRI phase: Ventricular CSF vs Cortical GM (N = 10)
    csf_lag0 = [float(r["env_phi_csf_abs_r"]) for r in sleep]
    gm_lag0 = [float(r["env_phi_gm_abs_r"]) for r in sleep]
    diffs_lag0 = [c - g for c, g in zip(csf_lag0, gm_lag0)]
    n_csf_gt_gm_lag0 = sum(1 for d in diffs_lag0 if d > 0)
    _, p_lag0 = wilcoxon_signed_rank_exact_two_sided(diffs_lag0)

    check_close("#233 sleep lag-0 CSF mean |r|", statistics.mean(csf_lag0), 0.05818, 1e-4, checks)
    check_close("#233 sleep lag-0 GM mean |r|", statistics.mean(gm_lag0), 0.04741, 1e-4, checks)
    check_close("#233 sleep lag-0 CSF > GM count", float(n_csf_gt_gm_lag0), 9.0, 0.0, checks)
    check_close("#233 sleep lag-0 Wilcoxon p", p_lag0, 0.005859, 1e-4, checks)

    # 3. Drop highest-motion subject (sub-00067, FD = 0.143 mm) -> 9 / 9
    sub67 = next(r for r in sleep if r["sub"] == "sub-00067")
    check_close("#233 sub-00067 median FD (mm)", float(sub67["fd_med_mm"]), 0.1432, 1e-3, checks)
    sleep_low_motion = [r for r in sleep if r["sub"] != "sub-00067"]
    diffs_9 = [float(r["env_phi_csf_peak_abs_r"]) - float(r["env_phi_gm_peak_abs_r"]) for r in sleep_low_motion]
    _, p_9 = wilcoxon_signed_rank_exact_two_sided(diffs_9)
    check_close("#233 low-motion N=9 CSF > GM count", float(sum(1 for d in diffs_9 if d > 0)), 9.0, 0.0, checks)
    check_close("#233 low-motion N=9 Wilcoxon p", p_9, 0.003906, 1e-5, checks)

    # 4. Scrubbed instantaneous slow-wave Z, outside-head air Z, and retained TRs
    mean_sw_gm_z = statistics.mean(float(r["sw_gm_z"]) for r in sleep)
    mean_air_z = statistics.mean(float(r["env_phi_air_z"]) for r in sleep)
    total_vols = sum(int(r["n_vol"]) for r in sleep)
    kept_vols = sum(int(r["n_kept"]) for r in sleep)
    check_close("#233 scrubbed cortical GM slow-wave voltage-phase mean Z", mean_sw_gm_z, 1.332, 1e-3, checks)
    check_close("#233 outside-head air circular-shift mean Z", mean_air_z, 0.2766, 1e-3, checks)
    check_close("#233 total sleep TRs", float(total_vols), 5243.0, 0.0, checks)
    check_close("#233 scrubbed retained TRs", float(kept_vols), 4037.0, 0.0, checks)

    # 5. Lag curve (-12 s to +12 s): CSF exceeds GM at all 9 lags and peaks at +9 s
    n_lag_csf_gt_gm = sum(1 for r in lags if float(r["csf_mean_abs_r"]) > float(r["gm_mean_abs_r"]))
    peak_lag_row = max(lags, key=lambda r: float(r["csf_mean_abs_r"]))
    check_close("#233 lag curve CSF > GM bin count", float(n_lag_csf_gt_gm), 9.0, 0.0, checks)
    check_close("#233 lag curve peak CSF lag (s)", float(peak_lag_row["lag_sec"]), 9.0, 0.0, checks)
    check_close("#233 lag curve peak CSF mean |r|", float(peak_lag_row["csf_mean_abs_r"]), 0.06052, 1e-4, checks)

    # 6. Awake 3-echo (ds008792, N = 8): TE linearity, RMS TE3/TE1 scaling & polarity split
    csf_r2 = [float(r["csf_w2_r2"]) for r in vob]
    csf_e1 = [float(r["csf_e1_w2_mrad"]) for r in vob]
    csf_e3 = [float(r["csf_e3_w2_mrad"]) for r in vob]
    occ_e3 = [float(r["occ_e3_w2_mrad"]) for r in vob]
    te_ratios = [float(r["csf_w2_abs_te3_over_te1"]) for r in vob]
    _, p_flow_reject = wilcoxon_signed_rank_exact_two_sided([x - 1.0 for x in te_ratios])
    rms_e1 = math.sqrt(statistics.mean(x * x for x in csf_e1))
    rms_e3 = math.sqrt(statistics.mean(x * x for x in csf_e3))
    rms_occ_e3 = math.sqrt(statistics.mean(x * x for x in occ_e3))
    rms_ratio = rms_e3 / rms_e1
    n_neg = sum(1 for x in csf_e3 if x < 0)
    n_pos = sum(1 for x in csf_e3 if x > 0)
    sub010 = next(r for r in vob if r["sub"] == "sub-010")
    vob_no10 = [r for r in vob if r["sub"] != "sub-010"]
    rms_ratio_7 = (
        math.sqrt(statistics.mean(float(r["csf_e3_w2_mrad"]) ** 2 for r in vob_no10))
        / math.sqrt(statistics.mean(float(r["csf_e1_w2_mrad"]) ** 2 for r in vob_no10))
    )

    check_close("#233 3-echo CSF median R^2", statistics.median(csf_r2), 0.9921, 1e-3, checks)
    check_close("#233 3-echo CSF RMS TE3/TE1", rms_ratio, 4.608, 1e-2, checks)
    check_close("#233 3-echo flow-rejection Wilcoxon p (TE3/TE1 > 1)", p_flow_reject, 0.0078125, 1e-5, checks)
    check_close("#233 3-echo CSF vs occipital RMS ratio at E3", rms_e3 / rms_occ_e3, 1.261, 1e-2, checks)
    check_close("#233 3-echo negative polarity count", float(n_neg), 5.0, 0.0, checks)
    check_close("#233 3-echo positive polarity count", float(n_pos), 3.0, 0.0, checks)
    check_close("#233 sub-010 ventricular CSF E3 (mrad)", float(sub010["csf_e3_w2_mrad"]), -23.475, 0.05, checks)
    check_close("#233 sub-010 outside-head air E3 (mrad)", float(sub010["air_e3_w2_mrad"]), -9.335, 0.05, checks)
    check_close("#233 3-echo N=7 (ex sub-010) CSF RMS TE3/TE1", rms_ratio_7, 4.374, 1e-2, checks)

    lines.append(
        f"#233 MRI: sleep peak CSF {statistics.mean(csf_peak):.5f} vs GM {statistics.mean(gm_peak):.5f} "
        f"({n_csf_gt_gm_peak}/10, p={p_peak:.5f}; N=9 p={p_9:.5f}); "
        f"3-echo CSF median R²={statistics.median(csf_r2):.4f}, TE3/TE1={rms_ratio:.3f}× (p={p_flow_reject:.4f}, {n_neg} neg / {n_pos} pos)"
    )
    return lines


# ---------------------------------------------------------------------------
# Audit #188 + #45 — Protein Language Models, Co-Folding & 140 ns OpenMM MD
# ---------------------------------------------------------------------------

def reproduce_188_45(checks: list[dict]) -> list[str]:
    lines: list[str] = []
    seqs = load_csv("c188_construct_sequences.csv")
    esm2 = load_csv("c188_esm2_scores.csv")
    esmfold = load_csv("c188_esmfold_scores.csv")
    boltz = load_csv("c188_boltz2_scores.csv")
    chai = load_csv("c188_chai1_scores.csv")
    md_sum = load_csv("c188_openmm_md_summary.csv")
    md_traj = load_csv("c188_openmm_md_trajectories.csv")
    c45 = load_csv("c45_boltz2_scores.csv")

    assert len(seqs) == len(esm2) == len(esmfold) == len(boltz) == 57
    assert len(chai) == 16
    assert len(md_sum) == 7
    assert len(md_traj) == 700
    assert len(c45) == 12

    def panel_split(rows: list[dict[str, str]], mode: str) -> list[dict[str, str]]:
        return [r for r in rows if r["in_panel24"] == "True" and r["mode"] == mode]

    # 1. ESM-2 single-chain Panel-24: repeat vs scrambled & compensatory pairing
    e2_s = panel_split(esm2, "single")
    rep = [float(r["anti_diag_contact_mean"]) for r in e2_s if r["cls"] != "scrambled"]
    scr = [float(r["anti_diag_contact_mean"]) for r in e2_s if r["cls"] == "scrambled"]
    mr = [float(r["anti_diag_contact_mean"]) for r in e2_s if r["cls"] in ("matched", "rescue")]
    mm = [float(r["anti_diag_contact_mean"]) for r in e2_s if r["cls"] == "mismatch"]
    check_close("#188 ESM-2 repeat vs scrambled AUROC", auroc_and_mwu(rep, scr)[0], 1.00, 1e-4, checks)
    check_close("#188 ESM-2 pairing-control contact AUROC", auroc_and_mwu(mr, mm)[0], 0.00, 1e-4, checks)

    # 2. ESMFold single-chain Panel-24 mean inter-arm PAE (lower is tighter)
    ef_s = panel_split(esmfold, "single")
    rep_pae = [float(r["mean_inter_arm_pae"]) for r in ef_s if r["cls"] != "scrambled"]
    scr_pae = [float(r["mean_inter_arm_pae"]) for r in ef_s if r["cls"] == "scrambled"]
    mr_pae = [float(r["mean_inter_arm_pae"]) for r in ef_s if r["cls"] in ("matched", "rescue")]
    mm_pae = [float(r["mean_inter_arm_pae"]) for r in ef_s if r["cls"] == "mismatch"]
    check_close("#188 ESMFold repeat vs scrambled AUROC", auroc_and_mwu(rep_pae, scr_pae, False)[0], 0.9259, 1e-3, checks)
    check_close("#188 ESMFold pairing-control PAE AUROC", auroc_and_mwu(mr_pae, mm_pae, False)[0], 0.6667, 1e-3, checks)

    # 3. Boltz-2 two-chain (split) Panel-24 pLDDT, ipTM, and backbone beta-sheet H-bonds
    bz_sp = panel_split(boltz, "split")
    rep_pl = [float(r["plddt"]) for r in bz_sp if r["cls"] != "scrambled"]
    scr_pl = [float(r["plddt"]) for r in bz_sp if r["cls"] == "scrambled"]
    mr_pl = [float(r["plddt"]) for r in bz_sp if r["cls"] in ("matched", "rescue")]
    mm_pl = [float(r["plddt"]) for r in bz_sp if r["cls"] == "mismatch"]
    mr_ip = [float(r["iptm"]) for r in bz_sp if r["cls"] in ("matched", "rescue")]
    mm_ip = [float(r["iptm"]) for r in bz_sp if r["cls"] == "mismatch"]
    bz_repeat_hbonds = sum(int(r["backbone_hbonds_3p5A"]) for r in bz_sp if r["cls"] != "scrambled")
    check_close("#188 Boltz-2 two-chain repeat vs scrambled AUROC", auroc_and_mwu(rep_pl, scr_pl)[0], 0.9722, 1e-3, checks)
    check_close("#188 Boltz-2 two-chain pairing-control pLDDT AUROC", auroc_and_mwu(mr_pl, mm_pl)[0], 0.3889, 1e-3, checks)
    check_close("#188 Boltz-2 two-chain pairing-control ipTM AUROC", auroc_and_mwu(mr_ip, mm_ip)[0], 0.5278, 1e-3, checks)
    check_close("#188 Boltz-2 two-chain repeat backbone H-bonds (18 designs)", float(bz_repeat_hbonds), 0.0, 0.0, checks)

    # 4. Chai-1 single-chain core12 pTM
    ch_s = [r for r in chai if r["mode"] == "single"]
    rep_ch = [float(r["ptm"]) for r in ch_s if r["cls"] != "scrambled"]
    scr_ch = [float(r["ptm"]) for r in ch_s if r["cls"] == "scrambled"]
    mr_ch = [float(r["ptm"]) for r in ch_s if r["cls"] in ("matched", "rescue")]
    mm_ch = [float(r["ptm"]) for r in ch_s if r["cls"] == "mismatch"]
    check_close("#188 Chai-1 repeat vs scrambled AUROC", auroc_and_mwu(rep_ch, scr_ch)[0], 1.00, 1e-4, checks)
    check_close("#188 Chai-1 pairing-control pTM AUROC", auroc_and_mwu(mr_ch, mm_ch)[0], 0.6667, 1e-3, checks)

    # 5. OpenMM 140.0 ns MD initial-conformation audit
    total_ns = sum(float(r["ns"]) for r in md_sum)
    m_rmsd = statistics.mean(float(r["mean_last_half_rmsd_A"]) for r in md_sum if r["construct"] == "M1_single")
    mm_rmsd = statistics.mean(float(r["mean_last_half_rmsd_A"]) for r in md_sum if r["construct"] == "MM1_single")
    r_rmsd = statistics.mean(float(r["mean_last_half_rmsd_A"]) for r in md_sum if r["construct"] == "R1_single")
    m_hb = statistics.mean(float(r["mean_last_half_hbonds"]) for r in md_sum if r["construct"] == "M1_single")
    mm_hb = statistics.mean(float(r["mean_last_half_hbonds"]) for r in md_sum if r["construct"] == "MM1_single")
    r_hb = statistics.mean(float(r["mean_last_half_hbonds"]) for r in md_sum if r["construct"] == "R1_single")
    m_atoms = statistics.mean(float(r["n_atoms"]) for r in md_sum if r["construct"] == "M1_single")
    mm_atoms = statistics.mean(float(r["n_atoms"]) for r in md_sum if r["construct"] == "MM1_single")
    r_atoms = statistics.mean(float(r["n_atoms"]) for r in md_sum if r["construct"] == "R1_single")
    check_close("#188 OpenMM total simulated ns", total_ns, 140.0, 1e-6, checks)
    check_close("#188 OpenMM M1 mean RMSD (Å)", m_rmsd, 2.20, 0.02, checks)
    check_close("#188 OpenMM MM1 mean RMSD (Å)", mm_rmsd, 6.08, 0.02, checks)
    check_close("#188 OpenMM R1 mean RMSD (Å)", r_rmsd, 5.49, 0.02, checks)
    check_close("#188 OpenMM M1 sustained inter-arm H-bonds", m_hb, 8.53, 0.02, checks)
    check_close("#188 OpenMM MM1 sustained inter-arm H-bonds", mm_hb, 0.02, 0.03, checks)
    check_close("#188 OpenMM R1 sustained inter-arm H-bonds", r_hb, 0.02, 0.03, checks)
    check_close("#188 OpenMM MM1/M1 solvated box ratio", mm_atoms / m_atoms, 4.485, 0.02, checks)
    check_close("#188 OpenMM R1/M1 solvated box ratio", r_atoms / m_atoms, 4.098, 0.02, checks)

    # 6. Separate Conjecture #45 12-construct Boltz-2 test
    c45_single = [r for r in c45 if r["mode"] == "single"]
    pos45_ptm_s = [float(r["pTM"]) for r in c45_single if r["expected_binding"] == "high"]
    neg45_ptm_s = [float(r["pTM"]) for r in c45_single if r["expected_binding"] == "low"]
    c45_split = [r for r in c45 if r["mode"] == "split"]
    pos45_pl = [float(r["pLDDT"]) for r in c45_split if r["expected_binding"] == "high"]
    neg45_pl = [float(r["pLDDT"]) for r in c45_split if r["expected_binding"] == "low"]
    pos45_ip = [float(r["ipTM"]) for r in c45_split if r["expected_binding"] == "high"]
    neg45_ip = [float(r["ipTM"]) for r in c45_split if r["expected_binding"] == "low"]
    c45_m_split = next(r for r in c45_split if r["id"] == "c45_M_favored_split")
    c45_par_split = next(r for r in c45_split if r["id"] == "c45_PAR_parallel_split")
    other_clashes = sum(int(r["clashes_1p5A"]) for r in c45 if r["id"] != "c45_M_favored_split")

    check_close("#45 single-chain pTM AUROC", auroc_and_mwu(pos45_ptm_s, neg45_ptm_s)[0], 0.500, 1e-4, checks)
    check_close("#45 two-chain pLDDT AUROC", auroc_and_mwu(pos45_pl, neg45_pl)[0], 0.875, 1e-3, checks)
    check_close("#45 two-chain ipTM AUROC", auroc_and_mwu(pos45_ip, neg45_ip)[0], 0.000, 1e-4, checks)
    check_close("#45 two-chain Matched pLDDT", float(c45_m_split["pLDDT"]), 0.7272, 1e-3, checks)
    check_close("#45 two-chain Matched ipTM", float(c45_m_split["ipTM"]), 0.5222, 1e-3, checks)
    check_close("#45 two-chain Parallel decoy ipTM", float(c45_par_split["ipTM"]), 0.6304, 1e-3, checks)
    check_close("#45 two-chain Matched clashes (<1.5 Å)", float(c45_m_split["clashes_1p5A"]), 5.0, 0.0, checks)
    check_close("#45 non-Matched clashes (<1.5 Å)", float(other_clashes), 0.0, 0.0, checks)

    lines.append(
        f"#188 + #45 Protein ML/MD: #188 repeat-vs-scrambled AUROC 0.93–1.00 vs pairing-control 0.00–0.67; "
        f"140.0 ns MD M1={m_rmsd:.2f} Å ({m_atoms:.0f} atoms) vs MM1={mm_rmsd:.2f} Å / R1={r_rmsd:.2f} Å ({mm_atoms/m_atoms:.1f}× box); "
        f"separate #45 two-chain split pLDDT AUROC=0.875 (p2s=0.2667) vs ipTM AUROC=0.000 (p2s=0.1333, 5 clashes)"
    )
    return lines


# ---------------------------------------------------------------------------
# Audit #255 — Gubaphage Cytosine Modification & Nanopore Metagenomic Dropout
# ---------------------------------------------------------------------------

def reproduce_255(checks: list[dict]) -> list[str]:
    lines: list[str] = []
    rows = load_csv("c255_gubaphage_basecall.csv")
    assert len(rows) == 2553

    # 1. Genomes detected (>= 2,000 aligned bases, MAPQ >= 20) on stool 21BR240s1
    GUBA_GROUPS = {"gubaphage", "gubaphage_cited"}

    def count_detected(run_acc: str, is_guba: bool) -> int:
        ids = {
            r["uhgv_id"]
            for r in rows
            if r["sample_alias"] == "21BR240s1"
            and r["run_accession"] == run_acc
            and ((r["group"] in GUBA_GROUPS) == is_guba)
        }
        return len(ids)

    hifi_guba = count_detected("ERR15479330", True)
    hifi_ctrl = count_detected("ERR15479330", False)
    ont_guba = count_detected("ERR15468882", True)
    ont_ctrl = count_detected("ERR15468882", False)
    ill_guba = count_detected("ERR15463326", True)
    ill_ctrl = count_detected("ERR15463326", False)

    check_close("#255 PacBio HiFi Gubaphages detected", float(hifi_guba), 53.0, 0.0, checks)
    check_close("#255 Nanopore R10.4.1 Gubaphages detected", float(ont_guba), 3.0, 0.0, checks)
    check_close("#255 HiFi/ONT Gubaphage ratio", hifi_guba / ont_guba, 17.667, 0.05, checks)
    check_close("#255 PacBio HiFi control phages detected", float(hifi_ctrl), 12.0, 0.0, checks)
    check_close("#255 Nanopore R10.4.1 control phages detected", float(ont_ctrl), 23.0, 0.0, checks)
    check_close("#255 Illumina Gubaphages detected", float(ill_guba), 13.0, 0.0, checks)
    check_close("#255 Illumina control phages detected", float(ill_ctrl), 12.0, 0.0, checks)

    # 2. Pooled sequenced-strand basecalling error across all 5 published runs
    def pooled_err(run_acc: str, region: str, context: str, is_guba: bool = True) -> tuple[float, int, int]:
        sub = [
            r for r in rows
            if r["run_accession"] == run_acc
            and ((r["group"] in GUBA_GROUPS) == is_guba)
            and r["region"] == region
            and r["context"] == context
        ]
        cov = sum(int(r["cov_bases"]) for r in sub)
        err = sum(int(r["mismatches"]) + int(r["deletions"]) + int(r["insertions"]) for r in sub)
        return err / cov, err, cov - err

    published_runs = [
        ("ERR7625372", "R9.4.1 MinION",     0.1633, 0.4608, 0.5064, 5.256, -29.09),
        ("ERR7625319", "R9.4.1 PromethION", 0.2106, 0.4877, 0.5121, 3.933, -19.61),
        ("ERR15468882", "R10.4.1 PromethION", 0.0667, 0.2284, 0.2440, 4.520, -20.40),
        ("ERR15479330", "PacBio Revio HiFi",  0.0533, 0.0815, 0.0712, 1.362,  +1.58),
        ("ERR15463326", "Illumina NextSeq",   0.0145, 0.0256, 0.0171, 1.181,  +0.85),
    ]

    for acc, label, exp_gca, exp_cc, exp_non, exp_or, exp_at_delta in published_runs:
        non_r, e_non, ok_non = pooled_err(acc, "all", "non_GCA_C")
        gca_r, e_gca, ok_gca = pooled_err(acc, "all", "GCA_C")
        cc_r, _, _ = pooled_err(acc, "all", "CC_C")
        or_val = odds_ratio_2x2(e_non, ok_non, e_gca, ok_gca)
        out_r, _, _ = pooled_err(acc, "outside_AT_1kb", "non_GCA_C")
        in_r, _, _ = pooled_err(acc, "inside_AT_1kb", "non_GCA_C")
        at_delta_pts = (in_r - out_r) * 100.0

        check_close(f"#255 {label} ({acc}) GCA C error", gca_r, exp_gca, 1e-3, checks)
        check_close(f"#255 {label} ({acc}) CC pair error", cc_r, exp_cc, 1e-3, checks)
        check_close(f"#255 {label} ({acc}) non-GCA C error", non_r, exp_non, 1e-3, checks)
        check_close(f"#255 {label} ({acc}) non-GCA vs GCA OR", or_val, exp_or, 0.03, checks)
        check_close(f"#255 {label} ({acc}) AT-rich 1-kb shift (pts)", at_delta_pts, exp_at_delta, 0.15, checks)

    # 3. Cross-group ORs, strand-symmetric HiFi G error, and exact Illumina Fisher p-value
    _, r10_ge, r10_gok = pooled_err("ERR15468882", "all", "non_GCA_C", True)
    _, r10_ce, r10_cok = pooled_err("ERR15468882", "all", "non_GCA_C", False)
    check_close("#255 R10.4.1 Gubaphage vs control non-GCA OR", odds_ratio_2x2(r10_ge, r10_gok, r10_ce, r10_cok), 3.003, 0.02, checks)

    hifi_g, _, _ = pooled_err("ERR15479330", "all", "G", True)
    _, hf_ge, hf_gok = pooled_err("ERR15479330", "all", "non_GCA_C", True)
    _, hf_ce, hf_cok = pooled_err("ERR15479330", "all", "non_GCA_C", False)
    check_close("#255 PacBio HiFi Gubaphage G error (strand-symmetric)", hifi_g, 0.0724, 1e-3, checks)
    check_close("#255 PacBio HiFi Gubaphage vs control non-GCA OR", odds_ratio_2x2(hf_ge, hf_gok, hf_ce, hf_cok), 0.790, 0.02, checks)

    ill_non, ie_non, iok_non = pooled_err("ERR15463326", "all", "non_GCA_C")
    ill_gca, ie_gca, iok_gca = pooled_err("ERR15463326", "all", "GCA_C")
    ill_p = fisher_exact_two_sided(ie_non, iok_non, ie_gca, iok_gca)
    check_close("#255 Illumina non-GCA vs GCA Fisher p", ill_p, 0.590, 0.005, checks)

    r10_non, _, _ = pooled_err("ERR15468882", "all", "non_GCA_C")
    r10_gca, _, _ = pooled_err("ERR15468882", "all", "GCA_C")
    r10_cc, _, _ = pooled_err("ERR15468882", "all", "CC_C")

    lines.append(
        f"#255 Gubaphages: HiFi {hifi_guba} vs ONT {ont_guba} Gubaphages (controls {hifi_ctrl} vs {ont_ctrl}); "
        f"R10.4.1 C error {r10_non*100:.1f}% non-GCA vs {r10_gca*100:.1f}% GCA (CC {r10_cc*100:.1f}%, OR=4.52); "
        f"R9.4.1 OR=3.93–5.26; HiFi OR=1.36; Illumina {ill_non*100:.1f}% vs {ill_gca*100:.1f}% (Fisher p={ill_p:.2f})"
    )
    return lines


# ---------------------------------------------------------------------------
# Audit #98 — Two-Genus CRISPR-Directed DNA Modification
# ---------------------------------------------------------------------------

def reproduce_98(checks: list[dict]) -> list[str]:
    lines: list[str] = []
    rows = load_csv("c98_crispr_sites.csv")
    assert len(rows) == 390

    # 1. Anaerocolumna aminovalerica (Type I-C Cascade, TTC PAM)
    aa_guided = [r for r in rows if r["system"] == "A_aminovalerica" and r["group"] == "guided_TTC_PAM"]
    aa_ctrl_motif = [r for r in rows if r["system"] == "A_aminovalerica" and r["group"] == "unguided_TTC_motif6"]
    aa_ctrl_rand = [r for r in rows if r["system"] == "A_aminovalerica" and r["group"] == "unguided_TTC_random"]
    aa_ctrl = aa_ctrl_motif + aa_ctrl_rand
    aa_nonpam = [r for r in rows if r["system"] == "A_aminovalerica" and r["group"] == "spacer_hit_nonPAM"]
    assert len(aa_guided) == 6
    assert len(aa_ctrl_motif) == 75 and len(aa_ctrl_rand) == 30 and len(aa_ctrl) == 105
    assert len(aa_nonpam) == 3

    # 5 disrupted guided targets vs 6th candidate site sp20 (6 mismatches, normal at 87.7%)
    aa_5mod = [r for r in aa_guided if r["site_id"] != "aa_sp20_mm6_5"]
    sp20 = next(r for r in aa_guided if r["site_id"] == "aa_sp20_mm6_5")
    assert len(aa_5mod) == 5

    g5_reads = sum(int(r["n_total"]) for r in aa_5mod)
    g5_exact = sum(int(r["exact_total"]) for r in aa_5mod)
    g6_reads = sum(int(r["n_total"]) for r in aa_guided)
    g6_exact = sum(int(r["exact_total"]) for r in aa_guided)
    c_reads = sum(int(r["n_total"]) for r in aa_ctrl)
    c_exact = sum(int(r["exact_total"]) for r in aa_ctrl)
    or_6_vs_ctrl = odds_ratio_2x2(g6_exact, g6_reads - g6_exact, c_exact, c_reads - c_exact)

    max_ill_maf = max(float(r["ill_max_maf"]) for r in aa_5mod)
    max_ill_snps = max(float(r["ill_ref_disagree_pos"]) for r in aa_guided)
    true_snp_ctrl = max(aa_ctrl, key=lambda r: float(r["ill_max_maf"]))
    sp61 = next(r for r in aa_nonpam if float(r["mismatches"]) == 0.0)

    check_close("#98 A. aminovalerica 5-site exact 10-mer accuracy", g5_exact / g5_reads, 0.06396, 1e-4, checks)
    check_close("#98 A. aminovalerica 6-site pooled exact accuracy", g6_exact / g6_reads, 0.2137, 1e-3, checks)
    check_close("#98 A. aminovalerica sp20 (6-mismatch) accuracy", float(sp20["correct_frac"]), 0.8774, 1e-3, checks)
    check_close("#98 A. aminovalerica 105 unguided TTC accuracy", c_exact / c_reads, 0.8615, 1e-3, checks)
    check_close("#98 A. aminovalerica 6-site vs 105 unguided OR", or_6_vs_ctrl, 0.0437, 1e-3, checks)
    check_close("#98 A. aminovalerica guided Illumina consensus SNPs", max_ill_snps, 0.0, 0.0, checks)
    check_close("#98 A. aminovalerica guided Illumina max MAF", max_ill_maf, 0.01961, 1e-4, checks)
    check_close("#98 A. aminovalerica true SNP control Illumina MAF", float(true_snp_ctrl["ill_max_maf"]), 0.3075, 1e-3, checks)
    check_close("#98 A. aminovalerica true SNP control ONT accuracy", float(true_snp_ctrl["correct_frac"]), 0.1797, 1e-3, checks)
    check_close("#98 A. aminovalerica sp61 exact non-PAM accuracy", float(sp61["correct_frac"]), 0.9123, 1e-3, checks)

    # 2. Flavobacterium columnare ATCC 49512 (Type II-C Cas9, NNNNNTAAA PAM)
    fc_close = [r for r in rows if r["system"] == "F_columnare" and r["group"] == "guided_close_PAM"]
    fc_ctrl = [r for r in rows if r["system"] == "F_columnare" and r["group"] == "unguided_TAAA_motif7"]
    fc_ggcc = [r for r in rows if r["system"] == "F_columnare" and r["group"] == "methyl_ctrl_GGCC"]
    fc_2mm = [r for r in rows if r["system"] == "F_columnare" and r["group"] == "guided_2mm_PAM"]
    fc_other = [r for r in rows if r["system"] == "F_columnare" and r["group"] == "other_target"]
    fc_shifted_pam = next(r for r in fc_other if float(r["mismatches"]) == 0.0)
    assert len(fc_close) == 5 and len(fc_ctrl) == 180 and len(fc_ggcc) == 80 and len(fc_2mm) == 1 and len(fc_other) == 10

    close_raw = [float(r["correct_frac"]) for r in fc_close]
    close_ratios = [float(r["pam_to_flank_ratio"]) for r in fc_close]
    ctrl_ratios = [float(r["pam_to_flank_ratio"]) for r in fc_ctrl]
    ggcc_ratios = [float(r["pam_to_flank_ratio"]) for r in fc_ggcc]
    _, p_fc_exact = exact_mwu_one_sided_less(close_ratios, ctrl_ratios)

    check_close("#98 F. columnare 5 close-match min raw accuracy", min(close_raw), 0.1000, 1e-3, checks)
    check_close("#98 F. columnare 5 close-match max raw accuracy", max(close_raw), 0.2255, 1e-3, checks)
    check_close("#98 F. columnare 5 close-match median PAM/flank ratio", statistics.median(close_ratios), 0.1673, 1e-3, checks)
    check_close("#98 F. columnare 180 unguided median PAM/flank ratio", statistics.median(ctrl_ratios), 1.0231, 1e-3, checks)
    check_close("#98 F. columnare exact one-sided MWU p", p_fc_exact, 4.093e-9, 1e-10, checks)
    check_close("#98 F. columnare 80 methylated GGCC median ratio", statistics.median(ggcc_ratios), 0.0365, 1e-3, checks)
    check_close("#98 F. columnare shifted-PAM (0-mm) ratio", float(fc_shifted_pam["pam_to_flank_ratio"]), 0.8241, 1e-3, checks)
    check_close("#98 F. columnare 2-mismatch PAM control ratio", float(fc_2mm[0]["pam_to_flank_ratio"]), 1.0900, 1e-3, checks)

    lines.append(
        f"#98 CRISPR: A. aminovalerica 5-site {g5_exact/g5_reads*100:.2f}% ({g5_exact}/{g5_reads}, all 6: {g6_exact/g6_reads*100:.2f}%) vs "
        f"105 unguided {c_exact/c_reads*100:.2f}% (OR={or_6_vs_ctrl:.3f}, Illumina 0 SNPs, max MAF {max_ill_maf:.4f}); "
        f"F. columnare 5/5 median ratio {statistics.median(close_ratios):.3f} vs {statistics.median(ctrl_ratios):.3f} (exact MWU p={p_fc_exact:.2e})"
    )
    return lines


def main() -> int:
    parser = argparse.ArgumentParser(description="Recompute and verify all published Conjecture Audit statistics.")
    parser.add_argument("--audit", choices=["all", "233", "188-45", "255", "98"], default="all")
    parser.add_argument("--quiet", action="store_true", help="Suppress summary table on success")
    parser.add_argument("--json", action="store_true", help="Emit JSON verification report")
    args = parser.parse_args()

    checks: list[dict] = []
    summaries: list[str] = []

    runners = [
        ("233", reproduce_233),
        ("188-45", reproduce_188_45),
        ("255", reproduce_255),
        ("98", reproduce_98),
    ]

    for slug, fn in runners:
        if args.audit in ("all", slug):
            summaries.extend(fn(checks))

    if args.json:
        print(json.dumps({"passed": True, "n_checks": len(checks), "summaries": summaries, "checks": checks}, indent=2))
    elif not args.quiet:
        print(f"CONJECTURE AUDIT REPRODUCTION PASSED ({len(checks)}/{len(checks)} statistical assertions verified):")
        for s in summaries:
            print(f"  [OK] {s}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
