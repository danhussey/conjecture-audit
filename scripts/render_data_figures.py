#!/usr/bin/env python3
"""Render all 10 CSV-backed data figures and assets/og-hub.png using exact repo fonts via Playwright."""
from __future__ import annotations

import csv
import html
import itertools
import math
import statistics
from io import BytesIO
from pathlib import Path
from shutil import which
from urllib.parse import urlparse

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "reproduce" / "data"
ASSETS = ROOT / "assets"

INK = "#111318"
BODY = "#272C36"
MUTED = "#586070"
RULE = "#E2DBD0"
PAPER = "#FAF8F4"
ELEV = "#FFFFFF"
RED = "#B83A1D"
RED_BG = "#F9ECE8"
BLUE = "#385977"
BLUE_BG = "#E8EFF8"
PINE = "#13685A"
AMBER = "#B56A13"
GREY = "#9B968D"


def load(name: str) -> list[dict[str, str]]:
    with (DATA / name).open(encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))


def wilson(k: int, n: int, z: float = 1.959964) -> tuple[float, float, float]:
    if n == 0:
        return 0.0, 0.0, 0.0
    p = k / n
    d = 1.0 + z * z / n
    c = (p + z * z / (2.0 * n)) / d
    h = z * math.sqrt((p * (1.0 - p) + z * z / (4.0 * n)) / n) / d
    return p, max(0.0, c - h), min(1.0, c + h)


def auroc_exact_perm(pos: list[float], neg: list[float]) -> tuple[float, float]:
    def auroc(p: list[float], n: list[float]) -> float:
        u = sum(1.0 if x > y else (0.5 if x == y else 0.0) for x in p for y in n)
        return u / (len(p) * len(n))

    obs = auroc(pos, neg)
    all_v = pos + neg
    n1 = len(pos)
    ext = total = 0
    for idx in itertools.combinations(range(len(all_v)), n1):
        s = set(idx)
        p = [all_v[i] for i in range(len(all_v)) if i in s]
        n = [all_v[i] for i in range(len(all_v)) if i not in s]
        a = auroc(p, n)
        total += 1
        if abs(a - 0.5) >= abs(obs - 0.5) - 1e-12:
            ext += 1
    return obs, ext / total


def shell(kicker: str, title: str, subtitle: str, body_svg: str, footer: str, w: int = 1600, h: int = 900) -> str:
    return f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><base href="https://local.invalid/"><style>
@font-face {{ font-family:'Newsreader'; src:url('fonts/newsreader-regular.ttf'); font-weight:200 800; }}
@font-face {{ font-family:'Newsreader'; src:url('fonts/newsreader-italic.ttf'); font-style:italic; font-weight:200 800; }}
@font-face {{ font-family:'Inter'; src:url('fonts/inter-variable.ttf'); font-weight:100 900; }}
@font-face {{ font-family:'JetBrains Mono'; src:url('fonts/jetbrains-mono-variable.ttf'); font-weight:100 800; }}
* {{ box-sizing:border-box; margin:0; padding:0; }}
body {{ width:{w}px; height:{h}px; background:{PAPER}; color:{INK}; font-family:'Inter',sans-serif; overflow:hidden; position:relative; }}
.wrap {{ padding:44px 60px 30px; display:flex; flex-direction:column; height:100%; }}
.kicker {{ font:600 16px/1 'JetBrains Mono',monospace; letter-spacing:0.08em; text-transform:uppercase; color:{MUTED}; margin-bottom:16px; }}
.kicker .bar {{ display:inline-block; width:4px; height:15px; background:{RED}; vertical-align:-2px; margin-right:10px; }}
h1 {{ font:540 41px/1.08 'Newsreader',serif; letter-spacing:-0.02em; color:{INK}; margin-bottom:10px; }}
.sub {{ font:450 20px/1.35 'Inter',sans-serif; color:{MUTED}; margin-bottom:18px; max-width:1420px; }}
.stage {{ flex:1; border-top:1.5px solid {RULE}; border-bottom:1.5px solid {RULE}; position:relative; display:flex; align-items:center; justify-content:center; }}
.foot {{ display:flex; justify-content:space-between; font:480 15.5px/1 'Inter',sans-serif; color:{MUTED}; padding-top:16px; }}
.foot .mono {{ font-family:'JetBrains Mono',monospace; font-size:14.5px; }}
svg {{ width:100%; height:100%; display:block; }}
</style></head><body>
<div class="wrap">
  <div class="kicker"><span class="bar"></span>{html.escape(kicker)}</div>
  <h1>{title}</h1>
  <p class="sub">{subtitle}</p>
  <div class="stage">{body_svg}</div>
  <div class="foot"><span>{html.escape(footer)}</span><span class="mono">Daniel R. Hussey · Conjecture Audit</span></div>
