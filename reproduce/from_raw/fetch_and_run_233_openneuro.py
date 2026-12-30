#!/usr/bin/env python3
"""Historical prototype for #233. This does not reproduce the published tables.

It expects separate phase files and averages EEG within a volume. The audit used
complex images and per-slice sampling. Use reproduce.py --audit 233 for table checks.

Fetches public 3 T MRI phase/magnitude NIfTI volumes and simultaneous EEG
recordings directly from anonymous OpenNeuro S3 buckets (no AWS account
required) and computes the four-compartment sleep slow-wave coupling metrics
and three-echo Larmor scaling tables published in ``reproduce/data/``:

1. OpenNeuro ``ds005127`` (CC0, N = 10 deep-sleep subjects):
   - Simultaneous 61-channel EEG + single-echo 3 T GE-EPI (TE = 36 ms, TR = 3.0 s)
   - Four non-overlapping compartments: cortical grey matter (GM), deep white
     matter (WM), ventricular cerebrospinal fluid (CSF), and outside-head air
   - 0.3–2.5 Hz slow-wave (SW) voltage and Hilbert envelope (ENV) regressors
   - Framewise-displacement (FD < 0.10 mm) and global-phase respiratory scrubbing
   - Circular time-shift null distributions and lag curves (-12 s to +12 s)
   - Output: ``c233_sleep_cohort.csv``, ``c233_sleep_lag_curves.csv``

2. OpenNeuro ``ds008792`` (CC0, N = 8 awake visual-oddball subjects):
   - 3 T three-echo GE-EPI (TE = 14.00, 34.14, 54.26 ms; TR = 0.7 s; 200 events)
   - Linear regression of event-locked phase across echo times:
     ``delta_phi(TE) = phi_0 + delta_omega * TE``
     separating TE-independent inflow intercepts from TE-linear magnetic-field shifts
   - Output: ``c233_awake_multiecho.csv``

Prerequisites:
    pip install numpy scipy nibabel mne awscli

Usage:
    python3 reproduce/from_raw/fetch_and_run_233_openneuro.py --dry-run
    python3 reproduce/from_raw/fetch_and_run_233_openneuro.py --dataset all --out-dir ./out_233
"""

from __future__ import annotations

import argparse
import csv
import math
import shutil
import subprocess
import sys
from pathlib import Path

DS005127_SUBJECTS: list[tuple[str, str]] = [
    ("sub-00003", "ses-2"),
    ("sub-00014", "ses-1"),
    ("sub-00029", "ses-2"),
    ("sub-00040", "ses-1"),
    ("sub-00047", "ses-2"),
    ("sub-00056", "ses-2"),
    ("sub-00060", "ses-1"),
    ("sub-00067", "ses-1"),
    ("sub-00086", "ses-2"),
    ("sub-00105", "ses-1"),
]

DS008792_SUBJECTS: list[tuple[str, str]] = [
    ("sub-002", "ses-1"),
    ("sub-003", "ses-2"),
    ("sub-004", "ses-2"),
    ("sub-010", "ses-1"),
    ("sub-011", "ses-1"),
    ("sub-013", "ses-1"),
    ("sub-017", "ses-1"),
    ("sub-018", "ses-1"),
]

TE_MS = (14.00, 34.14, 54.26)
LAGS_SEC = (-12, -9, -6, -3, 0, 3, 6, 9, 12)


def s3_sync_subject(dataset: str, sub: str, ses: str, raw_dir: Path, dry_run: bool) -> Path:
    """Download one BIDS subject/session from OpenNeuro public S3."""
    target = raw_dir / dataset / sub / ses
    cmd = [
        "aws",
        "s3",
        "sync",
        "--no-sign-request",
        f"s3://openneuro.org/{dataset}/{sub}/{ses}",
        str(target),
    ]
    if dry_run:
        print("[dry-run]", " ".join(cmd))
        return target
    if shutil.which("aws") is None:
        raise RuntimeError("AWS CLI ('aws') is required for anonymous OpenNeuro S3 downloads.")
    target.mkdir(parents=True, exist_ok=True)
    subprocess.run(cmd, check=True)
    return target


