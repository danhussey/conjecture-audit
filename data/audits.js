window.CONJECTURE_AUDIT_DATA = {
  "site": {
    "title": "Conjecture Audit",
    "subtitle": "Independent empirical tests of Anthropic's Claude Conjectures",
    "author": "Daniel Hussey",
    "author_bio": "Third-year medical student and honours mechatronic/space engineer (Sydney, Australia). AI tools assisted with coding and literature search; every dataset, control, and statistical check was verified manually.",
    "base_url": "https://danhussey.github.io/conjecture-audit/",
    "repo_url": "https://github.com/danhussey/conjecture-audit",
    "updated_utc": "2026-12-30T03:35:00Z"
  },
  "allowed_conjecture_ids": [
    233,
    188,
    45,
    255,
    98
  ],
  "glossary": {
    "BOLD": "Blood-oxygen-level-dependent signal — the slow blood-flow change (peaking seconds after neural firing) that standard fMRI measures.",
    "CSF": "Cerebrospinal fluid — the clear, neuron-free liquid filling the brain's inner chambers (ventricles) and surrounding the brain.",
    "GE-EPI": "Gradient-echo echo-planar imaging — the fast MRI scan sequence used in most standard functional brain imaging.",
    "TE": "Echo time — the delay (in milliseconds) between exciting protons in an MRI scanner and reading back the signal.",
    "Larmor": "Larmor precession — the physics law by which proton spin frequency scales with magnetic field, so MRI phase grows linearly with field shift and echo time (Δφ = γ ΔB TE).",
    "AUROC": "Area under the ROC curve — a ranking score from 0 to 1 where 1.0 is perfect separation, 0.5 is a coin flip, and 0.0 is inverted.",
    "pLDDT": "Predicted local distance difference test — a protein AI model's confidence in each individual amino acid's local shape.",
    "ipTM": "Interface predicted template modeling score — a co-folding AI model's confidence in how two separate protein chains dock together.",
    "MD": "Molecular dynamics — an atomic-level physics simulation that moves every atom forward in time inside a virtual box of water.",
    "RMSD": "Root-mean-square deviation — the typical distance (in ångströms, Å) a simulated protein's atoms drift from its starting shape.",
    "Gubaphage": "A widespread family of bacteria-infecting gut viruses (Flandersviridae) abundant in the human microbiome.",
    "MAPQ": "Mapping quality — an alignment confidence score; MAPQ ≥ 20 means at least 99% confidence that a sequencing read maps to the right location.",
    "GCA": "A three-letter DNA sequence (guanine–cytosine–adenine) where Gubaphage cytosines appear largely spared from modification.",
    "LC-MS/MS": "Liquid chromatography–tandem mass spectrometry — an analytical chemistry method that separates digested DNA building blocks and weighs them and their fragments to identify exact chemical marks.",
    "PAM": "Protospacer adjacent motif — the short DNA landing tag (such as TTC or NNNNNTAAA) that a CRISPR protein must spot before locking onto a target.",
    "Cascade": "The multi-protein targeting complex used by Type I CRISPR systems to find matching DNA.",
    "Cas9": "The single-protein enzyme used by Type II CRISPR systems to find (and usually cut) matching DNA.",
    "MAF": "Minor-allele frequency — the fraction of sequencing reads carrying the most common alternative DNA letter at a given site.",
    "WGA": "Whole-genome amplification — copying DNA in a test tube before sequencing, which erases native chemical marks while keeping the letter sequence intact."
  },
  "audits": [
    {
      "slug": "233",
      "conjecture_ids": [
        233
      ],
      "code": "#233",
      "verdict": "REFUTED",
      "domain": "Brain Imaging Physics · 3 T MRI",
      "date": "December 2026",
      "read_time": "6 min read",
      "catalog_urls": [
        {
          "label": "Anthropic Catalog #233",
          "url": "https://conjectures.claude.com/genome-gazing/233",
          "version_audited": "v3 · v4-compatible"
        }
      ],
      "title": "Why neuron-free fluid beat the cortex: auditing sleep slow-wave neuronal-current MRI",
      "short_title": "Sleep slow-wave MRI",
      "dek": "In 10 deep sleepers and 8 awake multi-echo scans, standard 3 T MRI phase tracks brain-fluid waves and magnetic-field drift, not electrical currents in neurons.",
      "abstract": "Conjecture #233 proposes that synchronized brain waves during deep sleep produce tiny magnetic fields visible directly in standard 3 T MRI phase, skipping fMRI's slow blood-flow delay. Adding one negative control — neuron-free ventricular cerebrospinal fluid (CSF) — refutes the claim across two public cohorts. In 10 sleeping adults, ventricle fluid tracked sleep slow waves more strongly than cortex in all 10 people (p = 0.002), peaking ~9 seconds after the brain wave, while motion and breath scrubbing cut the cortex's instant signal by ~70%. In 8 awake three-echo scans, fluid phase scaled linearly with echo time (R² = 0.99) but flipped sign across subjects (5 negative, 3 positive) and even shifted outside-head air in one scan. Specialized 7 T or field-probe setups remain untested.",
      "analogy": "If you glue a sensitive compass to a vibrating airframe, it will definitely move — the whole engineering problem is proving it moved because of your target signal and not the airframe.",
      "stat_line": "10 / 10 sleepers: neuron-free fluid beat cortex (p = 0.002) · ~70% instant signal gone after motion scrubbing · multi-echo field drift R² = 0.99",
      "why_it_matters": [
        {
          "heading": "Why the idea drew attention",
          "paragraphs": [
            "Standard functional MRI does not watch neurons fire directly. It tracks BOLD — a slow wave of oxygenated blood arriving several seconds after brain activity. For 25 years, MRI physicists have hoped to bypass that lag by picking up the tiny magnetic fields (sub-nanotesla, less than a billionth of a tesla) produced by synchronized electrical currents inside neurons, which would let ordinary 3 T hospital scanners follow fast rhythms in deep brain structures like the thalamus and hippocampus.",
            "Conjecture #233 also became the highest-profile updated entry in Anthropic's public catalog after reader scrutiny, making an independent negative-control check useful to both MRI researchers and teams evaluating AI-generated hypotheses."
          ]
        },
        {
          "heading": "Why a clear refutation saves real lab time",
          "paragraphs": [
            "During the 2022–2025 DIANA direct-neuronal-MRI debate, independent negative-control checks kept labs from spending years of scanner time chasing physiological artifacts. Separating whole-head magnetic-field drift and pulse-driven CSF waves from true cortical currents gives any future team a concrete four-compartment and multi-echo checklist before booking 3 T scanner hours."
          ]
        }
      ],
      "evidence_paragraphs": [
        "We started with a public simultaneous EEG-and-MRI deep-sleep dataset (10 adults scanned on a standard 3 T machine). For each sleeper, we divided the image into four non-overlapping regions: cortical grey matter (where neurons fire), deep white matter, ventricular CSF (clear fluid with zero neurons), and air outside the head (pure background). Removing frames with small head movements or breathing jumps kept roughly three-quarters of the scan time.",
        "If the phase signal came from neurons, the fluid ventricles should have been the quiet baseline. Instead, slow-wave coupling was stronger in neuron-free ventricle fluid than in the cortex in 9 of 10 sleepers at zero delay (p = 0.006), and in all 10 of 10 sleepers at each person's peak lag (mean |r| 0.073 vs. 0.059, p = 0.002). The fluid peak arrived roughly 9 seconds after the EEG slow wave — matching the well-known wave of CSF pushed around the skull by blood-volume changes during sleep. Dropping the single sleeper who moved most still left fluid ahead in 9 of 9 people (p = 0.004). Scrubbing motion and breathing frames cut the cortex's zero-lag slow-wave signal by ~70% (Z from +4.46 down to +1.33), while air outside the head stayed flat (p = 0.41).",
        "A second public dataset tested the physics directly: 8 awake adults scanned at three echo times (TE = 14, 34, and 54 ms). Real magnetic-field shifts make MRI phase grow in a straight line with TE (about 3.9× bigger at the third echo than the first under Larmor physics), whereas simple blood inflow stays flat across echo times (1.0×). Inside neuron-free ventricle fluid, phase scaled almost perfectly linearly with TE (median R² = 0.99; measured ratio 4.6×, rejecting pure inflow at p = 0.008). Yet the sign of that shift went negative in 5 people and positive in 3 (including one flat line), fluid matched or beat visual cortex (1.3×), and in one person (sub-010) even air outside the head shifted by −9.3 mrad alongside −23.5 mrad in the ventricles."
      ],
      "figures": [
        {
          "is_explainer": true,
          "webp": "assets/cards/c233_card0_explainer.webp",
          "hires": "assets/cards_hires/c233_card0_explainer.png",
          "label": "Figure 1 · Overview",
          "title": "How the test works: testing direct neuronal MRI by looking where no neurons exist",
          "caption": "Visual overview of Conjecture #233 and our control tests: standard blood-flow fMRI vs. the proposed instant neuronal phase shift (top), compared against our four-compartment sleep negative control and three-echo physics check (bottom)."
        },
        {
          "webp": "assets/cards/c233_card1_slopegraph.webp",
          "hires": "assets/cards_hires/c233_card1_slopegraph.png",
          "label": "Figure 2",
          "title": "In all 10 sleepers, neuron-free ventricle fluid beat cortical grey matter",
          "caption": "Paired slopegraph across 10 deep sleepers (OpenNeuro ds005127). Every line slopes upward from cortical grey matter (average 0.059) into neuron-free ventricular CSF (average 0.073, Wilcoxon p = 0.002). Dropping the highest-motion sleeper (dashed) leaves 9 of 9 (p = 0.004)."
        },
        {
          "webp": "assets/cards/c233_card2_lag_wave.webp",
          "hires": "assets/cards_hires/c233_card2_lag_wave.png",
          "label": "Figure 3",
          "title": "Fluid stays on top at every lag and peaks ~9 seconds after EEG slow waves",
          "caption": "Lag-resolved slow-wave envelope coupling to MRI phase from −12 s to +12 s (mean ± SE, N = 10). Ventricular CSF stays above cortical grey matter at every lag and peaks near +9 s. Scrubbing motion and breathing frames cuts the cortex's instant slow-wave Z score from +4.46 to +1.33 (~70%); outside-head air stays null (p = 0.41)."
        },
        {
          "webp": "assets/cards/c233_card3_multiecho_fan.webp",
          "hires": "assets/cards_hires/c233_card3_multiecho_fan.png",
          "label": "Figure 4",
          "title": "Multi-echo fluid phase scales linearly with echo time, but fans both ways",
          "caption": "Ventricle CSF phase across 3 echo times (14, 34, 54 ms) in 8 awake subjects (OpenNeuro ds008792). Curves scale linearly (median R² = 0.992; TE3/TE1 = 4.61× vs. 3.88× Larmor and 1.00× blood inflow) yet split 5 negative / 3 positive (1 flat), with outside-head air drifting simultaneously in sub-010 (−9.3 mrad vs. −23.5 mrad fluid)."
        }
      ],
      "metrics_table": {
        "caption": "Verified cohort statistics across OpenNeuro ds005127 (sleep) and ds008792 (3-echo awake)",
        "headers": [
          "Test / Compartment",
          "Primary Result",
          "Control / Expectation",
          "Statistical Check"
        ],
        "rows": [
          [
            "Sleep peak ENV→Phase (N = 10)",
            "Ventricle CSF: 0.07305",
            "Cortical GM: 0.05888",
            "10 / 10 CSF > GM (Wilcoxon p = 0.00195)"
          ],
          [
            "Sleep lag-0 ENV→Phase (N = 10)",
            "Ventricle CSF: 0.05818",
            "Cortical GM: 0.04741",
            "9 / 10 CSF > GM (Wilcoxon p = 0.0059)"
          ],
          [
            "High-motion exclusion (N = 9)",
            "Ventricle CSF > GM",
            "Drops sub-00067 (FD 0.143 mm)",
            "9 / 9 CSF > GM (Wilcoxon p = 0.00391)"
          ],
          [
            "Instantaneous SW→Phase scrub",
            "Cortical GM Z = +1.332",
            "Pre-scrub Z = +4.460 (~70% drop)",
            "Cross-subject EEG swap null (p = 0.076)"
          ],
          [
            "Outside-head air (sleep)",
            "Circular-shift Z = +0.277",
            "Non-brain background",
            "Null (p = 0.413)"
          ],
          [
            "Awake 3-echo CSF scaling (N = 8)",
            "TE3/TE1 = 4.608× (R² 0.992)",
            "Flow 1.00× · Larmor 3.876×",
            "Rejects flow (p = 0.0078); 5 neg / 3 pos"
          ]
        ]
      },
      "methods_bullets": [
        "Sleep cohort (OpenNeuro ds005127, CC0, N = 10): 3 T simultaneous 61-channel EEG + single-echo GE-EPI (TE = 36 ms, TR = 3.0 s). Instantaneous 0.3–2.5 Hz slow-wave (SW) and Hilbert envelope (ENV) regressors were fit to phase and magnitude across four compartments after framewise-displacement (FD < 0.10 mm) and global-phase respiratory scrubbing (4,037 / 5,243 TRs retained), checked against 90-pair cross-subject EEG swaps and circular time-shift nulls.",
        "Awake 3-echo cohort (OpenNeuro ds008792, CC0, N = 8): 3 T MAGNETOM Cima.X Fit visual oddball task (TE = 14.00 / 34.14 / 54.26 ms, TR = 0.7 s, 200 events per subject). Fitting Δφ(TE) = φ₀ + Δω·TE separates TE-independent inflow intercepts from TE-linear magnetic-field drift across windows w1 (0.1–0.4 s), w2 (0.1–0.9 s), and w3 (0.5–1.5 s)."
      ],
      "limitations": [
        "Four-region averages only: this audit did not build a personalized 3D model of cortical folding (sulcal-wall Biot–Savart dipoles).",
        "Applies to conventional 3 T gradient-echo EPI scans; ultra-high-field (7 T+), spin-echo sequences, or shielded setups using external magnetic-field probes and direct electrode recordings remain open.",
        "Anthropic's later v4 update to #233 independently notes that breathing and tissue-motion field shifts can pass TE-scaling and reversed phase-encoding checks."
      ],
      "next_step": "Any prospective direct-neuronal-MRI study should pair multi-echo complex phase with bipolar or reversed readout gradients, external B₀ magnetic-field probes, respiratory belts or end-tidal CO₂ monitors, cued-breath calibration, and explicit ventricle CSF plus outside-head air control regions.",
      "aside_summary": [
        {
          "k": "Verdict",
          "v": "Refuted (3 T GE-EPI)"
        },
        {
          "k": "Sleep Dataset",
          "v": "OpenNeuro ds005127 (N = 10)"
        },
        {
          "k": "Multi-Echo Dataset",
          "v": "OpenNeuro ds008792 (N = 8)"
        },
        {
          "k": "Dominant Source",
          "v": "CSF waves & field drift"
        }
      ],
      "checklist": [
        "Multi-echo complex phase readout",
        "Bipolar / reversed readout gradients",
        "External B₀ field probes & breath monitor",
        "Ventricle CSF + outside-air controls"
      ],
      "technical_notes": [
        {
          "heading": "Historical Context & DIANA Parallel",
          "body": "Direct neuronal-current MRI builds on a 25-year literature ranging from wire phantoms (Bodurka & Bandettini 2002) and blood-free tissue preparations (Petridou et al. 2006; Sundaram et al. 2016) to human visual and alpha-rhythm null results (Chu et al. 2004; Mandelkow et al. 2007) and the 2022–2025 DIANA controversy. Fultz et al. (Science 2019) showed that deep-sleep slow waves drive coupled blood-volume and macroscopic ventricular CSF waves — creating a large slow-wave-locked physiological signal right inside 3 T MRI phase."
        },
        {
          "heading": "Why TE-Linear Scaling Alone Cannot Prove Neuronal Currents",
          "body": "Both local neuronal magnetic fields and whole-head breathing or susceptibility shifts scale linearly with echo time (Δφ = γ ΔB TE). In ds008792, neuron-free ventricular CSF shows median R² = 0.9921 and TE3/TE1 = 4.608× — ruling out simple blood inflow (1.00×) while proving that macroscopic field shifts readily mimic Larmor scaling in fluid with no neurons. Dropping sub-010 removes the outside-head air linearity (R² 0.8859 → 0.0144, TE3/TE1 3.174 → 0.789) while ventricular CSF remains linear (R² = 0.9987, 4.374×), showing that intracranial field drift persists even without global air leakage."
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
          {
            "label": "Post 1",
            "chars": "272 / 280",
            "image": null,
            "text": "Can a normal 3 T MRI read neurons' magnetic fields directly, skipping the slow blood-flow response?\n\nLovely idea, and one of the open conjectures in Anthropic's public catalogue.\n\nI tested it on two public datasets with one simple control: look where there are no neurons."
          },
          {
            "label": "Post 2",
            "chars": "249 / 280",
            "image": "assets/cards/c233_card1_slopegraph.webp",
            "text": "The ventricles are fluid. No neurons at all. If the signal were neural, they should be the quiet baseline.\n\nInstead, in all 10 deep sleepers, the fluid tracked slow waves more strongly than the cortex.\n\nDrop the sleeper who moved most: still 9 of 9."
          },
          {
            "label": "Post 3",
            "chars": "272 / 280",
            "image": "assets/cards/c233_card2_lag_wave.webp",
            "text": "Timing says the same thing. The fluid stays on top at every lag and peaks about 9 s after the EEG, roughly the delay of blood volume pushing CSF around a closed skull.\n\nCleaning out head-motion and breathing frames also wiped ~70% of the cortex's instant slow-wave signal."
          },
          {
            "label": "Post 4",
            "chars": "252 / 280",
            "image": "assets/cards/c233_card3_multiecho_fan.webp",
            "text": "A second, awake dataset had three echo times. In the fluid, phase grew in step with echo time (median R² 0.992), so the magnetic field really did shift.\n\nBut it went negative in 5 people and positive in 3, and in one the air outside the head moved too."
          },
          {
            "label": "Post 5",
            "chars": "274 / 280",
            "image": null,
            "text": "So: real physics, wrong source. Here, 3 T gradient-echo phase tracks fluid and field drift, not neural currents.\n\nNo sulcal dipole model, and spin-echo, 7 T+ or B0-probe designs stay open. Anthropic's v4 revision also notes breathing can mimic this.\n\nhttps://danhussey.github.io/conjecture-audit/#233"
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
      "domain": "Protein AI & Molecular Simulation",
      "date": "December 2026",
      "read_time": "7 min read",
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
      "title": "Repeat grammar without a pairing code across four protein AI models",
      "short_title": "Protein-AI repeat pairing",
      "dek": "Four protein AI models spot repeats against scrambled controls, yet fail matched-vs-mismatch pairing — and a 140 ns simulation nearly hid a starting-shape trap.",
      "abstract": "Conjectures #188 (gut-bacteria repeat proteins) and #45 (phage paired strands) propose DNA-like one-to-one amino-acid pairing rules. Across 57 designs for #188 on four protein AI models (ESM-2, ESMFold, Boltz-2, plus 16 core designs on Chai-1), every model easily separated repeats from scrambled controls (AUROC 0.93–1.00) yet dropped to chance or inversion on matched pairs vs. composition-matched mismatches (0.00–0.67). Seven 20 ns OpenMM MD simulations initially favored Matched (2.2 vs. 5.5–6.1 Å), until coordinate checks showed Matched began compact while Mismatch and Rescue began as extended helices. In a separate 12-design Boltz-2 test of #45, per-residue confidence favored intended pairs (pLDDT AUROC 0.88) while interface confidence ranked them last with clashes (ipTM AUROC 0.00). Settling real chemistry requires peptide thermal melts.",
      "analogy": "Testing a protein folding model by comparing repeating sequences against scrambled ones is like testing a radio by turning the transmitter on and off — you confirm the carrier wave exists, and learn nothing about whether the message decoded.",
      "stat_line": "Repeat vs. scrambled: AUROC 0.93–1.00 · Right vs. broken pair: 0.00–0.67 · 140 ns MD shape trap · #45 ipTM AUROC 0.00",
      "why_it_matters": [
        {
          "heading": "Why scrambled controls fool protein AI benchmarks",
          "paragraphs": [
            "Modern protein AI models predict 3D shapes from amino-acid sequences and are increasingly used to screen speculative biological ideas before anyone synthesizes a molecule. On repeating proteins, comparing a designed repeat against a randomly scrambled string almost always scores near 1.0 — making it look like the model validated the mechanism when it only noticed the repeating rhythm.",
            "To test whether a model actually understands a one-to-one pairing rule, you have to keep the exact length and amino-acid ingredients fixed using a double-swap cycle: a Matched pair, a single-site Mismatch that breaks the proposed rule, and a double-swap Rescue that flips both sides to restore it."
          ]
        },
        {
          "heading": "Three practical failure modes caught in one audit",
          "paragraphs": [
            "First, ESM-2's contact predictor actually preferred mismatches over matched pairs because breaking the rule happened to line up identical amino acids opposite each other. Second, in #45, per-residue confidence (pLDDT) looked encouraging while the between-chain docking score (ipTM) ranked the intended pair last with atomic clashes. Third, short MD simulations reflect whichever fold the upstream predictor handed them at time zero, not true pairing stability."
          ]
        }
      ],
      "evidence_paragraphs": [
        "We scored #188 and #45 as separate suites. For #188, we built 57 designs holding exact length and amino-acid composition constant, and ran them through ESM-2 650M, ESMFold, and Boltz-2.2.1 (plus 16 core designs on Chai-1 0.6.1). Every model separated repeating proteins from scrambled sequences almost effortlessly: AUROC 1.00 on ESM-2, 0.93 on ESMFold, 0.97 on Boltz-2, and 1.00 on Chai-1.",
        "When we switched to the causal pairing test (Matched and Rescue vs. Mismatch, all sharing identical ingredients), every model failed. ESM-2 inverted to 0.00, ESMFold fell to 0.67 (p = 0.15), Boltz-2 fell to 0.39 on split pLDDT (0.53 on split ipTM, p = 0.45, forming 0 of 18 expected β-sheet hydrogen bonds), and Chai-1 fell to 0.67 (p = 0.27, collapsing all 9 repeat variants into the same shape). Across all 53 scored metrics for #188, none separated matched from mismatched pairs.",
        "Seven 20 ns explicit-solvent OpenMM MD runs (140 ns total) initially looked like a win: Matched held steady at 2.2 Å RMSD, while Mismatch (6.1 Å) and Rescue (5.5 Å) drifted. Inspecting the starting 3D coordinate files caught the trap. Boltz-2 had initialized Matched as a compact fold (~9,400 solvated atoms and ~9 sustained inter-arm hydrogen bonds), whereas Mismatch and Rescue started as stretched-out helical hairpins needing a 4.1–4.6× larger water box (~40,000 atoms) and zero inter-arm hydrogen bonds. Over 20 ns, the simulation simply measured how fast two different starting geometries drifted.",
        "In a separate 12-design Boltz-2 test of #45 (6 single-chain and 6 two-chain constructs), single-chain scores were a pure coin flip (AUROC 0.50, p = 1.0). On two-chain docking, local and interface scores pointed in opposite directions: per-residue pLDDT ranked Matched #1 (0.73, AUROC 0.88), while interface ipTM put a wrong-orientation parallel decoy #1 (0.63) and ranked Matched dead last (0.52, AUROC 0.00), with all five atomic clashes (<1.5 Å) landing in Matched."
      ],
      "figures": [
        {
          "is_explainer": true,
          "webp": "assets/cards/c188_c45_card0_explainer.webp",
          "hires": "assets/cards_hires/c188_c45_card0_explainer.png",
          "label": "Figure 1 · Overview",
          "title": "How the test works: why scrambled controls fool protein AI and how double-swap cycles catch it",
          "caption": "Visual overview of Conjectures #188 and #45: naive repeat-vs-scrambled tests only check repeating texture (top), whereas composition-matched double-swap cycles test the pairing rule itself — alongside the 140 ns MD starting-shape trap (bottom)."
        },
        {
          "webp": "assets/cards/card1_grammar_vs_pairing.webp",
          "hires": "assets/cards_hires/card1_grammar_vs_pairing.png",
          "label": "Figure 2",
          "title": "Four AI models spot the repeat pattern; none can tell which repeats belong together",
          "caption": "Dumbbell AUROC chart (0 to 1; coin flip at 0.5). Across #188, repeat vs. scrambled (blue) scores 0.93–1.00 while matched+rescue vs. mismatch (red) falls to 0.00–0.67. Boltz-2 uses split pLDDT for both dots to keep the row apples-to-apples. Separate #45 row shows Boltz-2 two-chain ipTM = 0.00."
        },
        {
          "webp": "assets/cards/card3_md_starting_basin.webp",
          "hires": "assets/cards_hires/card3_md_starting_basin.png",
          "label": "Figure 3",
          "title": "140 ns MD looked like a win until we checked the starting shapes",
          "caption": "Cα RMSD drift over 20 ns across seven OpenMM runs (140.0 ns total, 1-ns rolling mean). Blue Matched runs stay near 2.2 Å because they started compact (~9.4k atoms, ~9 H-bonds); red Mismatch and Rescue runs started as extended helical hairpins in a 4.1–4.6× larger water box with 0 inter-arm H-bonds."
        },
        {
          "webp": "assets/cards/card2_c45_inversion.webp",
          "hires": "assets/cards_hires/card2_c45_inversion.png",
          "label": "Figure 4",
          "title": "Conjecture #45: per-residue confidence favored intended pairs; interface confidence put them last",
          "caption": "Rank-flip chart for six two-chain Boltz-2 #45 constructs. Per-residue pLDDT ranks Matched #1 (0.727, AUROC 0.88), while between-chain ipTM puts the Parallel decoy #1 (0.630) and Matched last (0.522, all 5 atomic clashes <1.5 Å, AUROC 0.00)."
        }
      ],
      "metrics_table": {
        "caption": "Separated #188 (4 models + 140.0 ns MD) and #45 (12 Boltz-2 constructs) results",
        "headers": [
          "Suite & Model",
          "Baseline / Local Signal",
          "Causal / Interface Check",
          "Key Failure Mode"
        ],
        "rows": [
          [
            "#188 · ESM-2 650M (57 designs)",
            "Repeat vs. scrambled: 1.00",
            "AUROC 0.00 (contact head)",
            "Homotypic W:W / H:H self-similarity inversion"
          ],
          [
            "#188 · ESMFold (57 designs)",
            "Repeat vs. scrambled: 0.93",
            "AUROC 0.67 (p = 0.145)",
            "Repeat prior dominates; blind to register swaps"
          ],
          [
            "#188 · Boltz-2.2.1 (57 designs)",
            "Repeat vs. scrambled: 0.97",
            "AUROC 0.39 (pLDDT) / 0.53 (ipTM)",
            "Helical bias; 0/18 backbone β-sheet H-bonds"
          ],
          [
            "#188 · Chai-1 0.6.1 (16-design subset)",
            "Repeat vs. scrambled: 1.00",
            "AUROC 0.67 (p = 0.274)",
            "All 9 repeat constructs collapse identically"
          ],
          [
            "#188 · OpenMM MD (140.0 ns)",
            "Compact M1: 2.20 Å",
            "Extended MM1/R1: 5.49–6.08 Å",
            "Starting-basin artifact (4.1–4.6× water box)"
          ],
          [
            "#45 · Boltz-2 split (12 total)",
            "M+R vs. decoys pLDDT: 0.88",
            "M+R vs. decoys ipTM: 0.00",
            "Parallel decoy #1 (0.630); Matched last + 5 clashes"
          ]
        ]
      },
      "methods_bullets": [
        "Conjecture #188 double-swap panel: 57 composition-matched synthetic Bifidobacterium repeat designs (Matched, single-site Mismatch, double-swap Rescue, Scrambled) scored on ESM-2 650M, ESMFold, and Boltz-2.2.1 (including 60 five-sample Boltz-2 runs), plus 16 core designs (12 single-chain + 4 split-chain) cross-checked on Chai-1 0.6.1 (use_esm_embeddings=True).",
        "Explicit-solvent OpenMM MD: 7 × 20.0 ns = 140.0 ns total (3 Matched, 2 Mismatch, 2 Rescue) started directly from Boltz-2 predicted structures, followed by direct starting-PDB box-size and inter-arm hydrogen-bond inspection.",
        "Conjecture #45 separate panel: 12 synthetic antiparallel strand-pairing designs (6 single-chain + 6 split two-chain: Matched, Rescue, Mismatch, Avoided, Parallel decoy, Scrambled) scored on Boltz-2.2.1 with atomic clash inspection (<1.5 Å)."
      ],
      "limitations": [
        "Computer-model failure does not prove biophysical impossibility: these results show four current protein AI models cannot read the proposed pairing code, not that wet-lab pairing cannot exist.",
        "ESM-2 pseudo-log-likelihood shows a tiny positive paired Rescue-minus-Mismatch bump (+0.0045 split / +0.0070 single nats/aa), reported in full — though 200–400× smaller than the repeat-grammar signal.",
        "The #45 suite evaluates synthetic rule designs because authenticated natural host sequences were not publicly downloadable."
      ],
      "next_step": "Synthesize one Matched, one single-swap Mismatch, and one double-swap Rescue peptide pair (sharing identical amino-acid ingredients) and measure binding stability by circular dichroism (CD) thermal melts or isothermal titration calorimetry (ITC). A real one-to-one code must weaken Mismatch and restore stability on Rescue.",
      "aside_summary": [
        {
          "k": "Verdict",
          "v": "Refuted (in silico)"
        },
        {
          "k": "#188 Scope",
          "v": "57 designs · 16 Chai-1 · 140 ns MD"
        },
        {
          "k": "#45 Scope",
          "v": "12 constructs (separate)"
        },
        {
          "k": "Decisive Wet-Lab",
          "v": "CD / ITC double-swap cycle"
        }
      ],
      "checklist": [
        "Keep #188 and #45 tallies separate",
        "Test (Matched + Rescue) > Mismatch at fixed ingredients",
        "Check pLDDT against ipTM & atomic clashes",
        "Inspect starting 3D structures before trusting short MD"
      ],
      "technical_notes": [
        {
          "heading": "Implementation Notes for Reproducing Boltz-2 & Chai-1 Checks",
          "body": "Two practical caveats matter when reproducing these runs: first, single-chain Boltz-2 writes iptm = 0.0 as a placeholder rather than a real interface score, so interface metrics must come from split two-chain predictions; second, chai_lab 0.6.1 omits PAE matrices from scores.npz, so Chai-1 scoring relies on pTM, pLDDT, and direct atomic H-bond and register geometry."
        },
        {
          "heading": "Why Starting-Basin Audits Are Mandatory for Short MD",
          "body": "Twenty nanoseconds of explicit-solvent MD is far too short to cross global folding barriers between a compact β-solenoid fold and an extended α-helical hairpin. When an upstream structure predictor initializes Matched and Mismatch in different basins (here differing by 4.1–4.6× in solvated atom count and ~9 sustained vs. 0 inter-arm H-bonds), downstream RMSD differences simply echo the predictor's initial fold assignment."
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
          {
            "label": "Post 1",
            "chars": "264 / 280",
            "image": "assets/cards/card1_grammar_vs_pairing.webp",
            "text": "Can protein AI read a pairing code?\n\nThe idea: repeats in a Bifidobacterium protein pair one-to-one, like DNA bases.\n\nFour models (ESM-2, ESMFold, Boltz-2, Chai-1) spot the repeat pattern: AUROC 0.93–1.00.\n\nRight pair vs broken pair: 0.00–0.67. A coin flip is 0.5."
          },
          {
            "label": "Post 2",
            "chars": "276 / 280",
            "image": null,
            "text": "Think of a radio receiver. The models lock onto the carrier, the repeating signal, but can't demodulate the message.\n\nDesigns were composition-matched: matched, mismatch, and a \"rescue\" swap to restore pairing.\n\n57 designs per model, 16 of them on Chai-1. Scores barely moved."
          },
          {
            "label": "Post 3",
            "chars": "272 / 280",
            "image": "assets/cards/card3_md_starting_basin.webp",
            "text": "Molecular dynamics nearly fooled me. Over 140 ns, the matched pair held at 2.2 Å while mismatch and rescue drifted to 5.5–6.1 Å.\n\nThen I checked the starting structures. Matched began compact; the other two began as extended helical hairpins.\n\nIt measured shape, not code."
          },
          {
            "label": "Post 4",
            "chars": "260 / 280",
            "image": "assets/cards/card2_c45_inversion.webp",
            "text": "A separate idea (#45), same trap: two phage proteins pairing as antiparallel strands. 12 Boltz-2 designs.\n\nPer-residue confidence favored the intended pairs (AUROC 0.88). Interface confidence ranked them last (0.00).\n\nA wrong-orientation decoy came out on top."
          },
          {
            "label": "Post 5",
            "chars": "277 / 280",
            "image": null,
            "text": "This doesn't show the code can't exist. Only that these models can't see it.\n\n#45 used synthetic rules. ESM-2 has a tiny likelihood bump, 200–400× smaller than the pattern signal.\n\nA cheap CD or ITC run on matched vs mismatch vs rescue would settle it.\n\nhttps://danhussey.github.io/conjecture-audit/#188-45"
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
      "domain": "Long-Read DNA Sequencing · Gut Viruses",
      "date": "December 2026",
      "read_time": "6 min read",
      "catalog_urls": [
        {
          "label": "Anthropic Catalog #255",
          "url": "https://conjectures.claude.com/genome-gazing/255",
          "version_audited": "v1"
        }
      ],
      "title": "One stool sample: PacBio HiFi detects 53 Gubaphages where Nanopore detects 3",
      "short_title": "Gubaphage Nanopore blind spot",
      "dek": "Sequencing one human stool on three machines confirms a 17.7× Nanopore blind spot for an abundant gut-virus family caused by modified cytosines.",
      "abstract": "Conjecture #255 proposes that an abundant gut-virus family (Gubaphages) chemically modifies its DNA so heavily that Oxford Nanopore sequencers miss it. Sequencing one human stool across three platforms against 300 gut-phage genomes confirms the blind spot: PacBio HiFi detects 53 Gubaphages where Nanopore R10.4.1 detects 3 (17.7× fewer), even though Nanopore finds nearly twice as many matched control phages in the same sample (23 vs. 12). Across five public runs, Nanopore misreads Gubaphage cytosines outside GCA motifs (24% on R10.4.1; ~51% on R9.4.1; odds ratio 3.9–5.3) and fails at adjacent CC pairs too. Error falls 20–29 percentage points in AT-rich stretches and vanishes on PCR-copied Illumina reads, which erase chemical marks (p = 0.59). Naming the chemical mark requires LC-MS/MS.",
      "analogy": "A nanopore is an analog electrical-current sensor with a neural decoder on top. Feed it DNA carrying chemical marks it never saw in training and it fails out of distribution.",
      "stat_line": "Same stool: 53 PacBio vs. 3 Nanopore Gubaphages (controls: 12 vs. 23) · 24% vs. 7% cytosine error outside GCA (OR 4.52) · Illumina p = 0.59",
      "why_it_matters": [
        {
          "heading": "A practical blind spot in human gut virus surveys",
          "paragraphs": [
            "Gubaphages (Flandersviridae) are among the most common bacteria-infecting viruses in the human gut. Because Oxford Nanopore sequencers pull native, uncopied DNA strands straight through a protein pore, unusual chemical marks on viral DNA can confuse the basecaller — making an abundant virus family look nearly absent in Nanopore-only gut studies.",
            "Showing that the dropout still happens on current R10.4.1 pores — while Nanopore beats PacBio HiFi on unmodified control viruses from the exact same stool — rules out a bad sequencing run and gives microbiome researchers a concrete warning."
          ]
        },
        {
          "heading": "Three machines, three different ways of reading DNA",
          "paragraphs": [
            "Pairing Nanopore (native electrical current), PacBio HiFi (optical multi-pass consensus), and Illumina (PCR copies that wipe away native chemical marks) separates DNA chemistry from real genetic differences — while showing that adjacent CC pairs are modified too, narrowing what enzyme could be putting the mark there."
          ]
        }
      ],
      "evidence_paragraphs": [
        "We aligned reads from one human stool sample sequenced three ways against 300 reference gut-virus genomes (141 Gubaphages plus 159 matched control phages with similar 27–42% GC content, counting a genome as detected when at least 2,000 bases aligned at MAPQ ≥ 20). The two long-read machines flipped places: PacBio Revio HiFi detected 53 Gubaphages and 12 controls, whereas Nanopore R10.4.1 detected just 3 Gubaphages and 23 controls (17.7× fewer Gubaphages). Paired Illumina detected 13 Gubaphages and 12 controls.",
        "To tell real DNA modifications from normal sequence variation, we scored error directly on the sequenced DNA strand (counting a reference G on reverse-mapped reads as a sequenced C). Across older R9.4.1 Nanopore runs, Gubaphage cytosines outside GCA triplets failed ~51% of the time versus 16%–21% inside GCA (odds ratios 5.3 and 3.9). On modern R10.4.1 pores, overall error dropped by half, yet the same selectivity stayed intact: 24% error outside GCA versus 7% inside GCA (odds ratio 4.5; Gubaphage vs. control odds ratio 3.0).",
        "Earlier notes had guessed that paired CC letters might be spared, but CC pairs failed nearly as hard as other non-GCA cytosines across all three Nanopore runs (46%, 49%, and 23%). The signal also varies along each virus genome: inside each Gubaphage's most AT-rich 1-kb stretch, Nanopore cytosine error fell by 20–29 percentage points (down to 5.8% on R10.4.1). When the same stool DNA was PCR-copied for Illumina sequencing — erasing chemical marks — the motif gap disappeared (1.7% vs. 1.5%, p = 0.59). PacBio HiFi read Gubaphages slightly more accurately than controls overall (odds ratio 0.79), with only a minor strand-symmetric G/C offset (7.2% vs. 7.1%)."
      ],
      "figures": [
        {
          "is_explainer": true,
          "webp": "assets/cards/c255_card0_explainer.webp",
          "hires": "assets/cards_hires/c255_card0_explainer.png",
          "label": "Figure 1 · Overview",
          "title": "How the test works: why modified gut-phage DNA breaks Nanopore while PacBio and Illumina recover it",
          "caption": "Visual overview of Conjecture #255: unmodified control gut phages vs. densely cytosine-modified Gubaphages (top), tested across Oxford Nanopore, PacBio HiFi, and PCR-copied Illumina on the exact same human stool DNA (bottom)."
        },
        {
          "webp": "assets/cards/c255_card1_same_stool_crossover.webp",
          "hires": "assets/cards_hires/c255_card1_same_stool_crossover.png",
          "label": "Figure 2",
          "title": "One stool sample: Nanopore sees 3 Gubaphages, PacBio sees 53",
          "caption": "Same-stool crossover on human stool 21BR240s1 (ENA PRJEB90666). Gubaphage genomes detected (≥ 2 kb aligned, MAPQ ≥ 20) jump from 3 on Nanopore R10.4.1 to 53 on PacBio Revio HiFi (17.7× fewer on Nanopore), while Nanopore beats HiFi 23 vs. 12 on GC-matched control phages. Illumina detects 13 Gubaphages and 12 controls."
        },
        {
          "webp": "assets/cards/c255_card2_context_collapse.webp",
          "hires": "assets/cards_hires/c255_card2_context_collapse.png",
          "label": "Figure 3",
          "title": "Nanopore misreads Gubaphage cytosines, except inside GCA — and CC pairs fail too",
          "caption": "Sequenced-strand cytosine basecall error across five public runs (PRJEB90666, PRJEB49168). Non-GCA cytosines and CC pairs fail heavily across all three Nanopore chemistries (OR 3.93–5.26), shrink on PacBio HiFi (OR 1.36), and vanish on PCR-copied Illumina (1.7% vs. 1.5%, p = 0.59)."
        },
        {
          "webp": "assets/cards/c255_card3_at_rich_islands.webp",
          "hires": "assets/cards_hires/c255_card3_at_rich_islands.png",
          "label": "Figure 4",
          "title": "The failure fades inside each genome's most AT-rich 1-kb stretch",
          "caption": "Change in non-GCA cytosine error comparing the rest of each genome against its most AT-rich 1-kb window. Nanopore error drops sharply (−29.1, −19.6, −20.4 pts) while HiFi (+1.6 pts) and Illumina (+0.8 pts) barely move. Exact chemical mark awaits LC-MS/MS."
        }
      ],
      "metrics_table": {
        "caption": "Cross-chemistry Gubaphage cytosine basecall error (300-genome UHGV panel, MAPQ ≥ 20)",
        "headers": [
          "Platform & Public Run",
          "Inside GCA",
          "CC Pairs",
          "Outside GCA (OR)",
          "AT-Rich 1-kb Shift"
        ],
        "rows": [
          [
            "ONT R9.4.1 MinION (ERR7625372)",
            "16.3%",
            "46.1%",
            "50.6% (OR 5.26)",
            "51.3% → 22.2% (−29.1 pts)"
          ],
          [
            "ONT R9.4.1 PromethION (ERR7625319)",
            "21.1%",
            "48.8%",
            "51.2% (OR 3.93)",
            "51.4% → 31.8% (−19.6 pts)"
          ],
          [
            "ONT R10.4.1 PromethION (ERR15468882)",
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
        "Paired 3-chemistry human stool 21BR240s1 (ENA PRJEB90666): Oxford Nanopore R10.4.1 PromethION (ERR15468882), PacBio Revio HiFi (ERR15479330), and Illumina NextSeq 2000 (ERR15463326), plus historical R9.4.1 runs from ENA PRJEB49168 (ERR7625372, ERR7625319).",
        "Reference panel: 300 UHGV gut-phage genomes (141 Flandersviridae/Gubaphages, 100 Crassvirales, and 59 other 27–42% GC gut phage controls). 'Detected' counts reference genomes with ≥ 2,000 aligned bases at MAPQ ≥ 20 (reference mapping, not de novo assembly)."
      ],
      "limitations": [
        "Basecall error patterns cannot name the exact chemical group attached to cytosine — distinguishing hmC from larger modified bases requires direct nucleoside LC-MS/MS.",
        "The three-way same-sample crossover comes from one paired human stool (21BR240s1), and this audit analyzed basecalled reads rather than raw POD5 electrical squiggles.",
        "PacBio HiFi keeps a small strand-symmetric cytosine/guanine offset (G 7.24% ≈ C 7.12%, OR 1.36) without AT-rich window relief, though Gubaphages still read cleaner overall than controls (OR 0.79)."
      ],
      "next_step": "Inspect raw POD5 electrical current residuals on 21BR240s1 reads and run nucleoside digestion + LC-MS/MS on HiFi-verified enriched Gubaphage DNA fractions to measure the exact mass shift.",
      "aside_summary": [
        {
          "k": "Verdict",
          "v": "Confirmed (sensor blind spot)"
        },
        {
          "k": "Same-Stool Crossover",
          "v": "53 HiFi vs. 3 Nanopore (17.7×)"
        },
        {
          "k": "Control Phages",
          "v": "23 Nanopore vs. 12 HiFi"
        },
        {
          "k": "Open Chemistry",
          "v": "Exact mark via LC-MS/MS"
        }
      ],
      "checklist": [
        "Pair dropout with GC-matched controls",
        "Score on the sequenced DNA strand",
        "Note CC pairs fail (not spared)",
        "Name exact chemical mark only via LC-MS/MS"
      ],
      "technical_notes": [
        {
          "heading": "Why 'Genomes Detected' Instead of 'Contigs'",
          "body": "In the 300-genome UHGV alignment panel, the 53 vs. 3 count measures distinct reference genomes accumulating ≥ 2,000 aligned bases at MAPQ ≥ 20 rather than de novo assembled contigs. Calling this 'genomes detected' keeps the definition exact while preserving the full 17.7× crossover against GC-matched controls (23 ONT vs. 12 HiFi)."
        },
        {
          "heading": "Why CC-Sparing Was Refuted",
          "body": "Pooling all Gubaphage alignments on the sequenced strand shows cytosines adjacent to another cytosine (CC pairs) fail at 46.1%–48.8% on R9.4.1 and 22.8% on R10.4.1 — closely tracking bulk non-GCA cytosines (50.6%–51.2% and 24.4%) and ruling out CC-exclusion."
        }
      ],
      "bibtex": "@misc{hussey2026_c255,\n  author       = {Daniel Hussey},\n  title        = {One Stool Sample: PacBio HiFi Detects 53 Gubaphages Where Nanopore Detects 3 (Conjecture \\#255)},\n  year         = {2026},\n  month        = {dec},\n  howpublished = {Conjecture Audit Open Technical Brief},\n  url          = {https://danhussey.github.io/conjecture-audit/#255}\n}",
      "thread": {
        "optionA": {
          "chars": "280 / 280",
          "image": "assets/cards/c255_card1_same_stool_crossover.webp",
          "text": "Same human stool, sequenced three ways.\n\nPacBio HiFi detects 53 Gubaphage genomes. Nanopore R10.4.1 detects 3.\n\nNot a bad run: Nanopore finds more control phages (23 vs 12).\n\nLooks like a sensor blind spot for modified DNA. Naming the mark needs LC-MS/MS.\n\nhttps://danhussey.github.io/conjecture-audit/#255"
        },
        "optionB": [
          {
            "label": "Post 1",
            "chars": "263 / 280",
            "image": "assets/cards/c255_card1_same_stool_crossover.webp",
            "text": "One human stool sample. Two long-read sequencers.\n\nPacBio HiFi detects 53 Gubaphage genomes. Oxford Nanopore detects 3.\n\nSame DNA, and Nanopore actually finds more control phages (23 vs 12). So it's not a bad flow cell. It's a blind spot for one gut phage family."
          },
          {
            "label": "Post 2",
            "chars": "227 / 280",
            "image": null,
            "text": "Engineer's view: a nanopore is an analog current sensor with a neural decoder on top.\n\nFeed it DNA with chemical marks it never saw in training and it fails out of distribution.\n\nIllumina reads PCR copies, which lose the marks."
          },
          {
            "label": "Post 3",
            "chars": "251 / 280",
            "image": "assets/cards/c255_card2_context_collapse.webp",
            "text": "The failure has a signature.\n\nGubaphage cytosines are misread ~51% of the time on R9.4.1 and 24% on R10.4.1. Except inside GCA motifs: 16–21% and 7%.\n\nCC pairs aren't spared either.\n\nOn the paired Illumina run the gap vanishes: 1.7% vs 1.5%, p = 0.59."
          },
          {
            "label": "Post 4",
            "chars": "264 / 280",
            "image": "assets/cards/c255_card3_at_rich_islands.webp",
            "text": "It's regional, too. In each genome's most AT-rich 1-kb window, Nanopore error drops from 26.2% to 5.8% (R10.4.1).\n\nHiFi isn't spotless: a small strand-symmetric offset remains (G 7.24% ≈ C 7.12%, OR 1.36), but Gubaphages still read cleaner than controls (OR 0.79)."
          },
          {
            "label": "Post 5",
            "chars": "276 / 280",
            "image": null,
            "text": "What this doesn't show: which chemical mark it is. That needs LC-MS/MS on the DNA itself.\n\nThis is one paired stool and basecalled reads only, no raw signal yet.\n\nPractical point: if a Nanopore virome looks Gubaphage-poor, check before you believe it.\n\nhttps://danhussey.github.io/conjecture-audit/#255"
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
      "domain": "CRISPR Biology · Native Nanopore + Illumina",
      "date": "December 2026",
      "read_time": "7 min read",
      "catalog_urls": [
        {
          "label": "Anthropic Catalog #98",
          "url": "https://conjectures.claude.com/genome-gazing/98",
          "version_audited": "v1"
        }
      ],
      "title": "Two unrelated CRISPR systems leave the same strand-shifted glitch where they lock onto DNA",
      "short_title": "Two-genus CRISPR DNA marking",
      "dek": "In two unrelated bacteria, Nanopore accuracy collapses at CRISPR landing tags (PAMs) — with zero Illumina mutations where checked and a ~6-letter strand error shift.",
      "abstract": "Conjecture #98 proposes that some phages and mobile elements co-opt bacterial CRISPR guides to place site-specific chemical marks on DNA instead of being cut. Public reads from two unrelated architectures — Type I-C Cascade in Anaerocolumna aminovalerica and Type II-C Cas9 in Flavobacterium columnare — confirm the same PAM-gated Nanopore disruption. In A. aminovalerica, five guided targets drop to 6.4% exact Nanopore reads versus 86% at 105 unguided controls (all 6 pooled: 21.4%), paired Illumina finds zero mutations, and opposite strands peak ~6 letters apart. In F. columnare, all five close-match targets drop sharply (median ratio 0.17 vs. 1.02 unguided, p = 4.1 × 10⁻⁹) while shifted-PAM and 2-mismatch controls stay normal. Naming the mark requires WGA, spacer knockout, and LC-MS/MS.",
      "analogy": "Think of a magnetic tape head: it senses a stretch of tape, not a single point — so a physical bump registers a few bases off, and the offset flips when the tape runs backwards. A spelling change can't do that.",
      "stat_line": "6.4% vs. 86% exact Nanopore reads (0 Illumina mutations) · Second genus Cas9: p = 4.1 × 10⁻⁹ · ~6-letter strand shift",
      "why_it_matters": [
        {
          "heading": "Two unrelated CRISPR systems, one physical mark",
          "paragraphs": [
            "CRISPR is usually introduced as programmable DNA scissors: a guide RNA leads an enzyme to a matching DNA target next to a short landing tag called a PAM, and the enzyme cuts. Seeing an identical PAM-gated, strand-shifted Nanopore glitch appear in both a multi-protein Type I-C Cascade complex and a single-protein Type II-C Cas9 — across two unrelated bacterial genera — points to a wider biological phenomenon of guide-directed DNA marking or localized repair.",
            "Just as telling, the Cas9 glitch stays flat at the usual DNA cut site and spikes inside the PAM landing tag itself, tying the disruption to target binding rather than DNA breakage."
          ]
        },
        {
          "heading": "An immediate, low-cost experiment for any microbiology lab",
          "paragraphs": [
            "Building an Illumina-only reference genome, checking paired short reads for mutations (alongside a real mutation positive control), verifying exact guide matches that lack a valid PAM, and benchmarking against known methylated sites rules out every standard sequencing artifact. That leaves a fast three-step lab test — amplified DNA, a spacer knockout, and LC-MS/MS — on a standard catalog strain (F. columnare ATCC 49512)."
          ]
        }
      ],
      "evidence_paragraphs": [
        "In Anaerocolumna aminovalerica (Type I-C Cascade, TTC landing tag), we first built a fresh reference genome from paired Illumina short reads alone so Nanopore errors could never bias the reference. Scoring native MinION Nanopore reads against it showed five guided targets collapsing to 6.4% exact 10-letter reads (range 1%–22%) compared with 86% across 105 unguided TTC sites (Fisher odds ratio 0.044; site p = 2.1 × 10⁻⁴). A sixth candidate site carrying 6 guide mismatches (sp20) read normally at 88% (bringing the 6-site pool to 21.4%), and three exact guide matches lacking a valid PAM — including zero-mismatch site sp61 at 91% — read normally.",
        "Paired Illumina MiSeq reads ruled out sequence mutations across all 114 sites: the five disrupted guided sites had zero consensus SNPs and a maximum minor-allele frequency (MAF) of 0.020, squarely inside random background noise (≤ 0.028). Meanwhile, an unguided real mutation showed up clearly on both machines (Illumina MAF 0.31, Nanopore exact accuracy 18%).",
        "We then checked an unrelated CRISPR architecture in Flavobacterium columnare ATCC 49512 (Type II-C Cas9, NNNNNTAAA landing tag, ~508× GridION depth). All 5 of 5 close-match targets (at most 1 mismatch) dropped to 10%–23% exact 17-letter reads, giving a median site-to-flank accuracy ratio of 0.17 versus 1.02 across 180 unguided controls (p = 4.1 × 10⁻⁹) — approaching naturally methylated GGCC control sites (0.04). Exact matches with a shifted PAM (0.82) or 2 mismatches (1.09) read normally.",
        "Splitting A. aminovalerica reads by strand gave the sharpest physical proof: reads running along the + strand peaked in error 4 letters before the TTC PAM (49.5%), while reads running along the opposite − strand of the exact same DNA peaked 2 letters inside the PAM (34.6%) — a ~6-letter directional shift that matches a nanopore reading window passing over a physical mark from opposite ends. In F. columnare, error stayed flat at the canonical Cas9 cut site (5.7%, three letters upstream of the PAM) and surged inside the PAM (34%–36%, at positions 3–4 inside the PAM)."
      ],
      "figures": [
        {
          "is_explainer": true,
          "webp": "assets/cards/c98_card0_explainer.webp",
          "hires": "assets/cards_hires/c98_card0_explainer.png",
          "label": "Figure 1 · Overview",
          "title": "How the test works: marking DNA instead of cutting it and the 6-letter strand shift",
          "caption": "Visual overview of Conjecture #98: typical DNA-cutting CRISPR vs. non-cutting PAM-adjacent marking across two unrelated CRISPR systems (top), verified by paired Illumina mutation checks and the ~6-letter directional nanopore offset (bottom)."
        },
        {
          "webp": "assets/cards/c98_card1_two_systems.webp",
          "hires": "assets/cards_hires/c98_card1_two_systems.png",
          "label": "Figure 2",
          "title": "Two unrelated CRISPR systems show the exact same glitch where the guide lands",
          "caption": "Normalized nanopore accuracy (target ÷ flanking DNA; 1.0 = normal). Top: A. aminovalerica Type I-C Cascade (5 guided sites red near 0 vs. 105 unguided gray; 6-mismatch sp20 at 87.7% and exact no-PAM match at 91.2% stay normal). Bottom: F. columnare Type II-C Cas9 (5/5 targets drop, median 0.167 vs. 1.023, p = 4.1 × 10⁻⁹; shifted-PAM 0.824 and 2-mismatch 1.090 stay normal)."
        },
        {
          "webp": "assets/cards/c98_card2_illumina_kill_test.webp",
          "hires": "assets/cards_hires/c98_card2_illumina_kill_test.png",
          "label": "Figure 3",
          "title": "Illumina says the DNA is untouched; Nanopore disagrees",
          "caption": "Scatter plot of 114 A. aminovalerica sites comparing Illumina highest minor-allele frequency (x) against exact Nanopore 10-mer accuracy (y). All 5 disrupted guided sites sit inside Illumina's background-noise band (0 SNPs, max MAF 0.0196), while a real unguided SNP shows up on both machines (MAF 0.307, ONT 18.0%)."
        },
        {
          "webp": "assets/cards/c98_card3_strand_offset.webp",
          "hires": "assets/cards_hires/c98_card3_strand_offset.png",
          "label": "Figure 4",
          "title": "A typo can't move; this signal shifts ~6 letters when read backwards",
          "caption": "Per-position peak error around the TTC PAM in A. aminovalerica (+ strand 49.5% at −4 vs. − strand 34.6% at +2, ~6 bases apart), F. columnare Cas9 cut-site vs. PAM check (5.7% vs. 34.1–36.2%), and the three-step wet-lab closure experiment."
        }
      ],
      "metrics_table": {
        "caption": "Two-genus CRISPR modification replication across public Nanopore & paired Illumina runs",
        "headers": [
          "Organism & System",
          "Guided Target Signal",
          "Negative / Positive Controls",
          "Physical Signature"
        ],
        "rows": [
          [
            "A. aminovalerica (Type I-C Cascade)",
            "5 modified: 6.40% exact (all 6: 21.37%)",
            "105 unguided: 86.15% (OR 0.044) · sp61 no-PAM: 91.2%",
            "+ strand peak −4 (49.5%) vs. − strand +2 (34.6%)"
          ],
          [
            "A. aminovalerica paired MiSeq",
            "0 SNPs across guided sites (max MAF 0.0196)",
            "True SNP control: MAF 0.307, ONT 18.0%",
            "DNA sequence unchanged; disruption is physical"
          ],
          [
            "F. columnare (Type II-C Cas9, 508×)",
            "5/5 targets: 10.0–22.5% raw (ratio 0.167)",
            "180 unguided: 1.023 (p = 4.1 × 10⁻⁹) · GGCC: 0.036",
            "Cut site rel −3 flat (5.7%); PAM +3..+4 (34–36%)"
          ],
          [
            "F. columnare PAM / mismatch controls",
            "Shifted PAM (mm = 0): 0.824",
            "2-mismatch PAM site: 1.090",
            "Both read normally — exact PAM geometry required"
          ]
        ]
      },
      "methods_bullets": [
        "Anaerocolumna aminovalerica (Type I-C Cascade, SRA PRJNA1305322): de novo Illumina-only MEGAHIT assembly of paired MiSeq reads (SRR35295652, 206 contigs, 4.78 Mb) paired with MinION reads (SRR34988030) to remove nanopore reference bias.",
        "Flavobacterium columnare ATCC 49512 (Type II-C Cas9, GenBank NC_016510.2): full GridION dataset (SRR23653020, 1,572,207 reads, 508.3× prophage coverage), scored via raw exact 17-mer accuracy and flanking-normalized PAM/Flank accuracy ratios alongside 80 native methylated GGCC positive controls."
      ],
      "limitations": [
        "Native nanopore current distortion cannot tell a covalent base mark apart from a bulky DNA lesion or stuck repair intermediate — both disturb the pore in similar ways.",
        "In A. aminovalerica, the 6th candidate guided site (sp20, with 6 spacer mismatches) reads normally at 87.7%, bounding mismatch tolerance; both the 5-site (6.40%) and 6-site pooled (21.37%) numbers are reported.",
        "In F. columnare, one of the 5 modified targets plots at 0.556 on the normalized PAM/flank ratio axis because of a noisier flank, though all 5/5 raw exact 17-mer accuracies sit between 10.0% and 22.5%."
      ],
      "next_step": "Run a three-step closure test on native A. aminovalerica or F. columnare ATCC 49512 DNA: (1) sequence paired native vs. whole-genome-amplified (WGA, mark-erased) DNA on one Nanopore flow cell; (2) knock out or swap a guide spacer to confirm the signal disappears or moves; (3) run nucleoside digestion + LC-MS/MS to identify the exact chemical mark.",
      "aside_summary": [
        {
          "k": "Verdict",
          "v": "Confirmed (2 systems)"
        },
        {
          "k": "Architectures",
          "v": "Type I-C Cascade · Type II-C Cas9"
        },
        {
          "k": "Illumina Check",
          "v": "0 SNPs (max MAF 0.0196)"
        },
        {
          "k": "Open Chemistry",
          "v": "Base mark vs. bulky lesion"
        }
      ],
      "checklist": [
        "1. Amplified (WGA) vs. native DNA on 1 flow cell",
        "2. CRISPR spacer knockout or swap",
        "3. Nucleoside LC-MS/MS to name chemistry"
      ],
      "technical_notes": [
        {
          "heading": "Why Normalized PAM/Flank Ratios Matter in F. columnare",
          "body": "Comparing each 17-mer PAM window against its immediate flanking DNA removes local sequence-context basecaller noise and prevents ultra-deep loci (~500×) from skewing pooled averages across sites."
        },
        {
          "heading": "Open Community Blueprint for F. columnare ATCC 49512",
          "body": "Because F. columnare ATCC 49512 is a standard culture-collection strain with a finished GenBank genome (NC_016510.2), any lab holding genomic DNA can run the native-vs-WGA Nanopore kill-test on a single flow cell (~100× depth across the 5 target loci). Full accuracy recovery in WGA (~10–22% → >85% exact k-mer reads) would immediately separate a physical DNA mark from any sequence-context artifact."
        }
      ],
      "bibtex": "@misc{hussey2026_c98,\n  author       = {Daniel Hussey},\n  title        = {Two Unrelated CRISPR Systems Leave the Same Strand-Shifted Glitch Where They Lock Onto DNA (Conjecture \\#98)},\n  year         = {2026},\n  month        = {dec},\n  howpublished = {Conjecture Audit Open Technical Brief},\n  url          = {https://danhussey.github.io/conjecture-audit/#98}\n}",
      "thread": {
        "optionA": {
          "chars": "272 / 280",
          "image": "assets/cards/c98_card1_two_systems.webp",
          "text": "Two unrelated CRISPR systems (Type I-C Cascade, Type II-C Cas9). Same pattern in public data: nanopore reads break down at the guide landing tag (PAM).\n\nWhere checked, Illumina shows no mutation.\n\nSomething sits on the DNA; what, exactly, is open.\n\nhttps://danhussey.github.io/conjecture-audit/#98"
        },
        "optionB": [
          {
            "label": "Post 1",
            "chars": "273 / 280",
            "image": "assets/cards/c98_card1_two_systems.webp",
            "text": "CRISPR is usually sold as scissors.\n\nIn public data from two unrelated bacteria it seems to do something quieter: nanopore reads break down at the PAM of guide targets, while Illumina (where I could check) shows the sequence unchanged.\n\nTwo unrelated systems. Same pattern."
          },
          {
            "label": "Post 2",
            "chars": "272 / 280",
            "image": "assets/cards/c98_card2_illumina_kill_test.webp",
            "text": "Boring explanation first: a mutation.\n\nA. aminovalerica (Type I-C): 5 guided sites drop to 6.4% exact nanopore reads vs 86% at 105 unguided sites. All 6 pooled: 21.4%. The 6th (sp20) reads normally at 87.7%.\n\nIllumina: 0 SNPs. A real SNP control shows up on both machines."
          },
          {
            "label": "Post 3",
            "chars": "248 / 280",
            "image": null,
            "text": "Then an unrelated system: F. columnare's Type II-C Cas9, ~508x deep.\n\nAll 5 close-match targets drop to 10–22.5% exact reads (median ratio 0.167 vs 1.023 at 180 unguided sites).\n\nThe error isn't at the cut site (5.7%). It's inside the PAM (34–36%)."
          },
          {
            "label": "Post 4",
            "chars": "279 / 280",
            "image": "assets/cards/c98_card3_strand_offset.webp",
            "text": "The part I find most convincing is the offset.\n\nRead the + strand and error peaks 4 nt before the PAM. Read the – strand and it peaks inside it, ~6 nt away.\n\nLike a tape head that senses a stretch of tape: a physical mark registers offset, and flips with direction. A typo can't."
          },
          {
            "label": "Post 5",
            "chars": "260 / 280",
            "image": null,
            "text": "What I don't know yet: the chemistry. A chemical base mark and a bulky lesion or repair intermediate would look alike here.\n\nThe test: amplified vs native DNA on one flow cell, a spacer knockout, then LC-MS/MS.\n\nFull brief & accessions: https://danhussey.github.io/conjecture-audit/#98"
          }
        ]
      }
    }
  ]
};