</div></body></html>"""


# ---------------------------------------------------------------------------
# #233 Figure 4 — Awake three-echo phase scaling
# ---------------------------------------------------------------------------
def build_c233_card3() -> str:
    rows = load("c233_awake_multiecho.csv")
    tes = [0.0, 14.0, 34.14, 54.26]
    def x(te: float) -> float: return 110 + (te / 54.26) * 555
    def y(mrad: float) -> float: return 295 - mrad * 12.2

    elems = []
    # horizontal grid
    for v in (-25, -20, -10, 0, 10, 15):
        yy = y(v)
        sw = 2.0 if v == 0 else 1.0
        col = "#B9B0A4" if v == 0 else RULE
        elems.append(f'<line x1="{x(0)}" y1="{yy:.1f}" x2="{x(54.26)+18}" y2="{yy:.1f}" stroke="{col}" stroke-width="{sw}"/>')
        if v in (-20, -10, 0, 10):
            lbl = f"+{v}" if v > 0 else str(v)
            elems.append(f'<text x="{x(0)-18}" y="{yy+6:.1f}" text-anchor="end" font-family="JetBrains Mono" font-size="16" fill="{MUTED}">{lbl}</text>')
    elems.append(f'<text x="{x(0)}" y="36" font-family="Inter" font-size="17" font-weight="600" fill="{MUTED}">CSF phase change (mrad)</text>')
    for te, lbl in [(0.0, "TE 0"), (14.0, "Echo 1 · 14 ms"), (34.14, "Echo 2 · 34 ms"), (54.26, "Echo 3 · 54 ms")]:
        elems.append(f'<line x1="{x(te):.1f}" y1="596" x2="{x(te):.1f}" y2="606" stroke="{MUTED}" stroke-width="1.5"/>')
        elems.append(f'<text x="{x(te):.1f}" y="628" text-anchor="middle" font-family="Inter" font-size="15.5" font-weight="560" fill="{INK}">{lbl}</text>')

    # Plot each subject
    for r in rows:
        sub = r["sub"]
        vals = [float(r["csf_e1_w2_mrad"]), float(r["csf_e2_w2_mrad"]), float(r["csf_e3_w2_mrad"])]
        r2 = float(r["csf_w2_r2"])
        slope_col = GREY if r2 < 0.9 else (PINE if vals[2] > 0 else RED)
        # simple OLS fit through 3 echo points extended to TE=0
        xs = [14.0, 34.14, 54.26]
        mx, my = statistics.mean(xs), statistics.mean(vals)
        m = sum((a - mx) * (b - my) for a, b in zip(xs, vals)) / sum((a - mx) ** 2 for a in xs)
        b = my - m * mx
        if r2 >= 0.9:
            elems.append(f'<line x1="{x(0):.1f}" y1="{y(b):.1f}" x2="{x(54.26):.1f}" y2="{y(m*54.26+b):.1f}" stroke="{slope_col}" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.55"/>')
        pts = " ".join(f"{x(t):.1f},{y(v):.1f}" for t, v in zip(xs, vals))
        elems.append(f'<polyline points="{pts}" fill="none" stroke="{slope_col}" stroke-width="2.8"/>')
        for t, v in zip(xs, vals):
            elems.append(f'<circle cx="{x(t):.1f}" cy="{y(v):.1f}" r="5.2" fill="{slope_col}" stroke="{PAPER}" stroke-width="1.5"/>')

    # Annotate sub-010 air control circle
    sub010 = next(r for r in rows if r["sub"] == "sub-010")
    air10 = float(sub010["air_e3_w2_mrad"])
    csf10 = float(sub010["csf_e3_w2_mrad"])
    elems.append(f'<circle cx="{x(54.26):.1f}" cy="{y(air10):.1f}" r="7.5" fill="none" stroke="{INK}" stroke-width="2.2"/>')
    elems.append(f'<text x="{x(54.26)+16:.1f}" y="{y(air10)+14:.1f}" font-family="Inter" font-size="14.5" font-weight="600" fill="{INK}">sub-010 air: {air10:.1f} mrad (40%)</text>')
    elems.append(f'<text x="{x(54.26)+18:.1f}" y="{y(csf10)+5:.1f}" font-family="Inter" font-size="15.5" font-weight="650" fill="{RED}">sub-010 fluid: {csf10:.1f} mrad</text>')
    elems.append(f'<text x="{x(54.26)+18:.1f}" y="{y(11.6):.1f}" font-family="Inter" font-size="16" font-weight="650" fill="{PINE}">2 rise (TE-linear)</text>')
    elems.append(f'<text x="{x(54.26)+16:.1f}" y="{y(0.3)+4:.1f}" font-family="Inter" font-size="14.5" font-weight="600" fill="{MUTED}">1 flat (sub-011, R² = 0.005)</text>')
    elems.append(f'<text x="{x(54.26)+16:.1f}" y="{y(-5.7)+4:.1f}" font-family="Inter" font-size="14.5" font-weight="650" fill="{RED}">5 fall (sub-013: TE3/TE1 = 9.44×)</text>')

    # Right summary panel
    rms_e1 = math.sqrt(statistics.mean(float(r["csf_e1_w2_mrad"]) ** 2 for r in rows))
    rms_e3 = math.sqrt(statistics.mean(float(r["csf_e3_w2_mrad"]) ** 2 for r in rows))
    med_r2 = statistics.median(float(r["csf_w2_r2"]) for r in rows)
    rms_ratio = rms_e3 / rms_e1
    rx = 1090
    def sx(val: float) -> float: return rx + (val / 5.2) * 330
    elems.append(f'<line x1="1040" y1="60" x2="1040" y2="590" stroke="{RULE}" stroke-width="1.5"/>')
    elems.append(f'<text x="{rx}" y="128" font-family="Inter" font-size="22" font-weight="650" fill="{INK}">Phase scaling, Echo 1 → Echo 3</text>')
    elems.append(f'<line x1="{sx(0):.1f}" y1="226" x2="{sx(5.0):.1f}" y2="226" stroke="{MUTED}" stroke-width="1.8"/>')
    for tick in range(6):
        elems.append(f'<line x1="{sx(tick):.1f}" y1="219" x2="{sx(tick):.1f}" y2="233" stroke="{MUTED}" stroke-width="1.5"/>')
        elems.append(f'<text x="{sx(tick):.1f}" y="255" text-anchor="middle" font-family="JetBrains Mono" font-size="14.5" fill="{MUTED}">{tick}×</text>')
    elems.append(f'<circle cx="{sx(1.0):.1f}" cy="226" r="8" fill="{PAPER}" stroke="{INK}" stroke-width="2.2"/>')
    elems.append(f'<text x="{sx(1.0):.1f}" y="182" text-anchor="middle" font-family="Inter" font-size="15.5" font-weight="650" fill="{INK}">Inflow offset</text>')
    elems.append(f'<text x="{sx(1.0):.1f}" y="203" text-anchor="middle" font-family="JetBrains Mono" font-size="15" fill="{MUTED}">1.00×</text>')
    elems.append(f'<circle cx="{sx(3.88):.1f}" cy="226" r="8" fill="{INK}"/>')
    elems.append(f'<text x="{sx(3.88):.1f}" y="182" text-anchor="middle" font-family="Inter" font-size="15.5" font-weight="650" fill="{INK}">TE-linear ΔB</text>')
    elems.append(f'<text x="{sx(3.88):.1f}" y="203" text-anchor="middle" font-family="JetBrains Mono" font-size="15" fill="{MUTED}">3.88×</text>')
    elems.append(f'<circle cx="{sx(rms_ratio):.1f}" cy="226" r="9" fill="{RED}" stroke="{PAPER}" stroke-width="1.5"/>')
    elems.append(f'<text x="{sx(rms_ratio):.1f}" y="286" text-anchor="middle" font-family="Inter" font-size="15" font-weight="650" fill="{RED}">Measured RMS</text>')
    elems.append(f'<text x="{sx(rms_ratio):.1f}" y="316" text-anchor="middle" font-family="JetBrains Mono" font-size="24" font-weight="700" fill="{RED}">{rms_ratio:.2f}×</text>')

    elems.append(f'<line x1="{rx}" y1="358" x2="1445" y2="358" stroke="{RULE}" stroke-width="1.5"/>')
    elems.append(f'<text x="{rx}" y="400" font-family="Newsreader" font-size="28" fill="{INK}">Median R² = {med_r2:.3f}</text>')
    elems.append(f'<text x="{rx}" y="434" font-family="Inter" font-size="16.5" fill="{BODY}">7 of 8 above R² = 0.90 (p = 0.0078 vs 1.00×).</text>')
    elems.append(f'<text x="{rx}" y="468" font-family="Inter" font-size="16" font-weight="600" fill="{INK}">Not pure TE-independent inflow.</text>')
    elems.append(f'<text x="{rx}" y="494" font-family="Inter" font-size="15.5" fill="{MUTED}">BOLD susceptibility and breathing B₀</text>')
    elems.append(f'<text x="{rx}" y="518" font-family="Inter" font-size="15.5" fill="{MUTED}">drift also scale linearly with TE (~3.88×).</text>')
    elems.append(f'<text x="{rx}" y="556" font-family="Inter" font-size="14.5" fill="{MUTED}">Within-subject SE across 200 trials not plotted.</text>')

    return shell(
        "CONJECTURE AUDIT  /  #233  +  FIGURE 4  ·  AWAKE MULTI-ECHO CHECK",
        "Echo-time scaling fits a magnetic-field shift, with mixed sign",
        "Ventricular CSF phase 0.1–0.9 s post-stimulus across three echo times (n = 8 awake participants, 3 T Siemens Cima.X Fit).",
        f'<svg viewBox="0 0 1480 650">{"".join(elems)}</svg>',
        "OpenNeuro ds008792  ·  3-echo GE-EPI  ·  200 events/person  ·  Dashed = linear fit to TE = 0 (for R² ≥ 0.90)",
    )


# ---------------------------------------------------------------------------
# #188 + #45 Figure 2 — Multi-metric AUROC panel + exact permutation p_2s
# ---------------------------------------------------------------------------
def build_c188_card1() -> str:
    e2 = [r for r in load("c188_esm2_scores.csv") if r["in_panel24"] == "True" and r["mode"] == "single"]
    ef = [r for r in load("c188_esmfold_scores.csv") if r["in_panel24"] == "True" and r["mode"] == "single"]
    bz = [r for r in load("c188_boltz2_scores.csv") if r["in_panel24"] == "True" and r["mode"] == "split"]
    ch = [r for r in load("c188_chai1_scores.csv") if r["mode"] == "single"]
    c45_sp = [r for r in load("c45_boltz2_scores.csv") if r["mode"] == "split"]

    def stats_188(rows, col, higher=True):
        m = 1.0 if higher else -1.0
        rep = [m * float(r[col]) for r in rows if r["cls"] != "scrambled"]
        scr = [m * float(r[col]) for r in rows if r["cls"] == "scrambled"]
        mr = [m * float(r[col]) for r in rows if r["cls"] in ("matched", "rescue")]
        mm = [m * float(r[col]) for r in rows if r["cls"] == "mismatch"]
        a_rs, _ = auroc_exact_perm(rep, scr)
        a_mm, p_mm = auroc_exact_perm(mr, mm)
        return a_rs, a_mm, p_mm, len(mr), len(mm)

    items = [
        ("ESM-2 650M", "anti-diag contact map", *stats_188(e2, "anti_diag_contact_mean", True)),
        ("ESM-2 650M", "pseudo-log-likelihood (pll_mean)", *stats_188(e2, "pll_mean", True)),
        ("ESMFold", "mean inter-arm PAE", *stats_188(ef, "mean_inter_arm_pae", False)),
        ("Boltz-2.2.1", "two-chain pLDDT", *stats_188(bz, "plddt", True)),
        ("Boltz-2.2.1", "two-chain ipTM", *stats_188(bz, "iptm", True)),
        ("Chai-1 0.6.1", "single-chain pTM (12 designs)", *stats_188(ch, "ptm", True)),
    ]
    c45_ip_pos = [float(r["ipTM"]) for r in c45_sp if r["expected_binding"] == "high"]
    c45_ip_neg = [float(r["ipTM"]) for r in c45_sp if r["expected_binding"] == "low"]
    c45_a, c45_p = auroc_exact_perm(c45_ip_pos, c45_ip_neg)

    def x(v: float) -> float: return 460 + v * 720
    elems = []
    # Axis ticks
    for tick, lbl in [(0.0, "0.00"), (0.25, "0.25"), (0.5, "0.50 random"), (0.75, "0.75"), (1.0, "1.00")]:
        dash = ' stroke-dasharray="5 5"' if tick == 0.5 else ""
        col = "#78808F" if tick == 0.5 else RULE
        elems.append(f'<line x1="{x(tick):.1f}" y1="54" x2="{x(tick):.1f}" y2="578" stroke="{col}" stroke-width="1.5"{dash}/>')
        elems.append(f'<text x="{x(tick):.1f}" y="38" text-anchor="middle" font-family="JetBrains Mono" font-size="14.5" fill="{MUTED}">{lbl}</text>')

    elems.append(f'<text x="1235" y="38" font-family="JetBrains Mono" font-size="13.5" fill="{MUTED}">Pairing-control p₂ₛ · n</text>')

    # Legend row
    elems.append(f'<circle cx="{x(0.0)+6}" cy="616" r="6.5" fill="{RED}"/>')
    elems.append(f'<text x="{x(0.0)+20}" y="621" font-family="Inter" font-size="15" font-weight="600" fill="{RED}">Matched + Rescue vs. Mismatch (pairing control)</text>')
    elems.append(f'<circle cx="{x(0.55)}" cy="616" r="6.5" fill="{BLUE}"/>')
    elems.append(f'<text x="{x(0.55)+14}" y="621" font-family="Inter" font-size="15" font-weight="600" fill="{BLUE}">Repeat vs. Scrambled</text>')

    for idx, (model, metric, a_rs, a_mm, p_mm, nmr, nmm) in enumerate(items):
        yy = 96 + idx * 72
        elems.append(f'<text x="20" y="{yy-4}" font-family="Inter" font-size="19" font-weight="660" fill="{INK}">{model}</text>')
        elems.append(f'<text x="20" y="{yy+19}" font-family="Inter" font-size="14.5" fill="{MUTED}">{metric}</text>')
        elems.append(f'<line x1="{x(a_mm):.1f}" y1="{yy}" x2="{x(a_rs):.1f}" y2="{yy}" stroke="#CFC6B8" stroke-width="5" stroke-linecap="round"/>')
        elems.append(f'<circle cx="{x(a_rs):.1f}" cy="{yy}" r="9.5" fill="{BLUE}" stroke="{PAPER}" stroke-width="2"/>')
        elems.append(f'<circle cx="{x(a_mm):.1f}" cy="{yy}" r="9.5" fill="{RED}" stroke="{PAPER}" stroke-width="2"/>')
        rs_tx = x(a_rs) + 16 if a_rs < 0.94 else x(a_rs) - 16
        rs_an = "start" if a_rs < 0.94 else "end"
        if abs(a_rs - a_mm) < 0.22:
            rs_tx = x(a_rs) + 16; rs_an = "start"
        elems.append(f'<text x="{rs_tx:.1f}" y="{yy-16}" text-anchor="{rs_an}" font-family="JetBrains Mono" font-size="14.5" font-weight="600" fill="{BLUE}">{a_rs:.2f}</text>')
        mm_tx = x(a_mm) - 16
        mm_an = "end"
        if abs(a_rs - a_mm) < 0.22:
            mm_tx = x(a_mm) - 16; mm_an = "end"
        elems.append(f'<text x="{mm_tx:.1f}" y="{yy+5}" text-anchor="{mm_an}" font-family="JetBrains Mono" font-size="15" font-weight="700" fill="{RED}">{a_mm:.2f}</text>')
        p_str = f"{p_mm:.4f}" if p_mm < 0.01 else f"{p_mm:.3f}"
        elems.append(f'<text x="1235" y="{yy+5}" font-family="JetBrains Mono" font-size="14.5" fill="{BODY}">p = {p_str}  ({nmr} vs {nmm})</text>')

    # Separate #45 row
    yy = 540
    elems.append(f'<line x1="20" y1="498" x2="1460" y2="498" stroke="{RULE}" stroke-width="1.4"/>')
    elems.append(f'<text x="20" y="{yy-4}" font-family="Inter" font-size="19" font-weight="660" fill="{INK}">Separate test, #45</text>')
    elems.append(f'<text x="20" y="{yy+19}" font-family="Inter" font-size="14.5" fill="{MUTED}">Boltz-2 two-chain ipTM (split)</text>')
    elems.append(f'<circle cx="{x(c45_a):.1f}" cy="{yy}" r="9.5" fill="{RED}" stroke="{PAPER}" stroke-width="2"/>')
    elems.append(f'<text x="{x(c45_a)+16:.1f}" y="{yy+5}" font-family="JetBrains Mono" font-size="15" font-weight="700" fill="{RED}">0.00</text>')
    elems.append(f'<text x="{x(c45_a)+72:.1f}" y="{yy+5}" font-family="Inter" font-size="14.5" fill="{MUTED}">2 intended matches scored below 4 decoys</text>')
    elems.append(f'<text x="1235" y="{yy+5}" font-family="JetBrains Mono" font-size="14.5" fill="{BODY}">p = {c45_p:.3f}  (2 vs 4)</text>')

    return shell(
        "CONJECTURE AUDIT  /  #188 + #45  +  FIGURE 2  ·  MULTI-METRIC PANEL",
        "Repeat detection was strong; pairing scores ranged from 0.00 to 0.67",
        "Multiple metrics shown per model to avoid single-metric selection. All #188 scores use synthetic composition-matched designs (unblocked exact two-sided permutation p₂ₛ; ignores cycle grouping).",
        f'<svg viewBox="0 0 1480 645">{"".join(elems)}</svg>',
        "AUROC = Mann–Whitney rank prob.  ·  Physical binding unmeasured  ·  ESM-2 contact = 0.00 vs. pll_mean = 0.65",
    )


# ---------------------------------------------------------------------------
# #188 + #45 Figure 4 — #45 split ranking inversion + exact p-values
# ---------------------------------------------------------------------------
def build_c45_card2() -> str:
    rows = [r for r in load("c45_boltz2_scores.csv") if r["mode"] == "split"]
    names = {
        "M_favored": "Matched",
        "MM_1pair": "Mismatch",
        "R_rescue": "Rescue",
        "S_scrambled": "Scrambled",
        "AV_avoided": "Avoided-pair swap",
        "PAR_parallel": "Parallel decoy",
    }
    by_pl = sorted(rows, key=lambda r: float(r["pLDDT"]), reverse=True)
    by_ip = sorted(rows, key=lambda r: float(r["ipTM"]), reverse=True)
    pos_pl = [float(r["pLDDT"]) for r in rows if r["expected_binding"] == "high"]
    neg_pl = [float(r["pLDDT"]) for r in rows if r["expected_binding"] == "low"]
    pos_ip = [float(r["ipTM"]) for r in rows if r["expected_binding"] == "high"]
    neg_ip = [float(r["ipTM"]) for r in rows if r["expected_binding"] == "low"]
    a_pl, p_pl = auroc_exact_perm(pos_pl, neg_pl)
    a_ip, p_ip = auroc_exact_perm(pos_ip, neg_ip)

    lx, rx = 510, 960
    def ry(i: int) -> float: return 148 + i * 74
    elems = []
    elems.append(f'<text x="{lx}" y="82" text-anchor="middle" font-family="Inter" font-size="18" font-weight="700" fill="{INK}">Strand confidence</text>')
    elems.append(f'<text x="{lx}" y="106" text-anchor="middle" font-family="Inter" font-size="15" fill="{MUTED}">pLDDT, per residue</text>')
    elems.append(f'<text x="{rx}" y="82" text-anchor="middle" font-family="Inter" font-size="18" font-weight="700" fill="{INK}">Interface confidence</text>')
    elems.append(f'<text x="{rx}" y="106" text-anchor="middle" font-family="Inter" font-size="15" fill="{MUTED}">ipTM, between chains</text>')

    ip_rank = {r["condition"]: i for i, r in enumerate(by_ip)}
    for i, r in enumerate(by_pl):
        cond = r["condition"]
        j = ip_rank[cond]
        is_pos = r["expected_binding"] == "high"
        col = RED if is_pos else "#ABA398"
        sw = 4.2 if is_pos else 2.2
        y1, y2 = ry(i), ry(j)
        elems.append(f'<path d="M{lx},{y1} C{lx+190},{y1} {rx-190},{y2} {rx},{y2}" fill="none" stroke="{col}" stroke-width="{sw}"/>')

    for i, r in enumerate(by_pl):
        is_pos = r["expected_binding"] == "high"
        col = RED if is_pos else MUTED
        yy = ry(i)
        elems.append(f'<circle cx="{lx}" cy="{yy}" r="9" fill="{RED if is_pos else "#9B968D"}" stroke="{PAPER}" stroke-width="2"/>')
        elems.append(f'<text x="{lx-24}" y="{yy+6}" text-anchor="end" font-family="JetBrains Mono" font-size="16" font-weight="600" fill="{col}">{float(r["pLDDT"]):.3f}</text>')
        elems.append(f'<text x="{lx-102}" y="{yy+6}" text-anchor="end" font-family="Inter" font-size="18" font-weight="{680 if is_pos else 500}" fill="{RED if is_pos else INK}">{names[r["condition"]]}</text>')

    for j, r in enumerate(by_ip):
        is_pos = r["expected_binding"] == "high"
        col = RED if is_pos else MUTED
        yy = ry(j)
        note = ""
        if r["condition"] == "PAR_parallel":
            note = "wrong orientation, top score"
        elif r["condition"] == "M_favored":
            note = "last place, all 5 clashes (<1.5 Å)"
        elems.append(f'<circle cx="{rx}" cy="{yy}" r="9" fill="{RED if is_pos else "#9B968D"}" stroke="{PAPER}" stroke-width="2"/>')
        elems.append(f'<text x="{rx+24}" y="{yy+6}" text-anchor="start" font-family="JetBrains Mono" font-size="16" font-weight="600" fill="{col}">{float(r["ipTM"]):.3f}</text>')
        elems.append(f'<text x="{rx+100}" y="{yy+6}" text-anchor="start" font-family="Inter" font-size="18" font-weight="{680 if is_pos else 500}" fill="{RED if is_pos else INK}">{names[r["condition"]]}</text>')
        if note:
            elems.append(f'<text x="{rx+260}" y="{yy+6}" text-anchor="start" font-family="Newsreader" font-style="italic" font-size="16.5" fill="{MUTED}">{note}</text>')

    elems.append(f'<text x="48" y="602" font-family="Inter" font-size="16" font-weight="580" fill="{MUTED}">Split (dimer) mode · 2 positives vs 4 decoys</text>')
    elems.append(f'<text x="{lx}" y="602" text-anchor="middle" font-family="JetBrains Mono" font-size="17" font-weight="700" fill="{INK}">AUROC {a_pl:.3f} (7/8)</text>')
    elems.append(f'<text x="{lx}" y="626" text-anchor="middle" font-family="JetBrains Mono" font-size="14" fill="{MUTED}">exact p₂ₛ = {p_pl:.4f} (n.s.)</text>')
    elems.append(f'<text x="735" y="602" text-anchor="middle" font-family="Inter" font-size="22" fill="{MUTED}">→</text>')
    elems.append(f'<text x="{rx}" y="602" text-anchor="middle" font-family="JetBrains Mono" font-size="17" font-weight="700" fill="{RED}">AUROC {a_ip:.3f} (0/8)</text>')
    elems.append(f'<text x="{rx}" y="626" text-anchor="middle" font-family="JetBrains Mono" font-size="14" fill="{MUTED}">exact p₂ₛ = {p_ip:.4f} (n.s.)</text>')
    elems.append(f'<text x="1448" y="602" text-anchor="end" font-family="Inter" font-size="14" fill="{MUTED}">C(6,2) = 15 labelings · neither p &lt; 0.05</text>')
    elems.append(f'<text x="1448" y="626" text-anchor="end" font-family="Inter" font-size="13.5" fill="{MUTED}">Single-chain: pLDDT p₂ₛ=0.333, ipTM flat (1.0)</text>')

    return shell(
        "CONJECTURE AUDIT  /  #45  +  FIGURE 4  ·  SEPARATE 12-DESIGN TEST",
        "Two confidence scores, opposite rankings — neither statistically decisive",
        "Boltz-2.2.1 MSA-free two-chain (split) runs on six synthetic designs sharing 8 pairwise comparisons. Same two positive designs drive both panels.",
        f'<svg viewBox="0 0 1480 650">{"".join(elems)}</svg>',
        "c45_boltz2_scores.csv  ·  6 split + 6 single-chain runs  ·  Synthetic double-swap designs, physical binding unmeasured",
    )


# ---------------------------------------------------------------------------
# #188 Figure 3 — 140 ns MD trajectories (distinguishing MM1 vs R1!)
# ---------------------------------------------------------------------------
def build_c188_card3() -> str:
    traj = load("c188_openmm_md_trajectories.csv")
    groups: dict[tuple[str, str], list[tuple[float, float]]] = {}
    for r in traj:
        key = (r["construct"], r["rep"])
        groups.setdefault(key, []).append((float(r["time_ns"]), float(r["ca_rmsd_A"])))
    for k in groups:
        groups[k].sort()

    def x(t: float) -> float: return 95 + (t / 20.0) * 900
    def y(rmsd: float) -> float: return 572 - (rmsd / 10.0) * 470
    elems = []
    for v in (0, 2, 4, 6, 8, 10):
        yy = y(v)
        elems.append(f'<line x1="{x(0)}" y1="{yy:.1f}" x2="{x(20)}" y2="{yy:.1f}" stroke="{RULE}" stroke-width="1.2"/>')
        elems.append(f'<text x="{x(0)-16}" y="{yy+5:.1f}" text-anchor="end" font-family="JetBrains Mono" font-size="15.5" fill="{MUTED}">{v}</text>')
    for t in (0, 5, 10, 15, 20):
        lbl = f"{t} ns" if t == 20 else str(t)
        elems.append(f'<text x="{x(t):.1f}" y="606" text-anchor="middle" font-family="JetBrains Mono" font-size="15.5" fill="{MUTED}">{lbl}</text>')
    elems.append(f'<text x="{x(0)}" y="54" font-family="Inter" font-size="17" font-weight="600" fill="{MUTED}">Drift from equilibrated starting frame (Cα RMSD, Å)</text>')

    style_map = {
        "M1_single": (BLUE, "", 3.0),
        "MM1_single": (RED, "", 3.0),
        "R1_single": (AMBER, "10 6", 3.0),
    }
    for (cons, rep), pts in sorted(groups.items()):
        col, dash, sw = style_map[cons]
        # 1-ns rolling mean (window = 5 frames of 0.2 ns)
        sm = []
        for i in range(len(pts)):
            lo = max(0, i - 2)
            hi = min(len(pts), i + 3)
            sm.append((pts[i][0], statistics.mean(p[1] for p in pts[lo:hi])))
        poly = " ".join(f"{x(t):.1f},{y(v):.1f}" for t, v in sm)
        d_attr = f' stroke-dasharray="{dash}"' if dash else ""
        elems.append(f'<polyline points="{poly}" fill="none" stroke="{col}" stroke-width="{sw}"{d_attr}/>')

    lx = 1045
    elems.append(f'<line x1="{lx}" y1="150" x2="{lx+38}" y2="150" stroke="{RED}" stroke-width="3.2"/>')
    elems.append(f'<text x="{lx+48}" y="156" font-family="Inter" font-size="20" font-weight="680" fill="{RED}">Mismatch (MM1) · 2 runs</text>')
    elems.append(f'<text x="{lx}" y="186" font-family="Inter" font-size="15.5" fill="{BODY}">Construct mean: 6.08 Å (runs: 4.89, 7.26 Å)</text>')
    elems.append(f'<text x="{lx}" y="210" font-family="Inter" font-size="15" fill="{MUTED}">Extended helical hairpin · 42k atoms · 0.02 H-bonds</text>')

    elems.append(f'<line x1="{lx}" y1="268" x2="{lx+38}" y2="268" stroke="{AMBER}" stroke-width="3.2" stroke-dasharray="10 6"/>')
    elems.append(f'<text x="{lx+48}" y="274" font-family="Inter" font-size="20" font-weight="680" fill="{AMBER}">Rescue (R1) · 2 runs</text>')
    elems.append(f'<text x="{lx}" y="304" font-family="Inter" font-size="15.5" fill="{BODY}">Construct mean: 5.49 Å (runs: 5.03, 5.95 Å)</text>')
    elems.append(f'<text x="{lx}" y="328" font-family="Inter" font-size="15" fill="{MUTED}">Extended helical hairpin · 38k atoms · 0.02 H-bonds</text>')

    elems.append(f'<line x1="{lx}" y1="408" x2="{lx+38}" y2="408" stroke="{BLUE}" stroke-width="3.2"/>')
    elems.append(f'<text x="{lx+48}" y="414" font-family="Inter" font-size="20" font-weight="680" fill="{BLUE}">Matched (M1) · 3 runs</text>')
    elems.append(f'<text x="{lx}" y="444" font-family="Inter" font-size="15.5" fill="{BODY}">Construct mean: 2.20 Å (runs: 1.94–2.40 Å)</text>')
    elems.append(f'<text x="{lx}" y="468" font-family="Inter" font-size="15" fill="{MUTED}">Compact β-like fold · 9.4k atoms · 8.53 H-bonds</text>')

    elems.append(f'<line x1="{lx}" y1="510" x2="1455" y2="510" stroke="{RULE}" stroke-width="1.4"/>')
    elems.append(f'<text x="{lx}" y="542" font-family="Inter" font-size="14.5" fill="{MUTED}">First saved frame is t = 0.2 ns (post-equilibration),</text>')
    elems.append(f'<text x="{lx}" y="564" font-family="Inter" font-size="14.5" fill="{MUTED}">so curves begin at 1.4–3.3 Å rather than 0.0 Å.</text>')

    return shell(
        "CONJECTURE AUDIT  /  #188  +  FIGURE 3  ·  140 NS MOLECULAR DYNAMICS",
        "The “stable” matched pair began in a different starting fold",
        "Mismatch (solid red) and Rescue (dashed amber) both started as extended helical hairpins in ~4.1–4.5× larger water boxes than Matched (compact β-like).",
        f'<svg viewBox="0 0 1480 635">{"".join(elems)}</svg>',
        "OpenMM 8.6.1, AMBER14SB + TIP3P, 300 K  ·  7 × 20 ns = 140 ns  ·  Lines: 1-ns rolling mean  ·  Labels: last-10-ns means",
    )


# ---------------------------------------------------------------------------
# #255 Figure 2 — Same-stool crossover (with 141/159 denominators + y ticks!)
# ---------------------------------------------------------------------------
def build_c255_card1() -> str:
    def x(i: int) -> float: return 280 + i * 380
    def y(val: float) -> float: return 556 - (val / 60.0) * 430
    elems = []
    for tick in range(0, 61, 10):
        yy = y(tick)
        elems.append(f'<line x1="170" y1="{yy:.1f}" x2="1125" y2="{yy:.1f}" stroke="{RULE}" stroke-width="1.2"/>')
        elems.append(f'<text x="150" y="{yy+6:.1f}" text-anchor="end" font-family="JetBrains Mono" font-size="15.5" fill="{MUTED}">{tick}</text>')
    elems.append(f'<text x="170" y="76" font-family="Inter" font-size="16.5" font-weight="600" fill="{MUTED}">Reference genomes matched (≥ 2 kb aligned, MAPQ ≥ 20)</text>')

    plats = [
        ("Oxford Nanopore", "R10.4.1 · native DNA", 3, 23),
        ("PacBio HiFi", "Revio · native DNA", 53, 12),
        ("Illumina", "NextSeq 2000 · PCR", 13, 12),
    ]
    for i, (p1, p2, g, c) in enumerate(plats):
        xx = x(i)
        elems.append(f'<line x1="{xx}" y1="{y(0)}" x2="{xx}" y2="{y(60)}" stroke="#D6CEC2" stroke-width="1.4"/>')
        elems.append(f'<text x="{xx}" y="592" text-anchor="middle" font-family="Inter" font-size="18.5" font-weight="660" fill="{INK}">{p1}</text>')
        elems.append(f'<text x="{xx}" y="615" text-anchor="middle" font-family="Inter" font-size="15" fill="{MUTED}">{p2}</text>')

    # Connecting lines
    elems.append(f'<polyline points="{x(0)},{y(3):.1f} {x(1)},{y(53):.1f} {x(2)},{y(13):.1f}" fill="none" stroke="{RED}" stroke-width="4.2"/>')
    elems.append(f'<polyline points="{x(0)},{y(23):.1f} {x(1)},{y(12):.1f} {x(2)},{y(12):.1f}" fill="none" stroke="{PINE}" stroke-width="4.2"/>')
    for i, (_, _, g, c) in enumerate(plats):
        xx = x(i)
        elems.append(f'<circle cx="{xx}" cy="{y(g):.1f}" r="9" fill="{RED}" stroke="{PAPER}" stroke-width="2"/>')
        elems.append(f'<circle cx="{xx}" cy="{y(c):.1f}" r="9" fill="{PINE}" stroke="{PAPER}" stroke-width="2"/>')
        elems.append(f'<text x="{xx-18 if i==0 else xx+16}" y="{y(g)+6:.1f}" text-anchor="{"end" if i==0 else "start"}" font-family="Newsreader" font-size="28" fill="{RED}">{g}</text>')
        dy_c = 34 if i == 1 else (34 if i == 2 else 6)
        if i == 2:
            elems.pop()  # remove default g label to place cleanly above
            elems.append(f'<text x="{xx+16}" y="{y(g)-14:.1f}" text-anchor="start" font-family="Newsreader" font-size="28" fill="{RED}">{g}</text>')
        elems.append(f'<text x="{xx-18 if i==0 else (xx if i==1 else xx+16)}" y="{y(c)+dy_c:.1f}" text-anchor="{"end" if i==0 else ("middle" if i==1 else "start")}" font-family="Newsreader" font-size="28" fill="{PINE}">{c}</text>')

    rx = 1175
    elems.append(f'<text x="{rx}" y="160" font-family="Newsreader" font-size="40" fill="{RED}">53 vs. 3</text>')
    elems.append(f'<text x="{rx}" y="196" font-family="Inter" font-size="18" font-weight="640" fill="{INK}">Gubaphage ref. matches (/141)</text>')
    elems.append(f'<text x="{rx}" y="226" font-family="Inter" font-size="15.5" fill="{MUTED}">HiFi 37.6% · ONT 2.1% · Illumina 9.2%</text>')
    elems.append(f'<line x1="{rx}" y1="262" x2="1465" y2="262" stroke="{RULE}" stroke-width="1.4"/>')
    elems.append(f'<text x="{rx}" y="312" font-family="Newsreader" font-size="34" fill="{PINE}">12 vs. 23</text>')
    elems.append(f'<text x="{rx}" y="346" font-family="Inter" font-size="18" font-weight="640" fill="{INK}">Control ref. matches (/159)</text>')
    elems.append(f'<text x="{rx}" y="376" font-family="Inter" font-size="15.5" fill="{MUTED}">HiFi 7.5% · ONT 14.5% · Illumina 7.5%</text>')
    elems.append(f'<line x1="{rx}" y1="412" x2="1465" y2="412" stroke="{RULE}" stroke-width="1.4"/>')
    elems.append(f'<text x="{rx}" y="452" font-family="Inter" font-size="15" font-weight="600" fill="{INK}">Important caveat:</text>')
    elems.append(f'<text x="{rx}" y="476" font-family="Inter" font-size="14.5" fill="{MUTED}">Several references can match one virus,</text>')
    elems.append(f'<text x="{rx}" y="498" font-family="Inter" font-size="14.5" fill="{MUTED}">and Illumina also missed 40 of 53 HiFi</text>')
    elems.append(f'<text x="{rx}" y="520" font-family="Inter" font-size="14.5" fill="{MUTED}">matches — coverage &amp; prep also matter.</text>')

    return shell(
        "CONJECTURE AUDIT  /  #255  +  FIGURE 2  ·  ONE STOOL SPECIMEN (21BR240s1)",
        "Platform choice shifted reference-genome matches sharply in one stool",
        "All three platforms queried the same 300-genome UHGV panel (141 Flandersviridae / Gubaphage references + 159 GC-matched controls).",
        f'<svg viewBox="0 0 1480 645">{"".join(elems)}</svg>',
        "ENA PRJEB90666  ·  ERR15468882 (ONT), ERR15479330 (HiFi), ERR15463326 (Illumina)  ·  Counts are reference matches, not distinct viruses",
    )


# ---------------------------------------------------------------------------
# #255 Figure 3 — Basecall error by cytosine context (+ Wilson CIs + n_gen)
# ---------------------------------------------------------------------------
def build_c255_card2() -> str:
    rows = load("c255_gubaphage_basecall.csv")
    G = {"gubaphage", "gubaphage_cited"}
    def get_ctx(acc: str, ctx: str):
        sub = [r for r in rows if r["run_accession"] == acc and r["group"] in G and r["region"] == "all" and r["context"] == ctx]
        cov = sum(int(r["cov_bases"]) for r in sub)
        err = sum(int(r["mismatches"]) + int(r["deletions"]) + int(r["insertions"]) for r in sub)
        ng = len({r["uhgv_id"] for r in sub})
        p, lo, hi = wilson(err, cov)
        return p, lo, hi, err, cov, ng

    runs = [
        ("ERR7625372", "Nanopore R9.4.1", "MinION · PRJEB49168", "5.26"),
        ("ERR7625319", "Nanopore R9.4.1", "PromethION · PRJEB49168", "3.93"),
        ("ERR15468882", "Nanopore R10.4.1", "PromethION · 21BR240s1", "4.52"),
        ("ERR15479330", "PacBio HiFi", "Revio · 21BR240s1", "1.36"),
        ("ERR15463326", "Illumina", "NextSeq 2000 · 21BR240s1", "1.18 (p = 0.59)"),
    ]
    def x(p: float) -> float: return 430 + (p / 0.60) * 670
    elems = []
    for tick in (0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6):
        elems.append(f'<line x1="{x(tick):.1f}" y1="74" x2="{x(tick):.1f}" y2="554" stroke="{RULE}" stroke-width="1.2"/>')
        elems.append(f'<text x="{x(tick):.1f}" y="586" text-anchor="middle" font-family="JetBrains Mono" font-size="14.5" fill="{MUTED}">{int(tick*100)}%</text>')
    elems.append(f'<text x="1155" y="54" font-family="Inter" font-size="14" font-weight="600" fill="{MUTED}">OR (non-GCA vs GCA)</text>')
    elems.append(f'<text x="1315" y="54" font-family="Inter" font-size="14" font-weight="600" fill="{MUTED}">Base counts (GCA / non)</text>')

    # Legend
    elems.append(f'<circle cx="440" cy="48" r="7" fill="{PINE}"/>')
    elems.append(f'<text x="454" y="53" font-family="Inter" font-size="14.5" font-weight="600" fill="{PINE}">Inside GCA</text>')
    elems.append(f'<circle cx="574" cy="48" r="7" fill="{ELEV}" stroke="{RED}" stroke-width="2.5"/>')
    elems.append(f'<text x="588" y="53" font-family="Inter" font-size="14.5" font-weight="600" fill="{RED}">CC pairs</text>')
    elems.append(f'<circle cx="696" cy="48" r="7" fill="{RED}"/>')
    elems.append(f'<text x="710" y="53" font-family="Inter" font-size="14.5" font-weight="600" fill="{RED}">All C outside GCA (95% Wilson CI)</text>')

    for idx, (acc, name, sub, or_s) in enumerate(runs):
        yy = 128 + idx * 92
        if idx == 3:
            elems.append(f'<line x1="20" y1="{yy-48}" x2="1460" y2="{yy-48}" stroke="#CFC6B8" stroke-width="1.4" stroke-dasharray="5 5"/>')
        gca = get_ctx(acc, "GCA_C")
        cc = get_ctx(acc, "CC_C")
        non = get_ctx(acc, "non_GCA_C")
        elems.append(f'<text x="20" y="{yy-4}" font-family="Inter" font-size="19" font-weight="660" fill="{INK}">{name}</text>')
        elems.append(f'<text x="20" y="{yy+19}" font-family="Inter" font-size="14.5" fill="{MUTED}">{sub} · n = {non[5]} gen.</text>')
        elems.append(f'<line x1="{x(gca[0]):.1f}" y1="{yy}" x2="{x(non[0]):.1f}" y2="{yy}" stroke="#EBCBC1" stroke-width="8" stroke-linecap="round"/>')
        # Wilson CIs
        for pt, col in [(gca, PINE), (non, RED)]:
            elems.append(f'<line x1="{x(pt[1]):.1f}" y1="{yy}" x2="{x(pt[2]):.1f}" y2="{yy}" stroke="{col}" stroke-width="2.4"/>')
        elems.append(f'<circle cx="{x(gca[0]):.1f}" cy="{yy}" r="8" fill="{PINE}" stroke="{PAPER}" stroke-width="1.5"/>')
        elems.append(f'<circle cx="{x(non[0]):.1f}" cy="{yy}" r="8" fill="{RED}" stroke="{PAPER}" stroke-width="1.5"/>')
        elems.append(f'<circle cx="{x(cc[0]):.1f}" cy="{yy}" r="8" fill="{PAPER}" stroke="{RED}" stroke-width="2.5"/>')
        # Non-overlapping labels
        elems.append(f'<text x="{x(gca[1])-12:.1f}" y="{yy+5}" text-anchor="end" font-family="JetBrains Mono" font-size="14.5" font-weight="650" fill="{PINE}">{gca[0]*100:.1f}%</text>')
        if idx < 3:
            elems.append(f'<text x="{x(non[2])+12:.1f}" y="{yy+5}" font-family="JetBrains Mono" font-size="14.5" font-weight="700" fill="{RED}">{non[0]*100:.1f}%</text>')
            elems.append(f'<text x="{x(cc[0]):.1f}" y="{yy+27}" text-anchor="middle" font-family="JetBrains Mono" font-size="13" fill="{RED}">CC {cc[0]*100:.1f}%</text>')
        else:
            elems.append(f'<text x="{x(cc[0])+14:.1f}" y="{yy-5}" font-family="JetBrains Mono" font-size="13.5" font-weight="650" fill="{RED}">{non[0]*100:.1f}% non-GCA · CC {cc[0]*100:.1f}%</text>')
        elems.append(f'<text x="1155" y="{yy+5}" font-family="JetBrains Mono" font-size="15" font-weight="650" fill="{INK}">{or_s}</text>')
        elems.append(f'<text x="1315" y="{yy-3}" font-family="JetBrains Mono" font-size="13" fill="{BODY}">{gca[3]}/{gca[4]:,} GCA</text>')
        elems.append(f'<text x="1315" y="{yy+16}" font-family="JetBrains Mono" font-size="13" fill="{MUTED}">{non[3]:,}/{non[4]:,} non</text>')

    return shell(
        "CONJECTURE AUDIT  /  #255  +  FIGURE 3  ·  BASECALLING ERROR BY MOTIF",
        "Nanopore cytosine error is strongest outside GCA — not absent inside it",
        "Pooled sequenced-strand error rates across Gubaphage references. R9.4.1 GCA error remained 16.3–21.1%; R10.4.1 GCA denominator is 165 bases (11 errors).",
        f'<svg viewBox="0 0 1480 620">{"".join(elems)}</svg>',
        "ENA PRJEB90666, PRJEB49168  ·  MAPQ ≥ 20  ·  Wilson CIs assume independent bases (read/genome clustering widens true uncertainty)",
    )


# ---------------------------------------------------------------------------
# #255 Figure 4 — AT-rich 1-kb windows (explicit n=1 genome warnings!)
# ---------------------------------------------------------------------------
def build_c255_card3() -> str:
    rows = load("c255_gubaphage_basecall.csv")
    G = {"gubaphage", "gubaphage_cited"}
    def get_reg(acc: str, reg: str):
        sub = [r for r in rows if r["run_accession"] == acc and r["group"] in G and r["region"] == reg and r["context"] == "non_GCA_C"]
        cov = sum(int(r["cov_bases"]) for r in sub)
        err = sum(int(r["mismatches"]) + int(r["deletions"]) + int(r["insertions"]) for r in sub)
        ng = len({r["uhgv_id"] for r in sub})
        p, lo, hi = wilson(err, cov)
        return p, lo, hi, err, cov, ng

    runs = [
        ("ERR7625372", "Nanopore R9.4.1", "MinION"),
        ("ERR7625319", "Nanopore R9.4.1", "PromethION"),
        ("ERR15468882", "Nanopore R10.4.1", "PromethION · 21BR240s1"),
        ("ERR15479330", "PacBio HiFi", "Revio · 21BR240s1"),
        ("ERR15463326", "Illumina", "NextSeq 2000 · 21BR240s1"),
    ]
    def x(p: float) -> float: return 430 + (p / 0.60) * 690
    elems = []
    for tick in (0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6):
        elems.append(f'<line x1="{x(tick):.1f}" y1="74" x2="{x(tick):.1f}" y2="540" stroke="{RULE}" stroke-width="1.2"/>')
        elems.append(f'<text x="{x(tick):.1f}" y="572" text-anchor="middle" font-family="JetBrains Mono" font-size="14.5" fill="{MUTED}">{int(tick*100)}%</text>')
    elems.append(f'<text x="1165" y="54" font-family="Inter" font-size="14" font-weight="600" fill="{MUTED}">Change (pts)</text>')
    elems.append(f'<text x="1290" y="54" font-family="Inter" font-size="14" font-weight="600" fill="{MUTED}">Inside AT-rich 1 kb</text>')

    elems.append(f'<circle cx="440" cy="48" r="7" fill="{RED}"/>')
    elems.append(f'<text x="454" y="53" font-family="Inter" font-size="14.5" font-weight="600" fill="{RED}">Inside AT-rich 1 kb (95% Wilson CI)</text>')
    elems.append(f'<circle cx="755" cy="48" r="7" fill="{PAPER}" stroke="{RED}" stroke-width="2.5"/>')
    elems.append(f'<text x="769" y="53" font-family="Inter" font-size="14.5" font-weight="600" fill="{INK}">Rest of genome</text>')

    for idx, (acc, name, sub) in enumerate(runs):
        yy = 126 + idx * 88
        if idx == 3:
            elems.append(f'<line x1="20" y1="{yy-46}" x2="1460" y2="{yy-46}" stroke="#CFC6B8" stroke-width="1.4" stroke-dasharray="5 5"/>')
        in_r = get_reg(acc, "inside_AT_1kb")
        out_r = get_reg(acc, "outside_AT_1kb")
        delta = (in_r[0] - out_r[0]) * 100
        col = RED if idx < 3 else PINE
        elems.append(f'<text x="20" y="{yy-4}" font-family="Inter" font-size="19" font-weight="660" fill="{INK}">{name}</text>')
        elems.append(f'<text x="20" y="{yy+19}" font-family="Inter" font-size="14.5" fill="{MUTED}">{sub}</text>')
        elems.append(f'<line x1="{x(in_r[0]):.1f}" y1="{yy}" x2="{x(out_r[0]):.1f}" y2="{yy}" stroke="{col}" stroke-width="3.2"/>')
        elems.append(f'<line x1="{x(in_r[1]):.1f}" y1="{yy}" x2="{x(in_r[2]):.1f}" y2="{yy}" stroke="{col}" stroke-width="6" opacity="0.28"/>')
        elems.append(f'<circle cx="{x(out_r[0]):.1f}" cy="{yy}" r="8" fill="{PAPER}" stroke="{col}" stroke-width="2.5"/>')
        elems.append(f'<circle cx="{x(in_r[0]):.1f}" cy="{yy}" r="8" fill="{col}" stroke="{PAPER}" stroke-width="1.5"/>')
        if idx < 3:
            elems.append(f'<text x="{x(in_r[0])-14:.1f}" y="{yy+5}" text-anchor="end" font-family="JetBrains Mono" font-size="14.5" font-weight="700" fill="{col}">{in_r[0]*100:.1f}%</text>')
            elems.append(f'<text x="{x(out_r[0])+14:.1f}" y="{yy+5}" font-family="JetBrains Mono" font-size="14.5" fill="{BODY}">{out_r[0]*100:.1f}%</text>')
        else:
            elems.append(f'<text x="{max(x(in_r[0]), x(out_r[0]))+16:.1f}" y="{yy+5}" font-family="JetBrains Mono" font-size="14" font-weight="650" fill="{col}">{out_r[0]*100:.1f}% → {in_r[0]*100:.1f}%</text>')
        elems.append(f'<text x="1165" y="{yy+5}" font-family="JetBrains Mono" font-size="15.5" font-weight="700" fill="{col}">{delta:+.1f}</text>')
        warn = "  ⚠" if in_r[5] == 1 else ""
        elems.append(f'<text x="1290" y="{yy-3}" font-family="JetBrains Mono" font-size="13.5" font-weight="{700 if in_r[5]==1 else 500}" fill="{RED if in_r[5]==1 else BODY}">n = {in_r[5]} gen.{warn}</text>')
        elems.append(f'<text x="1290" y="{yy+16}" font-family="JetBrains Mono" font-size="13" fill="{MUTED}">{in_r[3]:,} / {in_r[4]:,} C bases</text>')

    return shell(
        "CONJECTURE AUDIT  /  #255  +  FIGURE 4  ·  AT-RICH 1-KB WINDOWS (SMALL N)",
        "Lower error in AT-rich 1-kb windows — based on 1–5 Nanopore genomes",
        "Non-GCA cytosine error inside each genome’s most AT-rich 1-kb window vs. rest of genome. Both R10.4.1 (14/242 bases) and R9.4.1 PromethION cover only n = 1 genome.",
        f'<svg viewBox="0 0 1480 615">{"".join(elems)}</svg>',
        "ENA PRJEB90666, PRJEB49168  ·  MAPQ ≥ 20  ·  Chemical identity unmeasured (requires LC-MS/MS)",
    )


# ---------------------------------------------------------------------------
# #98 Figure 2 — Two-species strip plot (EXACT OR=0.044 vs OR=0.011 fix!)
# ---------------------------------------------------------------------------
def build_c98_card1() -> str:
    rows = load("c98_crispr_sites.csv")
    aa_g = [r for r in rows if r["system"] == "A_aminovalerica" and r["group"] == "guided_TTC_PAM"]
    aa_u = [r for r in rows if r["system"] == "A_aminovalerica" and r["group"] in ("unguided_TTC_motif6", "unguided_TTC_random")]
    aa_np = [r for r in rows if r["system"] == "A_aminovalerica" and r["group"] == "spacer_hit_nonPAM"]
    fc_c = [r for r in rows if r["system"] == "F_columnare" and r["group"] == "guided_close_PAM"]
    fc_u = [r for r in rows if r["system"] == "F_columnare" and r["group"] == "unguided_TAAA_motif7"]
    fc_ggcc = [r for r in rows if r["system"] == "F_columnare" and r["group"] == "methyl_ctrl_GGCC"]
    fc_2mm = next(r for r in rows if r["system"] == "F_columnare" and r["group"] == "guided_2mm_PAM")
    fc_sh = next(r for r in rows if r["system"] == "F_columnare" and r["group"] == "other_target" and float(r["mismatches"]) == 0.0)

    def x(ratio: float) -> float: return 70 + (min(ratio, 1.85) / 1.85) * 1340
    def jitter(idx: int, amp: float = 34.0) -> float:
        return (((idx * 37) % 100) / 100.0 - 0.5) * 2.0 * amp

    elems = []
    # x-axis
    for t in (0, 0.25, 0.5, 0.75, 1.0, 1.25, 1.5, 1.75):
        dash = ' stroke-dasharray="5 5"' if t == 1.0 else ""
        elems.append(f'<line x1="{x(t):.1f}" y1="540" x2="{x(t):.1f}" y2="550" stroke="{MUTED}" stroke-width="1.4"/>')
        lbl = "1.0 = normal" if t == 1.0 else f"{t:g}"
        elems.append(f'<text x="{x(t):.1f}" y="572" text-anchor="middle" font-family="JetBrains Mono" font-size="14" fill="{MUTED}">{lbl}</text>')
    elems.append(f'<line x1="{x(0)}" y1="540" x2="{x(1.85)}" y2="540" stroke="{MUTED}" stroke-width="1.4"/>')
    elems.append(f'<line x1="{x(1.0):.1f}" y1="60" x2="{x(1.0):.1f}" y2="540" stroke="#C7BEB1" stroke-width="1.4" stroke-dasharray="5 5"/>')
    elems.append(f'<text x="{x(0)}" y="606" font-family="Inter" font-size="16" font-weight="600" fill="{INK}">Nanopore read accuracy at site ÷ accuracy of flanking DNA (ratio)</text>')
    elems.append(f'<text x="{x(0)}" y="628" font-family="Inter" font-size="14" fill="{MUTED}">Note: raw exact-match percentages are quoted in text below; the horizontal axis plots flank-normalized ratios.</text>')

    # Row 1: A. aminovalerica
    y1 = 165
    elems.append(f'<text x="70" y="64" font-family="Newsreader" font-style="italic" font-size="25" fill="{INK}">Anaerocolumna aminovalerica</text>')
    elems.append(f'<text x="382" y="63" font-family="Inter" font-size="15.5" fill="{MUTED}">Type I-C Cascade · TTC PAM · Illumina cross-check available</text>')
    for idx, r in enumerate(aa_u):
        elems.append(f'<circle cx="{x(float(r["pam_to_flank_ratio"])):.1f}" cy="{y1+jitter(idx, 38):.1f}" r="4.8" fill="#C8C0B4"/>')
    for idx, r in enumerate(aa_np):
        elems.append(f'<circle cx="{x(float(r["pam_to_flank_ratio"])):.1f}" cy="{y1+jitter(idx+20, 26):.1f}" r="7.5" fill="{PAPER}" stroke="{PINE}" stroke-width="2.6"/>')
    for idx, r in enumerate(aa_g):
        if r["site_id"] == "aa_sp20_mm6_5":
            elems.append(f'<circle cx="{x(float(r["pam_to_flank_ratio"])):.1f}" cy="{y1-10:.1f}" r="8.5" fill="{PAPER}" stroke="{RED}" stroke-width="3"/>')
            elems.append(f'<text x="{x(float(r["pam_to_flank_ratio"])):.1f}" y="{y1-60:.1f}" text-anchor="middle" font-family="Inter" font-size="14" font-weight="650" fill="{INK}">aa_sp20 (6 mm): 87.7% exact</text>')
            elems.append(f'<line x1="{x(float(r["pam_to_flank_ratio"])):.1f}" y1="{y1-52:.1f}" x2="{x(float(r["pam_to_flank_ratio"])):.1f}" y2="{y1-20:.1f}" stroke="{RED}" stroke-width="1.5"/>')
        else:
            elems.append(f'<circle cx="{x(float(r["pam_to_flank_ratio"])):.1f}" cy="{y1+jitter(idx*7, 22):.1f}" r="8.5" fill="{RED}" stroke="{PAPER}" stroke-width="1.5"/>')
    # Exact OR block (FIXED!)
    elems.append(f'<text x="70" y="232" font-family="Inter" font-size="16" font-weight="700" fill="{RED}">5 of 6 candidates disrupted (post-hoc subset):</text>')
    elems.append(f'<text x="70" y="255" font-family="Inter" font-size="15" fill="{BODY}">6.40% exact (74/1,157) vs. 86.15% unguided  ·  <tspan font-weight="700" fill="{RED}">OR = 0.011</tspan></text>')
    elems.append(f'<text x="70" y="278" font-family="Inter" font-size="15" fill="{BODY}">All 6 pooled: 21.37% (303/1,418)  ·  <tspan font-weight="700" fill="{INK}">OR = 0.044</tspan>   (sp3 also has 6 mm: 21.5%)</text>')
    elems.append(f'<text x="1410" y="132" text-anchor="end" font-family="Inter" font-size="15" fill="{MUTED}">105 unguided TTC sites</text>')
    elems.append(f'<text x="1410" y="153" text-anchor="end" font-family="JetBrains Mono" font-size="14.5" fill="{BODY}">86.15% exact</text>')
    elems.append(f'<text x="{x(1.05)+30:.1f}" y="236" font-family="Inter" font-size="14" font-weight="600" fill="{PINE}">3 non-PAM spacer matches (81.8–91.2% exact)</text>')

    # Divider
    elems.append(f'<line x1="70" y1="305" x2="1410" y2="305" stroke="{RULE}" stroke-width="1.4"/>')

    # Row 2: F. columnare
    y2 = 415
    elems.append(f'<text x="70" y="340" font-family="Newsreader" font-style="italic" font-size="25" fill="{INK}">Flavobacterium columnare</text>')
    elems.append(f'<text x="355" y="339" font-family="Inter" font-size="15.5" fill="{MUTED}">Type II-C Cas9 · NNNNNTAAA PAM · No Illumina cross-check in dataset</text>')
    for idx, r in enumerate(fc_u):
        elems.append(f'<circle cx="{x(float(r["pam_to_flank_ratio"])):.1f}" cy="{y2+jitter(idx, 40):.1f}" r="4.6" fill="#C8C0B4"/>')
    for idx, r in enumerate(fc_c):
        elems.append(f'<circle cx="{x(float(r["pam_to_flank_ratio"])):.1f}" cy="{y2+jitter(idx*11, 18):.1f}" r="8.5" fill="{RED}" stroke="{PAPER}" stroke-width="1.5"/>')
    # shifted PAM and 2mm controls
    for r, lbl, dy in [(fc_sh, "shifted PAM: ratio 0.82 (48.3% raw)", 52), (fc_2mm, "2 mm: ratio 1.09 (60.0% raw)", 52)]:
        xx = x(float(r["pam_to_flank_ratio"]))
        elems.append(f'<circle cx="{xx:.1f}" cy="{y2:.1f}" r="7.5" fill="{PAPER}" stroke="{PINE}" stroke-width="2.6"/>')
    elems.append(f'<line x1="{x(float(fc_sh["pam_to_flank_ratio"])):.1f}" y1="{y2+8}" x2="{x(float(fc_sh["pam_to_flank_ratio"])):.1f}" y2="{y2+50}" stroke="{PINE}" stroke-width="1.4"/>')
    elems.append(f'<line x1="{x(float(fc_2mm["pam_to_flank_ratio"])):.1f}" y1="{y2+8}" x2="{x(float(fc_2mm["pam_to_flank_ratio"])):.1f}" y2="{y2+50}" stroke="{PINE}" stroke-width="1.4"/>')
    elems.append(f'<text x="{x(0.95):.1f}" y="{y2+68}" text-anchor="middle" font-family="Inter" font-size="13.5" font-weight="600" fill="{PINE}">shifted PAM: 0.824 (48.3% raw)  ·  2-mm control: 1.090 (60.0% raw)</text>')
    # methylated GGCC median marker
    med_ggcc = statistics.median(float(r["pam_to_flank_ratio"]) for r in fc_ggcc)
    elems.append(f'<polygon points="{x(med_ggcc):.1f},{y2-46} {x(med_ggcc)-7:.1f},{y2-58} {x(med_ggcc)+7:.1f},{y2-58}" fill="#6E46B8"/>')
    elems.append(f'<text x="{x(med_ggcc)+12:.1f}" y="{y2-48}" font-family="Inter" font-size="13.5" font-weight="600" fill="#6E46B8">methylated GGCC median: {med_ggcc:.3f} (n = 80)</text>')

    elems.append(f'<text x="70" y="486" font-family="Inter" font-size="16" font-weight="700" fill="{RED}">5 of 5 close targets below flank: 10.0–22.5% raw exact</text>')
    elems.append(f'<text x="70" y="510" font-family="Inter" font-size="14.5" fill="{BODY}">Median ratio 0.167 vs. 1.023  ·  <tspan font-weight="700" fill="{INK}">exact MWU p = 4.1 × 10⁻⁹ (one-sided; ≈ 8.2 × 10⁻⁹ two-sided)</tspan></text>')
    elems.append(f'<text x="1410" y="388" text-anchor="end" font-family="Inter" font-size="15" fill="{MUTED}">180 unguided TAAA sites</text>')
    elems.append(f'<text x="1410" y="409" text-anchor="end" font-family="JetBrains Mono" font-size="14.5" fill="{BODY}">median ratio 1.023</text>')

    return shell(
        "CONJECTURE AUDIT  /  #98  +  FIGURE 2  ·  TWO BACTERIAL SPECIES",
        "Reduced Nanopore accuracy clustered near candidate CRISPR targets",
        "Each dot is one DNA site. Two unrelated species used different evaluation metrics; both leave the underlying physical cause unresolved.",
        f'<svg viewBox="0 0 1480 645">{"".join(elems)}</svg>',
        "SRA SRR34988030, SRR35295652 (A. aminovalerica)  ·  SRR23653020 (F. columnare ATCC 49512)  ·  c98_crispr_sites.csv",
    )


# ---------------------------------------------------------------------------
# #98 Figure 3 — Illumina cross-check with zoomed MAF 0.00–0.05 inset!
# ---------------------------------------------------------------------------
def build_c98_card2() -> str:
    rows = [r for r in load("c98_crispr_sites.csv") if r["system"] == "A_aminovalerica"]
    aa_g = [r for r in rows if r["group"] == "guided_TTC_PAM"]
    aa_u = [r for r in rows if r["group"] in ("unguided_TTC_motif6", "unguided_TTC_random")]
    aa_np = [r for r in rows if r["group"] == "spacer_hit_nonPAM"]
    snp = max(aa_u, key=lambda r: float(r["ill_max_maf"]))
    low_u = [r for r in aa_u if float(r["correct_frac"]) < 0.60 and r is not snp]

    # Main scatter: x = 0..0.35, y = 0..100%
    def mx(v: float) -> float: return 85 + (v / 0.35) * 820
    def my(f: float) -> float: return 550 - f * 465
    elems = []
    # Noise band <= 0.028
    elems.append(f'<rect x="{mx(0):.1f}" y="{my(1.0):.1f}" width="{mx(0.028)-mx(0):.1f}" height="{my(0)-my(1.0):.1f}" fill="#E6F2EE" opacity="0.75"/>')
    for f in (0, 0.25, 0.5, 0.75, 1.0):
        elems.append(f'<line x1="{mx(0)}" y1="{my(f):.1f}" x2="{mx(0.35):.1f}" y2="{my(f):.1f}" stroke="{RULE}" stroke-width="1.2"/>')
        elems.append(f'<text x="{mx(0)-12}" y="{my(f)+5:.1f}" text-anchor="end" font-family="JetBrains Mono" font-size="14" fill="{MUTED}">{int(f*100)}%</text>')
    for v in (0, 0.05, 0.10, 0.15, 0.20, 0.25, 0.30, 0.35):
        elems.append(f'<line x1="{mx(v):.1f}" y1="550" x2="{mx(v):.1f}" y2="558" stroke="{MUTED}" stroke-width="1.3"/>')
        elems.append(f'<text x="{mx(v):.1f}" y="580" text-anchor="middle" font-family="JetBrains Mono" font-size="14" fill="{MUTED}">{v:.2f}</text>')
    elems.append(f'<line x1="{mx(0)}" y1="550" x2="{mx(0.35)}" y2="550" stroke="{MUTED}" stroke-width="1.4"/>')
    elems.append(f'<text x="{mx(0)}" y="64" font-family="Inter" font-size="16" font-weight="600" fill="{MUTED}">Nanopore exact 10-mer accuracy</text>')
    elems.append(f'<text x="{mx(0.175)}" y="616" text-anchor="middle" font-family="Inter" font-size="15.5" font-weight="600" fill="{INK}">Illumina max minor-allele frequency (MAF) in 10-mer</text>')

    for r in aa_u:
        if r is snp: continue
        col = "#7C8798" if r in low_u else "#C6BEB2"
        elems.append(f'<circle cx="{mx(float(r["ill_max_maf"])):.1f}" cy="{my(float(r["correct_frac"])):.1f}" r="5" fill="{col}" opacity="0.85"/>')
    for r in aa_np:
        elems.append(f'<circle cx="{mx(float(r["ill_max_maf"])):.1f}" cy="{my(float(r["correct_frac"])):.1f}" r="6.5" fill="{PAPER}" stroke="{PINE}" stroke-width="2.4"/>')
    for r in aa_g:
        if r["site_id"] == "aa_sp20_mm6_5":
            elems.append(f'<circle cx="{mx(float(r["ill_max_maf"])):.1f}" cy="{my(float(r["correct_frac"])):.1f}" r="7" fill="{PAPER}" stroke="{RED}" stroke-width="2.6"/>')
        else:
            elems.append(f'<circle cx="{mx(float(r["ill_max_maf"])):.1f}" cy="{my(float(r["correct_frac"])):.1f}" r="7.5" fill="{RED}" stroke="{PAPER}" stroke-width="1.5"/>')
    # True SNP
    elems.append(f'<circle cx="{mx(float(snp["ill_max_maf"])):.1f}" cy="{my(float(snp["correct_frac"])):.1f}" r="9" fill="{INK}"/>')
    elems.append(f'<text x="{mx(float(snp["ill_max_maf"])):.1f}" y="{my(float(snp["correct_frac"]))-24:.1f}" text-anchor="middle" font-family="Inter" font-size="15" font-weight="700" fill="{INK}">True SNP (unguided)</text>')
    elems.append(f'<text x="{mx(float(snp["ill_max_maf"])):.1f}" y="{my(float(snp["correct_frac"]))+30:.1f}" text-anchor="middle" font-family="JetBrains Mono" font-size="13.5" fill="{MUTED}">MAF 0.307 · ONT 18.0%</text>')
    elems.append(f'<text x="{mx(0.036):.1f}" y="{my(0.73):.1f}" font-family="Inter" font-size="14" fill="{PINE}">95% random noise</text>')
    elems.append(f'<text x="{mx(0.036):.1f}" y="{my(0.68):.1f}" font-family="JetBrains Mono" font-size="13.5" fill="{PINE}">MAF ≤ 0.028</text>')
    elems.append(f'<text x="{mx(0.036):.1f}" y="{my(0.45):.1f}" font-family="Inter" font-size="14" font-weight="600" fill="{BODY}">4 unguided sites &lt; 60% exact</text>')
    elems.append(f'<text x="{mx(0.036):.1f}" y="{my(0.40):.1f}" font-family="Inter" font-size="13.5" fill="{MUTED}">with low Illumina MAF (33.0%–59.9%)</text>')

    # Zoomed inset on right (MAF 0.00 - 0.05)
    ix0, iy0, iw, ih = 1005, 85, 435, 465
    def zx(v: float) -> float: return ix0 + (v / 0.05) * iw
    def zy(f: float) -> float: return iy0 + (1.0 - f) * ih
    elems.append(f'<rect x="{ix0}" y="{iy0}" width="{iw}" height="{ih}" fill="{ELEV}" stroke="{MUTED}" stroke-width="1.5" rx="4"/>')
    elems.append(f'<text x="{ix0+iw/2:.1f}" y="{iy0-18}" text-anchor="middle" font-family="Inter" font-size="16" font-weight="700" fill="{INK}">Zoom: MAF 0.00–0.05 (111 of 114 sites)</text>')
    elems.append(f'<rect x="{zx(0):.1f}" y="{iy0}" width="{zx(0.028)-zx(0):.1f}" height="{ih}" fill="#E6F2EE" opacity="0.55"/>')
    for f in (0, 0.25, 0.5, 0.75, 1.0):
        elems.append(f'<line x1="{ix0}" y1="{zy(f):.1f}" x2="{ix0+iw}" y2="{zy(f):.1f}" stroke="{RULE}" stroke-width="1"/>')
        elems.append(f'<text x="{ix0-10}" y="{zy(f)+5:.1f}" text-anchor="end" font-family="JetBrains Mono" font-size="13" fill="{MUTED}">{int(f*100)}%</text>')
    for v in (0, 0.01, 0.02, 0.03, 0.04, 0.05):
        elems.append(f'<text x="{zx(v):.1f}" y="{iy0+ih+24}" text-anchor="middle" font-family="JetBrains Mono" font-size="13" fill="{MUTED}">{v:.2f}</text>')
    for r in aa_u:
        if float(r["ill_max_maf"]) <= 0.05:
            col = "#586070" if r in low_u else "#C6BEB2"
            elems.append(f'<circle cx="{zx(float(r["ill_max_maf"])):.1f}" cy="{zy(float(r["correct_frac"])):.1f}" r="5.2" fill="{col}" opacity="0.88"/>')
    for r in aa_np:
        elems.append(f'<circle cx="{zx(float(r["ill_max_maf"])):.1f}" cy="{zy(float(r["correct_frac"])):.1f}" r="6.8" fill="{PAPER}" stroke="{PINE}" stroke-width="2.4"/>')
    for r in aa_g:
        if r["site_id"] == "aa_sp20_mm6_5":
            elems.append(f'<circle cx="{zx(float(r["ill_max_maf"])):.1f}" cy="{zy(float(r["correct_frac"])):.1f}" r="7.5" fill="{PAPER}" stroke="{RED}" stroke-width="2.8"/>')
        else:
            elems.append(f'<circle cx="{zx(float(r["ill_max_maf"])):.1f}" cy="{zy(float(r["correct_frac"])):.1f}" r="8" fill="{RED}" stroke="{PAPER}" stroke-width="1.6"/>')
    # Label lowest unguided site aa_ctrl_30 (33.0%, 0.00565)
    elems.append(f'<text x="{zx(0.009):.1f}" y="{zy(0.330)+5:.1f}" font-family="JetBrains Mono" font-size="12.5" fill="{BODY}">aa_ctrl_30 (33.0%)</text>')
    elems.append(f'<text x="{zx(0.009):.1f}" y="{zy(0.492)+5:.1f}" font-family="JetBrains Mono" font-size="12.5" fill="{BODY}">aa_ctrl_10 (49.2%)</text>')
    elems.append(f'<text x="{zx(0.022):.1f}" y="{zy(0.09):.1f}" font-family="Inter" font-size="13.5" font-weight="650" fill="{RED}">5 guided sites</text>')
    elems.append(f'<text x="{zx(0.022):.1f}" y="{zy(0.04):.1f}" font-family="JetBrains Mono" font-size="12.5" fill="{MUTED}">max MAF 0.0196</text>')

    return shell(
        "CONJECTURE AUDIT  /  #98  +  FIGURE 3  ·  ILLUMINA CROSS-CHECK (114 SITES)",
        "No majority-sequence change at candidate sites — but unguided drops exist too",
        "Paired Illumina MiSeq vs. native Nanopore MinION in A. aminovalerica. Four unguided TTC sites also fell below 60% exact with low Illumina MAF, so sequence/k-mer artifacts remain possible.",
        f'<svg viewBox="0 0 1480 635">{"".join(elems)}</svg>',
        "SRR35295652 (Illumina) + SRR34988030 (MinION)  ·  105 unguided + 6 guided + 3 non-PAM = 114 sites  ·  Zoom shows MAF ≤ 0.05",
    )


# ---------------------------------------------------------------------------
# #98 Figure 4 — Opposite-strand offset (softened claim + n+ / n- counts)
# ---------------------------------------------------------------------------
def build_c98_card3() -> str:
    rows = [r for r in load("c98_crispr_sites.csv") if r["system"] == "A_aminovalerica" and r["group"] == "guided_TTC_PAM" and r["site_id"] != "aa_sp20_mm6_5"]
    n_plus = sum(int(r["n_plus"]) for r in rows)
    n_minus = sum(int(r["n_minus"]) for r in rows)

    def bx(pos: int) -> float: return 110 + (pos + 6) * 92
    elems = []
    # Positions -6 to +3
    for p in range(-6, 4):
        xx = bx(p)
        is_pam = p in (0, 1, 2)
        fill = "#EDE6F7" if is_pam else "#ECE7DE"
        stroke = "#C2B2DE" if is_pam else "#D8D1C6"
        elems.append(f'<rect x="{xx-39}" y="302" width="78" height="48" rx="6" fill="{fill}" stroke="{stroke}" stroke-width="1.6"/>')
        lbl = f"+{p}" if p > 0 else str(p)
        elems.append(f'<text x="{xx}" y="332" text-anchor="middle" font-family="JetBrains Mono" font-size="16" font-weight="600" fill="{MUTED}">{lbl}</text>')
    elems.append(f'<text x="{bx(1)}" y="290" text-anchor="middle" font-family="Inter" font-size="14" font-weight="700" fill="#6E46B8">TTC PAM</text>')
    elems.append(f'<text x="{bx(-6)-39}" y="378" font-family="Inter" font-size="14.5" fill="{MUTED}">position relative to PAM start (nt)</text>')

    # + strand lollipop at -4
    elems.append(f'<line x1="{bx(-4)}" y1="126" x2="{bx(-4)}" y2="302" stroke="{RED}" stroke-width="4.5"/>')
    elems.append(f'<circle cx="{bx(-4)}" cy="126" r="9.5" fill="{RED}"/>')
    elems.append(f'<text x="{bx(-4)+22}" y="132" font-family="Newsreader" font-size="40" fill="{RED}">49.5%</text>')
    elems.append(f'<text x="{bx(-4)+22}" y="164" font-family="Inter" font-size="16" font-weight="600" fill="{INK}">pooled peak error, + strand reads (→)</text>')
    elems.append(f'<text x="{bx(-4)+22}" y="186" font-family="JetBrains Mono" font-size="14" fill="{MUTED}">n = {n_plus} reads across 5 disrupted sites</text>')

    # - strand lollipop at +2
    elems.append(f'<line x1="{bx(2)}" y1="350" x2="{bx(2)}" y2="492" stroke="#6E46B8" stroke-width="4.5"/>')
    elems.append(f'<circle cx="{bx(2)}" cy="492" r="9.5" fill="#6E46B8"/>')
    elems.append(f'<text x="{bx(2)-22}" y="494" text-anchor="end" font-family="Newsreader" font-size="40" fill="#6E46B8">34.6%</text>')
    elems.append(f'<text x="{bx(2)-22}" y="454" text-anchor="end" font-family="Inter" font-size="16" font-weight="600" fill="{INK}">(←) pooled peak error, − strand reads</text>')
    elems.append(f'<text x="{bx(2)-22}" y="514" text-anchor="end" font-family="JetBrains Mono" font-size="14" fill="{MUTED}">n = {n_minus} reads · opposite to + ref. coordinate</text>')

    # Span arrow
    elems.append(f'<line x1="{bx(-4)+8}" y1="226" x2="{bx(2)-8}" y2="226" stroke="{INK}" stroke-width="2.4"/>')
    elems.append(f'<polygon points="{bx(-4)+2},226 {bx(-4)+15},220 {bx(-4)+15},232" fill="{INK}"/>')
    elems.append(f'<polygon points="{bx(2)-2},226 {bx(2)-15},220 {bx(2)-15},232" fill="{INK}"/>')
    elems.append(f'<text x="{bx(-1)}" y="214" text-anchor="middle" font-family="Inter" font-size="17" font-weight="700" fill="{INK}">≈ 6 nt apart</text>')

    # Right explanation box
    rx = 1045
    elems.append(f'<line x1="1010" y1="90" x2="1010" y2="540" stroke="{RULE}" stroke-width="1.5"/>')
    elems.append(f'<text x="{rx}" y="148" font-family="Newsreader" font-style="italic" font-size="25" fill="{INK}">Two explanations fit this shift.</text>')
    elems.append(f'<text x="{rx}" y="198" font-family="Inter" font-size="16.5" fill="{BODY}">1. A covalent DNA mark or bulky lesion</text>')
    elems.append(f'<text x="{rx+22}" y="222" font-family="Inter" font-size="15.5" fill="{MUTED}">shifts the nanopore current reading</text>')
    elems.append(f'<text x="{rx+22}" y="244" font-family="Inter" font-size="15.5" fill="{MUTED}">offset when read from the opposite end.</text>')
    elems.append(f'<text x="{rx}" y="294" font-family="Inter" font-size="16.5" fill="{BODY}">2. Intrinsic k-mer basecaller asymmetry</text>')
    elems.append(f'<text x="{rx+22}" y="318" font-family="Inter" font-size="15.5" fill="{MUTED}">can also displace error peaks across</text>')
    elems.append(f'<text x="{rx+22}" y="340" font-family="Inter" font-size="15.5" fill="{MUTED}">opposite strands because the pore reads</text>')
    elems.append(f'<text x="{rx+22}" y="362" font-family="Inter" font-size="15.5" fill="{MUTED}">a multi-base window directionally (5′→3′).</text>')
    elems.append(f'<line x1="{rx}" y1="406" x2="1450" y2="406" stroke="{RULE}" stroke-width="1.4"/>')
    elems.append(f'<text x="{rx}" y="446" font-family="Inter" font-size="15.5" font-weight="650" fill="{INK}">What resolves it:</text>')
    elems.append(f'<text x="{rx}" y="472" font-family="Inter" font-size="15" fill="{BODY}">Amplified (WGA) vs. native DNA on one</text>')
    elems.append(f'<text x="{rx}" y="494" font-family="Inter" font-size="15" fill="{BODY}">flow cell → spacer knockout → LC-MS/MS.</text>')

    return shell(
        "CONJECTURE AUDIT  /  #98  +  FIGURE 4  ·  STRAND-RESOLVED ERROR PEAKS",
        "Error peaks shift ~6 letters between opposite read directions",
        "A. aminovalerica 5 disrupted candidate sites, split by read orientation. Nanopore reads both strands 5′→3′ (reverse reads run 3′←5′ relative to the + reference).",
        f'<svg viewBox="0 0 1480 620">{"".join(elems)}</svg>',
        "SRR34988030 (MinION, n+ = 589, n− = 568 reads)  ·  F. columnare cut-site error 5.7% (rel −3) vs 34.1–36.2% inside PAM",
    )


# ---------------------------------------------------------------------------
# Neutral 1200x630 OpenGraph hub card (assets/og-hub.png)
# ---------------------------------------------------------------------------
def build_og_hub() -> str:
    return """<!doctype html>