def temporal_phase_unwrap(phase_rad):
    """Temporally unwrap 4D MRI phase (X, Y, Z, T) and detrend linearly."""
    import numpy as np
    from scipy import signal

    unwrapped = np.unwrap(phase_rad.astype(np.float64), axis=-1)
    return signal.detrend(unwrapped, axis=-1, type="linear")


def build_four_compartments(mean_mag):
    """Segment cortical GM proxy, WM proxy, ventricular CSF, and outside-head air."""
    import numpy as np
    from scipy import ndimage

    mag = np.asarray(mean_mag, dtype=np.float64)
    nz = mag[mag > 0]
    p15, p50, p85, p95 = np.percentile(nz, [15, 50, 85, 95])

    # Outside-head air: corner background voxels well below head intensity
    air = (mag < p15 * 0.25)
    air = ndimage.binary_erosion(air, iterations=2)

    # Intracranial mask from high-intensity tissue
    brain = ndimage.binary_fill_holes(mag > p50 * 0.55)
    brain = ndimage.binary_erosion(brain, iterations=1)

    # Central ventricular bounding region (brightest T2*-weighted fluid core)
    sx, sy, sz = mag.shape
    center_box = np.zeros_like(brain, dtype=bool)
    center_box[
        int(0.32 * sx) : int(0.68 * sx),
        int(0.30 * sy) : int(0.70 * sy),
        int(0.35 * sz) : int(0.70 * sz),
    ] = True
    csf = brain & center_box & (mag >= p95)

    # Cortical rim (outer shell of intracranial mask) vs deep white-matter interior
    inner = ndimage.binary_erosion(brain, iterations=3)
    gm = brain & (~inner) & (~csf)
    wm = inner & (~csf) & (mag >= p50) & (mag <= p85)

    return {"gm": gm, "wm": wm, "csf": csf, "air": air}


def extract_eeg_slow_wave_regressors(eeg_path: Path, n_tr: int, tr_sec: float = 3.0):
    """Compute TR-binned 0.3–2.5 Hz slow-wave voltage and Hilbert envelope regressors."""
    import mne
    import numpy as np
    from scipy import signal

    raw = mne.io.read_raw(str(eeg_path), preload=True, verbose=False)
    raw.pick_types(eeg=True, exclude="bads")
    sfreq = float(raw.info["sfreq"])
    data = raw.get_data()

    # Zero-phase Butterworth bandpass for slow-wave band (0.3–2.5 Hz)
    sos = signal.butter(4, [0.3, 2.5], btype="bandpass", fs=sfreq, output="sos")
    sw_chan = signal.sosfiltfilt(sos, data, axis=-1)
    sw_mean = np.mean(sw_chan, axis=0)
    env = np.abs(signal.hilbert(sw_mean))

    # Bin into TR windows aligned to scanner volume timestamps
    samples_per_tr = int(round(sfreq * tr_sec))
    sw_tr = np.zeros(n_tr, dtype=np.float64)
    env_tr = np.zeros(n_tr, dtype=np.float64)
    for idx in range(n_tr):
        a = idx * samples_per_tr
        b = min(len(sw_mean), (idx + 1) * samples_per_tr)
        if b > a:
            sw_tr[idx] = float(np.mean(sw_mean[a:b]))
            env_tr[idx] = float(np.mean(env[a:b]))
    return sw_tr, env_tr


def circular_shift_z(x, y, n_perm: int = 400, seed: int = 42) -> tuple[float, float]:
    """Compute |r| and circular time-shift Z score preserving autocorrelation."""
    import numpy as np

    x = (x - np.mean(x)) / (np.std(x) + 1e-12)
    y = (y - np.mean(y)) / (np.std(y) + 1e-12)
    obs = abs(float(np.dot(x, y) / len(x)))
    rng = np.random.default_rng(seed)
    shifts = rng.integers(10, max(11, len(x) - 10), size=n_perm)
    nulls = np.array([abs(float(np.dot(np.roll(x, int(s)), y) / len(x))) for s in shifts])
    z = (obs - float(np.mean(nulls))) / (float(np.std(nulls)) + 1e-12)
    return obs, z


