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
    "Google Colab": "Google Colaboratory — a free, browser-based cloud notebook environment where anyone can re-run all audit code and statistical checks in one click without installing local software.",
    "Colab": "Google Colaboratory — a free, browser-based cloud notebook environment where anyone can re-run all audit code and statistical checks in one click without installing local software.",
    "GitHub Action": "An automated cloud verification job running on GitHub's servers on a schedule or after every code commit to check statistical reproduction and track public catalog updates.",
    "assay": "A targeted laboratory test or chemical measurement procedure designed to detect or quantify a specific biological property, protein fold, or DNA base modification.",
    "MRI phase": "The timing angle of the radio signal returned by spinning water protons in an MRI scan; unlike standard image brightness, phase shifts in direct proportion to tiny local magnetic-field changes.",
    "complex magnetic resonance signal": "The full two-channel radio wave (signal brightness plus magnetic timing angle) recorded by an MRI scanner before standard clinical reconstruction discards the phase angle and keeps only brightness.",
    "complex MRI phase": "The full two-channel radio wave (signal brightness plus magnetic timing angle) recorded by an MRI scanner before standard clinical reconstruction discards the phase angle and keeps only brightness.",
    "complex phase": "The full two-channel radio wave (signal brightness plus magnetic timing angle) recorded by an MRI scanner before standard clinical reconstruction discards the phase angle and keeps only brightness.",
    "image magnitude": "The standard brightness channel of an MRI scan, measuring the strength of the radio signal returned by tissue water rather than its magnetic-field timing angle (phase).",
    "transverse proton magnetization": "The synchronized radio signal broadcast by water protons tipped sideways by an MRI pulse; its strength forms image brightness while its rotation angle forms MRI phase.",
    "radiofrequency excitation": "The brief, tuned radio-wave pulse transmitted by an MRI coil to tip spinning water protons sideways so they broadcast a measurable radio echo back to the scanner.",
    "BOLD": "Blood-oxygen-level-dependent contrast — the standard brain-imaging signal, tracking slow blood-flow and oxygen changes arriving several seconds after neurons fire rather than measuring electrical brain activity directly.",
    "blood-oxygen-level-dependent": "Blood-oxygen-level-dependent contrast — the standard brain-imaging signal, tracking slow blood-flow and oxygen changes arriving several seconds after neurons fire rather than measuring electrical brain activity directly.",
    "fMRI": "Functional magnetic resonance imaging — a non-invasive brain-scanning method that maps neural activity over time, typically by tracking delayed blood-oxygen changes across thousands of 3D tissue blocks.",
    "functional MRI": "Functional magnetic resonance imaging — a non-invasive brain-scanning method that maps neural activity over time, typically by tracking delayed blood-oxygen changes across thousands of 3D tissue blocks.",
    "EEG": "Electroencephalography — scalp sensors that record real-time electrical voltage waves produced by millions of synchronized cortical neurons firing together, providing millisecond timing precision.",
    "EEG–fMRI": "Simultaneous electroencephalography and functional MRI — recording fast electrical brain waves from scalp sensors inside an active MRI scanner to align millisecond neural rhythms with whole-brain MRI signals.",
    "NREM": "Non-rapid-eye-movement sleep — the deep, dreamless stages of sleep marked by large, slow electrical waves sweeping across the brain cortex alongside synchronized breathing and fluid pulses.",
    "non-rapid-eye-movement": "Non-rapid-eye-movement sleep — the deep, dreamless stages of sleep marked by large, slow electrical waves sweeping across the brain cortex alongside synchronized breathing and fluid pulses.",
    "slow wave": "Large, rhythmic electrical brain waves (0.3–2.5 cycles per second) during deep NREM sleep in which millions of cortical neurons alternate together between active firing and quiet rest.",
    "slow-wave": "Large, rhythmic electrical brain waves (0.3–2.5 cycles per second) during deep NREM sleep in which millions of cortical neurons alternate together between active firing and quiet rest.",
    "slow oscillation": "Large, rhythmic electrical brain waves (0.3–2.5 cycles per second) during deep NREM sleep in which millions of cortical neurons alternate together between active firing and quiet rest.",
    "alpha-rhythm": "The classic 8–12 cycle-per-second electrical brain rhythm recorded over visual cortex when an awake person rests quietly with eyes closed.",
    "hemodynamic": "The delayed surge of fresh oxygenated blood that rushes into an active brain region several seconds after neurons fire, creating the standard BOLD fMRI signal.",
    "hemodynamic response": "The delayed surge of fresh oxygenated blood that rushes into an active brain region several seconds after neurons fire, creating the standard BOLD fMRI signal.",
    "cerebrospinal fluid": "Cerebrospinal fluid — the clear, watery cushion filling the brain's inner cavities and surrounding spaces; it contains zero neurons, making it a decisive negative control for neural signals.",
    "CSF": "Cerebrospinal fluid — the clear, watery cushion filling the brain's inner cavities and surrounding spaces; it contains zero neurons, making it a decisive negative control for neural signals.",
    "ventricle": "Fluid-filled cavities deep inside the center of the brain that hold clear, neuron-free cerebrospinal fluid; any MRI signal stronger here than in grey matter cannot come from local neurons.",
    "ventricular": "Fluid-filled cavities deep inside the center of the brain that hold clear, neuron-free cerebrospinal fluid; any MRI signal stronger here than in grey matter cannot come from local neurons.",
    "fourth-ventricle": "Fluid-filled cavities deep inside the center of the brain that hold clear, neuron-free cerebrospinal fluid; any MRI signal stronger here than in grey matter cannot come from local neurons.",
    "lateral-ventricle": "Fluid-filled cavities deep inside the center of the brain that hold clear, neuron-free cerebrospinal fluid; any MRI signal stronger here than in grey matter cannot come from local neurons.",
    "subarachnoid": "The thin fluid-filled space cushioning the outer surface of the brain beneath the skull, filled with clear cerebrospinal fluid and major surface blood vessels.",
    "cortical grey matter": "The outer folded layer of the brain packed with neuronal cell bodies and synapses where electrical brain waves originate, distinct from deeper wiring cables or fluid cavities.",
    "grey matter": "The outer folded layer of the brain packed with neuronal cell bodies and synapses where electrical brain waves originate, distinct from deeper wiring cables or fluid cavities.",
    "white matter": "Deep brain tissue composed mainly of insulated nerve-fiber cables connecting distant brain regions, containing far fewer electrical synapse sources than outer cortical grey matter.",
    "occipital": "The visual-processing region at the back of the outer brain cortex that responds reliably whenever a person sees flashes or patterns during a visual task.",
    "sulcal": "Relating to the deep grooves (sulci) of the folded outer brain cortex, where facing walls run in opposite directions and can partially cancel opposing magnetic fields.",
    "sulcal-wall": "Relating to the deep grooves (sulci) of the folded outer brain cortex, where facing walls run in opposite directions and can partially cancel opposing magnetic fields.",
    "pyramidal neuron": "The tall, parallel-aligned principal nerve cells of the outer brain cortex whose synchronized electrical currents generate the voltage waves measured by scalp EEG.",
    "postsynaptic": "Relating to the microscopic junctions (synapses) where neurons pass signals to one another, driving the small electrical currents across receiving cells that produce brain waves.",
    "synaptic": "Relating to the microscopic junctions (synapses) where neurons pass signals to one another, driving the small electrical currents across receiving cells that produce brain waves.",
    "neuronal current": "The real-time microscopic electrical currents flowing across active nerve cells as they pass signals, generating scalp EEG voltage waves and ultra-faint sub-nanotesla magnetic fields.",
    "neuronal-current MRI": "A hypothesized MRI approach aiming to detect the ultra-faint, instantaneous magnetic fields produced directly by electrical currents in firing neurons rather than delayed blood flow.",
    "neuronal-current": "A hypothesized MRI approach aiming to detect the ultra-faint, instantaneous magnetic fields produced directly by electrical currents in firing neurons rather than delayed blood flow.",
    "neuron-free": "Anatomical compartments (such as ventricular cerebrospinal fluid or outside-head air) that contain zero nerve cells and therefore cannot generate genuine local neuronal currents.",
    "dipole": "A small directional current source with opposite positive and negative ends — the standard physics model for aligned electrical currents flowing along cortical neurons.",
    "Biot–Savart": "The classical physics law of electromagnetism that calculates the exact strength and direction of the magnetic field created by an electrical current at any nearby point.",
    "GE-EPI": "Gradient-echo echo-planar imaging — a rapid MRI snapshot sequence that captures the whole brain in seconds and is highly sensitive to tiny local magnetic-field shifts, whether neural or physiological.",
    "gradient-echo echo-planar imaging": "Gradient-echo echo-planar imaging — a rapid MRI snapshot sequence that captures the whole brain in seconds and is highly sensitive to tiny local magnetic-field shifts, whether neural or physiological.",
    "gradient-echo": "An MRI pulse technique using magnetic-field ramps without a midway refocusing pulse, keeping full sensitivity to local magnetic-field shifts from blood oxygen, breathing, or fluid motion.",
    "spin-echo": "An MRI pulse technique that adds a midway radio pulse to cancel out steady background magnetic-field drift, isolating faster or microscopic magnetic fluctuations.",
    "echo-planar imaging": "An ultra-fast MRI readout method that captures a complete 2D brain slice in tens of milliseconds, enabling whole-brain 3D movies every one to three seconds.",
    "echo time": "Echo time — the wait in milliseconds between tipping water protons with a radio pulse and reading back their MRI signal; true magnetic-field shifts grow linearly with longer wait times.",
    "echo-time": "Echo time — the wait in milliseconds between tipping water protons with a radio pulse and reading back their MRI signal; true magnetic-field shifts grow linearly with longer wait times.",
    "TE": "Echo time — the wait in milliseconds between tipping water protons with a radio pulse and reading back their MRI signal; true magnetic-field shifts grow linearly with longer wait times.",
    "echo-time-independent": "Staying at a flat, constant phase offset regardless of how long the scanner waits before readout (TE3/TE1 ≈ 1.0×) — the physical signature of fresh fluid inflow rather than a magnetic-field shift.",
    "echo-time-linear": "Growing along a straight line in direct proportion to echo wait time (TE) — the physical signature of a genuine magnetic-field change, whether caused by breathing drift or electric currents.",
    "TE3/TE1": "The ratio of the MRI phase shift at the third echo time (54.26 ms) to the first (14.00 ms); genuine magnetic-field shifts scale by ~3.88× whereas fresh fluid inflow stays near 1.00×.",
    "single-echo": "An MRI scan reading the signal at only one wait time (echo time) per pulse, which cannot by itself separate fresh fluid inflow from true magnetic-field changes.",
    "three-echo": "An MRI scan reading the signal at multiple wait times (echo times) after each radio pulse, separating true magnetic-field shifts (which grow linearly with time) from fluid-inflow offsets.",
    "multi-echo": "An MRI scan reading the signal at multiple wait times (echo times) after each radio pulse, separating true magnetic-field shifts (which grow linearly with time) from fluid-inflow offsets.",
    "3-echo": "An MRI scan reading the signal at multiple wait times (echo times) after each radio pulse, separating true magnetic-field shifts (which grow linearly with time) from fluid-inflow offsets.",
    "repetition time": "Repetition time — the sampling interval in seconds between consecutive full 3D brain snapshots in an MRI movie (for example, one brain volume every 3.0 seconds).",
    "TR": "Repetition time — the sampling interval in seconds between consecutive full 3D brain snapshots in an MRI movie (for example, one brain volume every 3.0 seconds).",
    "Larmor": "Larmor precession — the physics rule that water protons spin faster in a stronger magnetic field, causing any local magnetic-field shift to accumulate MRI phase linearly over the echo time.",
    "Larmor precession": "Larmor precession — the physics rule that water protons spin faster in a stronger magnetic field, causing any local magnetic-field shift to accumulate MRI phase linearly over the echo time.",
    "Δφ = γ ΔB TE": "The Larmor MRI phase equation: phase shift (Δφ) equals proton spin sensitivity (γ) times magnetic-field change (ΔB) times echo wait time (TE), proving magnetic shifts scale linearly with TE.",
    "Δφ(TE) = φ₀ + Δω·TE": "Straight-line regression of multi-echo MRI phase across echo times (TE): the zero-time intercept (φ₀) captures fixed fluid-inflow offsets, while the slope (Δω) isolates true magnetic-field shifts.",
    "precession": "The gyroscope-like wobble of spinning water protons around an MRI scanner's main magnetic field at a frequency directly proportional to local magnetic-field strength.",
    "B₀": "The MRI scanner's main constant magnetic field (such as 3 tesla); chest movement during breathing and shifting blood volume slightly warp this field across the head.",
    "static magnetic field": "The MRI scanner's main constant magnetic field (such as 3 tesla); chest movement during breathing and shifting blood volume slightly warp this field across the head.",
    "3 T": "Three tesla — the standard main magnet strength of modern hospital and research human MRI scanners, roughly 60,000 times stronger than Earth's natural magnetic field.",
    "7 T": "Research MRI magnets operating at 7 tesla (7 T) or higher — more than twice the field strength of standard 3 T clinical scanners, boosting signal sensitivity alongside physiological field drift.",
    "7 T+": "Research MRI magnets operating at 7 tesla (7 T) or higher — more than twice the field strength of standard 3 T clinical scanners, boosting signal sensitivity alongside physiological field drift.",
    "ultra-high-field": "Research MRI magnets operating at 7 tesla (7 T) or higher — more than twice the field strength of standard 3 T clinical scanners, boosting signal sensitivity alongside physiological field drift.",
    "tesla": "The standard physics unit of magnetic-field strength; a hospital 3 T MRI scanner operates at 3 tesla, roughly 60,000 times stronger than Earth's magnetic field.",
    "sub-nanotesla": "Smaller than one-billionth of a tesla — the extraordinarily faint magnetic-field scale generated by synchronized brain currents, roughly ten billion times weaker than a 3 T MRI magnet.",
    "MAGNETOM": "Siemens Healthineers' clinical and research human MRI scanner line (such as the 3 T MAGNETOM Cima.X Fit used for the awake three-echo cohort).",
    "magnetic susceptibility": "How strongly a material (such as lung air, deoxygenated blood, or brain water) slightly magnetizes inside an MRI scanner and warps the surrounding magnetic field.",
    "susceptibility": "How strongly a material (such as lung air, deoxygenated blood, or brain water) slightly magnetizes inside an MRI scanner and warps the surrounding magnetic field.",
    "deoxyhemoglobin": "Oxygen-depleted red-blood-cell protein; unlike oxygen-rich blood, it is slightly magnetic, so blood-oxygen changes warp the local MRI field and drive the BOLD signal.",
    "time-of-flight": "An MRI effect where fresh fluid flowing into an imaging slice shifts the signal by a fixed offset that stays constant rather than growing across longer echo times.",
    "inflow": "An MRI effect where fresh fluid flowing into an imaging slice shifts the signal by a fixed offset that stays constant rather than growing across longer echo times.",
    "framewise displacement": "Framewise displacement — a head-motion summary metric measuring how many millimeters a participant's head shifted or tilted between two consecutive 3D MRI snapshots.",
    "framewise-displacement": "Framewise displacement — a head-motion summary metric measuring how many millimeters a participant's head shifted or tilted between two consecutive 3D MRI snapshots.",
    "FD": "Framewise displacement — a head-motion summary metric measuring how many millimeters a participant's head shifted or tilted between two consecutive 3D MRI snapshots.",
    "scrubbing": "Excluding or censoring individual MRI snapshots corrupted by sudden head movement or deep breathing excursions so motion artifacts do not masquerade as brain activity.",
    "Hilbert envelope": "A signal-processing curve that tracks the smooth instantaneous wave height (amplitude) of an oscillating electrical rhythm such as 0.3–2.5 Hz sleep slow waves over time.",
    "Hilbert amplitude-envelope": "A signal-processing curve that tracks the smooth instantaneous wave height (amplitude) of an oscillating electrical rhythm such as 0.3–2.5 Hz sleep slow waves over time.",
    "bandpass-filtered": "Filtered to retain only oscillations within a target frequency band (such as 0.3–2.5 Hz sleep slow waves) while stripping out slower baseline drift and faster noise.",
    "regressor": "An explanatory time-series curve (such as sleep slow-wave height or head motion) fit statistically against MRI scan data to measure how strongly brain or fluid phase tracks that signal.",
    "event-locked": "Averaged within a fixed post-stimulus time window anchored to each visual flash across hundreds of trials so unrelated background drift averages down.",
    "cued-breathing": "A calibration scan where participants inhale and exhale on timed cues, mapping exactly how chest-wall breathing motion warps the background magnetic field across each person's head.",
    "zero-lag": "Instantaneous (0-second delay) alignment between two time series — expected for direct electromagnetic neural currents, unlike blood-flow or fluid waves arriving several seconds later.",
    "cross-correlation": "Measuring how strongly two time series track each other across a sliding window of time delays (lags) to test whether one signal is instantaneous or delayed.",
    "visual oddball": "A standard brain-imaging attention task where participants view repetitive visual flashes interrupted by occasional unexpected 'oddball' targets that trigger a time-locked brain response.",
    "oddball": "A standard brain-imaging attention task where participants view repetitive visual flashes interrupted by occasional unexpected 'oddball' targets that trigger a time-locked brain response.",
    "autonomic": "Controlled by the involuntary nervous system — automatic changes in heart rate, blood-vessel tone, and breathing depth that pulse in lockstep with deep-sleep brain waves.",
    "mrad": "Milliradian — one-thousandth of a radian (about 0.057 degrees), the fine angular unit used to measure subtle shifts in MRI signal phase.",
    "milliradian": "Milliradian — one-thousandth of a radian (about 0.057 degrees), the fine angular unit used to measure subtle shifts in MRI signal phase.",
    "voxel": "A 3D pixel — one small cubic block of volume (typically a few millimeters wide) inside an MRI scan, whether located in brain tissue, fluid, or outside air.",
    "voxelwise": "Computed separately inside every individual 3D pixel (voxel) of an MRI scan before averaging results across anatomical tissue compartments.",
    "bipolar": "Alternating the magnetic-field readout ramp between positive and negative polarity on successive pulses so scanner hardware drift cancels out while true magnetic shifts remain.",
    "readout gradient": "The calibrated magnetic-field ramp switched on while an MRI scanner listens to the radio echo, encoding spatial position across the image into signal frequency.",
    "readout-gradient": "The calibrated magnetic-field ramp switched on while an MRI scanner listens to the radio echo, encoding spatial position across the image into signal frequency.",
    "phase-encoding": "Stepping a brief magnetic-field ramp between MRI pulses to encode spatial position along the second image axis; reversing its direction flips geometric image warping.",
    "respiratory bellows": "A stretch sensor strapped around a participant's chest or abdomen inside the MRI scanner to record breathing motion and regress out breath-locked magnetic-field drift.",
    "respiratory belt": "A stretch sensor strapped around a participant's chest or abdomen inside the MRI scanner to record breathing motion and regress out breath-locked magnetic-field drift.",
    "end-tidal CO₂": "Carbon dioxide concentration measured at the end of each exhaled breath; slight CO₂ rises strongly dilate brain blood vessels and shift MRI signals across the entire head.",
    "DIANA": "Direct imaging of neuronal activity — a prominent 2022 fast-MRI method claimed to detect millisecond neural spikes directly, which independent groups subsequently failed to replicate due to artifacts.",
    "direct imaging of neuronal activity": "Direct imaging of neuronal activity — a prominent 2022 fast-MRI method claimed to detect millisecond neural spikes directly, which independent groups subsequently failed to replicate due to artifacts.",
    "NMR": "Nuclear magnetic resonance — the core physics behind MRI; external NMR sensors placed around a participant's head measure real-time magnetic-field drift independently of brain tissue.",
    "nuclear magnetic resonance": "Nuclear magnetic resonance — the core physics behind MRI; external NMR sensors placed around a participant's head measure real-time magnetic-field drift independently of brain tissue.",
    "field probe": "Miniature external NMR magnetic sensors mounted around the head inside an MRI scanner to measure and subtract real-time breathing and hardware magnetic-field drift.",
    "field-probe-stabilized": "Miniature external NMR magnetic sensors mounted around the head inside an MRI scanner to measure and subtract real-time breathing and hardware magnetic-field drift.",
    "wire-phantom": "A non-living MRI calibration dummy — typically a saline container holding thin wires carrying known micro-currents — used to verify the smallest magnetic field a scanner can detect.",
    "in vivo": "Measured inside a living organism (such as an awake or sleeping human participant), in contrast to isolated tissue preparations or computer simulations.",
    "intracranial": "Inside the skull cavity — encompassing cortical grey matter, deep white matter, blood vessels, and cerebrospinal fluid spaces.",
    "extracranial": "Outside the skull — such as background air surrounding the participant's head, where brain currents cannot exist and any MRI shift indicates scanner or room-field drift.",
    "outside-head": "Outside the skull — such as background air surrounding the participant's head, where brain currents cannot exist and any MRI shift indicates scanner or room-field drift.",
    "electrophysiology": "Direct measurement of electrical voltages or currents produced by neurons using scalp electrodes (EEG) or implanted micro-probes, providing ground-truth millisecond neural timing.",
    "OpenNeuro": "A public, open-access repository of raw human brain-imaging datasets (MRI, fMRI, and EEG) that anyone can download to independently test neuroimaging claims.",
    "protein language model": "An AI model trained on millions of natural protein sequences (like a large language model for biology) to score how natural or evolutionarily plausible an amino-acid sequence looks.",
    "ESM-2": "Meta AI's 650-million-parameter protein language model trained on natural proteins; it scores evolutionary sequence plausibility and internal residue-to-residue attention directly from a single sequence.",
    "ESMFold": "A fast AI protein-structure predictor built atop ESM-2 that folds a single amino-acid sequence directly into 3D atomic coordinates without searching evolutionary sequence databases.",
    "Boltz-2": "An open-source generative AI model (comparable to AlphaFold 3) that predicts 3D atomic structures and confidence scores for single proteins or multi-chain protein complexes.",
    "Boltz-2.2.1": "An open-source generative AI model (comparable to AlphaFold 3) that predicts 3D atomic structures and confidence scores for single proteins or multi-chain protein complexes.",
    "Chai-1": "A frontier generative AI model that predicts 3D atomic structures and docking confidence scores for proteins and multi-chain complexes directly from amino-acid sequences.",
    "chai_lab": "The official open-source Python software package implementing the Chai-1 generative AI protein and multi-chain molecular structure predictor from sequence.",
    "scores.npz": "The compressed NumPy numeric output archive written by Chai-1 storing global fold and chain-interface confidence scores (pTM and ipTM) for each predicted 3D model.",
    "use_esm_embeddings=True": "A Chai-1 configuration setting that feeds rich sequence features from Meta's ESM protein language model into 3D structure prediction when running without evolutionary sequence alignments.",
    "two-chain co-folding": "Predicting the joint 3D structure of two separate protein chains together in one AI run to test whether and how cleanly they dock against each other.",
    "co-folding": "Predicting the joint 3D structure of two separate protein chains together in one AI run to test whether and how cleanly they dock against each other.",
    "two-chain": "Modeled as two separate, untethered protein chains docking in 3D space rather than linked end-to-end into a single continuous polypeptide strand.",
    "single-chain monomer": "A single standalone protein chain folded on its own, as opposed to a multi-chain complex formed by two separate protein chains docking together.",
    "monomer": "A single standalone protein chain folded on its own, as opposed to a multi-chain complex formed by two separate protein chains docking together.",
    "single-chain": "Modeled as one continuous amino-acid chain (for example, two repeat arms connected by a flexible linker) folded together as a single molecule.",
    "diffusion model": "A generative AI architecture that predicts 3D molecular structures by starting from random atomic noise and iteratively refining coordinates into a folded protein geometry across stochastic runs.",
    "diffusion": "A generative AI architecture that predicts 3D molecular structures by starting from random atomic noise and iteratively refining coordinates into a folded protein geometry across stochastic runs.",
    "diffusion run": "A generative AI architecture that predicts 3D molecular structures by starting from random atomic noise and iteratively refining coordinates into a folded protein geometry across stochastic runs.",
    "MSA-free": "Running a protein structure predictor from the single input amino-acid sequence alone, without supplying a table of related evolutionary sequences from biological databases.",
    "multiple-sequence-alignment-free": "Running a protein structure predictor from the single input amino-acid sequence alone, without supplying a table of related evolutionary sequences from biological databases.",
    "multiple sequence alignment": "A stacked table aligning hundreds of evolutionarily related protein sequences across species so co-evolving positions reveal which amino acids touch in 3D space.",
    "tandem repeat": "A protein built from back-to-back copies of a short recurring amino-acid pattern, which naturally tends to fold into regular stacked coils or flat sheets.",
    "tandem-repeat": "A protein built from back-to-back copies of a short recurring amino-acid pattern, which naturally tends to fold into regular stacked coils or flat sheets.",
    "primary sequence": "The raw linear one-dimensional string of amino-acid letters making up a protein chain, prior to any local coiling or 3D folding.",
    "primary-sequence": "The raw linear one-dimensional string of amino-acid letters making up a protein chain, prior to any local coiling or 3D folding.",
    "sequence periodicity": "A regular repeating rhythm along a protein's raw 1D amino-acid letter string (such as oily residues every second step) that AI models easily spot without cross-strand pairing.",
    "primary-sequence periodicity": "A regular repeating rhythm along a protein's raw 1D amino-acid letter string (such as oily residues every second step) that AI models easily spot without cross-strand pairing.",
    "complementarity": "Specific lock-and-key matching between facing building blocks across two strands — like A pairing with T in DNA, or a proposed one-to-one amino-acid code across protein strands.",
    "residue-pairing": "A hypothesized one-to-one lock-and-key pairing rule between facing amino acids across adjacent protein strands, analogous to A–T and G–C base pairing in DNA.",
    "strand-pairing": "A hypothesized one-to-one lock-and-key pairing rule between facing amino acids across adjacent protein strands, analogous to A–T and G–C base pairing in DNA.",
    "residue-by-residue": "A hypothesized one-to-one lock-and-key pairing rule between facing amino acids across adjacent protein strands, analogous to A–T and G–C base pairing in DNA.",
    "compensatory double-mutation": "A decisive pairing control: mutating one strand breaks a proposed lock-and-key pair, and making the matching swap on the opposing strand restores pairing while keeping total amino-acid counts identical.",
    "compensatory double mutant": "A decisive pairing control: mutating one strand breaks a proposed lock-and-key pair, and making the matching swap on the opposing strand restores pairing while keeping total amino-acid counts identical.",
    "double-mutant": "A decisive pairing control: mutating one strand breaks a proposed lock-and-key pair, and making the matching swap on the opposing strand restores pairing while keeping total amino-acid counts identical.",
    "double-mutation": "A decisive pairing control: mutating one strand breaks a proposed lock-and-key pair, and making the matching swap on the opposing strand restores pairing while keeping total amino-acid counts identical.",
    "single-mutation": "Mutating amino acids on only one protein strand while leaving the facing strand unchanged, deliberately breaking a proposed cross-strand pairing rule at fixed sequence length.",
    "composition-matched": "Control sequences engineered to have the exact same length and exact same count of each amino-acid type, ruling out biases from overall chemical makeup.",
    "amino acid": "One of the 20 standard chemical building blocks strung together like beads on a chain to build a protein, each carrying a distinct size, charge, or water affinity.",
    "amino-acid": "One of the 20 standard chemical building blocks strung together like beads on a chain to build a protein, each carrying a distinct size, charge, or water affinity.",
    "residue": "A single amino-acid building block at a specific numbered position along a protein chain once linked into the continuous protein backbone.",
    "per-residue": "Evaluated separately at each individual amino-acid position along a protein chain rather than averaged into a single whole-protein summary score.",
    "peptide": "A short chain of amino acids (typically tens of building blocks long) that can be chemically synthesized in the lab to test physical folding and binding directly.",
    "polypeptide": "A continuous chain of amino acids chemically linked end-to-end — forming either a complete single-chain protein or one strand of a multi-chain complex.",
    "linker": "A short flexible connecting stretch of amino acids (or nucleotides) joining two adjacent segments or bridging between conserved recognition bases.",
    "inter-strand": "Spanning across two adjacent facing protein strands (such as cross-strand beta-sheet hydrogen bonds or facing amino-acid pairs), rather than within a single strand.",
    "inter-chain": "Measured across the physical docking interface between two separate, untethered protein chains co-folded together in 3D space, rather than within a single chain.",
    "inter-arm": "Measured between the two facing repeat arms of a folded hairpin-like protein construct to test whether the arms lock together cleanly.",
    "pLDDT": "Predicted local distance difference test — an AI folding score (0–1 or 0–100) estimating local confidence in how accurately each individual amino acid is placed relative to immediate neighbors.",
    "per-residue confidence": "Predicted local distance difference test — an AI folding score (0–1 or 0–100) estimating local confidence in how accurately each individual amino acid is placed relative to immediate neighbors.",
    "ipTM": "Interface predicted template modeling score — an AI confidence metric (0 to 1) measuring how accurately two separate protein chains dock together across their shared binding surface.",
    "interface confidence": "Interface predicted template modeling score — an AI confidence metric (0 to 1) measuring how accurately two separate protein chains dock together across their shared binding surface.",
    "pTM": "Predicted template modeling score — a global AI folding confidence metric (0 to 1) estimating whether the overall 3D shape of a predicted protein structure is accurate.",
    "predicted template modeling score": "Predicted template modeling score — a global AI folding confidence metric (0 to 1) estimating whether the overall 3D shape of a predicted protein structure is accurate.",
    "PAE": "Predicted aligned error — the AI model's expected 3D distance uncertainty (in ångströms) at position B when aligned on position A; lower cross-strand values indicate tighter pairing confidence.",
    "predicted aligned error": "Predicted aligned error — the AI model's expected 3D distance uncertainty (in ångströms) at position B when aligned on position A; lower cross-strand values indicate tighter pairing confidence.",
    "pseudo-log-likelihood": "A protein language model's overall sequence 'naturalness' score, computed by hiding one amino acid at a time and summing how confidently the model predicts each original letter.",
    "nats/aa": "Natural-log probability units per amino acid — the information-theory scale measuring how much more plausible a protein language model rates one sequence than another.",
    "nats per residue": "Natural-log probability units per amino acid — the information-theory scale measuring how much more plausible a protein language model rates one sequence than another.",
    "anti-diagonal": "The cross-diagonal stripe in a 2D residue-by-residue contact matrix that appears when two protein arms fold back head-to-tail (antiparallel) against each other.",
    "contact head": "Specialized internal lookup layers inside a protein language model trained to highlight pairs of sequence positions expected to touch each other in 3D space.",
    "contact attention": "Specialized internal lookup layers inside a protein language model trained to highlight pairs of sequence positions expected to touch each other in 3D space.",
    "attention": "The internal weighting matrix inside transformer AI models showing how strongly each sequence position consults every other position when making predictions.",
    "antiparallel": "Two protein or DNA strands running side-by-side in opposite head-to-tail directions, like a two-way street or a folded hairpin.",
    "parallel": "Two protein strands running side-by-side in the same head-to-tail direction — used here as a wrong-way decoy when testing an antiparallel strand-pairing hypothesis.",
    "parallel-orientation": "Two protein strands running side-by-side in the same head-to-tail direction — used here as a wrong-way decoy when testing an antiparallel strand-pairing hypothesis.",
    "decoy": "An intentionally mismatched or wrong-orientation control sequence designed to test whether an AI model separates proposed biological pairs from plausible impostors.",
    "avoided-pair": "A negative-control decoy construct engineered specifically with facing amino-acid combinations predicted by the pairing hypothesis to clash or be disfavored.",
    "register": "The exact tooth-by-tooth alignment offset between two adjacent protein strands, determining which residue on strand A directly faces which partner on strand B.",
    "in-register": "The exact tooth-by-tooth alignment offset between two adjacent protein strands, determining which residue on strand A directly faces which partner on strand B.",
    "residue-register": "The exact tooth-by-tooth alignment offset between two adjacent protein strands, determining which residue on strand A directly faces which partner on strand B.",
    "β-sheet": "Beta-sheet — a classic flat, pleated 3D protein architecture where extended protein strands lie side-by-side stitched together by backbone hydrogen bonds.",
    "β-sheets": "Beta-sheet — a classic flat, pleated 3D protein architecture where extended protein strands lie side-by-side stitched together by backbone hydrogen bonds.",
    "β-solenoid": "A regular coil-like 3D protein fold formed by repeating sequence blocks wrapping into stacked rungs of short flat beta-strands around a stable core.",
    "solenoid": "A regular coil-like 3D protein fold formed by repeating sequence blocks wrapping into stacked rungs of short flat beta-strands around a stable core.",
    "α-helical": "Alpha-helix — a spiral corkscrew protein shape where a single chain hydrogen-bonds locally to itself every four steps rather than pairing across an adjacent beta-strand.",
    "α-Helical": "Alpha-helix — a spiral corkscrew protein shape where a single chain hydrogen-bonds locally to itself every four steps rather than pairing across an adjacent beta-strand.",
    "α-helices": "Alpha-helix — a spiral corkscrew protein shape where a single chain hydrogen-bonds locally to itself every four steps rather than pairing across an adjacent beta-strand.",
    "secondary-structure": "The local 3D geometry of a short protein segment — typically spiral alpha-helices or flat beta-sheets — prior to global 3D folding.",
    "coordinate topology": "The overall 3D fold architecture of a structure's atomic coordinates (such as compact beta-sheet versus extended alpha-helical hairpin), audited at t = 0 before short physics runs.",
    "topology": "The overall 3D fold architecture of a structure's atomic coordinates (such as compact beta-sheet versus extended alpha-helical hairpin), audited at t = 0 before short physics runs.",
    "hydropathy": "The water-repelling (oily) versus water-attracting (charged or polar) chemical profile of amino acids, whose periodic pattern strongly guides how proteins tuck their core away from water.",
    "hairpin": "A U-turn protein geometry where a single chain bends 180 degrees back onto itself so two arms lie side-by-side in opposite directions.",
    "backbone": "The continuous repeating main chain of atoms running through every amino acid in a protein, from which each position's distinctive side group branches out.",
    "side chain": "The distinctive chemical group branching off the main backbone at each amino acid, giving each of the 20 amino acids its specific size, charge, and binding chemistry.",
    "hydrogen bond": "A directional electrostatic attraction between a slightly positive hydrogen atom and an oxygen or nitrogen atom — the molecular 'Velcro' holding beta-sheets and DNA base pairs together.",
    "hydrogen-bond": "A directional electrostatic attraction between a slightly positive hydrogen atom and an oxygen or nitrogen atom — the molecular 'Velcro' holding beta-sheets and DNA base pairs together.",
    "H-bond": "A directional electrostatic attraction between a slightly positive hydrogen atom and an oxygen or nitrogen atom — the molecular 'Velcro' holding beta-sheets and DNA base pairs together.",
    "H-bonds": "A directional electrostatic attraction between a slightly positive hydrogen atom and an oxygen or nitrogen atom — the molecular 'Velcro' holding beta-sheets and DNA base pairs together.",
    "π-stacking": "Pi-stacking — an attractive face-to-face or edge-to-face interaction between the flat carbon-ring side chains of aromatic amino acids such as tryptophan and histidine.",
    "aromatic": "Amino acids (such as tryptophan and histidine) carrying flat, electron-rich ring side chains that can stack together and trigger strong self-similarity scores in language models.",
    "Trp": "Tryptophan — a bulky amino acid with a flat double-ring aromatic side chain, evaluated here in proposed Trp:His cross-strand pairs versus Trp:Trp self-pairs.",
    "His": "Histidine — a ring-bearing aromatic amino acid often involved in molecular binding, evaluated here in proposed Trp:His cross-strand pairs versus His:His self-pairs.",
    "homotypic": "Identical-to-identical amino-acid pairing across facing strands (such as Trp opposite Trp), which language models often score artificially high due to simple self-similarity.",
    "heterotypic": "Complementary pairing between two different amino-acid types across facing strands (such as Trp opposite His), analogous to A pairing with T in DNA.",
    "steric clash": "A physically impossible atomic overlap in a predicted 3D model where non-bonded atoms are jammed closer than ~1.5 ångströms, indicating a failed interface prediction.",
    "clash": "A physically impossible atomic overlap in a predicted 3D model where non-bonded atoms are jammed closer than ~1.5 ångströms, indicating a failed interface prediction.",
    "molecular dynamics": "Molecular dynamics — a step-by-step physics simulation computing forces on every protein and water atom over millions of tiny time steps to test how a 3D structure moves.",
    "MD": "Molecular dynamics — a step-by-step physics simulation computing forces on every protein and water atom over millions of tiny time steps to test how a 3D structure moves.",
    "atomistic relaxation": "Letting every atom of an AI-predicted 3D protein structure settle under physical forces in simulated liquid water to test whether strained contacts stabilize or drift apart.",
    "OpenMM": "A fast, open-source GPU physics engine widely used in computational biology to simulate atomic motion of proteins immersed in liquid water.",
    "explicit-solvent": "Simulating a protein surrounded by thousands of individually modeled, moving water molecules and salt ions rather than treating water as a simplified uniform background.",
    "solvated": "Immersed inside a simulated 3D box of thousands of explicit liquid water molecules and dissolved salt ions for atomic-resolution physics calculations.",
    "periodic water box": "The simulated 3D container of explicit liquid water molecules surrounding a protein in molecular dynamics; extended hairpin shapes require 4× larger water boxes than compact folds.",
    "solvation-box": "The simulated 3D container of explicit liquid water molecules surrounding a protein in molecular dynamics; extended hairpin shapes require 4× larger water boxes than compact folds.",
    "150 mM NaCl": "150 millimolar sodium chloride — standard physiological salt concentration matching natural cellular fluid inside explicit-solvent molecular dynamics simulations.",
    "300 K": "300 kelvin (26.85 °C / 80.3 °F) — standard room-to-physiological temperature held steady during molecular dynamics simulations of protein stability.",
    "force field": "The calibrated set of classical physics equations and atomic spring-and-charge parameters used in molecular dynamics to compute forces between atoms at every step.",
    "AMBER14SB": "An industry-standard, experimentally calibrated atomic parameter set (force field) used in molecular dynamics simulations to model protein backbone and side-chain physics.",
    "TIP3P": "A standard three-atom rigid water-molecule model paired with protein force fields to represent surrounding liquid water in explicit-solvent molecular simulations.",
    "dodecahedron": "A 12-sided, nearly spherical periodic simulation box shape that surrounds a compact protein with water using fewer total atoms than a rectangular box.",
    "HMR": "Hydrogen mass repartitioning — a standard simulation technique shifting slight mass from heavy atoms onto attached hydrogens so physics time steps can safely run twice as fast.",
    "RMSD": "Root-mean-square deviation — the average 3D drift distance (in ångströms) of a simulated protein's backbone atoms from its t = 0 starting structure; lower values mean less movement.",
    "root-mean-square deviation": "Root-mean-square deviation — the average 3D drift distance (in ångströms) of a simulated protein's backbone atoms from its t = 0 starting structure; lower values mean less movement.",
    "Cα": "Alpha-carbon — the central hinge atom of each amino acid along a protein's main backbone, tracked over time to measure 3D structural drift (RMSD).",
    "Å": "Ångström — one ten-billionth of a meter (0.1 nanometers), the atomic length unit roughly equal to the diameter of a hydrogen atom or a single chemical bond.",
    "ångström": "Ångström — one ten-billionth of a meter (0.1 nanometers), the atomic length unit roughly equal to the diameter of a hydrogen atom or a single chemical bond.",
    "ns": "Nanosecond — one-billionth of a second; short 20 ns atomic simulations capture local wiggling around a starting fold but cannot cross barriers to refold an extended protein.",
    "nanosecond": "Nanosecond — one-billionth of a second; short 20 ns atomic simulations capture local wiggling around a starting fold but cannot cross barriers to refold an extended protein.",
    "initial-conformation confound": "A simulation trap where a short physics run merely reflects the starting 3D shape assigned by an upstream AI predictor (compact sheet vs. extended helix) rather than true stability.",
    "initial-conformation": "A simulation trap where a short physics run merely reflects the starting 3D shape assigned by an upstream AI predictor (compact sheet vs. extended helix) rather than true stability.",
    "free-energy": "The physical stability landscape of a molecule in solution; high free-energy barriers between distinct 3D folds keep short 20 ns simulations trapped near their starting geometry.",
    "thermodynamic": "Governed by true physical equilibrium binding energy and heat stability in solution, rather than statistical sequence patterns or simulation starting shapes.",
    "solution biophysics": "Direct wet-lab physical measurements on real synthesized molecules dissolved in water (such as circular dichroism or calorimetry), required to test physical pairing when AI models fail.",
    "in silico": "Performed entirely via computer models or physics simulations rather than wet-lab physical experiments on real synthesized molecules in solution.",
    "in vitro": "Performed on purified molecules, proteins, or DNA inside a controlled laboratory test tube, outside of any living cell or organism.",
    "de novo": "Reconstructed or designed from scratch directly from raw sequencing reads or synthetic rules, without relying on a pre-existing reference template.",
    "circular dichroism": "Circular dichroism — a wet-lab optical method using polarized UV light to measure whether dissolved peptides actually fold into beta-sheets or alpha-helices and at what temperature they melt.",
    "CD": "Circular dichroism — a wet-lab optical method using polarized UV light to measure whether dissolved peptides actually fold into beta-sheets or alpha-helices and at what temperature they melt.",
    "spectroscopy": "Laboratory optical measurements shining specific wavelengths of light (such as polarized UV light) through dissolved molecules to read out their real 3D secondary structure.",
    "thermal melt": "Gradually heating a dissolved peptide in the lab to measure the exact temperature where its 3D fold unravels — a direct physical readout of pairing stability.",
    "thermal denaturation": "Gradually heating a dissolved peptide in the lab to measure the exact temperature where its 3D fold unravels — a direct physical readout of pairing stability.",
    "enthalpy": "The heat energy released or absorbed when two molecules bind or unfold in liquid solution, providing direct thermodynamic proof of physical interaction.",
    "isothermal titration calorimetry": "Isothermal titration calorimetry — a gold-standard wet-lab biophysics instrument that mixes two molecules at constant temperature and measures tiny heat shifts to quantify real physical binding.",
    "ITC": "Isothermal titration calorimetry — a gold-standard wet-lab biophysics instrument that mixes two molecules at constant temperature and measures tiny heat shifts to quantify real physical binding.",
    "calorimetry": "Precision laboratory measurement of the heat released or absorbed when dissolved molecules bind or unfold, directly quantifying real physical interaction energy.",
    "Bifidobacterium": "A common genus of beneficial bacteria in the human digestive tract whose tandem-repeat surface proteins were proposed to pair via a one-to-one amino-acid code.",
    "PDB": "Protein Data Bank — the global public archive of experimentally measured 3D atomic structures of proteins and nucleic acids, as well as its classic coordinate file format.",
    "mmCIF": "Macromolecular Crystallographic Information File — the modern structured table format used by the Protein Data Bank and AI folding models to store 3D atomic coordinates.",
    "epigenomics": "The study of chemical tags bonded onto DNA bases that alter physical DNA behavior and native nanopore signals without changing the underlying A, C, G, T letter sequence.",
    "epigenetics": "The study of chemical tags bonded onto DNA bases that alter physical DNA behavior and native nanopore signals without changing the underlying A, C, G, T letter sequence.",
    "non-epigenetic": "Caused by ordinary DNA letter mutations, reference-assembly errors, or intrinsic sequence fragility rather than erasable chemical tags bonded onto DNA bases.",
    "Gubaphage": "Gut Bacteroidales phage — one of the two most abundant families of bacterial viruses in the human gut microbiome, formally classified in the viral family Flandersviridae.",
    "Flandersviridae": "The formal viral family name for Gubaphages — widespread double-stranded DNA viruses that infect common human gut bacteria.",
    "Crassvirales": "An abundant order of unmodified human gut bacterial viruses (including crAssphage) used here as a clean negative-control benchmark inside the exact same stool DNA extract.",
    "Caudoviricetes": "The broad biological class of tailed double-stranded DNA bacterial viruses (phages), encompassing both Gubaphages and Crassvirales in the human gut.",
    "Bacteroidota": "A major bacterial phylum dominating the human gut microbiome (and also including aquatic Flavobacterium), serving as the primary host for Gubaphages.",
    "Bacillota": "A major bacterial phylum (formerly called Firmicutes) encompassing many gut and soil spore-forming bacteria, including the Type I-C CRISPR host Anaerocolumna aminovalerica.",
    "phylum": "One of the highest-level divisions of bacterial classification (above class, family, genus, and species), separating deeply diverged evolutionary lineages such as Bacillota and Bacteroidota.",
    "phyla": "One of the highest-level divisions of bacterial classification (above class, family, genus, and species), separating deeply diverged evolutionary lineages such as Bacillota and Bacteroidota.",
    "two-phylum": "Replicated across two deeply separated top-level branches (phyla) of the bacterial tree of life — here Bacillota and Bacteroidota — demonstrating broad evolutionary generality.",
    "clade": "An evolutionary branch of related viruses or organisms on a family tree that all descend from a shared common ancestor.",
    "taxa": "Distinct evolutionary groups or branches on the biological tree of life, such as unrelated bacterial species, families, or phyla.",
    "bacterial taxa": "Distinct evolutionary groups or branches on the biological tree of life, such as unrelated bacterial species, families, or phyla.",
    "bacteriophage": "A virus that infects bacteria (never human cells); phages frequently evolve chemical armor on their DNA to block host bacterial DNA-cutting enzymes.",
    "phage": "A virus that infects bacteria (never human cells); phages frequently evolve chemical armor on their DNA to block host bacterial DNA-cutting enzymes.",
    "metagenomics": "Sequencing all mixed DNA extracted directly from a complex sample (such as human stool) at once to survey every bacterium and virus present without culturing them first.",
    "metagenomic": "Sequencing all mixed DNA extracted directly from a complex sample (such as human stool) at once to survey every bacterium and virus present without culturing them first.",
    "metagenome": "Sequencing all mixed DNA extracted directly from a complex sample (such as human stool) at once to survey every bacterium and virus present without culturing them first.",
    "microbiome": "The entire ecosystem of bacteria, viruses (phages), and other microbes living together inside a habitat such as the human gut.",
    "virome": "The complete population of viruses — mostly bacterial viruses (phages) — inhabiting an environment such as the human gastrointestinal tract.",
    "UHGV": "Unified Human Gastrointestinal Virome — a large curated public reference catalog of gut viral genomes assembled from thousands of human stool microbiome datasets.",
    "Unified Human Gastrointestinal Virome": "Unified Human Gastrointestinal Virome — a large curated public reference catalog of gut viral genomes assembled from thousands of human stool microbiome datasets.",
    "Oxford Nanopore": "A sequencing platform that threads native, uncopied DNA strands through a microscopic protein pore and decodes letters from electrical current shifts — making it sensitive to chemical base tags.",
    "Nanopore": "A sequencing platform that threads native, uncopied DNA strands through a microscopic protein pore and decodes letters from electrical current shifts — making it sensitive to chemical base tags.",
    "ONT": "A sequencing platform that threads native, uncopied DNA strands through a microscopic protein pore and decodes letters from electrical current shifts — making it sensitive to chemical base tags.",
    "Nanopore-based": "Relying exclusively on native Oxford Nanopore sequencing reads, which can systematically undercount heavily chemically modified viruses such as human gut Gubaphages.",
    "MinION": "Oxford Nanopore's portable, pocket-sized DNA sequencer that runs a single nanopore sensor chip (flow cell) to read native long DNA strands.",
    "PromethION": "Oxford Nanopore's high-output production sequencer, running dense nanopore sensor chips to generate tens of gigabases of native long-read DNA data per sample.",
    "GridION": "Oxford Nanopore's mid-scale benchtop sequencer capable of running up to five nanopore flow cells in parallel with built-in GPU signal decoding.",
    "Flongle": "A low-cost, single-use miniature flow-cell adapter for Oxford Nanopore MinION or GridION sequencers, suited for rapid targeted validation runs.",
    "flow cell": "The replaceable microfluidic sensor chip inside a sequencer housing thousands of microscopic nanopores (or optical wells) where individual DNA molecules are read.",
    "flow-cell": "The replaceable microfluidic sensor chip inside a sequencer housing thousands of microscopic nanopores (or optical wells) where individual DNA molecules are read.",
    "R9.4.1": "Oxford Nanopore's earlier single-constriction pore chemistry widely used through 2023, exhibiting especially large error spikes when chemically modified bases pass through.",
    "R10.4.1": "Oxford Nanopore's modern dual-constriction pore chemistry, cutting baseline error roughly in half while still misreading densely modified Gubaphage cytosines.",
    "POD5": "Oxford Nanopore's raw binary file format storing the literal picoampere (trillionths of an amp) electrical-current trace recorded as each native DNA strand passes through a pore, before AI basecalling.",
    "FASTQ": "The standard text file format storing decoded A, C, G, T sequencing reads together with a per-letter confidence score after basecalling.",
    "Dorado": "Oxford Nanopore's production neural-network basecaller software that converts raw electrical-current traces from the pore into A, C, G, T DNA sequence reads.",
    "ionic current": "The tiny stream of dissolved salt ions (~100 picoamperes, or trillionths of an amp) flowing through an open nanopore; passing DNA bases partially block this flow in letter-specific patterns.",
    "ionic-current": "The tiny stream of dissolved salt ions (~100 picoamperes, or trillionths of an amp) flowing through an open nanopore; passing DNA bases partially block this flow in letter-specific patterns.",
    "basecalling": "The AI decoding step in DNA sequencing that translates raw physical sensor signals (nanopore electrical current or optical light flashes) into A, C, G, T letters.",
    "basecall": "The AI decoding step in DNA sequencing that translates raw physical sensor signals (nanopore electrical current or optical light flashes) into A, C, G, T letters.",
    "basecaller": "The neural-network software model (such as Oxford Nanopore's Dorado) trained to translate raw sequencer sensor signals into A, C, G, T DNA letter calls.",
    "basecalled": "Already translated from raw physical nanopore electrical-current waveforms into decoded A, C, G, T DNA sequence text reads.",
    "out-of-distribution": "Input molecules carrying physical features (such as bulky viral chemical groups on DNA) absent from an AI basecaller's training data, causing systematic misreads.",
    "PacBio": "Pacific Biosciences' high-throughput long-read sequencer (Revio system), which optically watches a copying enzyme circle around native DNA rather than pulling DNA through an electrical pore.",
    "PacBio Revio": "Pacific Biosciences' high-throughput long-read sequencer (Revio system), which optically watches a copying enzyme circle around native DNA rather than pulling DNA through an electrical pore.",
    "HiFi": "PacBio high-fidelity circular consensus sequencing — sealing a native long DNA fragment into a closed ring so an enzyme reads it optically ~10+ times around, averaging out errors to >99.9% accuracy.",
    "PacBio HiFi": "PacBio high-fidelity circular consensus sequencing — sealing a native long DNA fragment into a closed ring so an enzyme reads it optically ~10+ times around, averaging out errors to >99.9% accuracy.",
    "circular consensus": "PacBio high-fidelity circular consensus sequencing — sealing a native long DNA fragment into a closed ring so an enzyme reads it optically ~10+ times around, averaging out errors to >99.9% accuracy.",
    "circular-consensus": "PacBio high-fidelity circular consensus sequencing — sealing a native long DNA fragment into a closed ring so an enzyme reads it optically ~10+ times around, averaging out errors to >99.9% accuracy.",
    "polymerase": "The natural molecular copying enzyme that travels along a DNA template strand and stitches together complementary A, C, G, T building blocks one letter at a time.",
    "Illumina": "The industry-standard short-read optical DNA sequencing platform; because sample preparation copies DNA via PCR first, native chemical base tags are erased while true DNA mutations remain.",
    "Illumina-only": "Assembled exclusively from clean PCR-amplified Illumina short reads with zero Nanopore input, preventing Nanopore modification errors from corrupting reference genome coordinates.",
    "MiSeq": "Illumina's high-precision benchtop short-read optical DNA sequencer commonly used to assemble and check bacterial genomes at <0.2% baseline error.",
    "NextSeq": "Illumina's high-throughput production short-read optical sequencer used to generate tens of millions of clean PCR-amplified reads from stool metagenomes.",
    "NextSeq 2000": "Illumina's high-throughput production short-read optical sequencer used to generate tens of millions of clean PCR-amplified reads from stool metagenomes.",
    "short-read": "Sequencing technologies (such as Illumina) that read millions of 100–300 letter PCR-copied DNA fragments with ultra-high per-base accuracy.",
    "long-read": "Sequencing technologies (such as Oxford Nanopore and PacBio HiFi) that read continuous 5,000–50,000+ letter native DNA strands without fragmenting and PCR-copying them first.",
    "PCR": "Polymerase chain reaction — enzymatically copying DNA millions of times in a tube using clean standard A, C, G, T building blocks, which strips off original chemical tags while preserving sequence.",
    "PCR-amplified": "Polymerase chain reaction — enzymatically copying DNA millions of times in a tube using clean standard A, C, G, T building blocks, which strips off original chemical tags while preserving sequence.",
    "whole-genome amplification": "Whole-genome amplification — copying all genomic DNA in a test tube using clean unmodified nucleotides; if a Nanopore error vanishes after WGA, its cause was an erasable chemical tag, not sequence.",
    "whole-genome-amplified": "Whole-genome amplification — copying all genomic DNA in a test tube using clean unmodified nucleotides; if a Nanopore error vanishes after WGA, its cause was an erasable chemical tag, not sequence.",
    "WGA": "Whole-genome amplification — copying all genomic DNA in a test tube using clean unmodified nucleotides; if a Nanopore error vanishes after WGA, its cause was an erasable chemical tag, not sequence.",
    "native-versus-WGA": "Comparing uncopied native bacterial DNA directly against enzymatically copied (WGA) DNA on the same nanopore chip to verify that chemical base tags cause the basecalling drop.",
    "MAPQ": "Mapping quality — a logarithmic confidence score measuring how uniquely a DNA read matches one location on a reference genome; MAPQ ≥ 20 means at most a 1% chance of misplacement.",
    "mapping quality": "Mapping quality — a logarithmic confidence score measuring how uniquely a DNA read matches one location on a reference genome; MAPQ ≥ 20 means at most a 1% chance of misplacement.",
    "minimap2": "The standard high-speed genome alignment tool used to map long Oxford Nanopore and PacBio HiFi sequencing reads onto reference genomes.",
    "--secondary=no --eqx": "Minimap2 alignment flags discarding ambiguous secondary genome placements (--secondary=no) and writing explicit match-versus-mismatch symbols (--eqx) for exact per-base error counting.",
    "reverse-mapped": "A DNA read aligning to the opposite (complementary) strand of a reference genome; where the forward reference reads 'G', the physically sequenced reverse strand actually carried a 'C'.",
    "strand-symmetric": "Showing nearly equal substitution rates on G and C across both DNA strands — the signature of minor true strain sequence divergence rather than strand-specific cytosine modification.",
    "de novo assembly": "Stitching overlapping raw sequencing reads directly into reconstructed genome segments from scratch by computer, without leaning on an existing reference genome.",
    "hybrid-assembled": "A genome assembled by blending native Nanopore reads with Illumina reads — which can accidentally bake Nanopore base-modification errors into the reference sequence itself.",
    "polishing": "A genome-assembly refinement step that uses aligned reads to fix remaining sequence typos; polishing with native Nanopore reads risks converting modified bases into false reference mutations.",
    "MEGAHIT": "A widely used open-source genome assembler that stitches short, clean Illumina sequencing reads into continuous DNA segments (contigs) from scratch.",
    "contig": "A continuous, gap-free stretch of genome sequence reconstructed by computationally stitching together overlapping DNA sequencing reads during genome assembly.",
    "reference mapping": "Aligning newly sequenced DNA reads directly against a panel of known catalog genomes to count detected species and measure per-letter sequencing error rates.",
    "reference-mapping": "Aligning newly sequenced DNA reads directly against a panel of known catalog genomes to count detected species and measure per-letter sequencing error rates.",
    "alignment": "Computationally lining up DNA reads (or related protein sequences) letter-by-letter against a reference sequence to count exact matches, mismatches, insertions, and deletions.",
    "motif": "A short, recurring DNA or protein letter pattern (such as 5′-GCA-3′ or 5′-TTC-3′) recognized specifically by an enzyme or spared from chemical modification.",
    "motif-dependent": "Varying sharply according to the short 2- to 3-letter DNA sequence surrounding a base — here, Gubaphage cytosines failing outside 5′-GCA-3′ while reading cleanly inside it.",
    "GCA": "The three-letter DNA motif guanine–cytosine–adenine (5′-GCA-3′); in Gubaphages, cytosines inside GCA read cleanly on Nanopore while cytosines outside GCA suffer high modification error.",
    "5′-GCA-3′": "The three-letter DNA motif guanine–cytosine–adenine (5′-GCA-3′); in Gubaphages, cytosines inside GCA read cleanly on Nanopore while cytosines outside GCA suffer high modification error.",
    "non-GCA": "Any cytosine base sitting outside a 5′-GCA-3′ three-letter motif; in Gubaphages, these cytosines carry dense chemical modification causing high native Oxford Nanopore basecalling error.",
    "Non-GCA": "Any cytosine base sitting outside a 5′-GCA-3′ three-letter motif; in Gubaphages, these cytosines carry dense chemical modification causing high native Oxford Nanopore basecalling error.",
    "cytosine": "The 'C' base among DNA's four chemical letters (A, C, G, T, where C pairs with G); bacteriophages often attach bulky chemical groups onto C to block bacterial defense enzymes.",
    "guanine": "The 'G' base among DNA's four standard letters (A, C, G, T), which pairs across the DNA double helix opposite cytosine (C).",
    "adenine": "The 'A' base among DNA's four standard letters (A, C, G, T), which pairs across the DNA double helix opposite thymine (T).",
    "thymine": "The 'T' base among DNA's four standard letters (A, C, G, T), which pairs across the DNA double helix opposite adenine (A).",
    "canonical": "Standard or textbook — for DNA bases, the four unmodified letters A, C, G, and T; for CRISPR, a valid PAM recognition sequence or standard DNA-cutting action.",
    "non-canonical": "Departing from the standard textbook sequence — here, an altered or displaced sequence next to a CRISPR target that lacks a valid PAM and prevents normal CRISPR recognition.",
    "nucleotide": "A single DNA or RNA building-block unit carrying one of the four genetic letters (A, C, G, or T/U); abbreviated 'nt' when stating sequence window lengths.",
    "nucleobase": "A single DNA or RNA building-block unit carrying one of the four genetic letters (A, C, G, or T/U); abbreviated 'nt' when stating sequence window lengths.",
    "nt": "A single DNA or RNA building-block unit carrying one of the four genetic letters (A, C, G, or T/U); abbreviated 'nt' when stating sequence window lengths.",
    "6-nt": "Six nucleotides (DNA letters) — matching the physical multi-letter sensing span of a nanopore constriction, which shifts forward- versus reverse-strand error peaks by ~6 positions.",
    "10-mer": "A 10-nucleotide (10-letter) DNA window spanning a Type I-C CRISPR target PAM; scored as 'exact' only when a native Nanopore read calls all 10 letters without a single error.",
    "10-nt": "A 10-nucleotide (10-letter) DNA window spanning a Type I-C CRISPR target PAM; scored as 'exact' only when a native Nanopore read calls all 10 letters without a single error.",
    "17-mer": "A 17-nucleotide (17-letter) DNA window spanning the longer Type II-C Cas9 PAM region, scored by the fraction of native Nanopore reads calling all 17 letters error-free.",
    "17-nt": "A 17-nucleotide (17-letter) DNA window spanning the longer Type II-C Cas9 PAM region, scored by the fraction of native Nanopore reads calling all 17 letters error-free.",
    "dinucleotide": "A consecutive two-letter DNA pair along one strand (such as 'CC', two cytosines in a row), analyzed to test how immediate neighboring letters affect base modification.",
    "CC dinucleotide": "Two cytosine letters sitting back-to-back ('CC') along the same DNA strand, tested in Gubaphages to check whether neighboring cytosines carry or escape chemical modification.",
    "CC Dinucleotides": "Two cytosine letters sitting back-to-back ('CC') along the same DNA strand, tested in Gubaphages to check whether neighboring cytosines carry or escape chemical modification.",
    "CC-sparing": "The refuted secondary hypothesis that adjacent 'CC' cytosines in Gubaphage DNA escape modification; native Nanopore reads instead show high error at CC pairs matching other non-GCA sites.",
    "CC sparing": "The refuted secondary hypothesis that adjacent 'CC' cytosines in Gubaphage DNA escape modification; native Nanopore reads instead show high error at CC pairs matching other non-GCA sites.",
    "trinucleotide": "A consecutive three-letter DNA word along one strand, such as the 5′-GCA-3′ motif spared from cytosine modification in Gubaphage genomes.",
    "GC content": "The percentage of a genome's DNA letters that are G or C rather than A or T; matching controls on GC content rules out generic composition bias across sequencers.",
    "GC-matched": "Control phage genomes selected to share the same G+C letter percentage (27%–42%) as Gubaphages so base-composition differences cannot explain Nanopore dropout.",
    "GC-Matched": "Control phage genomes selected to share the same G+C letter percentage (27%–42%) as Gubaphages so base-composition differences cannot explain Nanopore dropout.",
    "AT-rich": "Genomic regions enriched in A and T letters (and low in G and C), within which Gubaphage non-GCA cytosine error drops sharply on native Nanopore runs.",
    "AT-Rich": "Genomic regions enriched in A and T letters (and low in G and C), within which Gubaphage non-GCA cytosine error drops sharply on native Nanopore runs.",
    "highest-AT": "The single 1,000-letter window within each Gubaphage genome carrying the highest fraction of A and T bases relative to G and C.",
    "cytosine-modified": "Carrying protective chemical groups bonded onto genomic cytosine ('C') bases — the viral DNA armor driving Gubaphages' 17.7-fold detection dropout on native Oxford Nanopore.",
    "amino-acid-derived": "Carrying an amino-acid chemical group attached directly onto a DNA base — one of the bulky classes of viral base modifications used to block bacterial cutting enzymes.",
    "amino-modified": "Carrying an amino-acid chemical group attached directly onto a DNA base — one of the bulky classes of viral base modifications used to block bacterial cutting enzymes.",
    "1-kb": "One kilobase — a 1,000-letter continuous window of DNA sequence used to measure regional changes in modification error across viral genomes.",
    "kilobase": "One kilobase — a 1,000-letter continuous window of DNA sequence used to measure regional changes in modification error across viral genomes.",
    "Mb": "Megabase — one million DNA base pairs (letters), the standard genome-size unit for complete bacterial chromosomes (such as 4.78 Mb).",
    "covalent": "Permanently bonded by a strong shared-electron chemical link onto a DNA base — unlike loose physical binding, covalent tags stay attached until DNA is recopied with clean bases during PCR.",
    "covalent adduct": "An extra chemical group permanently bonded onto a DNA base, physically distorting how the base passes through a nanopore without changing which A, C, G, T letter it pairs with during PCR.",
    "adduct": "An extra chemical group permanently bonded onto a DNA base, physically distorting how the base passes through a nanopore without changing which A, C, G, T letter it pairs with during PCR.",
    "hypermodified": "Carrying complex, bulky multi-atom chemical attachments (such as sugars or amino-acid groups) atop DNA bases rather than simple single-carbon methylation, common in phage armor.",
    "hypermodify": "Carrying complex, bulky multi-atom chemical attachments (such as sugars or amino-acid groups) atop DNA bases rather than simple single-carbon methylation, common in phage armor.",
    "hydroxymethyl": "An alcohol-like chemical group (-CH₂OH) attached onto a cytosine base, used by bacteriophages both directly against host cutting enzymes and as a chemical handle for larger sugar tags.",
    "glycosyl": "A bulky sugar-ring chemical group covalently attached onto a phage DNA base to physically block host restriction enzymes and strongly distort native nanopore electrical signals.",
    "glycosylated": "Carrying a sugar molecule chemically attached onto a DNA base — a bulky modification used by bacteriophages to jam host DNA-cutting enzymes and distort nanopore current.",
    "glycosylation": "Enzymatic attachment of sugar groups onto DNA bases — a classic viral defense armor that shields phage genomes from bacterial nucleases while disrupting native nanopore basecalling.",
    "methylated": "Carrying a small chemical methyl tag (-CH₃) bonded onto a DNA base — a natural bacterial mark labeling 'self' DNA that produces a known drop in native Nanopore accuracy.",
    "methylation": "Enzymatic addition of a methyl chemical group (-CH₃) onto a specific DNA base, widely used in bacterial restriction-modification defense systems.",
    "hypermethylation": "Dense or multi-group methylation across DNA bases at targeted sites, creating localized physical distortion when native DNA threads through a nanopore.",
    "hmC": "5-hydroxymethylcytosine — a modified cytosine carrying an added hydroxymethyl (-CH₂OH) group, used by phages both directly against host enzymes and as an anchor for bulkier sugar tags.",
    "5-hydroxymethylcytosine": "5-hydroxymethylcytosine — a modified cytosine carrying an added hydroxymethyl (-CH₂OH) group, used by phages both directly against host enzymes and as an anchor for bulkier sugar tags.",
    "alkaline-deamination": "A chemical lab assay designed to convert unmodified cytosines into another base while leaving modified cytosines intact; uneven chemical reactivity at CC pairs can mimic biological sparing.",
    "deamination": "A chemical lab assay designed to convert unmodified cytosines into another base while leaving modified cytosines intact; uneven chemical reactivity at CC pairs can mimic biological sparing.",
    "nucleoside": "An individual DNA base attached to its sugar ring (produced by enzymatically digesting purified DNA into single units) so mass spectrometry can weigh modified bases directly.",
    "restriction": "Bacterial defense systems pairing a cutting enzyme that chops foreign viral DNA at specific short motifs with a methylating enzyme that shields the bacterium's own matching sites.",
    "restriction-modification": "Bacterial defense systems pairing a cutting enzyme that chops foreign viral DNA at specific short motifs with a methylating enzyme that shields the bacterium's own matching sites.",
    "GGCC": "A four-letter DNA motif naturally methylated across the Flavobacterium columnare genome, serving as a built-in positive control showing how known base methylation lowers Nanopore accuracy.",
    "LC-MS/MS": "Liquid chromatography–tandem mass spectrometry — a gold-standard chemistry instrument that separates individual digested DNA building blocks and weighs their fragments twice to identify the exact chemical group on a base.",
    "liquid chromatography–tandem mass spectrometry": "Liquid chromatography–tandem mass spectrometry — a gold-standard chemistry instrument that separates individual digested DNA building blocks and weighs their fragments twice to identify the exact chemical group on a base.",
    "mass spectrometry": "An analytical chemistry method that ionizes molecules and measures their precise mass-to-charge weight to identify unknown chemical groups attached to DNA bases.",
    "ENA": "European Nucleotide Archive — Europe's public open-access database of raw DNA sequencing datasets (mirrored globally with NCBI SRA), indexed under PRJEB and ERR accession codes.",
    "European Nucleotide Archive": "European Nucleotide Archive — Europe's public open-access database of raw DNA sequencing datasets (mirrored globally with NCBI SRA), indexed under PRJEB and ERR accession codes.",
    "SRA": "Sequence Read Archive — the U.S. National Center for Biotechnology Information's public archive of raw sequencing reads, indexed under PRJNA and SRR accession codes.",
    "Sequence Read Archive": "Sequence Read Archive — the U.S. National Center for Biotechnology Information's public archive of raw sequencing reads, indexed under PRJNA and SRR accession codes.",
    "NCBI Sequence Read Archive": "Sequence Read Archive — the U.S. National Center for Biotechnology Information's public archive of raw sequencing reads, indexed under PRJNA and SRR accession codes.",
    "GenBank": "The U.S. NIH's foundational public archive of assembled, annotated reference DNA and genome sequences (such as complete genome NC_016510.2).",
    "ATCC": "American Type Culture Collection — the nonprofit biological repository from which any laboratory can order authenticated reference microbial strains (such as ATCC 49512) for wet-lab replication.",
    "type strain": "The official, permanently archived reference bacterial isolate defining a species in public culture collections (such as ATCC), ensuring independent labs test the exact same strain.",
    "CC0": "Creative Commons Zero — an open public-domain license waiving all copyright restrictions so anyone can freely download, re-run, and audit the raw dataset.",
    "CRISPR": "Bacteria's programmable adaptive immune system, which stores short DNA snippets from past viral encounters and uses matching RNA guides to locate specific DNA targets.",
    "CRISPR–Cas": "Bacteria's programmable adaptive immune system, which stores short DNA snippets from past viral encounters and uses matching RNA guides to locate specific DNA targets.",
    "CRISPR-associated": "Physically linked to or directed by a bacterial CRISPR guide-RNA complex — here, localized DNA modification occurring specifically at guided CRISPR target sites.",
    "CRISPR-targeted": "Genomic locations matched by one of a bacterium's stored CRISPR guide-RNA spacers next to a valid PAM recognition motif.",
    "CRISPR array": "The chromosomal memory-bank region where a bacterium stores dozens of ~30-letter viral DNA snippets (spacers) between repeated dividers, transcribing them into guide RNAs.",
    "protospacer-adjacent motif": "Protospacer-adjacent motif — a short mandatory recognition sequence (such as TTC) right next to a DNA target; CRISPR complexes ignore even an exact guide match if its valid PAM is absent.",
    "PAM": "Protospacer-adjacent motif — a short mandatory recognition sequence (such as TTC) right next to a DNA target; CRISPR complexes ignore even an exact guide match if its valid PAM is absent.",
    "PAM-localized": "Concentrated directly inside or immediately beside a target's short PAM recognition motif rather than at the standard CRISPR DNA cutting coordinate.",
    "PAM-dependent": "Strictly requiring a valid adjacent PAM recognition sequence next to the target DNA; exact CRISPR guide matches lacking a valid PAM show zero Nanopore disruption.",
    "PAM-gated": "Strictly requiring a valid adjacent PAM recognition sequence next to the target DNA; exact CRISPR guide matches lacking a valid PAM show zero Nanopore disruption.",
    "PAM-flanked": "A target DNA sequence bordered immediately on its recognition side by a valid CRISPR protospacer-adjacent motif (PAM) required for complex binding.",
    "PAM-bound": "Physically positioned right at the PAM recognition sequence where a CRISPR search complex latches onto double-stranded target DNA.",
    "non-PAM": "A negative-control DNA site matching a CRISPR guide sequence yet lacking the mandatory adjacent PAM motif, causing the CRISPR complex to leave it completely unperturbed.",
    "shifted-PAM": "A negative-control DNA site where a PAM-like sequence sits displaced from the required spacing next to an exact guide match, preventing functional CRISPR action.",
    "5′-TTC-3′": "The specific three-letter PAM recognition motif (thymine–thymine–cytosine) required immediately upstream of target DNA by the Anaerocolumna aminovalerica Type I-C Cascade complex.",
    "TTC-PAM": "The specific three-letter PAM recognition motif (thymine–thymine–cytosine) required immediately upstream of target DNA by the Anaerocolumna aminovalerica Type I-C Cascade complex.",
    "NNNNNTAAA": "The nine-letter PAM recognition motif required by Flavobacterium columnare Type II-C Cas9, where each 'N' stands for any of the four DNA letters (A, C, G, or T) followed by TAAA.",
    "5′-NNNNNTAAA-3′": "The nine-letter PAM recognition motif required by Flavobacterium columnare Type II-C Cas9, where each 'N' stands for any of the four DNA letters (A, C, G, or T) followed by TAAA.",
    "Cascade": "The multi-protein RNA-guided search complex used by Class 1 (Type I) CRISPR systems to scan DNA for a valid PAM and zip onto matching target strands.",
    "Type I-C": "A widespread multi-subunit (Class 1) bacterial CRISPR subtype using a Cascade complex that recognizes short 5′-TTC-3′ PAM motifs immediately upstream of DNA targets.",
    "Cas9": "The single-protein RNA-guided enzyme used by Class 2 (Type II) CRISPR systems — widely known for cutting target DNA, but evaluated here for non-lethal PAM-localized DNA modification.",
    "Type II-C": "A compact bacterial Cas9 CRISPR subtype (analyzed here in Flavobacterium columnare) that recognizes a longer downstream PAM motif such as 5′-NNNNNTAAA-3′.",
    "Class 1": "The major evolutionary branch of CRISPR systems (including Type I Cascade) employing a multi-protein complex to scan and bind DNA, unrelated to single-protein Cas9.",
    "Class 2": "The major evolutionary branch of CRISPR systems (including Type II Cas9) in which a single large effector protein performs guide-RNA target recognition.",
    "effector": "The active CRISPR protein or multi-protein complex carrying a guide RNA that locates matching PAM-flanked DNA and executes cutting or chemical modification.",
    "single-effector": "A Class 2 CRISPR system (such as Type II-C Cas9) where one standalone protein handles both PAM recognition and target action, unlike multi-subunit Cascade.",
    "guide RNA": "A short RNA molecule loaded inside a CRISPR complex whose ~30-letter sequence acts like a search query, base-pairing onto matching target DNA next to a valid PAM.",
    "guide-RNA": "A short RNA molecule loaded inside a CRISPR complex whose ~30-letter sequence acts like a search query, base-pairing onto matching target DNA next to a valid PAM.",
    "RNA-guided": "Directed to specific genomic addresses by base-pairing between a loaded ~30-letter guide RNA search strip and matching target DNA.",
    "guide-directed": "Targeted to exact chromosomal coordinates by a matching CRISPR guide RNA next to a valid PAM rather than modifying random motifs genome-wide.",
    "spacer": "A ~30-letter target-memory DNA snippet stored inside a bacterial CRISPR array and transcribed into guide RNAs to direct CRISPR complexes to matching DNA loci.",
    "zero-mismatch": "Matching every single nucleotide of a ~30-letter CRISPR guide spacer with 100% letter-for-letter identity and zero sequence differences.",
    "protospacer": "The matching target DNA sequence (inside a virus, prophage, or chromosome) paired by a CRISPR spacer's guide RNA when flanked by a valid PAM.",
    "endonuclease": "A molecular-scissors enzyme that cuts the sugar-phosphate backbone of DNA strands, as standard CRISPR immunity does to destroy foreign viral genomes.",
    "nuclease": "A molecular-scissors enzyme that cuts the sugar-phosphate backbone of DNA strands, as standard CRISPR immunity does to destroy foreign viral genomes.",
    "endonucleolytic": "Acting by chemically cutting internal bonds of a DNA strand's backbone — an action that is lethal when targeted against a prophage integrated inside the host's own chromosome.",
    "cleavage": "Physically cutting a DNA strand's backbone; cleaving a target spliced inside the bacterium's own chromosome is lethal unless replaced by non-cutting modification.",
    "post-cleavage": "Occurring after a DNA strand has been physically cut — such as imperfect cellular repair that leaves small insertion or deletion scars, ruled out here by intact Illumina reads.",
    "duplex": "Two complementary DNA strands zipped together into the standard double helix, with A opposite T and C opposite G.",
    "double-stranded": "Two complementary DNA strands zipped together into the standard double helix, with A opposite T and C opposite G.",
    "locus": "A specific genomic coordinate address (singular: locus; plural: loci) along a chromosome where sequencing reads, variants, and accuracy drops are measured.",
    "loci": "A specific genomic coordinate address (singular: locus; plural: loci) along a chromosome where sequencing reads, variants, and accuracy drops are measured.",
    "prophage": "A bacterial virus genome integrated directly into its host bacterium's chromosome, copying quietly alongside host DNA where lethal CRISPR cutting would kill the cell.",
    "mobile genetic element": "DNA segments — including integrated prophages, plasmids, and transposons — that move within or between bacterial genomes and often carry specialized defense or counter-defense tools.",
    "SNP": "Single-nucleotide polymorphism — a genuine permanent mutation swapping one standard DNA letter for another (such as C to T), detected identically by both Nanopore and Illumina.",
    "single-nucleotide polymorphism": "Single-nucleotide polymorphism — a genuine permanent mutation swapping one standard DNA letter for another (such as C to T), detected identically by both Nanopore and Illumina.",
    "polymorphism": "Single-nucleotide polymorphism — a genuine permanent mutation swapping one standard DNA letter for another (such as C to T), detected identically by both Nanopore and Illumina.",
    "escape mutation": "A permanent DNA letter mutation at a targeted prophage or viral site (often disrupting its PAM) that lets it evade CRISPR recognition; ruled out here by zero Illumina SNPs.",
    "subpopulation": "A minority fraction of bacterial cells within a sequenced culture sharing a real DNA mutation (such as the 30.7% minor-allele positive-control SNP detected by both Illumina and Nanopore).",
    "allele": "One of two or more alternative DNA letter versions observed at a specific genome position across sequencing reads from a sample.",
    "indel": "A short insertion or deletion of DNA letters — a typical scar left after DNA cutting and repair, ruled out here by intact paired Illumina sequencing.",
    "minor-allele frequency": "Minor-allele frequency — the fraction of aligned sequencing reads at a genome position showing an alternate letter rather than the primary sequence (0.020 means 2.0% of reads).",
    "MAF": "Minor-allele frequency — the fraction of aligned sequencing reads at a genome position showing an alternate letter rather than the primary sequence (0.020 means 2.0% of reads).",
    "variant calling": "Scanning aligned sequencing reads across target genome coordinates to distinguish real DNA sequence mutations (SNPs or indels) from background sequencer noise.",
    "pileup": "Stacking all aligned sequencing reads vertically over each genome position to count the exact proportion of A, C, G, and T calls and verify zero hidden mutations.",
    "coverage": "Sequencing depth — the average number of independent DNA reads spanning each genome position (for example, 508× coverage means each target was read ~508 independent times).",
    "ultra-high-coverage": "Genomic sites sequenced hundreds of independent times (~500× depth), giving high statistical precision while requiring per-site normalization so single deep sites do not skew pooled counts.",
    "multiplexed": "Barcoding multiple DNA samples (such as native and WGA-copied DNA) so they run together on the exact same nanopore chip without run-to-run hardware differences.",
    "consensus": "The majority-vote DNA letter agreed upon across many independent reads (or multiple passes around one circularized template) at a given genomic position.",
    "k-mer": "A short sliding window of k consecutive DNA letters (~5–9 bases); nanopores measure electrical resistance across a whole k-mer window simultaneously rather than one point letter.",
    "sensing-window": "The ~5- to 9-letter span of DNA sitting inside a nanopore's narrowest reader constriction at one instant, explaining why a single bulky modification perturbs several neighboring basecalls.",
    "5′→3′": "Five-prime to three-prime — the standard chemical reading direction along a single DNA or RNA strand, defining upstream (−) versus downstream (+) sequence coordinates.",
    "sequenced strand": "The specific physical strand of the DNA double helix that threaded through the nanopore on a given read, separating modification errors on C from unmodified opposite-strand G.",
    "sequenced-strand": "The specific physical strand of the DNA double helix that threaded through the nanopore on a given read, separating modification errors on C from unmodified opposite-strand G.",
    "sequenced DNA strand": "The specific physical strand of the DNA double helix that threaded through the nanopore on a given read, separating modification errors on C from unmodified opposite-strand G.",
    "flanking": "Unperturbed neighboring DNA immediately left and right of a target window, providing a built-in local baseline for normal sequencer read accuracy.",
    "flanking-normalized": "Dividing each target window's exact Nanopore read accuracy by the accuracy of its immediate untouched flanking DNA, canceling out local sequence and coverage variation.",
    "target-to-flank": "Target-window Nanopore accuracy divided by accuracy on the untouched neighboring DNA right beside it; 1.0 indicates normal baseline reading, whereas 0.17 indicates an ~83% localized drop.",
    "target-to-flanking": "Target-window Nanopore accuracy divided by accuracy on the untouched neighboring DNA right beside it; 1.0 indicates normal baseline reading, whereas 0.17 indicates an ~83% localized drop.",
    "lesion": "A localized physical alteration, missing-base gap, or bulky chemical group on DNA that disrupts nanopore passage at a specific spot while leaving surrounding DNA letters intact.",
    "crosslink": "A covalent chemical bridge tethering a bulky group or opposing strand onto DNA, creating a physical obstacle inside a nanopore without changing the standard A, C, G, T sequence.",
    "knockout": "Genetically deleting a specific gene or targeting CRISPR spacer in the lab to test whether removing it causally abolishes the PAM-localized Nanopore signal.",
    "Anaerocolumna aminovalerica": "An anaerobic bacterium (phylum Bacillota) encoding a 65-spacer Type I-C Cascade CRISPR system whose PAM-flanked targets exhibit sharp native Nanopore accuracy drops with zero Illumina mutations.",
    "A. aminovalerica": "An anaerobic bacterium (phylum Bacillota) encoding a 65-spacer Type I-C Cascade CRISPR system whose PAM-flanked targets exhibit sharp native Nanopore accuracy drops with zero Illumina mutations.",
    "Flavobacterium columnare": "An aquatic bacterium (phylum Bacteroidota, strain ATCC 49512) encoding an unrelated Type II-C Cas9 CRISPR system that independently replicates PAM-localized native Nanopore disruption.",
    "F. columnare": "An aquatic bacterium (phylum Bacteroidota, strain ATCC 49512) encoding an unrelated Type II-C Cas9 CRISPR system that independently replicates PAM-localized native Nanopore disruption.",
    "AUROC": "Area under the receiver operating characteristic curve — the probability (0.00 to 1.00) that a metric ranks a true positive above a negative control: 1.00 is complete separation, 0.50 is random chance, and 0.00 is inverted.",
    "area under the receiver operating characteristic curve": "Area under the receiver operating characteristic curve — the probability (0.00 to 1.00) that a metric ranks a true positive above a negative control: 1.00 is complete separation, 0.50 is random chance, and 0.00 is inverted.",
    "|r|": "Absolute correlation magnitude (0.00 = zero linear relationship, 1.00 = exact lockstep tracking), measuring coupling strength between EEG slow waves and MRI phase regardless of positive or negative polarity.",
    "Wilcoxon": "A paired rank-based statistical test comparing matched measurements within the same subjects (such as fluid vs. grey matter per person) without assuming a bell-curve distribution.",
    "Wilcoxon signed-rank": "A paired rank-based statistical test comparing matched measurements within the same subjects (such as fluid vs. grey matter per person) without assuming a bell-curve distribution.",
    "Mann–Whitney U": "A rank-based statistical test checking whether measurements in one independent group systematically outrank measurements in a control group, robust against outliers and non-bell-curve data.",
    "Mann–Whitney": "A rank-based statistical test checking whether measurements in one independent group systematically outrank measurements in a control group, robust against outliers and non-bell-curve data.",
    "Fisher's exact test": "An exact statistical test for 2×2 count tables (such as base errors vs. clean calls inside vs. outside GCA motifs) computing the exact odds of seeing such a split by chance.",
    "Fisher’s exact test": "An exact statistical test for 2×2 count tables (such as base errors vs. clean calls inside vs. outside GCA motifs) computing the exact odds of seeing such a split by chance.",
    "one-sided": "A directional statistical hypothesis test evaluating probability specifically in the pre-predicted direction (for example, testing whether paired constructs score higher than mismatches).",
    "two-sided": "A non-directional statistical hypothesis test evaluating the probability of seeing a difference at least as large in either direction (higher or lower) by random chance.",
    "odds ratio": "A ratio comparing the odds of an event (such as a basecalling error) in a test group divided by its odds in a control group; 1.0 means identical odds.",
    "OR": "A ratio comparing the odds of an event (such as a basecalling error) in a test group divided by its odds in a control group; 1.0 means identical odds.",
    "p-value": "The probability of observing a difference at least as extreme as the measured result if there were truly zero real effect and only random chance were operating.",
    "R²": "Coefficient of determination (0 to 1) — the fraction of data variance explained by a straight-line trend; R² = 0.992 means linear echo-time scaling explains 99.2% of the phase shift.",
    "Z-score": "Signal strength expressed in standard deviations away from the null-control noise average; values near 0 match random noise, whereas |Z| > 3 indicates a strong departure.",
    "standard error": "Standard error of the mean — the expected statistical uncertainty around a group average, shrinking in proportion to the square root of the number of subjects.",
    "SE": "Standard error of the mean — the expected statistical uncertainty around a group average, shrinking in proportion to the square root of the number of subjects.",
    "root-mean-square": "Square root of the average squared value — a standard physics magnitude summary that captures typical effect size even when individual subjects flip between positive and negative sign.",
    "RMS": "Square root of the average squared value — a standard physics magnitude summary that captures typical effect size even when individual subjects flip between positive and negative sign.",
    "group-RMS": "Square root of the average squared value — a standard physics magnitude summary that captures typical effect size even when individual subjects flip between positive and negative sign.",
    "quantile": "A cut-point dividing sorted measurements into equal-sized fractions (for example, the 0.50 quantile is the median and the 0.95 quantile is the 95th percentile).",
    "95th percentile": "The threshold value above which only the highest 5% of baseline control sites fall, used here to bound normal background Illumina sequencing noise.",
    "median": "The middle number of a sorted set of measurements (half above, half below), which resists distortion by a single extreme outlier subject or genomic site.",
    "MAD": "Median absolute deviation — a robust measure of spread equal to the median distance of measurements from their median, insensitive to extreme outliers.",
    "permutation": "An empirical null-check that shuffles labels or swaps recordings across mismatched subjects to measure what correlation scores pure coincidence can generate.",
    "EEG-swap": "A permutation negative control pairing each sleeper's scalp EEG recording with every other participant's MRI scan (90 mismatched pairs) to measure spurious correlation levels.",
    "circular time-shift": "A time-series null control sliding one recording forward by a random time offset (wrapping the end around to the start), breaking real alignment while keeping realistic wave smoothness.",
    "circular-shift": "A time-series null control sliding one recording forward by a random time offset (wrapping the end around to the start), breaking real alignment while keeping realistic wave smoothness.",
    "time-shift": "A time-series null control sliding one recording forward by a random time offset (wrapping the end around to the start), breaking real alignment while keeping realistic wave smoothness.",
    "negative control": "A test compartment or site where the hypothesized mechanism cannot physically occur (such as neuron-free fluid or PAM-less targets); a strong signal there exposes an artifact.",
    "negative-control": "A test compartment or site where the hypothesized mechanism cannot physically occur (such as neuron-free fluid or PAM-less targets); a strong signal there exposes an artifact.",
    "positive control": "A known real effect included inside the same dataset (such as a verified SNP or naturally methylated GGCC motif) proving the pipeline reliably detects genuine signals.",
    "positive-control": "A known real effect included inside the same dataset (such as a verified SNP or naturally methylated GGCC motif) proving the pipeline reliably detects genuine signals.",
    "pre-registered": "Specifying exact measurement masks, filtering thresholds, and pass/fail statistical criteria publicly in advance before analyzing new data, preventing post-hoc cherry-picking.",
    "orthogonal": "Physically independent measurement methods relying on completely different sensing principles (such as electrical nanopores vs. optical polymerase reads vs. PCR copies) so they share no common artifact.",
    "confound": "An unmeasured or coupled background factor (such as breathing magnetic drift or upstream starting fold) that varies alongside the test condition and mimics a direct causal signal.",
    "artifact": "A spurious signal created by sensor physics, physiological motion, or software bias rather than the underlying biological mechanism being tested.",
    "cohort": "A defined group of human participants or biological specimens recorded and analyzed together under a shared experimental scanning or sequencing protocol.",
    "accession": "A permanent public archive identifier (such as ds005127, PRJEB90666, or SRR34988030) allowing anyone to download the exact raw experimental dataset.",
    "raw-accession": "Reproducible pipeline scripts that fetch the original unprocessed sequencing or MRI files directly from public archives (OpenNeuro, ENA, or SRA) and recompute every statistic from scratch."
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