<html lang="en"><head><meta charset="utf-8"><base href="https://local.invalid/"><style>
@font-face { font-family:'Newsreader'; src:url('fonts/newsreader-regular.ttf'); font-weight:200 800; }
@font-face { font-family:'Newsreader'; src:url('fonts/newsreader-italic.ttf'); font-style:italic; font-weight:200 800; }
@font-face { font-family:'Inter'; src:url('fonts/inter-variable.ttf'); font-weight:100 900; }
@font-face { font-family:'JetBrains Mono'; src:url('fonts/jetbrains-mono-variable.ttf'); font-weight:100 800; }
* { box-sizing:border-box; margin:0; padding:0; }
body { width:1200px; height:630px; background:#FAF8F4; color:#111318; font-family:'Inter',sans-serif; padding:54px 66px; display:flex; flex-direction:column; justify-content:space-between; }
.kicker { font:600 15px/1 'JetBrains Mono',monospace; letter-spacing:0.09em; text-transform:uppercase; color:#586070; }
.kicker span { display:inline-block; width:5px; height:15px; background:#B83A1D; vertical-align:-2px; margin-right:10px; }
h1 { font:540 58px/1.05 'Newsreader',serif; letter-spacing:-0.025em; margin-top:20px; max-width:980px; }
h1 em { font-style:italic; color:#B83A1D; }
.grid { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; border-top:1.5px solid #171A22; padding-top:26px; }
.card { background:#FFFFFF; border:1px solid #E2DBD0; border-radius:4px; padding:18px 18px 16px; }
.cid { font:700 13px/1 'JetBrains Mono',monospace; color:#385977; margin-bottom:10px; }
.ct { font:620 17px/1.25 'Inter',sans-serif; color:#111318; margin-bottom:8px; }
.cs { font:500 13.5px/1.35 'Inter',sans-serif; color:#586070; }
.foot { display:flex; justify-content:space-between; font:500 15px/1 'JetBrains Mono',monospace; color:#586070; border-top:1px solid #E2DBD0; padding-top:18px; }
</style></head><body>
<div>
  <div class="kicker"><span></span>Conjecture Audit · Open Research Notes</div>
  <h1>What holds up when we test <em>AI-generated hypotheses?</em></h1>
</div>
<div class="grid">
  <div class="card"><div class="cid">#233 · BRAIN IMAGING</div><div class="ct">Sleep MRI</div><div class="cs">15 people / 127 scans · source unresolved</div></div>
  <div class="card"><div class="cid">#188 + #45 · PROTEINS</div><div class="ct">Protein pairing</div><div class="cs">4 models · 140 ns MD · unmeasured binding</div></div>
  <div class="card"><div class="cid">#255 · VIROME</div><div class="ct">Gut viruses</div><div class="cs">53 vs. 3 of 141 ref. matches · 1 stool</div></div>
  <div class="card"><div class="cid">#98 · MICROBIOLOGY</div><div class="ct">DNA reading errors</div><div class="cs">21.37% (all 6) vs. 86.15% · cause open</div></div>
</div>
<div class="foot"><span>Daniel R. Hussey</span><span>danhussey.github.io/conjecture-audit</span></div>
</body></html>"""


BUILDERS = {
    "c233_card3_multiecho_fan": (build_c233_card3, 1600, 900),
    "card1_grammar_vs_pairing": (build_c188_card1, 1600, 900),
    "card2_c45_inversion": (build_c45_card2, 1600, 900),
    "card3_md_starting_basin": (build_c188_card3, 1600, 900),
    "c255_card1_same_stool_crossover": (build_c255_card1, 1600, 900),
    "c255_card2_context_collapse": (build_c255_card2, 1600, 900),
    "c255_card3_at_rich_islands": (build_c255_card3, 1600, 900),
    "c98_card1_two_systems": (build_c98_card1, 1600, 900),
    "c98_card2_illumina_kill_test": (build_c98_card2, 1600, 900),
    "c98_card3_strand_offset": (build_c98_card3, 1600, 900),
    "__og_hub__": (build_og_hub, 1200, 630),
}


def main() -> None:
    exe = which("chromium") or which("google-chrome")
    if not exe:
        raise RuntimeError("Neither chromium nor google-chrome found on PATH")

    def route_handler(route):
        rel = urlparse(route.request.url).path.lstrip("/")
        path = (ASSETS / rel).resolve()
        if path.is_relative_to(ASSETS) and path.is_file():
            route.fulfill(path=path)
        else:
            route.abort()

    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=exe)
        for name, (fn, w, h) in BUILDERS.items():
            page = browser.new_page(viewport={"width": w, "height": h}, device_scale_factor=(2 if name != "__og_hub__" else 1), offline=True)
            page.route("**/*", route_handler)
            page.set_content(fn(), wait_until="load")
            page.evaluate("document.fonts.ready")
            im = Image.open(BytesIO(page.screenshot(full_page=False))).convert("RGB")
            if name == "__og_hub__":
                assert im.size == (1200, 630)
                im.save(ASSETS / "og-hub.png")
                print("Rendered assets/og-hub.png", im.size, flush=True)
            else:
                assert im.size == (3200, 1800), (name, im.size)
                im.save(ASSETS / "cards_hires" / f"{name}.png")
                im.resize((1600, 900), Image.Resampling.LANCZOS).save(ASSETS / "cards" / f"{name}.webp", quality=92, method=5)
                print(f"Rendered {name} {im.size}", flush=True)
            page.close()
        browser.close()


if __name__ == "__main__":
    main()