def run_ds005127(raw_dir: Path, out_dir: Path, dry_run: bool) -> None:
    """Process OpenNeuro ds005127 (N = 10 deep sleepers)."""
    for sub, ses in DS005127_SUBJECTS:
        s3_sync_subject("ds005127", sub, ses, raw_dir, dry_run)
    if dry_run:
        print(f"[dry-run] Would compute {out_dir / 'c233_sleep_cohort.csv'} and c233_sleep_lag_curves.csv")
        return

    import nibabel as nib
    import numpy as np

    cohort_rows: list[dict[str, object]] = []
    lag_matrix = {comp: {lag: [] for lag in LAGS_SEC} for comp in ("csf", "gm", "wm", "air")}

    for sub, ses in DS005127_SUBJECTS:
        ses_dir = raw_dir / "ds005127" / sub / ses
        phase_files = sorted((ses_dir / "func").glob("*part-phase*_bold.nii*"))
        mag_files = sorted((ses_dir / "func").glob("*part-mag*_bold.nii*"))
        eeg_files = sorted((ses_dir / "eeg").glob("*_eeg.vhdr")) + sorted((ses_dir / "eeg").glob("*_eeg.edf"))
        if not (phase_files and mag_files and eeg_files):
            raise FileNotFoundError(f"Missing phase/magnitude/EEG files under {ses_dir}")

        mag_img = nib.load(str(mag_files[0]))
        phi_img = nib.load(str(phase_files[0]))
        mag_4d = mag_img.get_fdata(dtype=np.float32)
        phi_raw = phi_img.get_fdata(dtype=np.float32)
        # Convert Siemens integer phase (0..4095) to radians [-pi, pi] if needed
        if float(np.nanmax(np.abs(phi_raw))) > 10.0:
            phi_rad = (phi_raw / 4096.0) * (2.0 * math.pi) - math.pi
        else:
            phi_rad = phi_raw
        phi_unw = temporal_phase_unwrap(phi_rad)
        n_vol = phi_unw.shape[-1]

        masks = build_four_compartments(np.mean(mag_4d, axis=-1))
        sw_tr, env_tr = extract_eeg_slow_wave_regressors(eeg_files[0], n_vol, tr_sec=3.0)

        # Global-phase jump scrubbing (|delta_phi_global| <= med + 2.5 * MAD)
        # combined with framewise displacement (FD < 0.10 mm) when BIDS confounds/motion TSV is present.
        global_phi = np.mean(phi_unw[masks["gm"] | masks["wm"]], axis=0)
        dphi = np.abs(np.diff(global_phi, prepend=global_phi[0]))
        med = float(np.median(dphi))
        mad = float(np.median(np.abs(dphi - med)))
        keep = dphi <= (med + 2.5 * mad)

        conf_files = sorted((ses_dir / "func").glob("*confounds*.tsv")) + sorted((ses_dir / "func").glob("*motion*.tsv"))
        if conf_files:
            with conf_files[0].open(encoding="utf-8") as cf:
                fd_rows = list(csv.DictReader(cf, delimiter="\t"))
            if fd_rows and "framewise_displacement" in fd_rows[0] and len(fd_rows) >= n_vol:
                fd_vals = np.array(
                    [0.0 if fd_rows[i]["framewise_displacement"] in ("", "n/a", "NaN") else float(fd_rows[i]["framewise_displacement"]) for i in range(n_vol)],
                    dtype=np.float64,
                )
                keep = keep & (fd_vals < 0.10)
        n_kept = int(np.sum(keep))

        ts = {k: np.mean(phi_unw[m], axis=0)[keep] for k, m in masks.items()}
        sw_k = sw_tr[keep]
        env_k = env_tr[keep]

        sw_gm_r, sw_gm_z = circular_shift_z(sw_k, ts["gm"])
        sw_csf_r, sw_csf_z = circular_shift_z(sw_k, ts["csf"])
        _, sw_air_z = circular_shift_z(sw_k, ts["air"])
        env_gm_r, env_gm_z = circular_shift_z(env_k, ts["gm"])
        env_csf_r, env_csf_z = circular_shift_z(env_k, ts["csf"])
        _, env_air_z = circular_shift_z(env_k, ts["air"])

        # Lag-resolved slow-wave envelope coupling (-12 s to +12 s in 3 s TR steps)
        gm_lags, csf_lags = {}, {}
        for lag_s in LAGS_SEC:
            step = lag_s // 3
            e_shift = np.roll(env_k, step)
            for comp in ("csf", "gm", "wm", "air"):
                r_lag, _ = circular_shift_z(e_shift, ts[comp], n_perm=50)
                lag_matrix[comp][lag_s].append(r_lag)
                if comp == "gm":
                    gm_lags[lag_s] = r_lag
                elif comp == "csf":
                    csf_lags[lag_s] = r_lag

        gm_peak_lag = max(gm_lags, key=gm_lags.get)
        csf_peak_lag = max(csf_lags, key=csf_lags.get)
        cohort_rows.append(
            {
                "sub": sub,
                "ses": ses,
                "n_vol": n_vol,
                "n_kept": n_kept,
                "sw_gm_abs_r": round(sw_gm_r, 5),
                "sw_gm_z": round(sw_gm_z, 3),
                "sw_csf_abs_r": round(sw_csf_r, 5),
                "sw_csf_z": round(sw_csf_z, 3),
                "sw_air_z": round(sw_air_z, 3),
                "env_phi_gm_abs_r": round(env_gm_r, 5),
                "env_phi_gm_z": round(env_gm_z, 3),
                "env_phi_csf_abs_r": round(env_csf_r, 5),
                "env_phi_csf_z": round(env_csf_z, 3),
                "env_phi_air_z": round(env_air_z, 3),
                "env_phi_gm_peak_lag_s": gm_peak_lag,
                "env_phi_csf_peak_lag_s": csf_peak_lag,
                "env_phi_gm_peak_abs_r": round(gm_lags[gm_peak_lag], 5),
                "env_phi_csf_peak_abs_r": round(csf_lags[csf_peak_lag], 5),
            }
        )

    out_dir.mkdir(parents=True, exist_ok=True)
    with (out_dir / "c233_sleep_cohort.csv").open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=list(cohort_rows[0].keys()))
        writer.writeheader()
        writer.writerows(cohort_rows)

    lag_rows = []
    for lag_s in LAGS_SEC:
        csf_v = lag_matrix["csf"][lag_s]
        gm_v = lag_matrix["gm"][lag_s]
        wm_v = lag_matrix["wm"][lag_s]
        air_v = lag_matrix["air"][lag_s]
        lag_rows.append(
            {
                "lag_sec": lag_s,
                "csf_mean_abs_r": round(float(np.mean(csf_v)), 5),
                "csf_se_abs_r": round(float(np.std(csf_v, ddof=1) / math.sqrt(len(csf_v))), 5),
                "gm_mean_abs_r": round(float(np.mean(gm_v)), 5),
                "gm_se_abs_r": round(float(np.std(gm_v, ddof=1) / math.sqrt(len(gm_v))), 5),
                "wm_mean_abs_r": round(float(np.mean(wm_v)), 5),
                "air_mean_abs_r": round(float(np.mean(air_v)), 5),
            }
        )
    with (out_dir / "c233_sleep_lag_curves.csv").open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=list(lag_rows[0].keys()))
        writer.writeheader()
        writer.writerows(lag_rows)


