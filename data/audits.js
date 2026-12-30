window.CONJECTURE_AUDIT_DATA = {
  "site": {
    "title": "Conjecture Audit",
    "subtitle": "Independent empirical evaluations of Anthropic's Claude Conjectures",
    "author": "Daniel Hussey",
    "author_bio": "Third-year medical student and honours mechatronic/space engineer (Sydney, Australia). AI tools assisted with software implementation and literature search; all datasets, negative controls, and statistical analyses were verified manually.",
    "base_url": "https://danhussey.github.io/conjecture-audit/",
    "repo_url": "https://github.com/danhussey/conjecture-audit",
    "master_colab_url": "https://colab.research.google.com/github/danhussey/conjecture-audit/blob/main/notebooks/reproduce_all_audits.ipynb",
    "updated_utc": "2026-12-30T05:05:00Z"
  },
  "allowed_conjecture_ids": [
    233,
    188,
    45,
    255,
    98
  ],
  "glossary": {
    "MRI phase": "The angle of the complex transverse magnetization vector in magnetic resonance imaging; unlike image magnitude (brightness), phase shifts in direct proportion to local magnetic-field perturbations accrued over the echo time.",
    "BOLD": "Blood-oxygen-level-dependent contrast — the indirect functional MRI signal produced by delayed changes in cerebral blood flow, blood volume, and oxygenation several seconds after neural activity.",
    "CSF": "Cerebrospinal fluid — the clear, neuron-free fluid filling the cerebral ventricles and subarachnoid space.",
    "GE-EPI": "Gradient-echo echo-planar imaging — a rapid magnetic resonance acquisition sequence widely used in functional neuroimaging and sensitive to local magnetic-field inhomogeneities.",
    "TE": "Echo time — the interval (in milliseconds) between radiofrequency spin excitation and signal readout in an MRI pulse sequence.",
    "Larmor": "Larmor precession — spin precession at an angular frequency proportional to magnetic-field strength (ω = γB), causing magnetic-field perturbations (ΔB) to produce MRI phase shifts that scale linearly with echo time (Δφ = γ ΔB TE).",
    "FD": "Framewise displacement — a volume-to-volume summary metric (in millimeters) quantifying rigid-body head motion between consecutive MRI acquisitions.",
    "AUROC": "Area under the receiver operating characteristic curve — the probability that a scoring metric ranks a positive instance higher than a negative instance (1.00 indicates complete separation, 0.50 indicates random chance, and 0.00 indicates complete inversion).",
    "pLDDT": "Predicted local distance difference test — a per-residue confidence score (scaled 0–1 or 0–100) estimating local backbone and side-chain placement accuracy in predicted protein structures.",
    "ipTM": "Interface predicted template modeling score — a confidence metric (0 to 1) estimating the accuracy of predicted relative positioning between distinct chains in a multi-chain protein complex.",
    "pTM": "Predicted template modeling score — a global fold-confidence metric (0 to 1) estimating overall topological accuracy of a predicted three-dimensional protein structure.",
    "PAE": "Predicted aligned error — the expected positional error (in ångströms, Å) at residue j when predicted and true structures are aligned on residue i; lower inter-strand PAE indicates higher confidence in relative strand positioning.",
    "MD": "Molecular dynamics — atomistic classical physics simulation integrating Newton's equations of motion over time for a solvated biomolecular structure under an empirical force field.",
    "RMSD": "Root-mean-square deviation — the root-mean-square spatial distance (in ångströms, Å) between corresponding backbone atoms of a simulated protein trajectory and its initial reference coordinates.",
    "Gubaphage": "A prevalent clade of double-stranded DNA bacteriophages (classified within Flandersviridae) that infect human gut bacteria, particularly Bacteroidota.",
    "Flandersviridae": "A taxonomic family of abundant human gut bacteriophages (commonly termed Gubaphages) within the class Caudoviricetes.",
    "UHGV": "Unified Human Gastrointestinal Virome — a curated reference catalog of viral genomes assembled from human gastrointestinal metagenomes.",
    "HiFi": "PacBio high-fidelity circular consensus sequencing — long-read optical DNA sequencing in which a DNA polymerase traverses a circularized native template multiple times to produce an accurate consensus sequence.",
    "MAPQ": "Mapping quality — a Phred-scaled alignment score estimating the probability that a sequencing read is mapped to the wrong reference locus (MAPQ ≥ 20 corresponds to ≤ 1% misassignment probability).",
    "GCA": "The trinucleotide motif 5′-GCA-3′ (guanine–cytosine–adenine), within which Gubaphage cytosines exhibit markedly lower Oxford Nanopore basecalling error than cytosines in non-GCA sequence contexts.",
    "LC-MS/MS": "Liquid chromatography–tandem mass spectrometry — an analytical chemistry technique that chromatographically separates enzymatically digested nucleosides and measures precursor and fragment ion mass-to-charge ratios to determine covalent base modifications.",
    "PAM": "Protospacer-adjacent motif — a short conserved DNA sequence immediately flanking a target locus that a CRISPR effector complex must recognize to initiate duplex unwinding and guide-RNA pairing.",
    "Cascade": "CRISPR-associated complex for antiviral defense — the multi-subunit RNA-guided surveillance complex used by Type I CRISPR systems to recognize PAM-flanked target DNA.",
    "Cas9": "CRISPR-associated protein 9 — the single-polypeptide RNA-guided endonuclease used by Type II CRISPR systems for PAM-dependent DNA target recognition and cleavage.",
    "SNP": "Single-nucleotide polymorphism — a substitution of a single canonical nucleotide in the underlying DNA sequence, detectable concordantly across orthogonal sequencing platforms.",
    "MAF": "Minor-allele frequency — the fraction of aligned sequencing reads supporting the most frequent non-reference nucleotide at a given genomic coordinate.",
    "WGA": "Whole-genome amplification — enzymatic in vitro DNA replication (typically via phi29 polymerase multiple displacement amplification) that preserves canonical nucleotide sequence while replacing covalently modified template bases with unmodified nucleotides."
  },
  "audits": [
    {
      "slug": "233",
      "conjecture_ids": [
        233
      ],
      "code": "#233",
      "verdict": "REFUTED",
      "domain": "Neuroimaging Physics · 3 T MRI",
      "date": "December 2026",
      "read_time": "6 min read",
      "colab_url": "https://colab.research.google.com/github/danhussey/conjecture-audit/blob/main/notebooks/audit_233_mri.ipynb",
      "repro_cmd": "python3 reproduce.py --audit 233",
      "repro_files": [
        "reproduce/data/c233_sleep_cohort.csv",
        "reproduce/data/c233_sleep_lag_curves.csv",
        "reproduce/data/c233_awake_multiecho.csv"
      ],
      "catalog_urls": [
        {
          "label": "Anthropic Catalog #233",
          "url": "https://conjectures.claude.com/genome-gazing/233",
          "version_audited": "v3 · v4-compatible"
        }
      ],
      "title": "Neuron-free ventricular fluid exceeds cortical grey matter in 3 T slow-wave MRI phase",
      "short_title": "3 T MRI phase & sleep slow waves",
      "dek": "Across 10 simultaneous EEG–fMRI sleep recordings and 8 awake three-echo scans, conventional 3 T gradient-echo MRI phase tracks cerebrospinal fluid dynamics and macroscopic magnetic-field drift rather than direct neuronal currents.",
      "abstract": "Standard functional MRI measures blood-oxygen-level-dependent (BOLD) contrast, a delayed hemodynamic response peaking several seconds after neural firing. Conjecture #233 proposes that synchronous cortical currents during non-rapid-eye-movement (NREM) sleep slow waves generate magnetic-field perturbations directly detectable in conventional 3 T gradient-echo echo-planar imaging (GE-EPI) MRI phase — the angle of the complex magnetic resonance signal, which shifts proportionally to local magnetic-field changes. Evaluating two public cohorts with neuron-free anatomical negative controls refutes this interpretation. In simultaneous EEG–fMRI sleep recordings (N = 10), EEG slow-wave amplitude correlated more strongly with MRI phase inside neuron-free ventricular cerebrospinal fluid (CSF) than in cortical grey matter in all 10 subjects at peak lag (mean |r| = 0.073 vs. 0.059; Wilcoxon p = 0.0020, peaking near +9 s), while head-motion and respiratory scrubbing reduced zero-lag cortical slow-wave voltage correlation by ~70%. To distinguish fluid inflow from magnetic-field shifts, we analyzed an awake three-echo 3 T dataset (N = 8; echo times TE = 14, 34, and 54 ms): ventricular CSF phase scaled linearly with TE (median R² = 0.992), confirming a magnetic-field shift, but reversed polarity across subjects (5 negative, 3 positive) and co-occurred with outside-head air drift in one scan. Ultra-high-field (7 T+) or field-probe-stabilized protocols remain untested.",
      "analogy": "In gradient-echo MRI, image magnitude measures signal amplitude, whereas MRI phase accumulates in proportion to local magnetic-field perturbations over the echo time (Δφ = γ ΔB TE). Because respiration, vascular volume changes, and bulk cerebrospinal fluid motion perturb the background magnetic field across the entire cranium, attributing phase shifts to cortical neuronal currents requires showing that cortical grey matter exceeds neuron-free ventricular fluid at zero lag with consistent polarity.",
      "stat_line": "10 / 10 subjects: ventricular CSF exceeded cortical grey matter (p = 0.002) · ~70% zero-lag drop after motion/respiratory scrubbing · 3-echo CSF R² = 0.99",
      "why_it_matters": [
        {
          "heading": "Scientific motivation and the direct neuronal-current MRI hypothesis",
          "paragraphs": [
            "Conventional functional MRI relies on BOLD image magnitude, which reflects slow changes in cerebral blood flow, blood volume, and deoxyhemoglobin concentration arriving several seconds after synaptic activity. By contrast, MRI phase measures the precession angle of transverse proton magnetization accrued between radiofrequency excitation and readout (the echo time, TE). Because any perturbation to the local magnetic field alters proton precession frequency, researchers have long sought to detect the sub-nanotesla magnetic fields generated directly by synchronized postsynaptic currents — an approach termed neuronal-current MRI that could resolve fast electrophysiology throughout deep brain structures on standard 3 T clinical scanners.",
            "Conjecture #233 proposes that large-amplitude cortical slow oscillations (0.3–2.5 Hz) during human NREM sleep synchronize sufficient numbers of cortical pyramidal neurons to produce directly measurable phase shifts in standard 3 T GE-EPI acquisitions. Because this entry also underwent prominent public revision in Anthropic's catalog following external review, establishing a reproducible negative-control benchmark clarifies what standard 3 T phase acquisitions actually measure."
          ]
        },
        {
          "heading": "Physiological confounds and rationale for the two-cohort control design",
          "paragraphs": [
            "Testing cortical phase correlations in isolation is vulnerable to major physiological confounds. During NREM sleep, cortical slow waves trigger coupled autonomic fluctuations, cerebral blood-volume changes, and macroscopic waves of cerebrospinal fluid pulsing through the cerebral ventricles (Fultz et al., Science 2019), alongside respiratory chest-wall motion that shifts the background static magnetic field (B₀) across the head. Each of these non-neuronal mechanisms is temporally locked to the EEG slow-wave rhythm and alters MRI phase inside cortical voxels.",
            "We paired two complementary public datasets to separate cortical neuronal currents from these artifacts. First, in simultaneous EEG–fMRI sleep scans (OpenNeuro ds005127, N = 10), we compared cortical grey matter directly against neuron-free ventricular CSF and outside-head background air: a local cortical current cannot generate stronger phase coupling inside neuron-free ventricular fluid than in the cortex itself. Second, because a single-echo sleep scan (TE = 36 ms) cannot distinguish fresh fluid inflow (an echo-time-independent phase offset) from a genuine magnetic-field shift (which scales linearly with TE via Larmor precession, Δφ = γ ΔB TE), we analyzed an awake three-echo 3 T dataset (OpenNeuro ds008792, N = 8; TE = 14, 34, and 54 ms) to decompose inflow intercepts and magnetic-field drift directly inside ventricular CSF."
          ]
        }
      ],
      "evidence_paragraphs": [
        "To test anatomical specificity during sleep, we analyzed simultaneous 61-channel EEG and 3 T single-echo GE-EPI recordings from 10 sleeping adults (OpenNeuro ds005127; TE = 36 ms, repetition time TR = 3.0 s). Each scan was segmented into four non-overlapping compartments: cortical grey matter, deep white matter, neuron-free ventricular CSF, and outside-head background air. Censoring volumes affected by head motion (framewise displacement FD ≥ 0.10 mm) or global respiratory phase excursions retained 4,037 of 5,243 volumes (77.0%).",
        "If 3 T phase fluctuations reflected neuronal currents, ventricular CSF should remain near baseline relative to cortical grey matter. Instead, EEG slow-wave amplitude–MRI phase correlation (0.3–2.5 Hz Hilbert envelope) was stronger in neuron-free ventricular CSF than in cortical grey matter in 9 of 10 subjects at zero lag (mean |r| = 0.0582 vs. 0.0474; paired Wilcoxon p = 0.0059) and in all 10 of 10 subjects at each participant's peak lag (mean |r| = 0.0731 vs. 0.0589; Wilcoxon p = 0.0020). Group-averaged CSF coupling peaked approximately +9 s after the EEG slow wave, matching the hemodynamic and ventricular CSF pulsation delay characteristic of NREM sleep. Excluding the participant with highest head motion (sub-00067, median FD = 0.143 mm) preserved stronger CSF than cortical correlation in 9 of 9 remaining subjects (Wilcoxon p = 0.0039). Motion and respiratory scrubbing also reduced zero-lag cortical correlation with raw slow-wave voltage by ~70% (group Z-score falling from +4.46 to +1.33, failing a 90-pair cross-subject EEG-swap permutation control at p = 0.076), whereas outside-head air remained null under circular time-shift permutation (Z = +0.28, p = 0.41).",
        "To determine whether ventricular CSF phase shifts arise from fluid inflow or magnetic-field perturbations, we analyzed three-echo 3 T visual oddball recordings from 8 awake adults (OpenNeuro ds008792; TE = 14.00, 34.14, and 54.26 ms; TR = 0.7 s). Under Larmor precession, a magnetic-field perturbation produces an echo-3 to echo-1 phase ratio of 54.26 / 14.00 = 3.88×, whereas pure time-of-flight fluid inflow produces an echo-time-independent ratio of 1.00×. Inside neuron-free ventricular CSF, event-locked phase scaled linearly with TE (median R² = 0.992; root-mean-square TE3/TE1 ratio = 4.61×, rejecting pure inflow at Wilcoxon p = 0.0078). However, signed echo-3 CSF phase responses reversed polarity across individuals (5 negative, 3 positive, yielding a null signed group mean), equaled or slightly exceeded occipital visual cortex (1.33× ratio, p = 0.15), and in one recording (sub-010) occurred simultaneously in outside-head background air (−9.3 mrad alongside −23.5 mrad in ventricular CSF). Multi-echo linearity therefore demonstrates a true magnetic-field shift, while negative-control compartments show that macroscopic B₀ drift and physiological susceptibility changes — not neuronal currents — dominate 3 T GE-EPI phase."
      ],
      "figures": [
        {
          "is_explainer": true,
          "mobile": {
            "html": "assets/explainers/c233-mobile.html",
            "hires": "assets/mobile/c233-mobile.png",
            "webp": "assets/mobile/c233-mobile.webp",
            "preview": "assets/mobile/c233-mobile-preview.webp",
            "height": 7215,
            "preview_height": 1194
          },
          "webp": "assets/cards/c233_card0_explainer.webp",
          "hires": "assets/cards_hires/c233_card0_explainer.png",
          "label": "Figure 1 · Overview",
          "title": "Experimental design: evaluating direct neuronal-current MRI with neuron-free negative controls",
          "caption": "Conceptual overview of Conjecture #233 and control architecture: delayed hemodynamic BOLD fMRI versus hypothesized zero-lag neuronal-current phase shifts (top), evaluated using four-compartment simultaneous EEG–fMRI sleep controls and three-echo Larmor scaling decomposition (bottom)."
        },
        {
          "webp": "assets/cards/c233_card1_slopegraph.webp",
          "hires": "assets/cards_hires/c233_card1_slopegraph.png",
          "label": "Figure 2",
          "title": "Neuron-free ventricular CSF showed stronger slow-wave phase correlation than cortical grey matter in all 10 subjects",
          "caption": "Paired peak EEG slow-wave amplitude–MRI phase correlation (|r|) across 10 sleeping adults (OpenNeuro ds005127). Every participant shows higher coupling in neuron-free ventricular CSF (mean 0.0731) than in cortical grey matter (mean 0.0589; paired Wilcoxon p = 0.0020). Excluding the highest-motion subject (dashed line) retains 9 of 9 subjects (p = 0.0039)."
        },
        {
          "webp": "assets/cards/c233_card2_lag_wave.webp",
          "hires": "assets/cards_hires/c233_card2_lag_wave.png",
          "label": "Figure 3",
          "title": "Ventricular CSF exceeds cortical grey matter across lags and peaks ~9 s after EEG slow waves",
          "caption": "Lag-resolved cross-correlation between EEG slow-wave amplitude and MRI phase from −12 s to +12 s (mean ± SE, N = 10). Ventricular CSF exceeds cortical grey matter across the lag window and peaks near +9 s. Head-motion and respiratory scrubbing reduces zero-lag cortical slow-wave voltage Z-score from +4.46 to +1.33 (~70% reduction); outside-head air remains null (p = 0.41)."
        },
        {
          "webp": "assets/cards/c233_card3_multiecho_fan.webp",
          "hires": "assets/cards_hires/c233_card3_multiecho_fan.png",
          "label": "Figure 4",
          "title": "Awake multi-echo ventricular CSF phase scales linearly with echo time but reverses polarity across subjects",
          "caption": "Ventricular CSF phase shifts across three echo times (TE = 14.00, 34.14, 54.26 ms) in 8 awake subjects (OpenNeuro ds008792). Trajectories scale linearly with TE (median R² = 0.992; RMS TE3/TE1 = 4.61× vs. 3.88× Larmor expectation and 1.00× pure inflow) but divide across opposite polarities (5 negative, 3 positive), with concurrent outside-head air drift in sub-010 (−9.3 mrad air vs. −23.5 mrad CSF)."
        }
      ],
      "metrics_table": {
        "caption": "Verified cohort statistics across OpenNeuro ds005127 (NREM sleep) and ds008792 (awake three-echo)",
        "headers": [
          "Test / Compartment",
          "Primary Result",
          "Control / Reference",
          "Statistical Evaluation"
        ],
        "rows": [
          [
            "Sleep peak slow-wave amplitude–phase |r| (N = 10)",
            "Ventricular CSF: 0.07305",
            "Cortical grey matter: 0.05888",
            "10 / 10 CSF > cortex (Wilcoxon p = 0.00195)"
          ],
          [
            "Sleep zero-lag amplitude–phase |r| (N = 10)",
            "Ventricular CSF: 0.05818",
            "Cortical grey matter: 0.04741",
            "9 / 10 CSF > cortex (Wilcoxon p = 0.0059)"
          ],
          [
            "Low-motion sleep subset peak |r| (N = 9)",
            "Ventricular CSF > cortex",
            "Excludes sub-00067 (FD 0.143 mm)",
            "9 / 9 CSF > cortex (Wilcoxon p = 0.00391)"
          ],
          [
            "Zero-lag slow-wave voltage–phase Z-score",
            "Scrubbed cortex Z = +1.332",
            "Unscrubbed Z = +4.460 (~70% reduction)",
            "Cross-subject EEG-swap null (p = 0.076)"
          ],
          [
            "Outside-head air background control (sleep)",
            "Circular-shift Z = +0.277",
            "Non-tissue background mask",
            "Null under time-shift permutation (p = 0.413)"
          ],
          [
            "Awake 3-echo ventricular CSF scaling (N = 8)",
            "TE3/TE1 = 4.608× (median R² 0.992)",
            "Pure inflow 1.00× · Larmor 3.876×",
            "Rejects pure inflow (p = 0.0078); 5 neg / 3 pos"
          ]
        ]
      },
      "methods_bullets": [
        "NREM sleep cohort (OpenNeuro ds005127, CC0, N = 10): simultaneous 61-channel scalp EEG and 3 T single-echo GE-EPI (TE = 36 ms, TR = 3.0 s). Bandpass-filtered 0.3–2.5 Hz slow-wave voltage and Hilbert amplitude-envelope regressors were fit to complex MRI phase and magnitude across cortical grey matter, deep white matter, ventricular CSF, and outside-head air after framewise-displacement (FD < 0.10 mm) and global-phase respiratory censoring (4,037 / 5,243 volumes retained), benchmarked against all 90 cross-subject EEG swaps and voxelwise circular time-shift permutations.",
        "Awake three-echo cohort (OpenNeuro ds008792, CC0, N = 8): 3 T MAGNETOM Cima.X Fit visual oddball acquisitions (TE = 14.00, 34.14, and 54.26 ms; TR = 0.7 s; 200 trials per subject). Linear regression of event-locked phase Δφ(TE) = φ₀ + Δω·TE separated echo-time-independent inflow intercepts (φ₀) from echo-time-linear Larmor frequency shifts (Δω) across post-stimulus windows w1 (0.1–0.4 s), w2 (0.1–0.9 s), and w3 (0.5–1.5 s)."
      ],
      "limitations": [
        "Compartment-averaged analysis: this study evaluated macroscopic tissue masks and did not fit subject-specific cortical surface dipole cancellation models (sulcal-wall Biot–Savart geometry).",
        "Scope restricted to conventional 3 T GE-EPI: ultra-high-field (7 T+) acquisitions, spin-echo sequences, or protocols incorporating concurrent nuclear magnetic resonance (NMR) field probes and invasive electrophysiology are not excluded.",
        "Consistent with Anthropic's subsequent v4 catalog note on #233, respiration- and motion-induced susceptibility shifts satisfy linear echo-time scaling and are unaffected by reversed phase-encoding checks."
      ],
      "next_step": "Any prospective direct neuronal-current MRI protocol should combine multi-echo complex phase readouts with alternating readout-gradient polarity, concurrent external B₀ NMR field probes, respiratory belt and end-tidal CO₂ monitoring, cued-breathing calibration runs, and pre-registered ventricular CSF plus outside-head air negative-control masks.",
      "aside_summary": [
        {
          "k": "Verdict",
          "v": "Refuted (3 T GE-EPI)"
        },
        {
          "k": "Sleep Cohort",
          "v": "OpenNeuro ds005127 (N = 10)"
        },
        {
          "k": "Multi-Echo Cohort",
          "v": "OpenNeuro ds008792 (N = 8)"
        },
        {
          "k": "Dominant Mechanism",
          "v": "CSF dynamics & B₀ field drift"
        }
      ],
      "checklist": [
        "Multi-echo complex phase decomposition",
        "Alternating / bipolar readout gradients",
        "External B₀ field probes & respiratory monitoring",
        "Ventricular CSF & outside-head air negative controls"
      ],
      "technical_notes": [
        {
          "heading": "Prior Neuronal-Current MRI Literature & Sleep CSF Coupling",
          "body": "Efforts to detect neuronal currents directly by MRI span wire-phantom validations (Bodurka & Bandettini 2002) and blood-free isolated tissue preparations (Petridou et al. 2006; Sundaram et al. 2016), alongside negative in vivo human visual and alpha-rhythm studies at 3 T (Chu et al. 2004; Mandelkow et al. 2007) and replication failures following the 2022–2025 direct imaging of neuronal activity (DIANA) reports. During NREM sleep specifically, Fultz et al. (Science 2019) demonstrated that slow oscillations drive coupled cerebral blood-volume oscillations and macroscopic fourth-ventricle and lateral-ventricle CSF waves — introducing a large, slow-wave-locked non-neuronal phase signal throughout intracranial compartments."
        },
        {
          "heading": "Why Linear Echo-Time Scaling Does Not Isolate Neuronal Magnetic Fields",
          "body": "Both local neuronal current dipoles and macroscopic respiratory or vascular susceptibility fluctuations perturb the magnetic field ΔB and therefore accumulate phase linearly with echo time (Δφ = γ ΔB TE). In ds008792, neuron-free ventricular CSF exhibits per-subject median R² = 0.9921 and RMS TE3/TE1 = 4.608× — statistically rejecting echo-time-independent fluid inflow (1.00×) while demonstrating that non-neuronal B₀ fluctuations satisfy Larmor scaling inside neuron-free fluid. Excluding sub-010 eliminates outside-head air linearity (group-RMS R² dropping from 0.8859 to 0.0144; TE3/TE1 from 3.174× to 0.789×) while ventricular CSF remains strictly linear (group-RMS R² = 0.9987; per-subject median R² = 0.9893 across N = 7; TE3/TE1 = 4.374×), confirming persistent intracranial field drift even when global extracranial air drift is absent."
        }
      ],
      "bibtex": "@misc{hussey2026_c233,\n  author       = {Daniel Hussey},\n  title        = {Neuron-Free Ventricular Fluid Exceeds Cortical Grey Matter in 3 T Slow-Wave MRI Phase (Conjecture \\#233)},\n  year         = {2026},\n  month        = {dec},\n  howpublished = {Conjecture Audit Open Technical Brief},\n  url          = {https://danhussey.github.io/conjecture-audit/#233}\n}",
      "thread": {
        "optionA": {
          "chars": "277 / 280",
          "image": "assets/cards/c233_card1_slopegraph.webp",
          "text": "Can standard 3 T MRI phase detect neuronal magnetic fields directly during sleep slow waves (#233)?\n\nTesting neuron-free ventricular CSF refutes this: CSF correlated more strongly with slow waves than cortical grey matter in 10/10 subjects (p = 0.002).\n\nhttps://danhussey.github.io/conjecture-audit/#233"
        },
        "optionB": [
          {
            "label": "Post 1",
            "chars": "274 / 280",
            "image": null,
            "text": "Standard BOLD fMRI tracks delayed blood-oxygenation changes seconds after neural activity.\n\nConjecture #233 asks whether 3 T MRI phase (which measures local magnetic-field shifts) directly detects neuronal currents during NREM sleep slow waves. We tested two public cohorts."
          },
          {
            "label": "Post 2",
            "chars": "275 / 280",
            "image": "assets/cards/c233_card1_slopegraph.webp",
            "text": "Decisive negative control: ventricular cerebrospinal fluid (CSF) contains zero neurons.\n\nAcross 10 simultaneous EEG–fMRI sleep scans (ds005127), slow-wave amplitude correlated more strongly with MRI phase in CSF than in cortical grey matter in all 10/10 subjects (p = 0.002)."
          },
          {
            "label": "Post 3",
            "chars": "269 / 280",
            "image": "assets/cards/c233_card2_lag_wave.webp",
            "text": "Temporal lag analysis confirms a physiological mechanism: CSF coupling exceeds cortex across lags and peaks ~9 s after the EEG slow wave, matching coupled blood-volume and CSF pulsatility.\n\nMotion and respiratory scrubbing reduced zero-lag cortical correlation by ~70%."
          },
          {
            "label": "Post 4",
            "chars": "271 / 280",
            "image": "assets/cards/c233_card3_multiecho_fan.webp",
            "text": "To separate fluid inflow from magnetic-field shifts, we analyzed 8 awake 3-echo scans (TE = 14, 34, 54 ms; ds008792).\n\nVentricular CSF phase scaled linearly with TE (median R² = 0.992), but reversed sign across subjects (5 neg, 3 pos), with outside-air drift in one scan."
          },
          {
            "label": "Post 5",
            "chars": "263 / 280",
            "image": null,
            "text": "Conclusion: conventional 3 T GE-EPI phase reflects CSF dynamics and macroscopic B0 drift rather than neuronal currents.\n\nCortical surface dipole models, spin-echo, 7 T+, and B0 field-probe protocols remain untested. One-click Colab & data:\nhttps://danhussey.github.io/conjecture-audit/#233"
          }
        ]
      }
    },
    {
      "slug": "188-45",
      "conjecture_ids": [
        188,
        45
      ],
      "code": "#188 + #45",
      "verdict": "REFUTED",
      "domain": "Protein Language & Structure Prediction · Molecular Dynamics",
      "date": "December 2026",
      "read_time": "7 min read",
      "colab_url": "https://colab.research.google.com/github/danhussey/conjecture-audit/blob/main/notebooks/audit_188_45_protein_ml.ipynb",
      "repro_cmd": "python3 reproduce.py --audit 188-45",
      "repro_files": [
        "reproduce/data/c188_construct_sequences.csv",
        "reproduce/data/c188_esm2_scores.csv",
        "reproduce/data/c188_esmfold_scores.csv",
        "reproduce/data/c188_boltz2_scores.csv",
        "reproduce/data/c188_chai1_scores.csv",
        "reproduce/data/c188_openmm_md_summary.csv",
        "reproduce/data/c188_openmm_md_trajectories.csv",
        "reproduce/data/c45_boltz2_scores.csv"
      ],
      "catalog_urls": [
        {
          "label": "Anthropic Catalog #188",
          "url": "https://conjectures.claude.com/genome-gazing/188",
          "version_audited": "v1"
        },
        {
          "label": "Anthropic Catalog #45",
          "url": "https://conjectures.claude.com/genome-gazing/45",
          "version_audited": "v1"
        }
      ],
      "title": "Protein language and structure models recognize sequence periodicity but fail compensatory residue-pairing tests",
      "short_title": "Protein models & residue-pairing hypotheses",
      "dek": "Evaluated as separate benchmark suites, Conjectures #188 and #45 show that four protein models separate periodic repeats from scrambled sequences yet fail composition-matched compensatory double-mutation controls — while 140 ns simulations expose an initial-conformation confound.",
      "abstract": "Conjectures #188 (Bifidobacterium tandem-repeat proteins) and #45 (aquatic bacteriophage antiparallel strand proteins) independently propose one-to-one residue-pairing codes across adjacent protein strands, raising a common methodological question: do current protein language models and structure predictors detect pairwise residue complementarity or merely primary-sequence periodicity? We evaluated both hypotheses separately using compensatory double-mutation tests that hold sequence length and amino-acid composition constant across matched pairs, single-mutation mismatches, and compensatory double mutants. Across 57 constructs for #188 scored with ESM-2, ESMFold, and Boltz-2 (plus 16 core constructs on Chai-1), all four models separated periodic repeats from scrambled sequences (area under the receiver operating characteristic curve, AUROC 0.93–1.00) but dropped to chance or inversion when distinguishing matched and compensatory pairs from single-mutation mismatches (AUROC 0.00–0.67). Seven 20 ns explicit-solvent OpenMM molecular dynamics trajectories (140.0 ns total) showed lower backbone root-mean-square deviation (RMSD) for the matched construct (2.20 Å vs. 5.49–6.08 Å) solely because Boltz-2 initialized the matched sequence as a compact β-sheet fold and the mutant sequences as extended α-helical hairpins — an initial-conformation confound. In a separate 12-construct Boltz-2 benchmark of #45, two-chain co-folding per-residue confidence favored intended pairs (pLDDT AUROC 0.88), whereas interface confidence ranked them last with steric clashes (ipTM AUROC 0.00). Testing physical pairing requires solution biophysics.",
      "analogy": "Randomly scrambling a tandem-repeat protein destroys both its hypothesized inter-strand pairing register and its regular primary-sequence periodicity. Isolating residue-by-residue pairing specificity requires a compensatory double-mutation test — comparing a matched pair, a single-mutation mismatch, and a compensatory double mutant of identical length and amino-acid composition — so that sequence periodicity and bulk composition remain fixed while pairwise complementarity is broken and restored.",
      "stat_line": "Periodic vs. scrambled: AUROC 0.93–1.00 · Compensatory pairing test: 0.00–0.67 · 140 ns MD initial-conformation confound · #45 two-chain ipTM AUROC 0.00",
      "why_it_matters": [
        {
          "heading": "Why Conjectures #188 and #45 are evaluated together, and why scrambled controls are insufficient",
          "paragraphs": [
            "Conjecture #188 proposes that tandem peptide repeats in a Bifidobacterium protein family pair across adjacent strands via a specific one-to-one amino-acid complementarity code analogous to DNA base pairing. Conjecture #45 independently proposes a residue-by-residue antiparallel strand-pairing code between paired proteins in aquatic bacteriophages. Although biologically distinct and scored as strictly separate benchmark suites below, both hypotheses encounter the same confounding effect when protein language models and structure predictors are used for computational validation.",
            "In computational screens of repeat proteins, comparing a native or designed repeat against a randomly scrambled sequence is an inadequate negative control. Scrambling destroys tandem-repeat periodicity, local secondary-structure propensity, and periodic hydropathy patterns simultaneously. Models trained on natural solenoid and β-sheet repeat families consistently assign high likelihood and folding confidence to any periodic repeat relative to a scrambled polypeptide, even when the model has no representation of inter-strand residue-pairing specificity."
          ]
        },
        {
          "heading": "Compensatory double-mutation controls and initial-conformation confounds",
          "paragraphs": [
            "To isolate pairwise residue specificity from sequence periodicity, we constructed compensatory double-mutation panels of identical length and exact amino-acid composition: (i) a matched pair satisfying the proposed pairing rule, (ii) a single-mutation mismatch substituting residues on one strand to disrupt pairing, and (iii) a compensatory double mutant introducing the reciprocal substitution on the opposing strand to restore the proposed pairing rule. Any computational metric sensitive to residue-level pairing must rank both matched and compensatory double-mutant constructs above single-mutation mismatches.",
            "Applying this experimental design across four neural architectures and explicit-solvent molecular dynamics (MD) identified three distinct methodological failure modes: (1) homotypic residue self-similarity bias in protein language-model contact attention, (2) opposing rankings between local per-residue confidence (pLDDT) and inter-chain interface confidence (ipTM) in two-chain co-folding, and (3) an initial-conformation confound in short MD trajectories, where simulations initialized from upstream predicted structures reflect initial fold assignment rather than thermodynamic pairing stability."
          ]
        }
      ],
      "evidence_paragraphs": [
        "We evaluated Conjectures #188 and #45 as separate suites. For Conjecture #188, we scored 57 length- and composition-matched synthetic Bifidobacterium repeat constructs across ESM-2 (650M parameters), ESMFold, and Boltz-2.2.1, alongside 16 core constructs (12 single-chain and 4 two-chain co-folding designs) on Chai-1 (v0.6.1). All four models strongly separated periodic repeat constructs from composition-matched scrambled controls: AUROC = 1.00 on ESM-2 pseudo-log-likelihood and contact attention, 0.93 on ESMFold inter-arm predicted aligned error (PAE), 0.97 on Boltz-2 two-chain co-folding pLDDT, and 1.00 on Chai-1 single-chain predicted template modeling score (pTM).",
        "When evaluated on the compensatory double-mutation test — comparing matched and compensatory double-mutant constructs against single-mutation mismatches of identical amino-acid composition — every model failed. ESM-2 anti-diagonal contact attention inverted completely (AUROC = 0.00) because introducing a single-strand mismatch aligned identical aromatic residues across strands (homotypic Trp:Trp and His:His pairs), eliciting stronger self-similarity attention than the hypothesized heterotypic Trp:His pair. ESMFold inter-arm PAE dropped to non-significant discrimination (AUROC = 0.67, one-sided Mann–Whitney p = 0.145). Boltz-2 two-chain co-folding yielded AUROC = 0.39 on pLDDT and 0.53 on ipTM (p = 0.446), folding constructs into α-helices with 0 of 18 expected inter-strand β-sheet hydrogen bonds. Chai-1 single-chain pTM and pLDDT both fell to AUROC = 0.67 (p = 0.274), collapsing all nine periodic constructs (matched, mismatch, and compensatory) into identical geometries with zero inter-strand Trp–His π-stacking contacts. Across all 53 evaluated metrics for #188, none significantly separated paired constructs from single-mutation mismatches.",
        "To test whether physics-based atomistic relaxation could resolve pairing specificity where static structure predictors failed, we ran seven 20.0 ns explicit-solvent OpenMM MD simulations (140.0 ns total: three matched, two single-mutation mismatch, and two compensatory double-mutant replicates) initialized directly from Boltz-2 predicted coordinates. Although backbone Cα RMSD remained lower in matched trajectories (2.20 Å) than in mismatch (6.08 Å) or compensatory double-mutant (5.49 Å) trajectories, inspecting the initial t = 0 structures revealed an initial-conformation confound. Boltz-2 had initialized the matched construct as a compact β-sheet fold (~9,400 solvated atoms, maintaining ~8.5 inter-arm hydrogen bonds), whereas both mismatch and compensatory double-mutant constructs were initialized as extended α-helical hairpins requiring 4.1–4.6× larger periodic water boxes (~38,200–42,500 solvated atoms) and zero inter-arm hydrogen bonds. Because 20 ns of unbiased MD cannot cross global folding barriers between extended α-helices and compact β-sheets, RMSD differences solely reflected upstream initial fold assignment.",
        "In a separate 12-construct Boltz-2.2.1 benchmark of Conjecture #45 (6 single-chain folding and 6 two-chain co-folding designs spanning matched, compensatory double mutant, single-pair mismatch, avoided-pair decoy, parallel-orientation decoy, and scrambled controls), single-chain pTM performed at random chance (intended pairs vs. decoys AUROC = 0.50, two-sided p = 1.00). In two-chain co-folding, per-residue and interface metrics pointed in opposite directions: per-residue pLDDT ranked the matched pair first (0.727; intended pairs vs. decoys AUROC = 0.88), whereas inter-chain ipTM ranked the wrong-orientation parallel decoy first (0.630) and placed the matched pair last (0.522; ipTM AUROC = 0.00), with all five severe steric clashes (<1.5 Å interatomic distance) occurring in the matched complex."
      ],
      "figures": [
        {
          "is_explainer": true,
          "mobile": {
            "html": "assets/explainers/c188-mobile.html",
            "hires": "assets/mobile/c188-mobile.png",
            "webp": "assets/mobile/c188-mobile.webp",
            "preview": "assets/mobile/c188-mobile-preview.webp",
            "height": 8853,
            "preview_height": 1107
          },
          "webp": "assets/cards/c188_c45_card0_explainer.webp",
          "hires": "assets/cards_hires/c188_c45_card0_explainer.png",
          "label": "Figure 1 · Overview",
          "title": "Experimental design: separating sequence periodicity from residue-pairing specificity via compensatory double mutations",
          "caption": "Methodological overview of Conjectures #188 and #45: naive periodic-versus-scrambled comparisons test sequence periodicity alone (top), whereas composition-matched compensatory double-mutation controls isolate pairwise residue specificity alongside initial-conformation checks for short MD simulations (bottom)."
        },
        {
          "webp": "assets/cards/card1_grammar_vs_pairing.webp",
          "hires": "assets/cards_hires/card1_grammar_vs_pairing.png",
          "label": "Figure 2",
          "title": "Four protein prediction models detect sequence periodicity but fail compensatory pairing controls",
          "caption": "AUROC comparison (0.50 = random chance). Across Conjecture #188, periodic repeats versus scrambled controls (blue) achieve AUROC 0.93–1.00, whereas matched plus compensatory double mutants versus single-mutation mismatches (red) fall to 0.00–0.67 (Boltz-2 row reports two-chain co-folding pLDDT for both metrics). The separate Conjecture #45 row shows Boltz-2 two-chain co-folding ipTM AUROC = 0.00."
        },
        {
          "webp": "assets/cards/card3_md_starting_basin.webp",
          "hires": "assets/cards_hires/card3_md_starting_basin.png",
          "label": "Figure 3",
          "title": "Apparent 140 ns molecular dynamics separation reflects an upstream initial-conformation confound",
          "caption": "Backbone Cα RMSD over 20.0 ns across seven explicit-solvent OpenMM trajectories (140.0 ns total; 1-ns rolling mean). Matched trajectories (blue) remain near 2.20 Å because Boltz-2 initialized them in a compact fold (~9,400 atoms, ~8.5 sustained inter-arm hydrogen bonds), whereas single-mutation mismatch and compensatory double-mutant trajectories (red) were initialized as extended α-helical hairpins in 4.1–4.6× larger water boxes with 0 inter-arm hydrogen bonds."
        },
        {
          "webp": "assets/cards/card2_c45_inversion.webp",
          "hires": "assets/cards_hires/card2_c45_inversion.png",
          "label": "Figure 4",
          "title": "Conjecture #45 two-chain co-folding: per-residue pLDDT favors intended pairs while interface ipTM ranks them last",
          "caption": "Metric rank inversion across six two-chain Boltz-2.2.1 constructs for Conjecture #45. Per-residue pLDDT ranks the matched pair highest (0.727; intended pairs vs. decoys AUROC = 0.88), whereas inter-chain ipTM ranks the parallel-orientation decoy first (0.630) and the matched pair last (0.522, containing all 5 steric clashes <1.5 Å; AUROC = 0.00)."
        }
      ],
      "metrics_table": {
        "caption": "Separated Conjecture #188 (4 models + 140.0 ns OpenMM MD) and Conjecture #45 (12 Boltz-2 constructs) results",
        "headers": [
          "Benchmark Suite & Model",
          "Periodicity / Local Metric",
          "Compensatory / Interface Test",
          "Identified Confound or Failure Mode"
        ],
        "rows": [
          [
            "#188 · ESM-2 650M (57 constructs)",
            "Periodic vs. scrambled: 1.00",
            "Pairing AUROC 0.00 (contact head)",
            "Homotypic Trp:Trp / His:His self-similarity inversion"
          ],
          [
            "#188 · ESMFold (57 constructs)",
            "Periodic vs. scrambled: 0.93",
            "Pairing AUROC 0.67 (p = 0.145)",
            "Sequence periodicity dominates; insensitive to swaps"
          ],
          [
            "#188 · Boltz-2.2.1 (57 constructs)",
            "Periodic vs. scrambled: 0.97",
            "Two-chain pLDDT 0.39 / ipTM 0.53",
            "α-Helical bias; 0 / 18 inter-strand β-sheet H-bonds"
          ],
          [
            "#188 · Chai-1 0.6.1 (16 core constructs)",
            "Periodic vs. scrambled: 1.00",
            "Single-chain pTM AUROC 0.67 (p = 0.274)",
            "All 9 periodic constructs collapse to same geometry"
          ],
          [
            "#188 · OpenMM MD (7 × 20 ns = 140.0 ns)",
            "Compact matched construct: 2.20 Å",
            "Extended mutant constructs: 5.49–6.08 Å",
            "Initial-conformation confound (4.1–4.6× water box)"
          ],
          [
            "#45 · Boltz-2.2.1 two-chain (12 total)",
            "Intended vs. decoys pLDDT: 0.88",
            "Intended vs. decoys ipTM: 0.00",
            "Parallel decoy ranked first (0.630); 5 clashes in matched"
          ]
        ]
      },
      "methods_bullets": [
        "Conjecture #188 compensatory double-mutation suite: 57 length- and composition-matched synthetic Bifidobacterium tandem-repeat constructs (matched pair, single-mutation mismatch, compensatory double mutant, and scrambled control across single-chain linker variants and two-chain co-folding) evaluated with ESM-2 650M, ESMFold, and multiple-sequence-alignment-free (MSA-free) Boltz-2.2.1 (plus 60 five-sample Boltz-2 diffusion runs), and 16 core constructs (12 single-chain + 4 two-chain) evaluated with Chai-1 v0.6.1 (use_esm_embeddings=True).",
        "Explicit-solvent OpenMM 8.6.1 molecular dynamics: 7 trajectories × 20.0 ns = 140.0 ns total (AMBER14SB + TIP3P water, 150 mM NaCl, 300 K; 3 matched, 2 single-mutation mismatch, and 2 compensatory double-mutant replicates) initialized from Boltz-2 coordinates, audited by t = 0 solvation-box atom counts and inter-arm backbone hydrogen-bond geometry.",
        "Conjecture #45 separate antiparallel strand suite: 12 synthetic composition-matched designs (6 single-chain and 6 two-chain co-folding constructs: matched pair, compensatory double mutant, single-pair mismatch, avoided-pair decoy, parallel-orientation decoy, and scrambled control) scored with MSA-free Boltz-2.2.1 including interatomic clash auditing (<1.5 Å)."
      ],
      "limitations": [
        "In silico refutation scope: failure of four MSA-free language and structure-prediction models demonstrates absence of computational evidence for 1:1 residue pairing, but cannot exclude weak physical association in solution.",
        "ESM-2 pseudo-log-likelihood exhibits a small positive paired difference between compensatory double mutants and single-mutation mismatches (+0.0045 two-chain / +0.0070 single-chain nats per residue), reported in full, though 200–400× smaller than the periodic-versus-scrambled shift.",
        "The Conjecture #45 benchmark tested synthetic rule-defined sequences because natural aquatic bacteriophage sequences referenced from restricted metagenomic portals were not publicly retrievable without institutional credentials."
      ],
      "next_step": "Synthesize one matched peptide pair, one single-mutation mismatch, and one compensatory double mutant of identical amino-acid composition and measure thermal denaturation or binding enthalpy by circular dichroism (CD) spectroscopy or isothermal titration calorimetry (ITC). A genuine pairwise code requires destabilization in the single-mutation mismatch and thermodynamic restoration in the compensatory double mutant.",
      "aside_summary": [
        {
          "k": "Verdict",
          "v": "Refuted (in silico)"
        },
        {
          "k": "#188 Benchmark",
          "v": "57 constructs · 4 models · 140 ns MD"
        },
        {
          "k": "#45 Benchmark",
          "v": "12 Boltz-2 constructs (separate)"
        },
        {
          "k": "Experimental Validation",
          "v": "Peptide CD / ITC compensatory trio"
        }
      ],
      "checklist": [
        "Report #188 and #45 benchmarks separately",
        "Test matched + compensatory > mismatch at fixed composition",
        "Compare two-chain ipTM and steric clashes against pLDDT",
        "Audit t = 0 coordinate topology before interpreting short MD"
      ],
      "technical_notes": [
        {
          "heading": "Software Schema Notes for Reproducing Boltz-2 and Chai-1 Benchmarks",
          "body": "Two implementation details affect automated scoring of multi-model folding outputs: first, single-chain monomer predictions in Boltz-2.2.1 write iptm = 0.0 as a schema placeholder rather than an interface estimate, so inter-strand interface confidence must be evaluated exclusively in two-chain co-folding mode; second, chai_lab v0.6.1 omits predicted aligned error (PAE) matrices from scores.npz, requiring evaluation via pTM, ipTM, pLDDT, inter-strand backbone hydrogen bonds, and residue-register distances."
        },
        {
          "heading": "Why Initial-Conformation Audits Are Essential in Short Molecular Dynamics",
          "body": "Twenty nanoseconds of unbiased explicit-solvent MD cannot sample transitions across large free-energy barriers separating a compact β-sheet fold from an extended α-helical hairpin. When an upstream diffusion or folding model assigns different initial folds to sequence variants — here differing by 4.1–4.6× in solvated system atom count (~9,400 vs. ~38,200–42,500 atoms) and ~8.5 sustained versus 0 inter-arm hydrogen bonds — trajectory RMSD reflects kinetic retention of the initial conformation rather than sequence-specific pairing free energy."
        }
      ],
      "bibtex": "@misc{hussey2026_c188_c45,\n  author       = {Daniel Hussey},\n  title        = {Protein Language and Structure Models Recognize Sequence Periodicity but Fail Compensatory Residue-Pairing Tests (Conjectures \\#188 and \\#45)},\n  year         = {2026},\n  month        = {dec},\n  howpublished = {Conjecture Audit Open Technical Brief},\n  url          = {https://danhussey.github.io/conjecture-audit/#188-45}\n}",
      "thread": {
        "optionA": {
          "chars": "274 / 280",
          "image": "assets/cards/card1_grammar_vs_pairing.webp",
          "text": "Do protein models detect the 1:1 residue-pairing codes proposed in Conjectures #188 & #45?\n\nFour models separate periodic repeats from scrambled controls (AUROC 0.93–1.00), but fail composition-matched compensatory double-mutation tests (0.00–0.67).\n\nhttps://danhussey.github.io/conjecture-audit/#188-45"
        },
        "optionB": [
          {
            "label": "Post 1",
            "chars": "255 / 280",
            "image": "assets/cards/card1_grammar_vs_pairing.webp",
            "text": "Conjectures #188 (Bifidobacterium tandem repeats) and #45 (aquatic phage strands) propose 1:1 amino-acid pairing rules.\n\nEvaluating them together tests a general benchmark flaw: scrambling a repeat destroys sequence periodicity, confounding pairing tests."
          },
          {
            "label": "Post 2",
            "chars": "270 / 280",
            "image": null,
            "text": "To isolate pairwise specificity on #188 (57 constructs), we held length and amino-acid counts fixed across matched pairs, single-mutation mismatches, and compensatory double mutants.\n\nESM-2, ESMFold, Boltz-2, and Chai-1 all fell to chance or inversion (AUROC 0.00–0.67)."
          },
          {
            "label": "Post 3",
            "chars": "263 / 280",
            "image": "assets/cards/card3_md_starting_basin.webp",
            "text": "In 140 ns of OpenMM explicit-solvent MD, the matched construct showed lower RMSD (2.20 Å vs 5.49–6.08 Å).\n\nAuditing t = 0 coordinates exposed an initial-conformation confound: Boltz-2 initialized matched as a compact fold and mutants as extended helical hairpins."
          },
          {
            "label": "Post 4",
            "chars": "267 / 280",
            "image": "assets/cards/card2_c45_inversion.webp",
            "text": "In a separate 12-construct Boltz-2 benchmark of #45, two-chain co-folding metrics diverged:\n\nPer-residue pLDDT favored intended pairs (AUROC 0.88), whereas interface ipTM ranked a parallel-orientation decoy first and the matched pair last with 5 clashes (AUROC 0.00)."
          },
          {
            "label": "Post 5",
            "chars": "261 / 280",
            "image": null,
            "text": "Model failure refutes computational support for 1:1 pairing, not physical binding in solution.\n\nTesting physical pairing requires circular dichroism or calorimetry on an equal-composition matched, mismatch, and compensatory peptide trio.\nhttps://danhussey.github.io/conjecture-audit/#188-45"
          }
        ]
      }
    },
    {
      "slug": "255",
      "conjecture_ids": [
        255
      ],
      "code": "#255",
      "verdict": "CONFIRMED",
      "domain": "Viral Epigenomics · Long-Read Metagenomics",
      "date": "December 2026",
      "read_time": "6 min read",
      "colab_url": "https://colab.research.google.com/github/danhussey/conjecture-audit/blob/main/notebooks/audit_255_gubaphage.ipynb",
      "repro_cmd": "python3 reproduce.py --audit 255",
      "repro_files": [
        "reproduce/data/c255_gubaphage_basecall.csv"
      ],
      "catalog_urls": [
        {
          "label": "Anthropic Catalog #255",
          "url": "https://conjectures.claude.com/genome-gazing/255",
          "version_audited": "v1"
        }
      ],
      "title": "Motif-dependent cytosine modifications cause a 17.7-fold Oxford Nanopore detection dropout in human gut Gubaphages",
      "short_title": "Gubaphage cytosine modification & Nanopore dropout",
      "dek": "Paired sequencing of a single human stool specimen across Oxford Nanopore, PacBio HiFi, and Illumina confirms motif-dependent Nanopore basecalling error and severe metagenomic detection dropout across Flandersviridae bacteriophages.",
      "abstract": "Many bacteriophages enzymatically modify genomic cytosines to evade bacterial restriction systems. Conjecture #255 proposes that several clades of human gut Gubaphages (Flandersviridae) carry dense covalent cytosine modifications sparing 5′-GCA-3′ motifs that disrupt native Oxford Nanopore ionic-current basecalling. To isolate covalent base modification from sequence divergence or library quality, we compared reads generated from a single human stool specimen (21BR240s1) across Oxford Nanopore R10.4.1 (native ionic current), PacBio Revio HiFi (native multi-pass optical consensus), and Illumina NextSeq 2000 (PCR-amplified DNA lacking native modifications) against a 300-genome Unified Human Gastrointestinal Virome (UHGV) panel. PacBio HiFi detected 53 Gubaphage genomes versus 3 on Nanopore R10.4.1 (a 17.7-fold reduction), even though Nanopore detected nearly twice as many GC-matched control phages in the same specimen (23 vs. 12). Across historical R9.4.1 and modern R10.4.1 runs, sequenced-strand Gubaphage cytosine error was elevated outside GCA motifs (24.4% vs. 6.7% on R10.4.1, odds ratio = 4.52; ~51% vs. 16%–21% on R9.4.1), persisted at CC dinucleotides, dropped by 19.6–29.1 percentage points inside AT-rich 1-kb windows, and disappeared on PCR-amplified Illumina reads (1.7% vs. 1.5%, p = 0.59). Determining the exact chemical group requires nucleoside LC-MS/MS.",
      "analogy": "Oxford Nanopore basecallers decode nucleotide sequence from ionic-current steps as native, unamplified DNA passes through a protein nanopore; dense covalent base modifications absent from basecaller training sets distort current profiles and prevent read alignment. Comparing native Nanopore, native PacBio circular-consensus optical sequencing, and PCR-amplified Illumina sequencing on DNA from a single biological specimen separates covalent modifications (erased during PCR amplification) from genuine nucleotide divergence.",
      "stat_line": "Single stool specimen: 53 PacBio HiFi vs. 3 Nanopore Gubaphages (controls: 12 vs. 23) · 24.4% vs. 6.7% cytosine error outside GCA (OR 4.52) · Illumina p = 0.59",
      "why_it_matters": [
        {
          "heading": "Biological background: bacteriophage cytosine modification and metagenomic dropout",
          "paragraphs": [
            "In the evolutionary conflict between bacteriophages and bacterial hosts, many phages covalently hypermodify cytosines in their double-stranded DNA genomes — attaching hydroxymethyl, glycosyl, or amino-acid-derived chemical groups — to block cleavage by host restriction endonucleases. Gubaphages (classified within the family Flandersviridae) represent one of the most abundant bacteriophage lineages infecting human gut bacteria.",
            "Conjecture #255 proposes that multiple Gubaphage branches carry a dense cytosine modification covering most genomic cytosines while largely sparing 5′-GCA-3′ trinucleotide motifs (with a secondary suggestion from prior deamination assays that CC dinucleotides might also be spared). Because Oxford Nanopore sequencers measure native unamplified DNA directly, extensive out-of-distribution cytosine modifications can elevate basecalling error sharply enough that standard alignment pipelines fail to detect abundant Gubaphage genomes in Nanopore-based human gut virome surveys."
          ]
        },
        {
          "heading": "Experimental rationale: three orthogonal sequencing chemistries on a single stool specimen",
          "paragraphs": [
            "Comparing phage recovery across different donors or separate studies cannot distinguish covalent DNA modification from donor microbiome variation, DNA extraction bias, flow-cell degradation, or true sequence divergence from catalog reference genomes.",
            "Analyzing DNA from a single human stool specimen (21BR240s1, European Nucleotide Archive (ENA) PRJEB90666) sequenced on three orthogonal platforms alongside GC-matched control phages (27%–42% GC Crassvirales and other human gut phages from the UHGV catalog) controls for each confound simultaneously. Unmodified control phages within the same Nanopore library verify flow-cell and extraction performance; PacBio Revio HiFi provides native long-read optical polymerase consensus less sensitive to nanopore ionic-current distortion; and Illumina short-read library preparation incorporates PCR amplification, replacing modified cytosines with canonical unmodified cytosines so that true genetic polymorphisms persist while modification-driven basecalling errors vanish."
          ]
        }
      ],
      "evidence_paragraphs": [
        "We aligned reads from the paired three-platform human stool dataset (21BR240s1) against 300 UHGV reference gut bacteriophage genomes (141 Gubaphages and 159 GC-matched control phages), counting a reference genome as detected when it accumulated ≥ 2,000 aligned bases at mapping quality MAPQ ≥ 20. Platform recovery reversed sharply between virus families: PacBio Revio HiFi detected 53 Gubaphage genomes and 12 control genomes, whereas Oxford Nanopore R10.4.1 detected only 3 Gubaphage genomes alongside 23 control genomes — a 17.7-fold reduction in Gubaphage detection despite 1.9-fold higher detection of unmodified controls in the same DNA sample. Paired Illumina NextSeq 2000 detected 13 Gubaphages and 12 controls.",
        "To verify strand-specific cytosine modification rather than double-stranded sequence polymorphism, we quantified basecall error (mismatches, insertions, and deletions) directly on the physically sequenced DNA strand, treating reference guanines on reverse-mapped reads as sequenced cytosines. Across two independent R9.4.1 Nanopore datasets (ERR7625372 and ERR7625319), Gubaphage cytosines outside GCA motifs exhibited 50.6% and 51.2% error compared with 16.3% and 21.1% inside GCA motifs (Fisher odds ratios 5.26 and 3.93). On modern R10.4.1 PromethION chemistry (ERR15468882), overall accuracy improved roughly twofold, yet strong motif selectivity persisted: 24.4% cytosine error outside GCA versus 6.7% inside GCA (odds ratio = 4.52, p = 7.15 × 10⁻⁹; Gubaphage vs. GC-matched control non-GCA cytosine odds ratio = 3.00).",
        "Evaluating the secondary CC-sparing hypothesis showed instead that cytosines within CC dinucleotides experienced high Nanopore error rates comparable to bulk non-GCA cytosines across all three Nanopore runs (46.1%, 48.8%, and 22.8%), indicating that apparent CC sparing in prior alkaline-deamination assays likely reflected chemical reactivity bias rather than unmodified cytosines. Across individual Gubaphage genomes, non-GCA cytosine error also decreased by 19.6–29.1 percentage points inside each genome's most AT-rich 1-kb window (dropping from 26.2% to 5.8% on R10.4.1). Crucially, on PCR-amplified Illumina reads from the same stool specimen, the non-GCA versus GCA error difference was abolished (1.7% vs. 1.5%, odds ratio = 1.18, Fisher p = 0.59). PacBio HiFi exhibited lower overall non-GCA cytosine error in Gubaphages than in controls (odds ratio = 0.79), retaining only a small strand-symmetric G/C divergence (7.24% vs. 7.12%; motif odds ratio = 1.36) without AT-rich window variation."
      ],
      "figures": [
        {
          "is_explainer": true,
          "mobile": {
            "html": "assets/explainers/c255-mobile.html",
            "hires": "assets/mobile/c255-mobile.png",
            "webp": "assets/mobile/c255-mobile.webp",
            "preview": "assets/mobile/c255-mobile-preview.webp",
            "height": 9039,
            "preview_height": 1141
          },
          "webp": "assets/cards/c255_card0_explainer.webp",
          "hires": "assets/cards_hires/c255_card0_explainer.png",
          "label": "Figure 1 · Overview",
          "title": "Experimental design: isolating motif-dependent phage cytosine modification across three sequencing platforms",
          "caption": "Overview of Conjecture #255: unmodified GC-matched control phages versus densely cytosine-modified Gubaphages (top), evaluated by comparing native Oxford Nanopore, native PacBio HiFi, and PCR-amplified Illumina reads generated from the same human stool specimen (bottom)."
        },
        {
          "webp": "assets/cards/c255_card1_same_stool_crossover.webp",
          "hires": "assets/cards_hires/c255_card1_same_stool_crossover.png",
          "label": "Figure 2",
          "title": "Paired multi-platform comparison on one stool specimen: PacBio HiFi detects 53 Gubaphages versus 3 on Nanopore",
          "caption": "Reference genomes detected (≥ 2,000 aligned bases, MAPQ ≥ 20) in human stool specimen 21BR240s1 (ENA PRJEB90666). Gubaphage detection drops 17.7-fold from 53 genomes on PacBio Revio HiFi to 3 on Oxford Nanopore R10.4.1, whereas Nanopore exceeds HiFi (23 vs. 12) on GC-matched unmodified control phages in the same sample. Paired Illumina detects 13 Gubaphages and 12 controls."
        },
        {
          "webp": "assets/cards/c255_card2_context_collapse.webp",
          "hires": "assets/cards_hires/c255_card2_context_collapse.png",
          "label": "Figure 3",
          "title": "Sequenced-strand Gubaphage cytosine error is elevated outside GCA motifs — including CC dinucleotides — and vanishes after PCR",
          "caption": "Pooled sequenced-strand cytosine error across five public sequencing runs (PRJEB90666, PRJEB49168). Both non-GCA cytosines and CC dinucleotides exhibit strongly elevated error across all three Nanopore datasets (non-GCA vs. GCA odds ratios 3.93–5.26), attenuate on PacBio HiFi (odds ratio 1.36), and disappear on PCR-amplified Illumina reads (1.7% vs. 1.5%, Fisher p = 0.59)."
        },
        {
          "webp": "assets/cards/c255_card3_at_rich_islands.webp",
          "hires": "assets/cards_hires/c255_card3_at_rich_islands.png",
          "label": "Figure 4",
          "title": "Non-GCA cytosine error decreases markedly within each Gubaphage genome's most AT-rich 1-kb region",
          "caption": "Difference in non-GCA cytosine error between the remainder of each Gubaphage genome and its highest-AT 1-kb window. Nanopore cytosine error decreases by 29.1, 19.6, and 20.4 percentage points across R9.4.1 and R10.4.1 runs, whereas PacBio HiFi (+1.6 percentage points) and Illumina (+0.8 percentage points) show minimal regional change."
        }
      ],
      "metrics_table": {
        "caption": "Cross-platform Gubaphage sequenced-strand cytosine basecall error (300-genome UHGV panel, MAPQ ≥ 20)",
        "headers": [
          "Platform & Public Accession",
          "Inside GCA",
          "CC Dinucleotides",
          "Outside GCA (Odds Ratio)",
          "AT-Rich 1-kb Window Shift"
        ],
        "rows": [
          [
            "Oxford Nanopore R9.4.1 MinION (ERR7625372)",
            "16.3%",
            "46.1%",
            "50.6% (OR 5.26)",
            "51.3% → 22.2% (−29.1 pts)"
          ],
          [
            "Oxford Nanopore R9.4.1 PromethION (ERR7625319)",
            "21.1%",
            "48.8%",
            "51.2% (OR 3.93)",
            "51.4% → 31.8% (−19.6 pts)"
          ],
          [
            "Oxford Nanopore R10.4.1 PromethION (ERR15468882)",
            "6.7%",
            "22.8%",
            "24.4% (OR 4.52)",
            "26.2% → 5.8% (−20.4 pts)"
          ],
          [
            "PacBio Revio HiFi (ERR15479330)",
            "5.3%",
            "8.2%",
            "7.1% (OR 1.36)",
            "7.1% → 8.7% (+1.6 pts)"
          ],
          [
            "Illumina NextSeq 2000 (ERR15463326)",
            "1.5%",
            "2.6%",
            "1.7% (OR 1.18, p = 0.59)",
            "1.7% → 2.5% (+0.8 pts)"
          ]
        ]
      },
      "methods_bullets": [
        "Paired three-platform human stool dataset 21BR240s1 (ENA PRJEB90666): Oxford Nanopore R10.4.1 PromethION (ERR15468882), PacBio Revio HiFi (ERR15479330), and Illumina NextSeq 2000 (ERR15463326), supplemented by two independent R9.4.1 Nanopore gut metagenome runs from ENA PRJEB49168 (ERR7625372, ERR7625319).",
        "Reference alignment panel: 300 UHGV gut bacteriophage genomes (141 Flandersviridae / Gubaphages, 100 Crassvirales, and 59 additional 27%–42% GC gut phage controls) aligned with minimap2 (--secondary=no --eqx, MAPQ ≥ 20). Reference detection required ≥ 2,000 aligned bases; error rates were stratified on the sequenced strand across GCA, CC, and non-GCA cytosine contexts and inside versus outside each genome's highest-AT 1-kb window."
      ],
      "limitations": [
        "Chemical identity unresolved: basecalling error profiles establish a dense, motif-dependent covalent cytosine modification but cannot distinguish 5-hydroxymethylcytosine from glycosylated or amino-modified cytosine adducts without mass spectrometry.",
        "Single paired three-platform specimen: the direct R10.4.1 versus HiFi versus Illumina comparison derives from one human stool specimen (21BR240s1) using basecalled FASTQ reads rather than raw POD5 ionic-current traces.",
        "Residual HiFi sequence divergence: PacBio HiFi retains a modest strand-symmetric G/C divergence (G 7.24% ≈ C 7.12%; motif odds ratio 1.36) without AT-rich window relief, consistent with minor strain divergence from UHGV references even though overall Gubaphage non-GCA error remains lower than in control phages (odds ratio 0.79)."
      ],
      "next_step": "Analyze raw POD5 ionic-current residuals on R10.4.1 reads from specimen 21BR240s1 and perform enzymatic nucleoside digestion followed by liquid chromatography–tandem mass spectrometry (LC-MS/MS) on HiFi-verified Gubaphage-enriched viral DNA fractions to determine the exact cytosine mass adduct.",
      "aside_summary": [
        {
          "k": "Verdict",
          "v": "Confirmed (Nanopore dropout)"
        },
        {
          "k": "Single-Specimen Recovery",
          "v": "53 HiFi vs. 3 Nanopore (17.7×)"
        },
        {
          "k": "GC-Matched Controls",
          "v": "23 Nanopore vs. 12 HiFi"
        },
        {
          "k": "Unresolved Chemistry",
          "v": "Exact adduct via LC-MS/MS"
        }
      ],
      "checklist": [
        "Benchmark dropout against GC-matched control phages",
        "Quantify cytosine error on the sequenced DNA strand",
        "Account for elevated error at CC dinucleotides",
        "Confirm exact nucleoside adduct via LC-MS/MS"
      ],
      "technical_notes": [
        {
          "heading": "Definition of Reference Genomes Detected versus De Novo Contigs",
          "body": "In the 300-genome UHGV reference-mapping analysis, the 53 versus 3 comparison counts distinct reference genomes accumulating at least 2,000 aligned bases at MAPQ ≥ 20 rather than de novo assembled contigs. Reporting this quantity explicitly as reference genomes detected maintains exact methodological precision while demonstrating the 17.7-fold platform reversal relative to GC-matched unmodified control phages (23 Nanopore vs. 12 PacBio HiFi) in the same stool DNA extract."
        },
        {
          "heading": "Refutation of the Secondary CC-Dinucleotide Sparing Hypothesis",
          "body": "Stratifying sequenced-strand alignments across all Gubaphage cytosines shows that cytosines within CC dinucleotides exhibit 46.1%–48.8% basecalling error on R9.4.1 and 22.8% on R10.4.1 — closely matching bulk non-GCA cytosines (50.6%–51.2% and 24.4%) rather than GCA cytosines (16.3%–21.1% and 6.7%). This rules out unmodified CC dinucleotides and indicates that lower apparent CC signal in alkaline-deamination assays reflects context-dependent chemical deamination efficiency."
        }
      ],
      "bibtex": "@misc{hussey2026_c255,\n  author       = {Daniel Hussey},\n  title        = {Motif-Dependent Cytosine Modifications Cause a 17.7-Fold Oxford Nanopore Detection Dropout in Human Gut Gubaphages (Conjecture \\#255)},\n  year         = {2026},\n  month        = {dec},\n  howpublished = {Conjecture Audit Open Technical Brief},\n  url          = {https://danhussey.github.io/conjecture-audit/#255}\n}",
      "thread": {
        "optionA": {
          "chars": "272 / 280",
          "image": "assets/cards/c255_card1_same_stool_crossover.webp",
          "text": "Conjecture #255: dense cytosine modifications in human gut Gubaphages disrupt Oxford Nanopore sequencing.\n\nOn one stool sample, PacBio HiFi detected 53 Gubaphages vs 3 on Nanopore R10.4.1 — while Nanopore found more unmodified controls (23 vs 12).\n\nhttps://danhussey.github.io/conjecture-audit/#255"
        },
        "optionB": [
          {
            "label": "Post 1",
            "chars": "245 / 280",
            "image": "assets/cards/c255_card1_same_stool_crossover.webp",
            "text": "Bacteriophages often hypermodify genomic cytosines to evade host restriction enzymes.\n\nConjecture #255 proposes that gut Gubaphages (Flandersviridae) carry dense cytosine modifications sparing GCA motifs that disrupt native Nanopore basecalling."
          },
          {
            "label": "Post 2",
            "chars": "264 / 280",
            "image": null,
            "text": "To isolate covalent base modification from sequence divergence or run failure, we compared 3 chemistries on one human stool sample (21BR240s1):\n\nHiFi detected 53 Gubaphages vs 3 on Nanopore R10.4.1 (17.7× fewer), while Nanopore led 23 vs 12 on GC-matched controls."
          },
          {
            "label": "Post 3",
            "chars": "270 / 280",
            "image": "assets/cards/c255_card2_context_collapse.webp",
            "text": "On the sequenced strand, Nanopore Gubaphage cytosine error reached ~51% (R9.4.1) and 24.4% (R10.4.1) outside GCA vs 16–21% and 6.7% inside GCA (OR 3.9–5.3). CC dinucleotides failed too (22.8%).\n\nOn PCR-amplified Illumina reads, the gap vanished (1.7% vs 1.5%, p = 0.59)."
          },
          {
            "label": "Post 4",
            "chars": "247 / 280",
            "image": "assets/cards/c255_card3_at_rich_islands.webp",
            "text": "Modification density varies regionally: inside each Gubaphage genome's most AT-rich 1-kb window, Nanopore R10.4.1 non-GCA cytosine error dropped from 26.2% to 5.8% (−20.4 pts).\n\nPacBio HiFi read Gubaphages cleaner than controls overall (OR 0.79)."
          },
          {
            "label": "Post 5",
            "chars": "263 / 280",
            "image": null,
            "text": "Basecall error patterns confirm dense, GCA-sparing cytosine modification on native R10.4.1 pores, warning against Nanopore-only gut virome counts.\n\nIdentifying the exact chemical adduct requires nucleoside LC-MS/MS. One-click Colab & data:\nhttps://danhussey.github.io/conjecture-audit/#255"
          }
        ]
      }
    },
    {
      "slug": "98",
      "conjecture_ids": [
        98
      ],
      "code": "#98",
      "verdict": "CONFIRMED",
      "domain": "CRISPR Epigenetics · Native Nanopore & Illumina",
      "date": "December 2026",
      "read_time": "7 min read",
      "colab_url": "https://colab.research.google.com/github/danhussey/conjecture-audit/blob/main/notebooks/audit_98_crispr.ipynb",
      "repro_cmd": "python3 reproduce.py --audit 98",
      "repro_files": [
        "reproduce/data/c98_crispr_sites.csv"
      ],
      "catalog_urls": [
        {
          "label": "Anthropic Catalog #98",
          "url": "https://conjectures.claude.com/genome-gazing/98",
          "version_audited": "v1"
        }
      ],
      "title": "Two evolutionarily distinct CRISPR systems exhibit PAM-localized, strand-shifted Nanopore basecalling disruptions without DNA sequence change",
      "short_title": "CRISPR-associated PAM DNA modification",
      "dek": "Public sequencing of Type I-C Cascade and Type II-C Cas9 bacterial genomes reveals sharp drops in native Nanopore basecalling accuracy at CRISPR target PAMs, zero nucleotide substitutions in paired Illumina reads, and a ~6-nt strand-specific sensing offset.",
      "abstract": "Canonical CRISPR–Cas immunity directs RNA-guided nucleases to cleave target DNA adjacent to a short conserved recognition sequence termed the protospacer-adjacent motif (PAM). Conjecture #98 proposes that certain bacteriophages or mobile genetic elements instead direct non-lethal, site-specific covalent DNA modification at CRISPR-targeted loci. Public sequencing datasets from two evolutionarily unrelated systems — multi-subunit Type I-C Cascade in Anaerocolumna aminovalerica and single-effector Type II-C Cas9 in Flavobacterium columnare — confirm a reproducible PAM-localized physical DNA perturbation. Using an Illumina-only de novo assembly of A. aminovalerica to eliminate Nanopore reference bias, exact 10-nt Nanopore read accuracy dropped to 6.40% across five guided TTC-PAM targets versus 86.15% across 105 unguided TTC controls (all 6 candidate sites pooled: 21.37%, Fisher odds ratio = 0.044), while paired Illumina MiSeq reads showed zero consensus single-nucleotide polymorphisms (SNPs; maximum minor-allele frequency = 0.020) and exact spacer matches lacking a PAM read normally (91.2%). Forward (+) and reverse (−) Nanopore strand error maxima shifted by ~6 nt across the PAM, consistent with a physical modification traversing the nanopore k-mer sensing window. Independent replication in F. columnare ATCC 49512 (NNNNNTAAA PAM, 508× depth) showed reduced 17-nt accuracy across all five close-match targets (median target-to-flank ratio = 0.167 vs. 1.023 at 180 unguided controls; p = 4.1 × 10⁻⁹), localized inside the PAM rather than at the canonical Cas9 cleavage site. Chemical identification requires whole-genome-amplified Nanopore controls, spacer deletion, and LC-MS/MS.",
      "analogy": "An Oxford Nanopore constriction senses ionic current across a multi-nucleotide k-mer window simultaneously rather than a single nucleotide point. Whereas a canonical nucleotide substitution alters basecalls at the exact same genomic coordinate on both DNA strands, a bulky covalent modification perturbs ionic current several nucleotides before entering the pore center — producing an opposite-direction coordinate offset between forward and reverse strands while leaving PCR-amplified Illumina reads unchanged.",
      "stat_line": "6.4% vs. 86.2% exact Nanopore reads (0 Illumina SNPs) · Type II-C Cas9 replication: p = 4.1 × 10⁻⁹ · ~6-nt strand-specific sensing offset",
      "why_it_matters": [
        {
          "heading": "Biological background: canonical CRISPR cleavage versus guide-directed DNA modification",
          "paragraphs": [
            "In standard CRISPR–Cas adaptive immunity, an effector complex bound to a CRISPR guide RNA scans double-stranded DNA for a short conserved sequence — the protospacer-adjacent motif (PAM) — unwinds the adjacent target duplex to test guide-RNA complementarity, and cleaves the target DNA. For an integrated prophage or resident mobile genetic element, however, endonucleolytic cleavage of a target within the host chromosome is lethal.",
            "Conjecture #98 proposes that certain prophages, phages, or mobile elements instead couple CRISPR target recognition to non-lethal covalent DNA modification at PAM-flanked sites. Detecting the same PAM-gated native Nanopore perturbation across both a multi-subunit Class 1 surveillance complex (Type I-C Cascade in Anaerocolumna aminovalerica) and a single-protein Class 2 effector (Type II-C Cas9 in Flavobacterium columnare) — spanning distinct bacterial phyla (Bacillota and Bacteroidota) — points to a reproducible biological mechanism of guide-directed DNA modification or localized lesion formation without strand cleavage."
          ]
        },
        {
          "heading": "Experimental rationale: separating physical DNA modifications from SNPs and reference bias",
          "paragraphs": [
            "Apparent basecalling errors at CRISPR targets in native Nanopore reads could arise from four non-epigenetic artifacts: (1) Nanopore basecalling errors baked into a hybrid-assembled reference genome, (2) genuine nucleotide substitutions (SNPs) or escape mutations at targeted prophage sites, (3) intrinsic k-mer sequence fragility of spacer sequences, or (4) post-cleavage indel repair scars.",
            "Our validation design addresses each confound explicitly. First, we assembled the A. aminovalerica reference genome de novo exclusively from paired Illumina short reads so Nanopore errors could not corrupt reference coordinates. Second, paired Illumina variant calling across all 114 evaluated loci (alongside an internal subpopulation SNP positive control) directly tests whether the underlying DNA sequence is mutated. Third, evaluating exact zero-mismatch spacer matches lacking a canonical PAM tests whether functional PAM recognition is required rather than spacer sequence composition alone. Fourth, comparing forward (+) versus reverse (−) Nanopore strand error peaks and comparing the canonical Cas9 cleavage position (−3 nt upstream of the PAM) against interior PAM bases (+3 to +4 nt) distinguishes a PAM-bound physical modification from sequence variants or cleavage scars."
          ]
        }
      ],
      "evidence_paragraphs": [
        "In Anaerocolumna aminovalerica (Type I-C Cascade, 5′-TTC-3′ PAM; NCBI Sequence Read Archive (SRA) PRJNA1305322), we first assembled a 4.78 Mb reference genome across 206 contigs de novo from paired Illumina MiSeq reads alone (SRR35295652), identifying a 65-spacer Type I-C CRISPR array free of Nanopore polishing bias. Aligning native MinION Nanopore reads (SRR34988030) revealed that five guided TTC-PAM targets (≤ 5 spacer mismatches) dropped to 6.40% exact 10-nt read accuracy (74 / 1,157 reads; per-site range 1%–22%), compared with 86.15% across 105 unguided TTC control sites (20,678 / 24,003 reads). Including a sixth candidate locus carrying 6 spacer mismatches (sp20, which read normally at 87.7% and bounds mismatch tolerance) yielded a pooled 6-site accuracy of 21.37% (303 / 1,418 reads; Fisher odds ratio = 0.044; site-level Mann–Whitney p = 2.1 × 10⁻⁴). Three genomic loci matching CRISPR spacers but lacking a canonical TTC PAM — including an exact zero-mismatch target (sp61, flanked by GGT) at 91.2% exact reads — exhibited normal Nanopore accuracy.",
        "Paired Illumina MiSeq alignments ruled out nucleotide substitutions across the disrupted targets: all five modified guided loci exhibited zero consensus SNPs and a maximum minor-allele frequency (MAF) of 0.0196, well below the 95th percentile of the 105 unguided control sites (0.030; median 0.000). By contrast, an unguided control locus carrying a genuine subpopulation nucleotide polymorphism was detected concordantly on both platforms (Illumina MAF = 0.307; Nanopore exact 10-nt accuracy = 18.0%), verifying that paired Illumina variant analysis reliably detects real sequence variation in this specimen.",
        "To test whether this phenomenon generalizes to an evolutionarily unrelated CRISPR class, we analyzed native GridION Nanopore reads from Flavobacterium columnare ATCC 49512 (Type II-C Cas9, 5′-NNNNNTAAA-3′ PAM, complete reference NC_016510.2, 42 CRISPR spacers, 508.3× prophage coverage in SRR23653020). All 5 of 5 close-match guided targets (≤ 1 spacer mismatch) dropped to 10.0%–22.5% exact 17-nt read accuracy, yielding a median target-to-flanking accuracy ratio of 0.167 versus 1.023 across 180 unguided NNNNNTAAA controls (Mann–Whitney p = 4.1 × 10⁻⁹) and approaching native methylated GGCC restriction-modification positive-control sites in the same genome (median ratio = 0.0365). Targets with a shifted non-canonical PAM at zero mismatches (ratio = 0.824) or two spacer mismatches adjacent to a valid PAM (ratio = 1.090) maintained normal basecalling accuracy.",
        "Strand-resolved and base-resolved error profiles provided direct physical evidence for a non-sequence DNA modification. Separating A. aminovalerica Nanopore reads by strand showed that forward (+) strand reads peaked in per-base error 4 nt upstream of the TTC PAM (position −4, 49.5% error), whereas reverse (−) strand reads across the same DNA duplex peaked 2 nt inside the PAM (position +2, 34.6% error) — a ~6-nt directional offset characteristic of a physical DNA modification entering the nanopore k-mer sensing window from opposite orientations. In F. columnare, per-base error remained at baseline at the canonical Cas9 endonuclease cleavage coordinate 3 nt upstream of the PAM (position −3, 5.7% error) and rose sharply within the linker nucleotides of the NNNNNTAAA PAM (positions +3 to +4, 34.1%–36.2% error), localizing the physical disruption to the PAM recognition region rather than a DNA cleavage site."
      ],
      "figures": [
        {
          "is_explainer": true,
          "mobile": {
            "html": "assets/explainers/c98-mobile.html",
            "hires": "assets/mobile/c98-mobile.png",
            "webp": "assets/mobile/c98-mobile.webp",
            "preview": "assets/mobile/c98-mobile-preview.webp",
            "height": 9408,
            "preview_height": 1112
          },
          "webp": "assets/cards/c98_card0_explainer.webp",
          "hires": "assets/cards_hires/c98_card0_explainer.png",
          "label": "Figure 1 · Overview",
          "title": "Experimental design: distinguishing PAM-localized DNA modification from nucleotide mutations across two CRISPR classes",
          "caption": "Conceptual overview of Conjecture #98: canonical CRISPR DNA cleavage versus non-lethal PAM-localized DNA modification across Type I-C Cascade and Type II-C Cas9 systems (top), validated via paired Illumina variant controls and the ~6-nt strand-specific nanopore k-mer sensing-window offset (bottom)."
        },
        {
          "webp": "assets/cards/c98_card1_two_systems.webp",
          "hires": "assets/cards_hires/c98_card1_two_systems.png",
          "label": "Figure 2",
          "title": "Type I-C Cascade and Type II-C Cas9 both exhibit PAM-dependent drops in native Nanopore accuracy",
          "caption": "Flanking-normalized native Nanopore accuracy (target ÷ flanking DNA; 1.0 = unperturbed). Top: A. aminovalerica Type I-C Cascade (5 guided TTC-PAM sites in red near 0 vs. 105 unguided TTC controls in grey; 6-mismatch site sp20 at 87.7% and zero-mismatch non-PAM site sp61 at 91.2% remain normal). Bottom: F. columnare Type II-C Cas9 (5/5 close-match targets drop to median ratio 0.167 vs. 1.023 across 180 unguided controls, p = 4.1 × 10⁻⁹; shifted-PAM 0.824 and 2-mismatch 1.090 controls remain normal)."
        },
        {
          "webp": "assets/cards/c98_card2_illumina_kill_test.webp",
          "hires": "assets/cards_hires/c98_card2_illumina_kill_test.png",
          "label": "Figure 3",
          "title": "Paired Illumina variant analysis confirms intact canonical DNA sequence at disrupted Nanopore targets",
          "caption": "Comparison across 114 A. aminovalerica loci of paired Illumina maximum minor-allele frequency (x-axis) versus native Nanopore exact 10-nt accuracy (y-axis). All 5 disrupted guided targets lie within the Illumina background sequencing-error band (0 consensus SNPs, max MAF = 0.0196), whereas a genuine unguided subpopulation SNP is detected by both platforms (Illumina MAF = 0.307, Nanopore exact accuracy = 18.0%)."
        },
        {
          "webp": "assets/cards/c98_card3_strand_offset.webp",
          "hires": "assets/cards_hires/c98_card3_strand_offset.png",
          "label": "Figure 4",
          "title": "Opposite DNA strands exhibit a ~6-nt sensing-window offset, and Cas9 error localizes inside the PAM rather than the cleavage site",
          "caption": "Base-resolution Nanopore error profiles: A. aminovalerica forward (+) strand peaks at position −4 upstream of the TTC PAM (49.5%) versus position +2 inside the PAM on the reverse (−) strand (34.6%), a ~6-nt directional offset; F. columnare Cas9 error remains low at the canonical −3 cleavage site (5.7%) and peaks at PAM positions +3 to +4 (34.1%–36.2%), alongside the three-step experimental validation protocol."
        }
      ],
      "metrics_table": {
        "caption": "Two-phylum CRISPR PAM modification replication across public native Nanopore and paired Illumina datasets",
        "headers": [
          "Organism & CRISPR System",
          "Guided Target Accuracy",
          "Negative & Positive Controls",
          "Physical Localization Signature"
        ],
        "rows": [
          [
            "A. aminovalerica (Type I-C Cascade)",
            "5 modified sites: 6.40% exact (all 6: 21.37%)",
            "105 unguided: 86.15% (OR 0.044) · sp61 non-PAM: 91.2%",
            "+ strand peak at −4 (49.5%) vs. − strand at +2 (34.6%)"
          ],
          [
            "A. aminovalerica paired Illumina MiSeq",
            "0 SNPs across guided sites (max MAF 0.0196)",
            "Internal SNP control: MAF 0.307, Nanopore 18.0%",
            "Canonical DNA sequence intact; perturbation is physical"
          ],
          [
            "F. columnare (Type II-C Cas9, 508×)",
            "5/5 targets: 10.0%–22.5% raw (median ratio 0.167)",
            "180 unguided: 1.023 (p = 4.1 × 10⁻⁹) · GGCC: 0.0365",
            "Cleavage site −3 flat (5.7%); PAM +3..+4 (34.1%–36.2%)"
          ],
          [
            "F. columnare PAM & mismatch controls",
            "Shifted non-canonical PAM (0 mismatches): 0.824",
            "2-mismatch canonical PAM control: 1.090",
            "Both unperturbed — canonical PAM & guide pairing required"
          ]
        ]
      },
      "methods_bullets": [
        "Anaerocolumna aminovalerica (Type I-C Cascade, SRA PRJNA1305322): de novo Illumina-only MEGAHIT assembly constructed exclusively from paired MiSeq reads (SRR35295652; 206 contigs, 4.78 Mb; 65-spacer CRISPR array) to prevent Nanopore polishing bias, evaluated against native MinION Nanopore alignments (SRR34988030) across 10-nt windows [−6, +3] flanking 5′-TTC-3′ PAMs and paired MiSeq pileup allele frequencies.",
        "Flavobacterium columnare ATCC 49512 (Type II-C Cas9, complete genome GenBank NC_016510.2; 42 spacers): full native GridION dataset (SRR23653020; 1,572,207 reads; 508.3× prophage coverage at MAPQ ≥ 20), quantified by exact 17-nt PAM-window accuracy and flanking-normalized target-to-flank accuracy ratios across guided 5′-NNNNNTAAA-3′ targets (n = 5), unguided controls (n = 180), and native methylated GGCC positive controls (n = 80)."
      ],
      "limitations": [
        "Chemical structure unresolved: native Nanopore ionic-current distortion on purified genomic DNA cannot distinguish a covalent nucleobase modification (such as hypermethylation or glycosylation) from a persistent bulky DNA adduct or crosslink.",
        "Mismatch threshold in A. aminovalerica: the sixth candidate site carrying 6 spacer mismatches (sp20) exhibits normal Nanopore accuracy (87.7%), bounding tolerable guide-target divergence; both the 5-site (6.40%) and complete 6-site pooled (21.37%) accuracies are reported.",
        "Flanking-noise variance at one F. columnare locus: one of the five modified targets has a flanking-normalized ratio of 0.556 due to lower local flanking accuracy, although all 5 of 5 targets exhibit raw exact 17-nt accuracies between 10.0% and 22.5%."
      ],
      "next_step": "Perform a three-step experimental validation on genomic DNA from F. columnare ATCC 49512 or A. aminovalerica: (1) sequence paired native and whole-genome-amplified (WGA) DNA multiplexed on a single Nanopore flow cell to verify full accuracy restoration after enzymatic erasure of covalent modifications; (2) delete or replace a targeting CRISPR spacer to test causal loss or retargeting of the PAM signal; and (3) perform targeted nucleoside digestion and LC-MS/MS to identify the chemical adduct.",
      "aside_summary": [
        {
          "k": "Verdict",
          "v": "Confirmed (2 CRISPR classes)"
        },
        {
          "k": "CRISPR Systems",
          "v": "Type I-C Cascade · Type II-C Cas9"
        },
        {
          "k": "Paired Illumina Check",
          "v": "0 SNPs (max MAF 0.0196)"
        },
        {
          "k": "Unresolved Chemistry",
          "v": "Base adduct vs. bulky DNA lesion"
        }
      ],
      "checklist": [
        "1. Native vs. whole-genome-amplified (WGA) Nanopore control",
        "2. CRISPR spacer deletion or retargeting swap",
        "3. Nucleoside digestion & LC-MS/MS structure determination"
      ],
      "technical_notes": [
        {
          "heading": "Rationale for Flanking-Normalized Target-to-Flank Accuracy Ratios",
          "body": "Normalizing each 17-nt PAM window's exact-read fraction by the exact-read fraction of its immediate flanking regions controls for local sequence-context basecaller variability and prevents ultra-high-coverage loci (~500× depth) from dominating unweighted pooled read counts across genomic sites."
        },
        {
          "heading": "Accessible Culture-Collection Validation Using F. columnare ATCC 49512",
          "body": "Because Flavobacterium columnare ATCC 49512 is a publicly available type strain with a closed reference genome (NC_016510.2), any microbiology laboratory can execute the paired native-versus-WGA Nanopore amplification control on a single MinION or Flongle flow cell (~100× coverage across the five target loci). Restoration of exact 17-nt basecalling accuracy from 10.0%–22.5% in native DNA to >85% in WGA DNA decisively confirms an erasable covalent modification or adduct over any intrinsic k-mer sequence artifact."
        }
      ],
      "bibtex": "@misc{hussey2026_c98,\n  author       = {Daniel Hussey},\n  title        = {Two Evolutionarily Distinct CRISPR Systems Exhibit PAM-Localized, Strand-Shifted Nanopore Basecalling Disruptions Without DNA Sequence Change (Conjecture \\#98)},\n  year         = {2026},\n  month        = {dec},\n  howpublished = {Conjecture Audit Open Technical Brief},\n  url          = {https://danhussey.github.io/conjecture-audit/#98}\n}",
      "thread": {
        "optionA": {
          "chars": "273 / 280",
          "image": "assets/cards/c98_card1_two_systems.webp",
          "text": "Conjecture #98: can CRISPR systems direct site-specific DNA modification at target PAMs without cleavage?\n\nPublic data across Type I-C Cascade and Type II-C Cas9 confirm sharp PAM Nanopore accuracy drops, 0 Illumina SNPs, and a ~6-nt strand offset.\n\nhttps://danhussey.github.io/conjecture-audit/#98"
        },
        "optionB": [
          {
            "label": "Post 1",
            "chars": "258 / 280",
            "image": "assets/cards/c98_card1_two_systems.webp",
            "text": "Standard CRISPR immunity recognizes a protospacer-adjacent motif (PAM) and cleaves target DNA.\n\nConjecture #98 proposes that certain phage/host CRISPR systems instead direct non-lethal covalent DNA modification at guided PAMs. We tested two unrelated genera."
          },
          {
            "label": "Post 2",
            "chars": "267 / 280",
            "image": "assets/cards/c98_card2_illumina_kill_test.webp",
            "text": "In A. aminovalerica (Type I-C Cascade, de novo Illumina reference), 5 guided TTC-PAM sites dropped to 6.4% exact 10-nt Nanopore reads vs 86.2% at 105 unguided sites (all 6 pooled: 21.4%).\n\nPaired Illumina showed 0 SNPs (max MAF 0.0196); non-PAM matches read at 91.2%."
          },
          {
            "label": "Post 3",
            "chars": "274 / 280",
            "image": null,
            "text": "Replication in F. columnare ATCC 49512 (Type II-C Cas9, 508× GridION depth):\n\nAll 5 close-match targets dropped to 10.0–22.5% exact 17-nt reads (median ratio 0.167 vs 1.023 at 180 controls, p = 4.1e-9). Error peaked inside the PAM (34–36%), not the −3 cleavage site (5.7%)."
          },
          {
            "label": "Post 4",
            "chars": "273 / 280",
            "image": "assets/cards/c98_card3_strand_offset.webp",
            "text": "Physical sensing signature: in A. aminovalerica, + strand error peaked 4 nt upstream of the PAM (49.5%) while − strand error peaked 2 nt inside the PAM (34.6%).\n\nA ~6-nt directional shift matches a modified base entering the nanopore k-mer window from opposite directions."
          },
          {
            "label": "Post 5",
            "chars": "256 / 280",
            "image": null,
            "text": "Nanopore error profiles cannot yet distinguish a covalent base modification from a bulky DNA lesion.\n\nValidation protocol on ATCC 49512: native vs whole-genome-amplified Nanopore sequencing, spacer deletion, and nucleoside LC-MS/MS.\nhttps://danhussey.github.io/conjecture-audit/#98"
          }
        ]
      }
    }
  ]
};
