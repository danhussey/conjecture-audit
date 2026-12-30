window.CONJECTURE_AUDIT_DATA = {
  "site": {
    "title": "Conjecture Audit",
    "subtitle": "Open empirical tests of Anthropic's Claude Conjectures",
    "author": "Daniel Hussey",
    "author_bio": "MD3 medical student & BE (Hons) mechatronic/space engineer (Sydney, Australia). AI-assisted coding and literature triage; every control, statistical check, and public dataset verification reviewed manually.",
    "base_url": "https://danhussey.github.io/conjecture-audit/",
    "repo_url": "https://github.com/danhussey/conjecture-audit",
    "updated_utc": "2026-12-30T03:00:00Z"
  },
  "allowed_conjecture_ids": [233, 188, 45, 255, 98],
  "audits": [
    {
      "slug": "233",
      "conjecture_ids": [233],
      "code": "#233",
      "verdict": "REFUTED",
      "domain": "Neuroimaging Physics · 3 T MRI",
      "date": "December 2026",
      "read_time": "6 min read",
      "catalog_urls": [
        { "label": "Anthropic Catalog #233", "url": "https://conjectures.claude.com/genome-gazing/233", "version_audited": "v3 (v4-compatible)" }
      ],
      "title": "Why neuron-free fluid beat the cortex: auditing sleep slow-wave neuronal-current MRI",
      "short_title": "Sleep slow-wave ncMRI",
      "dek": "A 4-compartment control check across 10 deep sleepers and 8 awake multi-echo subjects shows conventional 3 T gradient-echo phase tracks macroscopic fluid and magnetic-field drift, not neuronal currents.",
      "abstract": "Conjecture #233 proposes that synchronous dendritic currents during human NREM sleep slow waves produce measurable, zero-lag phase shifts in standard 3 T gradient-echo EPI MRI. Testing two public OpenNeuro datasets with a simple negative control — measuring the exact same coupling inside neuron-free ventricular cerebrospinal fluid (CSF) — refutes the direct neuronal-current claim in conventional 3 T GE-EPI. In 10 sleeping adults (ds005127), slow-wave envelope coupling to MRI phase was stronger in neuron-free ventricle fluid than in cortical grey matter in 10 of 10 sleepers (peak mean |r| 0.073 vs. 0.059, Wilcoxon p = 0.002; 9/9 after dropping the highest-motion sleeper, p = 0.004), peaking ~9 s after EEG slow waves while motion and breath scrubbing removed ~70% of the cortex's instantaneous signal (Z +4.46 to +1.33). Across 8 awake subjects scanned with 3-echo EPI (ds008792, TE = 14 / 34 / 54 ms), ventricular phase scaled linearly with echo time (median R² = 0.992; TE3/TE1 = 4.61× vs. 3.88× Larmor expectation and 1.00× blood inflow) — proving a real macroscopic magnetic-field shift — but polarity split 5 negative to 3 positive across people and even air outside the head shifted in one subject (−9.3 mrad).",
      "analogy": "If you glue a sensitive compass to a vibrating airframe, it will definitely move — the whole engineering problem is proving it moved because of your target signal and not the airframe.",
      "stat_line": "10 / 10 sleepers CSF > cortex (p = 0.002) · ~70% instant signal gone after scrubbing · median R² = 0.992 multi-echo field drift",
      "why_it_matters": [
        {
          "heading": "Why the hypothesis drew attention",
          "paragraphs": [
            "Standard fMRI relies on the BOLD response — a slow vascular echo arriving seconds after neural firing. Direct neuronal-current MRI (ncMRI) has been a 25-year aspiration in neuroimaging physics: if ordinary 3 T hospital scanners could read the sub-nanotesla magnetic fields (ΔB_z) of synchronous postsynaptic currents directly in MRI phase, researchers could track deep brain oscillations (insula, thalamus, hippocampus) without blood-flow lag.",
            "Conjecture #233 also became the flagship updated entry in Anthropic's public catalogue after reader scrutiny, making an independent, control-first physical audit directly useful to both neuroimaging physicists and AI-for-science evaluation teams."
          ]
        },
        {
          "heading": "Why a clean refutation matters just as much",
          "paragraphs": [
            "In the 2022–2025 DIANA direct-neuronal-MRI saga, independent control dissections became the canonical methods benchmarks that kept labs from burning years of scanner time on physiological artifacts. Separating macroscopic intracranial B₀ drift and Monro–Kellie CSF waves from true cortical dipole fields establishes a concrete 4-compartment and multi-echo checklist before anyone books prospective 3 T scanner hours."
          ]
        }
      ],
      "evidence_paragraphs": [
        "In the public simultaneous EEG-fMRI deep-sleep cohort (OpenNeuro ds005127, N = 10, 3 T single-echo TE = 36 ms, TR = 3.0 s), four non-overlapping compartments were extracted: cortical grey matter (target), deep white matter, ventricular CSF (neuron-free fluid), and air outside the head (background control). Aggressive scrubbing removed head-motion frames (FD ≥ 0.10 mm) and global-phase respiratory jumps (retaining 4,037 of 5,243 TRs).",
        "At lag 0, slow-wave envelope coupling (ENV→Phase) was stronger in neuron-free ventricle CSF (0.05818) than cortical grey matter (0.04741) in 9 of 10 sleepers (Wilcoxon p = 0.0059). Across lags −12 s to +12 s, per-subject peak ENV→Phase was larger in CSF (0.07305) than cortex (0.05888) in 10 of 10 sleepers (Wilcoxon p = 0.00195), peaking around +9 s alongside hemodynamic BOLD — matching classic neurovascular-driven CSF pulsation. Dropping the single highest-motion sleeper (sub-00067, median FD = 0.143 mm) kept CSF > cortex in 9 of 9 sleepers (p = 0.00391). Scrubbing reduced instantaneous cortical slow-wave coupling (SW→Phase) by ~70% (Z +4.460 → +1.332), with outside-head air staying null under circular-shift controls (Z = +0.277, p = 0.41).",
        "In a second, awake 3-echo dataset acquired on a 3 T MAGNETOM Cima.X Fit (OpenNeuro ds008792, N = 8, TE = 14.00 / 34.14 / 54.26 ms, TR = 0.7 s, 200 events/subject), fitting Δφ(TE) = φ₀ + Δω·TE cleanly separated TE-independent inflow (TE3/TE1 = 1.00×) from TE-linear Larmor magnetic-field drift (3.876×). Neuron-free ventricular CSF scaled linearly with echo time (median R² = 0.9921; 7/8 > 0.9; measured RMS TE3/TE1 = 4.608×, rejecting pure inflow at p = 0.0078). Yet across subjects Echo-3 polarity split inconsistently (5 negative, 3 positive including 1 flat line at R² = 0.0045; signed group means null p = 0.24–0.99), ventricular CSF matched or exceeded occipital cortex (1.33×), and in sub-010 even air outside the head shifted −9.3 mrad alongside −23.5 mrad in the ventricles."
      ],
      "figures": [
        {
          "webp": "assets/cards/c233_card1_slopegraph.webp",
          "hires": "assets/cards_hires/c233_card1_slopegraph.png",
          "label": "Figure 1",
          "title": "In all 10 sleepers, neuron-free ventricle fluid beat cortical grey matter",
          "caption": "Paired slopegraph across 10 deep sleepers (OpenNeuro ds005127). Every line slopes upward from cortical grey matter (average 0.059) into neuron-free ventricular CSF (average 0.073, Wilcoxon p = 0.002). Excluding the highest-motion sleeper (dashed) leaves 9 of 9 (p = 0.004)."
        },
        {
          "webp": "assets/cards/c233_card2_lag_wave.webp",
          "hires": "assets/cards_hires/c233_card2_lag_wave.png",
          "label": "Figure 2",
          "title": "Fluid stays on top at every lag and peaks ~9 seconds after EEG slow waves",
          "caption": "Lag-resolved ENV→Phase coupling from −12 s to +12 s (mean ± SE, N = 10). Ventricular CSF exceeds cortical grey matter at every lag and peaks near +9 s. Motion and breathing frame scrubbing cuts instantaneous cortical slow-wave coupling Z from +4.46 to +1.33 (~70%); outside-head air stays null (p = 0.41)."
        },
        {
          "webp": "assets/cards/c233_card3_multiecho_fan.webp",
          "hires": "assets/cards_hires/c233_card3_multiecho_fan.png",
          "label": "Figure 3",
          "title": "Multi-echo fluid phase scales linearly with echo time, but fans both ways",
          "caption": "Ventricle CSF phase across 3 echo times (14, 34, 54 ms) in 8 awake subjects (OpenNeuro ds008792). Lines scale linearly (median R² = 0.992; measured TE3/TE1 = 4.61× vs. 3.88× Larmor and 1.00× blood flow) but split 5 negative / 3 positive (1 flat), with simultaneous outside-head air drift in sub-010 (−9.3 mrad vs. −23.5 mrad fluid)."
        }
      ],
      "metrics_table": {
        "caption": "Verified cohort statistics across OpenNeuro ds005127 (sleep) and ds008792 (3-echo awake)",
        "headers": ["Test / Compartment", "Primary Result", "Control / Expectation", "Statistical Check"],
        "rows": [
          ["Sleep peak ENV→Phase (N = 10)", "Ventricle CSF: 0.07305", "Cortical GM: 0.05888", "10 / 10 CSF > GM (Wilcoxon p = 0.00195)"],
          ["Sleep lag-0 ENV→Phase (N = 10)", "Ventricle CSF: 0.05818", "Cortical GM: 0.04741", "9 / 10 CSF > GM (Wilcoxon p = 0.0059)"],
          ["High-motion exclusion (N = 9)", "Ventricle CSF > GM", "Drops sub-00067 (FD 0.143 mm)", "9 / 9 CSF > GM (Wilcoxon p = 0.00391)"],
          ["Instantaneous SW→Phase scrub", "Cortical GM Z = +1.332", "Pre-scrub Z = +4.460 (~70% drop)", "Cross-subject EEG swap null (p = 0.076)"],
          ["Outside-head air (sleep)", "Circular-shift Z = +0.277", "Non-brain background", "Null (p = 0.413)"],
          ["Awake 3-echo CSF scaling (N = 8)", "TE3/TE1 = 4.608× (R² 0.992)", "Flow 1.00× · Larmor 3.876×", "Rejects flow (p = 0.0078); 5 neg / 3 pos"]
        ]
      },
      "methods_bullets": [
        "Sleep cohort (ds005127, CC0, N = 10): 3 T simultaneous 61-channel EEG + single-echo EPI (TE = 36 ms, TR = 3.0 s). Instantaneous 0.3–2.5 Hz slow-wave (SW) and Hilbert envelope (ENV) regressors fit to phase and magnitude across four compartments after FD < 0.10 mm and global-phase breath scrubbing (4,037 / 5,243 TRs retained), plus 90-pair cross-subject EEG-swap and circular-shift nulls.",
        "Awake 3-echo cohort (ds008792, CC0, N = 8): 3 T MAGNETOM Cima.X Fit visual oddball (TE = 14.00 / 34.14 / 54.26 ms, TR = 0.7 s, 200 events/subject). Linear decomposition Δφ(TE) = φ₀ + Δω·TE separates TE-independent inflow intercepts from TE-linear magnetic-field drift across w1 (0.1–0.4 s), w2 (0.1–0.9 s), and w3 (0.5–1.5 s)."
      ],
      "limitations": [
        "Scalar 4-compartment masks only: this audit did not run an individualized sulcal-wall Biot–Savart dipole forward model.",
        "Strictly evaluates conventional 3 T gradient-echo EPI phase; ultra-high-field (7 T+), spin-echo, or custom shielded sequences with concurrent external B₀ field probes and invasive electrophysiology remain open.",
        "Anthropic's subsequent v4 revision of #233 also notes that respiratory and tissue-displacement field shifts can pass TE-scaling and reversed phase-encoding checks."
      ],
      "next_step": "Any prospective ncMRI test should pair multi-echo complex phase with bipolar/reversed readout gradients, concurrent external B₀ field probes, respiratory bellows / end-tidal CO₂, cued-breath calibration, and explicit ventricular CSF + outside-head air negative-control ROIs.",
      "aside_summary": [
        { "k": "Verdict", "v": "Refuted (3 T GE-EPI)" },
        { "k": "Sleep Dataset", "v": "OpenNeuro ds005127 (N = 10)" },
        { "k": "Multi-Echo Dataset", "v": "OpenNeuro ds008792 (N = 8)" },
        { "k": "Dominant Mechanism", "v": "Macroscopic CSF + B₀ drift" }
      ],
      "checklist": [
        "Multi-echo complex phase readout",
        "Bipolar / reversed readout gradients",
        "External B₀ field probes & bellows",
        "Ventricle CSF + air negative controls"
      ],
      "technical_notes": [
        {
          "heading": "Historical Context & DIANA Parallel",
          "body": "Direct neuronal-current MRI sits on a 25-year literature ranging from wire phantoms (Bodurka & Bandettini 2002) and blood-free organotypic/turtle cerebellum preparations (Petridou et al. 2006; Sundaram et al. 2016) to human alpha/visual null results (Chu et al. 2004; Mandelkow et al. 2007) and the 2022–2025 DIANA controversy. Crucially, Fultz et al. (Science 2019) proved that NREM sleep slow waves drive coupled hemodynamic and macroscopic ventricular CSF inflow waves — creating a strong slow-wave-locked physiological confound inside 3 T phase."
        },
        {
          "heading": "Why TE-Linear Scaling Alone Cannot Prove Neuronal Currents",
          "body": "A subtle MRI physics trap: both local neuronal ΔB_z fields AND macroscopic susceptibility/respiratory B₀ shifts scale linearly with echo time (Δφ = γ ΔB_z TE). In ds008792, ventricular CSF exhibits median R² = 0.9921 and TE3/TE1 = 4.608×, ruling out pure TE-independent blood inflow (1.00×) while demonstrating that macroscopic B₀ perturbations easily mimic Larmor scaling inside neuron-free fluid. In sub-010, dropping that single subject collapses outside-head air linearity (R² 0.8859 → 0.0144, TE3/TE1 3.174 → 0.789) while ventricular CSF remains tightly linear (R² = 0.9987, 4.374×), showing intracranial field drift can persist even without global air leakage."
        }
      ],
      "bibtex": "@misc{hussey2026_c233,\n  author       = {Daniel Hussey},\n  title        = {Why Neuron-Free Fluid Beat the Cortex: Auditing Sleep Slow-Wave Neuronal-Current MRI (Conjecture \\#233)},\n  year         = {2026},\n  month        = {dec},\n  howpublished = {Conjecture Audit Open Technical Brief},\n  url          = {https://danhussey.github.io/conjecture-audit/#233}\n}",
      "thread": {
        "optionA": {
          "chars": "277 / 280",
          "image": "assets/cards/c233_card1_slopegraph.webp",
          "text": "Can a 3 T MRI see neurons' magnetic fields during deep sleep?\n\nI checked 10 public sleep scans with one control: look where there are no neurons.\n\nThe fluid-filled ventricles tracked slow waves better than cortex. In all 10.\n\nReal physics, wrong source. https://danhussey.github.io/conjecture-audit/#233"
        },
        "optionB": [
          { "label": "Post 1", "chars": "272 / 280", "image": null, "text": "Can a normal 3 T MRI read neurons' magnetic fields directly, skipping the slow blood-flow response?\n\nLovely idea, and one of the open conjectures in Anthropic's public catalogue.\n\nI tested it on two public datasets with one simple control: look where there are no neurons." },
          { "label": "Post 2", "chars": "249 / 280", "image": "assets/cards/c233_card1_slopegraph.webp", "text": "The ventricles are fluid. No neurons at all. If the signal were neural, they should be the quiet baseline.\n\nInstead, in all 10 deep sleepers, the fluid tracked slow waves more strongly than the cortex.\n\nDrop the sleeper who moved most: still 9 of 9." },
          { "label": "Post 3", "chars": "272 / 280", "image": "assets/cards/c233_card2_lag_wave.webp", "text": "Timing says the same thing. The fluid stays on top at every lag and peaks about 9 s after the EEG, roughly the delay of blood volume pushing CSF around a closed skull.\n\nCleaning out head-motion and breathing frames also wiped ~70% of the cortex's instant slow-wave signal." },
          { "label": "Post 4", "chars": "252 / 280", "image": "assets/cards/c233_card3_multiecho_fan.webp", "text": "A second, awake dataset had three echo times. In the fluid, phase grew in step with echo time (median R² 0.992), so the magnetic field really did shift.\n\nBut it went negative in 5 people and positive in 3, and in one the air outside the head moved too." },
          { "label": "Post 5", "chars": "274 / 280", "image": null, "text": "So: real physics, wrong source. Here, 3 T gradient-echo phase tracks fluid and field drift, not neural currents.\n\nNo sulcal dipole model, and spin-echo, 7 T+ or B0-probe designs stay open. Anthropic's v4 revision also notes breathing can mimic this.\n\nhttps://danhussey.github.io/conjecture-audit/#233" }
        ]
      }
    },
    {
      "slug": "188-45",
      "conjecture_ids": [188, 45],
      "code": "#188 + #45",
      "verdict": "REFUTED",
      "domain": "Protein ML & Molecular Dynamics",
      "date": "December 2026",
      "read_time": "7 min read",
      "catalog_urls": [
        { "label": "Anthropic Catalog #188", "url": "https://conjectures.claude.com/genome-gazing/188", "version_audited": "v1" },
        { "label": "Anthropic Catalog #45", "url": "https://conjectures.claude.com/genome-gazing/45", "version_audited": "v1" }
      ],
      "title": "Repeat grammar without a pairing code across four protein AI models",
      "short_title": "Protein-ML repeat grammar vs. pairing",
      "dek": "ESM-2, ESMFold, Boltz-2.2.1, and Chai-1 all spot tandem repeats against scrambled controls (AUROC 0.93–1.00) yet fail composition-matched double-swap pairing cycles — and 140 ns MD nearly hid a starting-shape trap.",
      "abstract": "Conjectures #188 (Bifidobacterium tandem repeats) and #45 (aquatic phage antiparallel strands) propose DNA-like 1:1 amino-acid pairing rules. Evaluating #188 across 57 composition-matched double-swap designs on ESM-2 650M, ESMFold, and Boltz-2.2.1 — plus a 16-design core subset on Chai-1 (0.6.1) — exposes a clean carrier-versus-payload failure mode: every architecture easily separates real repeats from scrambled controls (AUROC 0.93–1.00), yet collapses to chance or inversion when asked to distinguish Matched+Rescue pairs from single-swap Mismatches (AUROC 0.00–0.67). A 140.0 ns explicit-solvent OpenMM MD check initially looked supportive (Matched 2.2 Å vs. Mismatch/Rescue 5.5–6.1 Å), until direct coordinate inspection caught a starting-basin artifact (compact β-like box with ~9.4k atoms and ~9 H-bonds vs. extended helical hairpins in a 4.1–4.6× larger box with 0 inter-arm H-bonds). In a strictly separate 12-construct Boltz-2 test of #45, per-residue confidence favored intended pairs (pLDDT AUROC 0.88) while interface confidence inverted completely (ipTM AUROC 0.00), ranking a wrong-orientation parallel decoy #1 (0.630) and Matched last (0.522) with all 5 steric clashes (<1.5 Å).",
      "analogy": "Testing a protein folding model by comparing tandem repeats against scrambled sequences is like testing a radio receiver by turning the transmitter on and off — you confirm the carrier wave exists, and learn nothing about whether the message decoded.",
      "stat_line": "AUROC 0.93–1.00 repeat vs. scrambled · 0.00–0.67 causal pairing · 140 ns MD basin trap · #45 ipTM = 0.00",
      "why_it_matters": [
        {
          "heading": "Why benchmarking tandem repeats traps protein AI",
          "paragraphs": [
            "Protein language models and co-folding diffusion models are increasingly used to triage speculative biological mechanisms and de novo binder rules. On repetitive proteins, comparing native designs against scrambled controls routinely yields AUROC ≈ 1.00 — creating a false sense of mechanistic validation.",
            "Holding exact length and amino-acid composition constant via a thermodynamic double-swap cycle (Matched, Mismatch, Double-Swap Rescue) isolates whether a model actually decodes causal residue-residue specificity rather than periodic sequence texture."
          ]
        },
        {
          "heading": "Three portable failure modes caught in one study",
          "paragraphs": [
            "First, homotypic self-similarity inversion: ESM-2's anti-diagonal contact head scores Mismatches higher than Matched/Rescue (AUROC 0.00) because mismatches juxtapose identical residues across the interface. Second, local-vs-interface confidence divergence: in #45, pLDDT looks encouraging (0.88) while ipTM ranks the intended pair dead last with steric clashes (0.00). Third, starting-basin bias in MD: comparing trajectories initialized in distinct folded basins measures starting geometry, not pairing thermodynamics."
          ]
        }
      ],
      "evidence_paragraphs": [
        "All tallies for #188 and #45 are kept strictly separate. For #188, 57 composition-matched designs were scored across ESM-2 650M, ESMFold, and Boltz-2.2.1 (plus 60 5-sample Boltz-2 runs and a 16-design core subset on Chai-1 0.6.1). Every architecture recognized repeat texture against scrambled sequences: ESM-2 anti-diagonal contact head 1.00 (PLL/aa 1.00), ESMFold inter-arm PAE 0.93, Boltz-2 split pLDDT 0.97, and Chai-1 single-chain pTM 1.00.",
        "On the causal pairing test (Matched + Rescue vs. Mismatch), performance collapsed across all four models: ESM-2 inverted to 0.00, ESMFold dropped to 0.67 (p = 0.145), Boltz-2 split pLDDT dropped to 0.39 (split ipTM 0.528, p = 0.446, with 0/18 backbone β-sheet H-bonds), and Chai-1 dropped to 0.67 (p = 0.274, with all 9 repeat constructs collapsing identically). Across 53 Wave 2 #188 metrics, none achieved significant separation.",
        "Seven 20.0 ns explicit-solvent OpenMM MD trajectories (140.0 ns total) initially showed Matched holding at 2.20 Å Cα RMSD while Mismatch (6.08 Å) and Rescue (5.49 Å) drifted. Direct PDB audit exposed the confound: Matched started in a compact β-like basin (9,344–9,395 atoms; mean 8.53 inter-arm H-bonds in the final 10 ns), while Mismatch and Rescue started as extended helical hairpins requiring 4.1–4.6× larger water boxes (38,229–42,548 atoms) and 0 inter-arm H-bonds.",
        "In a separate 12-construct Boltz-2 test of #45 (6 single-chain + 6 split two-chain designs), single-chain pTM was pure chance (AUROC 0.500, p = 1.000), while split two-chain scores flipped dramatically between local and interface metrics: pLDDT ranked Matched #1 (0.727, AUROC 0.88), whereas ipTM ranked Parallel decoy #1 (0.630) and Matched last (0.522, AUROC 0.00) with all 5 atomic clashes (<1.5 Å)."
      ],
      "figures": [
        {
          "webp": "assets/cards/card1_grammar_vs_pairing.webp",
          "hires": "assets/cards_hires/card1_grammar_vs_pairing.png",
          "label": "Figure 1",
          "title": "Four AI models spot the repeat pattern; none can tell which repeats belong together",
          "caption": "Dumbbell AUROC chart (0 to 1, coin-flip line at 0.5). Across #188, repeat vs. scrambled (blue) scores 0.93–1.00 while matched+rescue vs. mismatch (red) collapses to 0.00–0.67. Boltz-2 uses split pLDDT for both dots to keep the row apples-to-apples. Separate #45 row shows Boltz-2 two-chain ipTM = 0.00."
        },
        {
          "webp": "assets/cards/card3_md_starting_basin.webp",
          "hires": "assets/cards_hires/card3_md_starting_basin.png",
          "label": "Figure 2",
          "title": "140 ns MD looked like a win until we checked the starting shapes",
          "caption": "Cα RMSD drift over 20 ns across seven OpenMM runs (140.0 ns total, 1-ns rolling mean). Blue Matched runs stay flat near 2.2 Å because they started compact (~9.4k atoms, ~9 H-bonds); red Mismatch and Rescue runs began as extended helical hairpins in a 4.1–4.6× bigger water box with 0 inter-arm H-bonds."
        },
        {
          "webp": "assets/cards/card2_c45_inversion.webp",
          "hires": "assets/cards_hires/card2_c45_inversion.png",
          "label": "Figure 3",
          "title": "Conjecture #45: per-residue confidence favored intended pairs; interface confidence put them last",
          "caption": "Slope rank-flip chart for six two-chain Boltz-2 #45 constructs. Per-residue pLDDT ranks Matched #1 (0.727, AUROC 0.88), while between-chain ipTM flips Parallel decoy to #1 (0.630) and Matched to last (0.522, all 5 atomic clashes <1.5 Å, AUROC 0.00)."
        }
      ],
      "metrics_table": {
        "caption": "Strictly separated #188 (4 architectures + 140.0 ns MD) and #45 (12 Boltz-2 constructs) summary",
        "headers": ["Suite & Model", "Repeat vs. Scrambled", "Causal (M+R vs. MM)", "Key Failure Mode"],
        "rows": [
          ["#188 · ESM-2 650M (57 designs)", "AUROC 1.00", "AUROC 0.00 (contact head)", "Homotypic W:W / H:H self-similarity inversion"],
          ["#188 · ESMFold (57 designs)", "AUROC 0.93 (−PAE)", "AUROC 0.67 (p = 0.145)", "Repeat prior dominates; blind to register swaps"],
          ["#188 · Boltz-2.2.1 (57 designs)", "AUROC 0.97 (split pLDDT)", "AUROC 0.39 (pLDDT) / 0.53 (ipTM)", "Helical bias; 0/18 backbone β-sheet H-bonds"],
          ["#188 · Chai-1 0.6.1 (16-design subset)", "AUROC 1.00 (pTM)", "AUROC 0.67 (p = 0.274)", "All 9 repeat constructs collapse identically"],
          ["#188 · OpenMM MD (140.0 ns)", "Compact M1: 2.20 Å", "Extended MM1/R1: 5.49–6.08 Å", "Starting-basin artifact (4.1–4.6× water box)"],
          ["#45 · Boltz-2 split (12 total)", "Split pLDDT AUROC 0.88", "Split ipTM AUROC 0.00", "Parallel decoy #1 (0.630); Matched last + 5 clashes"]
        ]
      },
      "methods_bullets": [
        "Conjecture #188 double-swap panel: 57 composition-matched synthetic repeat designs (Matched, single-site Mismatch, double-swap Rescue, Scrambled) evaluated on ESM-2 650M, ESMFold, and Boltz-2.2.1, plus 16 core constructs (12 single-chain + 4 split-chain) cross-checked on Chai-1 0.6.1 (use_esm_embeddings=True).",
        "Explicit-solvent OpenMM MD: 7 × 20.0 ns = 140.0 ns total (3 Matched replicates, 2 Mismatch, 2 Rescue) initialized directly from Boltz-2 predicted structures, followed by direct starting-PDB box-size and inter-arm H-bond auditing.",
        "Conjecture #45 separate panel: 12 synthetic antiparallel strand-pairing constructs (6 single-chain + 6 split two-chain: Matched, Rescue, Mismatch, Avoided, Parallel decoy, Scrambled) scored on Boltz-2.2.1 with steric clash inspection (<1.5 Å)."
      ],
      "limitations": [
        "In-silico model failure does not prove biophysical impossibility: these tests show that current protein language and co-folding models cannot read the proposed pairing code, not that wet-lab pairing cannot exist.",
        "ESM-2 pseudo-log-likelihood shows a tiny positive paired Rescue-minus-Mismatch bump (+0.0045 split / +0.0070 single nats/aa), disclosed transparently — though 200–400× smaller than the repeat-grammar signal.",
        "The #45 test evaluates synthetic composition-matched rule designs because authenticated natural host sequences were not publicly downloadable."
      ],
      "next_step": "Synthesize one Matched, one single-swap Mismatch, and one double-swap Rescue peptide pair (identical amino-acid composition) and run circular dichroism (CD) thermal melts or isothermal titration calorimetry (ITC). A genuine 1:1 pairing code must destabilize Mismatch and restore stability on Rescue.",
      "aside_summary": [
        { "k": "Verdict", "v": "Refuted (in silico)" },
        { "k": "#188 Scope", "v": "57 designs · 16 Chai-1 · 140 ns MD" },
        { "k": "#45 Scope", "v": "12 constructs (separate)" },
        { "k": "Decisive Wet-Lab", "v": "CD / ITC double-swap cycle" }
      ],
      "checklist": [
        "Keep #188 and #45 tallies separate",
        "Test (M + R) > MM at fixed composition",
        "Compare pLDDT vs. ipTM & steric clashes",
        "Inspect starting PDBs before trusting MD"
      ],
      "technical_notes": [
        {
          "heading": "Implementation Notes for Reproducing Boltz-2 & Chai-1 Checks",
          "body": "Two practical caveats matter when replicating these metrics: first, monomer Boltz-2 outputs iptm = 0.0 as a schema placeholder rather than a real interface score, so interface metrics must be evaluated strictly on split two-chain predictions; second, chai_lab 0.6.1 omits PAE matrices from scores.npz, so Chai-1 evaluation relies on pTM, pLDDT, and direct atomic H-bond/register geometry."
        },
        {
          "heading": "Why Starting-Basin Audits Are Mandatory for Short MD",
          "body": "Twenty nanoseconds of explicit-solvent MD is far too short to cross global fold barriers between a compact β-solenoid-like fold and an extended α-helical hairpin. When upstream structure predictors initialize Matched and Mismatch in different basins (here differing by 4.1–4.6× in solvated atom count and 9 vs. 0 inter-arm H-bonds), downstream RMSD differences simply echo the predictor's initial fold assignment."
        }
      ],
      "bibtex": "@misc{hussey2026_c188_c45,\n  author       = {Daniel Hussey},\n  title        = {Repeat Grammar Without a Pairing Code Across Four Protein AI Models (Conjectures \\#188 and \\#45)},\n  year         = {2026},\n  month        = {dec},\n  howpublished = {Conjecture Audit Open Technical Brief},\n  url          = {https://danhussey.github.io/conjecture-audit/#188-45}\n}",
      "thread": {
        "optionA": {
          "chars": "271 / 280",
          "image": "assets/cards/card1_grammar_vs_pairing.webp",
          "text": "Tested a neat idea: repeats in a gut-bacteria protein pair one-to-one, like DNA bases.\n\nFour protein AI models spot the repeat pattern. None can tell a right pairing from a broken one.\n\nA radio that finds the station but can't make out the words.\n\nhttps://danhussey.github.io/conjecture-audit/#188-45"
        },
        "optionB": [
          { "label": "Post 1", "chars": "264 / 280", "image": "assets/cards/card1_grammar_vs_pairing.webp", "text": "Can protein AI read a pairing code?\n\nThe idea: repeats in a Bifidobacterium protein pair one-to-one, like DNA bases.\n\nFour models (ESM-2, ESMFold, Boltz-2, Chai-1) spot the repeat pattern: AUROC 0.93–1.00.\n\nRight pair vs broken pair: 0.00–0.67. A coin flip is 0.5." },
          { "label": "Post 2", "chars": "276 / 280", "image": null, "text": "Think of a radio receiver. The models lock onto the carrier, the repeating signal, but can't demodulate the message.\n\nDesigns were composition-matched: matched, mismatch, and a \"rescue\" swap to restore pairing.\n\n57 designs per model, 16 of them on Chai-1. Scores barely moved." },
          { "label": "Post 3", "chars": "272 / 280", "image": "assets/cards/card3_md_starting_basin.webp", "text": "Molecular dynamics nearly fooled me. Over 140 ns, the matched pair held at 2.2 Å while mismatch and rescue drifted to 5.5–6.1 Å.\n\nThen I checked the starting structures. Matched began compact; the other two began as extended helical hairpins.\n\nIt measured shape, not code." },
          { "label": "Post 4", "chars": "260 / 280", "image": "assets/cards/card2_c45_inversion.webp", "text": "A separate idea (#45), same trap: two phage proteins pairing as antiparallel strands. 12 Boltz-2 designs.\n\nPer-residue confidence favored the intended pairs (AUROC 0.88). Interface confidence ranked them last (0.00).\n\nA wrong-orientation decoy came out on top." },
          { "label": "Post 5", "chars": "277 / 280", "image": null, "text": "This doesn't show the code can't exist. Only that these models can't see it.\n\n#45 used synthetic rules. ESM-2 has a tiny likelihood bump, 200–400× smaller than the pattern signal.\n\nA cheap CD or ITC run on matched vs mismatch vs rescue would settle it.\n\nhttps://danhussey.github.io/conjecture-audit/#188-45" }
        ]
      }
    },
    {
      "slug": "255",
      "conjecture_ids": [255],
      "code": "#255",
      "verdict": "CONFIRMED",
      "domain": "Long-Read Metagenomics · Gut Phages",
      "date": "December 2026",
      "read_time": "6 min read",
      "catalog_urls": [
        { "label": "Anthropic Catalog #255", "url": "https://conjectures.claude.com/genome-gazing/255", "version_audited": "v1" }
      ],
      "title": "One stool sample: PacBio HiFi detects 53 Gubaphages where Nanopore detects 3",
      "short_title": "Gubaphage Nanopore dropout",
      "dek": "Cross-chemistry sequencing of a single human stool confirms a 17.7× Oxford Nanopore blind spot for Flandersviridae gut phages driven by context-dependent cytosine modification — while refuting CC-sparing.",
      "abstract": "Sequencing the exact same human stool DNA (sample 21BR240s1, ENA PRJEB90666) across three sequencing platforms against a 300-genome UHGV gut-phage panel (≥ 2 kb aligned, MAPQ ≥ 20) confirms a sharp platform-specific blind spot: PacBio Revio HiFi detects 53 Gubaphage genomes, whereas Oxford Nanopore R10.4.1 detects only 3 (17.7× fewer) — even though Nanopore detects nearly twice as many GC-matched control phages on the same flow cell (23 vs. 12). Scoring sequenced-strand basecall error across five public runs confirms heavy cytosine disruption outside GCA motifs on both R9.4.1 (50.6%–51.2% vs. 16.3%–21.1% inside GCA; OR 5.26 and 3.93) and R10.4.1 (24.4% vs. 6.7%, OR 4.52), while refuting prior CC-sparing assumptions (CC pairs fail at 46.1%–48.8% on R9.4.1 and 22.8% on R10.4.1). Error plunges by 19.6–29.1 percentage points inside each genome's most AT-rich 1-kb window on Nanopore, and vanishes on paired PCR-amplified Illumina reads (1.7% vs. 1.5%, OR 1.18, p = 0.59). Naming the exact covalent cytosine adduct requires nucleoside LC-MS/MS.",
      "analogy": "Engineer's view: a nanopore is an analog ionic-current sensor with a neural decoder on top. Feed it DNA carrying chemical marks it never saw in training and you get a textbook out-of-distribution failure.",
      "stat_line": "53 HiFi vs. 3 ONT Gubaphages (controls 12 vs. 23) · OR 4.52 on R10.4.1 · Illumina p = 0.59",
      "why_it_matters": [
        {
          "heading": "A practical blind spot in human gut viromics",
          "paragraphs": [
            "Gubaphages (Flandersviridae) are among the most abundant bacteriophages in the human gut. Because Oxford Nanopore sequencing reads native, unamplified DNA directly, dense non-canonical base modifications can trigger severe basecaller dropout — making an abundant phage family appear nearly absent from Nanopore-only metagenomic surveys.",
            "Confirming that the dropout persists on modern R10.4.1 pores — while Nanopore simultaneously outperforms PacBio HiFi on unmodified control phages in the very same stool sample — rules out run quality and gives virome researchers a concrete warning."
          ]
        },
        {
          "heading": "Cross-chemistry kill-tests separate chemistry from sequence",
          "paragraphs": [
            "Treating Nanopore (native ionic current), PacBio HiFi (multi-pass optical consensus), and Illumina (PCR copies that erase native marks) as three orthogonal physical sensors cleanly isolates covalent DNA modification from polymorphism — while showing that CC dinucleotides are not spared, narrowing future biochemical hypotheses."
          ]
        }
      ],
      "evidence_paragraphs": [
        "On paired stool 21BR240s1 (ENA PRJEB90666), mapping reads (MAPQ ≥ 20, ≥ 2,000 aligned bases per reference genome) against 300 UHGV gut-phage representatives (141 Gubaphages, 100 Crassvirales, and 59 other GC-matched 27–42% GC gut phages) produces a dramatic crossover: PacBio Revio HiFi (ERR15479330) detects 53 Gubaphages and 12 controls; Oxford Nanopore R10.4.1 PromethION (ERR15468882) detects 3 Gubaphages and 23 controls (17.7× fewer Gubaphages); paired Illumina NextSeq 2000 (ERR15463326) detects 13 Gubaphages and 12 controls.",
        "Basecall error was scored strictly on the sequenced strand (counting reference G on reverse-mapped reads as sequenced C) to separate strand-asymmetric base modifications from sequence divergence. On historical R9.4.1 runs (ENA PRJEB49168), Gubaphage cytosines outside GCA motifs failed at 50.6% (MinION ERR7625372, OR 5.26) and 51.2% (PromethION ERR7625319, OR 3.93) compared with 16.3% and 21.1% inside GCA. On R10.4.1 (stool 21BR240s1), absolute error halved but the motif selectivity persisted (24.4% outside GCA vs. 6.7% inside GCA, OR 4.52; Gubaphage vs. control OR 3.00).",
        "Contrary to earlier assumptions that adjacent CC dinucleotides escape modification, CC pairs failed nearly as badly as isolated non-GCA cytosines across all three Nanopore runs (46.1%, 48.8%, and 22.8%). Inside each genome's most AT-rich 1-kb window, non-GCA cytosine error plunged by 29.1 pts (51.3% → 22.2%), 19.6 pts (51.4% → 31.8%), and 20.4 pts (26.2% → 5.8% on R10.4.1). On paired PCR-copied Illumina reads, the gap vanished completely (1.7% vs. 1.5%, OR 1.18, p = 0.59). On PacBio HiFi, Gubaphages read cleaner overall than controls (OR 0.79), with only a modest strand-symmetric offset (G 7.24% ≈ C 7.12%, non-GCA vs. GCA OR 1.36)."
      ],
      "figures": [
        {
          "webp": "assets/cards/c255_card1_same_stool_crossover.webp",
          "hires": "assets/cards_hires/c255_card1_same_stool_crossover.png",
          "label": "Figure 1",
          "title": "One stool sample: Nanopore sees 3 Gubaphages, PacBio sees 53",
          "caption": "Same-stool crossover on human stool 21BR240s1 (ENA PRJEB90666). Gubaphage genomes detected (≥ 2 kb aligned, MAPQ ≥ 20) jump from 3 on Nanopore R10.4.1 to 53 on PacBio Revio HiFi (17.7× fewer on Nanopore), while Nanopore beats HiFi 23 vs. 12 on GC-matched control phages. Illumina detects 13 Gubaphages and 12 controls."
        },
        {
          "webp": "assets/cards/c255_card2_context_collapse.webp",
          "hires": "assets/cards_hires/c255_card2_context_collapse.png",
          "label": "Figure 2",
          "title": "Nanopore misreads Gubaphage cytosines, except inside GCA — and CC pairs fail too",
          "caption": "Sequenced-strand cytosine basecall error across five public runs (PRJEB90666, PRJEB49168). Non-GCA cytosines and CC pairs fail heavily across all three Nanopore chemistries (OR 3.93–5.26), collapse on PacBio HiFi (OR 1.36), and vanish on PCR-copied Illumina (1.7% vs. 1.5%, p = 0.59)."
        },
        {
          "webp": "assets/cards/c255_card3_at_rich_islands.webp",
          "hires": "assets/cards_hires/c255_card3_at_rich_islands.png",
          "label": "Figure 3",
          "title": "The failure fades inside each genome's most AT-rich 1-kb stretch",
          "caption": "Shift in non-GCA cytosine error comparing rest of genome vs. most AT-rich 1-kb window. Nanopore error drops sharply (−29.1, −19.6, −20.4 pts) while HiFi (+1.6 pts) and Illumina (+0.8 pts) barely move. Exact chemical mark awaits LC-MS/MS."
        }
      ],
      "metrics_table": {
        "caption": "Cross-chemistry Gubaphage cytosine basecall error (300-genome UHGV panel, MAPQ ≥ 20)",
        "headers": ["Platform & Public Run", "Inside GCA", "CC Pairs", "Outside GCA (OR)", "AT-Rich 1-kb Shift"],
        "rows": [
          ["ONT R9.4.1 MinION (ERR7625372)", "16.3%", "46.1%", "50.6% (OR 5.26)", "51.3% → 22.2% (−29.1 pts)"],
          ["ONT R9.4.1 PromethION (ERR7625319)", "21.1%", "48.8%", "51.2% (OR 3.93)", "51.4% → 31.8% (−19.6 pts)"],
          ["ONT R10.4.1 PromethION (ERR15468882)", "6.7%", "22.8%", "24.4% (OR 4.52)", "26.2% → 5.8% (−20.4 pts)"],
          ["PacBio Revio HiFi (ERR15479330)", "5.3%", "8.2%", "7.1% (OR 1.36)", "7.1% → 8.7% (+1.6 pts)"],
          ["Illumina NextSeq 2000 (ERR15463326)", "1.5%", "2.6%", "1.7% (OR 1.18, p = 0.59)", "1.7% → 2.5% (+0.8 pts)"]
        ]
      },
      "methods_bullets": [
        "Paired 3-chemistry human stool 21BR240s1 (ENA PRJEB90666): Oxford Nanopore R10.4.1 PromethION (ERR15468882), PacBio Revio HiFi (ERR15479330), and Illumina NextSeq 2000 (ERR15463326), plus historical R9.4.1 runs from ENA PRJEB49168 (ERR7625372, ERR7625319).",
        "Reference panel: 300 UHGV gut-phage genomes (Flandersviridae/Gubaphages plus Crassvirales and GC-matched 27–42% GC gut phage controls). 'Detected' counts reference genomes with ≥ 2,000 aligned bases at MAPQ ≥ 20 (reference mapping, not de novo assembly)."
      ],
      "limitations": [
        "Basecall error patterns cannot identify the exact covalent cytosine adduct (do not assume hmC or specific hypermodified derivatives without direct nucleoside LC-MS/MS).",
        "The three-way same-sample crossover comes from a single paired human stool (21BR240s1), and this audit analyzed basecalled reads rather than raw POD5 ionic-current squiggles.",
        "PacBio HiFi retains a small strand-symmetric cytosine/guanine offset (G 7.24% ≈ C 7.12%, OR 1.36) without AT-rich window relief, though Gubaphages still read cleaner overall than controls (OR 0.79)."
      ],
      "next_step": "Inspect raw POD5 / Dorado signal residuals on 21BR240s1 reads and run nucleoside digestion + LC-MS/MS on HiFi-verified enriched Gubaphage DNA fractions to assign the exact covalent mass shift.",
      "aside_summary": [
        { "k": "Verdict", "v": "Confirmed (sensor OOD)" },
        { "k": "Same-Stool Crossover", "v": "53 HiFi vs. 3 ONT (17.7×)" },
        { "k": "Control Phages", "v": "23 ONT vs. 12 HiFi" },
        { "k": "Open Chemistry", "v": "Exact adduct via LC-MS/MS" }
      ],
      "checklist": [
        "Pair dropout with GC-matched controls",
        "Score strictly on sequenced strand",
        "Note CC pairs fail (not spared)",
        "Identify exact adduct only via LC-MS/MS"
      ],
      "technical_notes": [
        {
          "heading": "Why 'Genomes Detected' Instead of 'Contigs'",
          "body": "In the 300-genome UHGV alignment panel, the 53 vs. 3 metric counts distinct reference genomes accumulating ≥ 2,000 aligned bases at MAPQ ≥ 20 rather than de novo assembled contigs. Calling this 'genomes detected' keeps the claim exact while preserving the full 17.7× crossover against GC-matched controls (23 ONT vs. 12 HiFi)."
        },
        {
          "heading": "Why CC-Sparing Was Refuted",
          "body": "When pooling all Gubaphage reference alignments on the sequenced strand, cytosines adjacent to another cytosine (CC pairs) show 46.1%–48.8% basecall error on R9.4.1 and 22.8% on R10.4.1 — closely tracking bulk non-GCA cytosines (50.6%–51.2% and 24.4%) and ruling out strict CC-exclusion."
        }
      ],
      "bibtex": "@misc{hussey2026_c255,\n  author       = {Daniel Hussey},\n  title        = {One Stool Sample, Two Realities: Gubaphage Cytosine Modification and Nanopore Metagenomic Dropout (Conjecture \\#255)},\n  year         = {2026},\n  month        = {dec},\n  howpublished = {Conjecture Audit Open Technical Brief},\n  url          = {https://danhussey.github.io/conjecture-audit/#255}\n}",
      "thread": {
        "optionA": {
          "chars": "280 / 280",
          "image": "assets/cards/c255_card1_same_stool_crossover.webp",
          "text": "Same human stool, sequenced three ways.\n\nPacBio HiFi detects 53 Gubaphage genomes. Nanopore R10.4.1 detects 3.\n\nNot a bad run: Nanopore finds more control phages (23 vs 12).\n\nLooks like a sensor blind spot for modified DNA. Naming the mark needs LC-MS/MS.\n\nhttps://danhussey.github.io/conjecture-audit/#255"
        },
        "optionB": [
          { "label": "Post 1", "chars": "263 / 280", "image": "assets/cards/c255_card1_same_stool_crossover.webp", "text": "One human stool sample. Two long-read sequencers.\n\nPacBio HiFi detects 53 Gubaphage genomes. Oxford Nanopore detects 3.\n\nSame DNA, and Nanopore actually finds more control phages (23 vs 12). So it's not a bad flow cell. It's a blind spot for one gut phage family." },
          { "label": "Post 2", "chars": "245 / 280", "image": null, "text": "Engineer's view: a nanopore is an analog current sensor with a neural decoder on top.\n\nFeed it DNA with chemical marks it never saw in training and you get a textbook out-of-distribution failure.\n\nIllumina reads PCR copies, which lose the marks." },
          { "label": "Post 3", "chars": "251 / 280", "image": "assets/cards/c255_card2_context_collapse.webp", "text": "The failure has a signature.\n\nGubaphage cytosines are misread ~51% of the time on R9.4.1 and 24% on R10.4.1. Except inside GCA motifs: 16–21% and 7%.\n\nCC pairs aren't spared either.\n\nOn the paired Illumina run the gap vanishes: 1.7% vs 1.5%, p = 0.59." },
          { "label": "Post 4", "chars": "265 / 280", "image": "assets/cards/c255_card3_at_rich_islands.webp", "text": "It's regional, too. In each genome's most AT-rich 1-kb window, Nanopore error drops from 26.2% to 5.8% (R10.4.1).\n\nHiFi isn't spotless: a small strand-symmetric offset remains (G 7.24% ≈ C 7.12%, OR 1.36), but Gubaphages still read cleaner than controls (OR 0.79)." },
          { "label": "Post 5", "chars": "276 / 280", "image": null, "text": "What this doesn't show: which chemical mark it is. That needs LC-MS/MS on the DNA itself.\n\nThis is one paired stool and basecalled reads only, no raw signal yet.\n\nPractical point: if a Nanopore virome looks Gubaphage-poor, check before you believe it.\n\nhttps://danhussey.github.io/conjecture-audit/#255" }
        ]
      }
    },
    {
      "slug": "98",
      "conjecture_ids": [98],
      "code": "#98",
      "verdict": "CONFIRMED",
      "domain": "CRISPR Biology · Native Nanopore + Illumina",
      "date": "December 2026",
      "read_time": "7 min read",
      "catalog_urls": [
        { "label": "Anthropic Catalog #98", "url": "https://conjectures.claude.com/genome-gazing/98", "version_audited": "v1" }
      ],
      "title": "Two unrelated CRISPR systems leave the same strand-shifted glitch at the PAM",
      "short_title": "Two-genus CRISPR DNA modification",
      "dek": "In public reads from Type I-C Cascade (A. aminovalerica) and Type II-C Cas9 (F. columnare), native nanopore accuracy collapses precisely where a guide meets a valid PAM — while paired Illumina finds zero SNPs and opposite strands shift ~6 nt.",
      "abstract": "Conjecture #98 proposes that some bacterial CRISPR systems direct site-specific DNA modification rather than cleavage. Independent auditing across two evolutionarily unrelated CRISPR architectures confirms strong, PAM-gated, strand-shifted Nanopore disruption with zero underlying sequence mutations. In Anaerocolumna aminovalerica (Type I-C Cascade, TTC PAM; ONT SRR34988030 + paired Illumina SRR35295652 aligned to an Illumina-only MEGAHIT reference), 5 guided targets plunge to 6.4% exact 10-mer Nanopore reads (all 6 pooled: 21.4%; the 6th site sp20 with 6 mismatches reads cleanly at 87.7%) versus 86.15% across 105 unguided TTC sites (Fisher OR = 0.044), while an exact spacer match lacking a valid PAM (sp61) reads at 91.2%. Paired Illumina detects 0 SNPs at guided sites (max MAF 0.0196, inside background noise ≤ 0.028) while catching a real unguided SNP control (Illumina MAF 0.307, ONT 18.0%). In Flavobacterium columnare ATCC 49512 (Type II-C Cas9, NNNNNTAAA PAM; GridION SRR23653020, ~508× depth), 5 of 5 close-match targets drop to 10.0–22.5% raw exact reads (median PAM/flank ratio 0.167 vs. 1.023 across 180 unguided controls, MWU p = 4.1 × 10⁻⁹), while shifted-PAM (0.824) and 2-mismatch (1.090) controls stay clean. Splitting reads by strand reveals a ~6 nt directional offset (+ strand peaks 49.5% at −4 vs. − strand 34.6% at +2) that a static mutation cannot produce; distinguishing a covalent base mark from a bulky lesion awaits WGA + spacer knockout + LC-MS/MS.",
      "analogy": "Think of a magnetic tape head: it senses a stretch of tape, not a single point — so a physical mark registers a few bases off, and the offset flips when the tape runs backwards. A spelling change can't do that.",
      "stat_line": "6.4% vs. 86.2% exact (Type I-C, 0 Illumina SNPs) · p = 4.1 × 10⁻⁹ (Type II-C Cas9) · ~6 nt strand offset",
      "why_it_matters": [
        {
          "heading": "Two completely different CRISPR chassis, one physical signature",
          "paragraphs": [
            "CRISPR is almost universally framed as programmable DNA scissors. Seeing an identical PAM-gated, strand-shifted nanopore distortion replicate across both a multi-subunit Type I-C Cascade complex and a single-protein Type II-C Cas9 — in two unrelated bacterial genera — points toward a broader biological mechanism of guide-directed DNA marking or localized lesion/repair retention.",
            "Equally important, the Cas9 error stays flat at the canonical nuclease cut site (5.7% at rel −3) and jumps inside the PAM (34.1–36.2% at rel +3..+4), anchoring the physical disruption to target recognition rather than double-strand breakage."
          ]
        },
        {
          "heading": "Why the 4-gate control stack makes this actionable now",
          "paragraphs": [
            "Using an Illumina-only reference assembly, paired MiSeq SNP controls (with a true-SNP positive control), exact-match non-PAM controls, and native methylated GGCC positive controls closes every obvious sequencing/alignment artifact — leaving a crisp, low-cost 3-step wet-lab closure protocol (WGA → spacer knockout → nucleoside LC-MS/MS) ready for any lab holding F. columnare ATCC 49512."
          ]
        }
      ],
      "evidence_paragraphs": [
        "In Anaerocolumna aminovalerica (PRJNA1305322), building a de novo Illumina-only MEGAHIT reference from paired MiSeq reads (SRR35295652, 4.78 Mb) eliminated Nanopore assembly bias before scoring MinION reads (SRR34988030). Five guided TTC-PAM sites collapsed to 6.40% exact 10-mer reads (74 / 1,157; raw range 1–22%; all 6 guided sites pooled: 21.37%, with the 6th site sp20 carrying 6 mismatches reading normally at 87.7%) versus 86.15% across 105 unguided TTC sites (20,678 / 24,003; Fisher OR = 0.0437, site MWU p = 2.10 × 10⁻⁴). Three non-PAM spacer matches — including exact 0-mismatch match sp61 (91.2%) — read cleanly.",
        "Paired Illumina MiSeq ruled out sequence variation across all 114 sites: the 5 disrupted guided targets had 0 consensus SNPs and max minor-allele frequency 0.0196 (well within random-window noise, 95th percentile ≤ 0.028). Meanwhile, an unguided true-SNP positive control (Illumina MAF 0.307, ONT exact accuracy 18.0%) showed up cleanly on both machines.",
        "In Flavobacterium columnare ATCC 49512 (GridION SRR23653020, 508.3× prophage coverage), all 5 of 5 close-match Type II-C Cas9 targets (NNNNNTAAA PAM, mm ≤ 1) fell to 10.0–22.5% raw exact 17-mer reads, giving a median normalized PAM/flank accuracy ratio of 0.167 compared with 1.023 across 180 unguided TAAA-PAM sites (MWU p = 4.09 × 10⁻⁹) and approaching native methylated GGCC sites (median ratio 0.0365). Controls with an exact match at a shifted/non-canonical PAM (0.824) or 2 mismatches (1.090) read normally.",
        "Splitting A. aminovalerica reads by strand direction delivered the strongest physical evidence: + strand error peaked at position −4 before the TTC PAM (49.5%), while − strand error on the exact same DNA peaked at position +2 inside the PAM (34.6%) — a ~6 nt directional shift consistent with a nanopore sensing window passing over a physical mark from opposite ends. In F. columnare, error stayed flat at the Cas9 cut site (5.7% at rel −3) and surged inside the PAM (34.1–36.2% at rel +3..+4)."
      ],
      "figures": [
        {
          "webp": "assets/cards/c98_card1_two_systems.webp",
          "hires": "assets/cards_hires/c98_card1_two_systems.png",
          "label": "Figure 1",
          "title": "Two unrelated CRISPR systems show the exact same glitch where the guide lands",
          "caption": "Unified beeswarm plot of normalized nanopore accuracy (site ÷ flanking DNA; 1.0 = normal). Top: A. aminovalerica Type I-C Cascade (5 guided sites red near 0 vs. 105 unguided gray; sp20 87.7% and exact no-PAM match 91.2% stay normal). Bottom: F. columnare Type II-C Cas9 (5/5 targets collapse, median 0.167 vs. 1.023, p = 4.1 × 10⁻⁹; shifted-PAM 0.824 and 2-mismatch 1.090 stay clean)."
        },
        {
          "webp": "assets/cards/c98_card2_illumina_kill_test.webp",
          "hires": "assets/cards_hires/c98_card2_illumina_kill_test.png",
          "label": "Figure 2",
          "title": "Illumina says the DNA is untouched; Nanopore disagrees",
          "caption": "Scatter plot of 114 A. aminovalerica sites comparing Illumina highest minor-allele frequency (x) against exact Nanopore 10-mer accuracy (y). All 5 altered guided sites sit locked inside the Illumina background-noise band (0 SNPs, max MAF 0.0196) while a real unguided SNP shows up on both machines (MAF 0.307, ONT 18.0%)."
        },
        {
          "webp": "assets/cards/c98_card3_strand_offset.webp",
          "hires": "assets/cards_hires/c98_card3_strand_offset.png",
          "label": "Figure 3",
          "title": "A typo can't move; this signal shifts ~6 nt when read backwards",
          "caption": "Per-position peak error around the TTC PAM in A. aminovalerica (+ strand 49.5% at −4 vs. − strand 34.6% at +2, ~6 nt apart), F. columnare Cas9 cut-site vs. PAM check (5.7% vs. 34.1–36.2%), and the decisive 3-step wet-lab closure experiment."
        }
      ],
      "metrics_table": {
        "caption": "Two-genus CRISPR modification replication across public Nanopore & paired Illumina runs",
        "headers": ["Organism & System", "Guided Target Signal", "Negative / Positive Controls", "Physical Signature"],
        "rows": [
          ["A. aminovalerica (Type I-C Cascade)", "5 modified: 6.40% exact (all 6: 21.37%)", "105 unguided: 86.15% (OR 0.044) · sp61 no-PAM: 91.2%", "+ strand peak −4 (49.5%) vs. − strand +2 (34.6%)"],
          ["A. aminovalerica paired MiSeq", "0 SNPs across guided sites (max MAF 0.0196)", "True SNP control: MAF 0.307, ONT 18.0%", "DNA sequence unchanged; disruption is physical"],
          ["F. columnare (Type II-C Cas9, 508×)", "5/5 targets: 10.0–22.5% raw (ratio 0.167)", "180 unguided: 1.023 (p = 4.1 × 10⁻⁹) · GGCC: 0.036", "Cut site rel −3 flat (5.7%); PAM +3..+4 (34–36%)"],
          ["F. columnare PAM / mismatch controls", "Shifted PAM (mm = 0): 0.824", "2-mismatch PAM site: 1.090", "Both read cleanly — strict PAM geometry required"]
        ]
      },
      "methods_bullets": [
        "Anaerocolumna aminovalerica (Type I-C Cascade, PRJNA1305322): de novo Illumina-only MEGAHIT assembly of paired MiSeq reads (SRR35295652, 206 contigs, 4.78 Mb) paired with MinION reads (SRR34988030) to eliminate nanopore reference bias.",
        "Flavobacterium columnare ATCC 49512 (Type II-C Cas9, NC_016510.2): full GridION dataset (SRR23653020, 1,572,207 reads, 508.3× prophage coverage), scored via raw exact 17-mer accuracy and flanking-normalized PAM/Flank accuracy ratios alongside 80 native methylated GGCC positive controls."
      ],
      "limitations": [
        "Native nanopore current distortion cannot distinguish a clean covalent base modification from a bulky DNA lesion or persistent repair intermediate — both perturb the pore similarly.",
        "In A. aminovalerica, the 6th candidate guided site (sp20, carrying 6 spacer mismatches) reads normally at 87.7%, bounding mismatch tolerance; both the 5-site (6.40%) and 6-site pooled (21.37%) numbers are reported.",
        "In F. columnare, one of the 5 modified targets plots at 0.556 on the normalized PAM/flank ratio axis because of a noisier flank, though all 5/5 raw exact 17-mer accuracies sit between 10.0% and 22.5%."
      ],
      "next_step": "Run a three-step closure assay on native A. aminovalerica or F. columnare ATCC 49512 DNA: (1) sequence paired native vs. whole-genome-amplified (mark-erased) DNA on one Nanopore flow cell; (2) knock out or swap a guide spacer to verify causal loss/relocation of the signal; (3) perform nucleoside digestion + LC-MS/MS to identify the exact chemical mark.",
      "aside_summary": [
        { "k": "Verdict", "v": "Confirmed (2 systems)" },
        { "k": "Architectures", "v": "Type I-C Cascade · Type II-C Cas9" },
        { "k": "Illumina Check", "v": "0 SNPs (max MAF 0.0196)" },
        { "k": "Open Chemistry", "v": "Base mark vs. bulky lesion" }
      ],
      "checklist": [
        "1. Amplified (WGA) vs. native DNA on 1 flow cell",
        "2. CRISPR spacer knockout or swap",
        "3. Nucleoside LC-MS/MS to name chemistry"
      ],
      "technical_notes": [
        {
          "heading": "Why Normalized PAM/Flank Ratios Matter in F. columnare",
          "body": "Comparing each 17-mer PAM window against its immediate flanking DNA removes local sequence-context basecaller noise and prevents ultra-deep loci from dominating pooled statistics. Every close-match Cas9 target (5/5) falls sharply in raw accuracy (10.0–22.5%) and normalized ratio (median 0.167 vs. 1.023 unguided, Mann–Whitney U p = 4.09 × 10⁻⁹)."
        },
        {
          "heading": "Open Community Blueprint for F. columnare ATCC 49512",
          "body": "Because F. columnare ATCC 49512 is a standard culture-collection strain with a finished GenBank genome (NC_016510.2), any lab holding genomic DNA can run the native-vs-WGA Nanopore kill-test in a single flow cell run (~100× depth across the 5 target loci). Complete error collapse in WGA (~10–22% → >85% exact k-mer accuracy) immediately separates a physical DNA mark from any sequence-context artifact."
        }
      ],
      "bibtex": "@misc{hussey2026_c98,\n  author       = {Daniel Hussey},\n  title        = {Two Unrelated CRISPR Systems Leave the Same Strand-Shifted Nanopore Signature at the PAM (Conjecture \\#98)},\n  year         = {2026},\n  month        = {dec},\n  howpublished = {Conjecture Audit Open Technical Brief},\n  url          = {https://danhussey.github.io/conjecture-audit/#98}\n}",
      "thread": {
        "optionA": {
          "chars": "278 / 280",
          "image": "assets/cards/c98_card1_two_systems.webp",
          "text": "Two unrelated CRISPR systems (Type I-C Cascade, Type II-C Cas9). Same thing in public data: nanopore reads fall apart where a guide meets a PAM.\n\nWhere checked, Illumina shows no sequence change.\n\nSomething is sitting on the DNA. What, exactly, is open.\n\nhttps://danhussey.github.io/conjecture-audit/#98"
        },
        "optionB": [
          { "label": "Post 1", "chars": "274 / 280", "image": "assets/cards/c98_card1_two_systems.webp", "text": "CRISPR is usually sold as scissors.\n\nIn public data from two unrelated bacteria it seems to do something quieter: nanopore reads break down at the PAM of guide targets, while Illumina (where I could check) shows the sequence unchanged.\n\nTwo different machines. Same pattern." },
          { "label": "Post 2", "chars": "272 / 280", "image": "assets/cards/c98_card2_illumina_kill_test.webp", "text": "Boring explanation first: a mutation.\n\nA. aminovalerica (Type I-C): 5 guided sites drop to 6.4% exact nanopore reads vs 86% at 105 unguided sites. All 6 pooled: 21.4%. The 6th (sp20) reads normally at 87.7%.\n\nIllumina: 0 SNPs. A real SNP control shows up on both machines." },
          { "label": "Post 3", "chars": "258 / 280", "image": null, "text": "Then a completely different system: F. columnare's Type II-C Cas9, ~508x deep.\n\nAll 5 close-match targets drop to 10–22.5% exact reads (median ratio 0.167 vs 1.023 at 180 unguided sites).\n\nThe error isn't at the cut site (5.7%). It's inside the PAM (34–36%)." },
          { "label": "Post 4", "chars": "279 / 280", "image": "assets/cards/c98_card3_strand_offset.webp", "text": "The part I find most convincing is the offset.\n\nRead the + strand and error peaks 4 nt before the PAM. Read the – strand and it peaks inside it, ~6 nt away.\n\nLike a tape head that senses a stretch of tape: a physical mark registers offset, and flips with direction. A typo can't." },
          { "label": "Post 5", "chars": "271 / 280", "image": null, "text": "What I don't know yet: the chemistry. A covalent base mark and a bulky lesion or repair intermediate would look alike here.\n\nThe test: amplified vs native DNA on one flow cell, a spacer knockout, then nucleoside LC-MS/MS.\n\nBrief and code are open: https://danhussey.github.io/conjecture-audit/#98" }
        ]
      }
    }
  ]
};