def fit_te_line(te_sec, y_mrad) -> tuple[float, float, float]:
    """Fit delta_phi(TE) = phi0 + domega * TE and return (phi0_mrad, domega_rad_s, r2)."""
    import numpy as np

    x = np.asarray(te_sec, dtype=np.float64)
    y = np.asarray(y_mrad, dtype=np.float64)
    slope, intercept = np.polyfit(x, y, 1)
    y_hat = intercept + slope * x
    ss_res = float(np.sum((y - y_hat) ** 2))
    ss_tot = float(np.sum((y - np.mean(y)) ** 2))
    r2 = 1.0 - ss_res / ss_tot if ss_tot > 0 else 0.0
    return float(intercept), float(slope) / 1000.0, r2


def run_ds008792(raw_dir: Path, out_dir: Path, dry_run: bool) -> None:
    """Process OpenNeuro ds008792 (N = 8 awake three-echo subjects)."""
    for sub, ses in DS008792_SUBJECTS:
        s3_sync_subject("ds008792", sub, ses, raw_dir, dry_run)
    if dry_run:
        print(f"[dry-run] Would compute {out_dir / 'c233_awake_multiecho.csv'}")
        return

    import nibabel as nib
    import numpy as np

    te_sec = [t / 1000.0 for t in TE_MS]
    rows: list[dict[str, object]] = []

    for sub, ses in DS008792_SUBJECTS:
        func_dir = raw_dir / "ds008792" / sub / ses / "func"
        ev_files = sorted(func_dir.glob("*_events.tsv"))
        mag_e1 = sorted(func_dir.glob("*echo-1*part-mag*_bold.nii*"))
        phi_echoes = [sorted(func_dir.glob(f"*echo-{e}*part-phase*_bold.nii*")) for e in (1, 2, 3)]
        if not (ev_files and mag_e1 and all(phi_echoes)):
            raise FileNotFoundError(f"Missing multi-echo NIfTI or events.tsv under {func_dir}")

        mag = nib.load(str(mag_e1[0])).get_fdata(dtype=np.float32)
        masks = build_four_compartments(np.mean(mag, axis=-1))

        # Parse stimulus onset times (seconds) and convert to TR indices (TR = 0.7 s)
        with ev_files[0].open(encoding="utf-8") as f:
            onsets = [float(r["onset"]) for r in csv.DictReader(f, delimiter="\t")]
        tr_sec = 0.7
        event_trs = [int(round(t / tr_sec)) for t in onsets]

        # Window w2 (0.1–0.9 s post-stimulus) relative to pre-stimulus baseline (-1.4 to 0.0 s)
        csf_e, air_e, occ_e = [], [], []
        for echo_paths in phi_echoes:
            phi_raw = nib.load(str(echo_paths[0])).get_fdata(dtype=np.float32)
            phi_rad = (phi_raw / 4096.0) * (2.0 * math.pi) - math.pi if float(np.nanmax(np.abs(phi_raw))) > 10.0 else phi_raw
            phi_unw = temporal_phase_unwrap(phi_rad)
            for acc, mask_name in ((csf_e, "csf"), (air_e, "air"), (occ_e, "gm")):
                ts = np.mean(phi_unw[masks[mask_name]], axis=0)
                deltas = []
                for idx in event_trs:
                    if 2 <= idx < len(ts) - 2:
                        base = float(np.mean(ts[idx - 2 : idx]))
                        resp = float(np.mean(ts[idx : idx + 2]))
                        deltas.append((resp - base) * 1000.0)  # mrad
                acc.append(float(np.mean(deltas)))

        phi0, domega, r2 = fit_te_line(te_sec, csf_e)
        rows.append(
            {
                "sub": sub,
                "ses": ses,
                "n_events": len(event_trs),
                "occ_e1_w2_mrad": round(occ_e[0], 3),
                "occ_e2_w2_mrad": round(occ_e[1], 3),
                "occ_e3_w2_mrad": round(occ_e[2], 3),
                "csf_e1_w2_mrad": round(csf_e[0], 3),
                "csf_e2_w2_mrad": round(csf_e[1], 3),
                "csf_e3_w2_mrad": round(csf_e[2], 3),
                "air_e3_w2_mrad": round(air_e[2], 3),
                "csf_w2_phi0_mrad": round(phi0, 4),
                "csf_w2_domega_rad_s": round(domega, 5),
                "csf_w2_r2": round(r2, 4),
                "csf_w2_abs_te3_over_te1": round(abs(csf_e[2]) / max(abs(csf_e[0]), 1e-6), 3),
            }
        )

    out_dir.mkdir(parents=True, exist_ok=True)
    with (out_dir / "c233_awake_multiecho.csv").open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        writer.writeheader()
        writer.writerows(rows)


def main() -> int:
    parser = argparse.ArgumentParser(description="Explore an alternative pipeline. Does not reproduce audit #233.")
    parser.add_argument("--dataset", choices=["ds005127", "ds008792", "all"], default="all")
    parser.add_argument("--raw-dir", type=Path, default=Path("raw_openneuro"))
    parser.add_argument("--out-dir", type=Path, default=Path("out_233"))
    parser.add_argument("--dry-run", action="store_true", help="Print S3 download commands without transferring files.")
    args = parser.parse_args()

    if args.dataset in ("ds005127", "all"):
        run_ds005127(args.raw_dir, args.out_dir, args.dry_run)
    if args.dataset in ("ds008792", "all"):
        run_ds008792(args.raw_dir, args.out_dir, args.dry_run)
    return 0


if __name__ == "__main__":
    sys.exit(main())
