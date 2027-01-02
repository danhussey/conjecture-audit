window.CONJECTURE_AUDIT_DATA = {
  "site": {
    "title": "Conjecture Audit",
    "subtitle": "Independent empirical evaluations of Anthropic's Claude Conjectures",
    "author": "Daniel R. Hussey",
    "author_bio": "Medical student and engineer in Sydney, Australia.",
    "base_url": "https://danhussey.github.io/conjecture-audit/",
    "repo_url": "https://github.com/danhussey/conjecture-audit",
    "master_colab_url": "https://colab.research.google.com/github/danhussey/conjecture-audit/blob/main/notebooks/reproduce_all_audits.ipynb",
    "updated_utc": "2027-01-02T11:30:00Z"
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
    "cerebrospinal fluid": "Cerebrospinal fluid — the clear fluid filling the brain's inner cavities and surrounding spaces; used as a control compartment expected to lack local cortical neuronal currents.",
    "CSF": "Cerebrospinal fluid — the clear fluid filling the brain's inner cavities and surrounding spaces; used as a control compartment expected to lack local cortical neuronal currents.",
    "ventricle": "Fluid-filled cavities deep inside the brain holding cerebrospinal fluid; a stronger MRI signal here than in cortex suggests physiological or fluid contributions, though a smaller coexisting neural signal is not ruled out.",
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
    "neuron-free": "Anatomical compartments (such as ventricular cerebrospinal fluid or outside-head air) lacking cortical neuronal cell bodies, used as control regions to check for physiological or scanner drift.",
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
    "compensatory double-mutation": "A sequence-matched perturbation control: swapping one strand breaks a proposed pairing rule, and swapping the opposing strand restores the rule at fixed amino-acid composition. Model scores alone cannot replace wet-lab binding assays.",
    "compensatory double mutant": "A sequence-matched perturbation control: swapping one strand breaks a proposed pairing rule, and swapping the opposing strand restores the rule at fixed amino-acid composition. Model scores alone cannot replace wet-lab binding assays.",
    "double-mutant": "A sequence-matched perturbation control testing whether swapping both strands restores predicted pairing at fixed amino-acid composition.",
    "double-mutation": "A sequence-matched perturbation control testing whether swapping both strands restores predicted pairing at fixed amino-acid composition.",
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
    "two-phylum": "Observed in two bacterial species from distinct phyla (Bacillota and Bacteroidota) using different evaluation metrics; does not establish broad evolutionary generality or mechanism.",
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
    "Nanopore-based": "Relying exclusively on native Oxford Nanopore sequencing reads, whose detection sensitivity can differ from PacBio HiFi or Illumina for certain reference genomes.",
    "MinION": "Oxford Nanopore's portable, pocket-sized DNA sequencer that runs a single nanopore sensor chip (flow cell) to read native long DNA strands.",
    "PromethION": "Oxford Nanopore's high-output production sequencer, running dense nanopore sensor chips to generate tens of gigabases of native long-read DNA data per sample.",
    "GridION": "Oxford Nanopore's mid-scale benchtop sequencer capable of running up to five nanopore flow cells in parallel with built-in GPU signal decoding.",
    "Flongle": "A low-cost, single-use miniature flow-cell adapter for Oxford Nanopore MinION or GridION sequencers, suited for rapid targeted validation runs.",
    "flow cell": "The replaceable microfluidic sensor chip inside a sequencer housing thousands of microscopic nanopores (or optical wells) where individual DNA molecules are read.",
    "flow-cell": "The replaceable microfluidic sensor chip inside a sequencer housing thousands of microscopic nanopores (or optical wells) where individual DNA molecules are read.",
    "R9.4.1": "Oxford Nanopore's earlier single-constriction pore chemistry widely used through 2023, exhibiting especially large error spikes when chemically modified bases pass through.",
    "R10.4.1": "Oxford Nanopore's dual-constriction pore chemistry, showing lower baseline error than R9.4.1 while still exhibiting higher error on Gubaphage cytosines outside GCA in the single paired stool sample.",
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
    "GCA": "The three-letter DNA motif guanine–cytosine–adenine (5′-GCA-3′). In the archived Gubaphage runs, Nanopore cytosine error was lower inside GCA than outside GCA, though R9.4.1 GCA error remained 16.3–21.1%.",
    "5′-GCA-3′": "The three-letter DNA motif guanine–cytosine–adenine (5′-GCA-3′). In the archived Gubaphage runs, Nanopore cytosine error was lower inside GCA than outside GCA, though R9.4.1 GCA error remained 16.3–21.1%.",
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
    "CC-sparing": "A proposal that pairs of adjacent cytosines would show fewer errors. The observed error rate remained elevated.",
    "CC sparing": "A proposal that pairs of adjacent cytosines would show fewer errors. The observed error rate remained elevated.",
    "trinucleotide": "A consecutive three-letter DNA word along one strand, such as the 5′-GCA-3′ motif spared from cytosine modification in Gubaphage genomes.",
    "GC content": "The percentage of a genome's DNA letters that are G or C rather than A or T; matching controls on GC content rules out generic composition bias across sequencers.",
    "GC-matched": "Control phage genomes selected to share the same G+C letter percentage (27%–42%) as Gubaphages so base-composition differences cannot explain Nanopore dropout.",
    "GC-Matched": "Control phage genomes selected to share the same G+C letter percentage (27%–42%) as Gubaphages so base-composition differences cannot explain Nanopore dropout.",
    "AT-rich": "Genomic regions enriched in A and T letters (and low in G and C), within which Gubaphage non-GCA cytosine error drops sharply on native Nanopore runs.",
    "AT-Rich": "Genomic regions enriched in A and T letters (and low in G and C), within which Gubaphage non-GCA cytosine error drops sharply on native Nanopore runs.",
    "highest-AT": "The single 1,000-letter window within each Gubaphage genome carrying the highest fraction of A and T bases relative to G and C.",
    "cytosine-modified": "Carrying chemical groups bonded onto genomic cytosine ('C') bases — one plausible explanation for elevated Nanopore error on Gubaphage references, though exact chemistry remains unmeasured without LC-MS/MS.",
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
    "non-PAM": "A control DNA site matching a CRISPR guide sequence without the adjacent PAM motif; the three A. aminovalerica non-PAM sites read at 81.8–91.2% exact accuracy.",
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
    "post-cleavage": "Occurring after DNA cleavage (such as repair-associated indels). Short-read Illumina data in A. aminovalerica found no majority-sequence change, though rare subpopulations or large variants are not ruled out.",
    "duplex": "Two complementary DNA strands zipped together into the standard double helix, with A opposite T and C opposite G.",
    "double-stranded": "Two complementary DNA strands zipped together into the standard double helix, with A opposite T and C opposite G.",
    "locus": "A specific genomic coordinate address (singular: locus; plural: loci) along a chromosome where sequencing reads, variants, and accuracy drops are measured.",
    "loci": "A specific genomic coordinate address (singular: locus; plural: loci) along a chromosome where sequencing reads, variants, and accuracy drops are measured.",
    "prophage": "A bacterial virus genome integrated directly into its host bacterium's chromosome, copying quietly alongside host DNA where lethal CRISPR cutting would kill the cell.",
    "mobile genetic element": "DNA segments — including integrated prophages, plasmids, and transposons — that move within or between bacterial genomes and often carry specialized defense or counter-defense tools.",
    "SNP": "Single-nucleotide polymorphism — a genuine permanent mutation swapping one standard DNA letter for another (such as C to T), detected identically by both Nanopore and Illumina.",
    "single-nucleotide polymorphism": "Single-nucleotide polymorphism — a genuine permanent mutation swapping one standard DNA letter for another (such as C to T), detected identically by both Nanopore and Illumina.",
    "polymorphism": "Single-nucleotide polymorphism — a genuine permanent mutation swapping one standard DNA letter for another (such as C to T), detected identically by both Nanopore and Illumina.",
    "escape mutation": "A DNA sequence mutation at a targeted site (such as in the PAM); Illumina reads in A. aminovalerica showed no majority-sequence SNP (max MAF 0.0196), though low-frequency variants remain possible.",
    "subpopulation": "A minority fraction of cells in a sequenced culture carrying a sequence variant (e.g., one unguided A. aminovalerica control site showed Illumina MAF 0.3075 and 18.0% Nanopore exact accuracy).",
    "allele": "One of two or more alternative DNA letter versions observed at a specific genome position across sequencing reads from a sample.",
    "indel": "A short insertion or deletion of DNA letters; paired Illumina data in A. aminovalerica found no majority-sequence indels at the six candidates, though rare or structural variants remain possible.",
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
    "Anaerocolumna aminovalerica": "An anaerobic bacterium (phylum Bacillota) encoding a Type I-C Cascade CRISPR system examined using paired Nanopore and Illumina reads (six candidate sites, 105 comparison sites).",
    "A. aminovalerica": "An anaerobic bacterium (phylum Bacillota) encoding a Type I-C Cascade CRISPR system examined using paired Nanopore and Illumina reads (six candidate sites, 105 comparison sites).",
    "Flavobacterium columnare": "An aquatic bacterium (phylum Bacteroidota, strain ATCC 49512) encoding a Type II-C Cas9 CRISPR system examined with Nanopore reads only (no Illumina cross-check in this dataset).",
    "F. columnare": "An aquatic bacterium (phylum Bacteroidota, strain ATCC 49512) encoding a Type II-C Cas9 CRISPR system examined with Nanopore reads only (no Illumina cross-check in this dataset).",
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
    "R²": "Coefficient of determination (0 to 1) summarizing how closely three echo-time points fit a straight line; median R² across the eight awake CSF datasets was 0.9921 (one participant had R² = 0.0045).",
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
    "EEG-swap": "A permutation control pairing each participant's EEG recording with another participant's MRI scan to estimate chance correlation levels under preserved temporal structure.",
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
      "verdict": "OBSERVATION",
      "domain": "Brain imaging",
      "date": "2 January 2027",
      "read_time": "2 min read",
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
          "version_audited": "v3 audit · v4 reviewed"
        }
      ],
      "title": "Can MRI detect the electrical activity of a sleeping brain?",
      "short_title": "Sleep MRI",
      "dek": "The signal moved in the predicted direction in all 15 people. Its physical source remains uncertain.",
      "abstract": "The signal followed the predicted direction in this dataset. A slope of one would match the predicted scale. The detailed estimate was larger, and the frontal estimate smaller. Neither establishes a direct electrical origin.",
      "stat_line": "Positive estimates in 15 people",
      "figures": [
        {
          "is_explainer": true,
          "mobile": {
            "html": "assets/explainers/c233-mobile.html",
            "hires": "assets/mobile/c233-mobile.png",
            "webp": "assets/mobile/c233-mobile.webp",
            "preview": "assets/mobile/c233-mobile-preview.webp",
            "height": 7647,
            "preview_height": 1194
          },
          "webp": "assets/cards/c233_card0_explainer.webp",
          "hires": "assets/cards_hires/c233_card0_explainer.png",
          "label": "Figure 1 · Overview",
          "title": "Sleep waves and magnetic resonance signals",
          "caption": "Sleep waves and magnetic resonance signals. The regional comparison covers ten sleep recordings. The separate awake comparison examines echo time. Neither figure set represents the 127-scan analysis."
        },
        {
          "webp": "assets/cards/c233_card1_slopegraph.webp",
          "hires": "assets/cards_hires/c233_card1_slopegraph.png",
          "label": "Figure 2",
          "title": "Fluid and cortical signals in ten recordings",
          "caption": "Peak |r| in cortical vs. fluid proxies across ten sleep recordings (y-axis starts at 0.02; strongest delay selected separately per region). Outlier sub-00067 (FD 0.143 mm, 112/402 volumes kept) inflates means above medians. Separate 127-scan analysis is not plotted."
        },
        {
          "webp": "assets/cards/c233_card2_lag_wave.webp",
          "hires": "assets/cards_hires/c233_card2_lag_wave.png",
          "label": "Figure 3",
          "title": "Timing differences between people",
          "caption": "Lag-resolved mean |r| (±1 SE, n = 10; truncated y-axis 0.03–0.08) including outside-head air negative control. Air dips at 0 s (0.0411) alongside cortical grey matter (0.0474). No multiple-comparison correction across 9 lags."
        },
        {
          "webp": "assets/cards/c233_card3_multiecho_fan.webp",
          "hires": "assets/cards_hires/c233_card3_multiecho_fan.png",
          "label": "Figure 4",
          "title": "Echo times in the awake comparison",
          "caption": "Awake three-echo CSF phase (ds008792, n = 8, 200 events/person). Inflow offset predicts 1.00×; TE-linear magnetic-field shifts (including BOLD susceptibility and breathing B₀ drift) predict ~3.88×. Within-subject SE not plotted."
        }
      ],
      "metrics_table": {
        "caption": "Pooled estimates across 15 people (External summary — de-identified inputs held outside repo)",
        "headers": [
          "Prediction",
          "Slope",
          "95% interval"
        ],
        "rows": [
          [
            "Detailed",
            "1.355",
            "1.114 to 1.597"
          ],
          [
            "Frontal",
            "0.568",
            "0.326 to 0.809"
          ],
          [
            "Brightness control",
            "−0.008",
            "−0.100 to 0.084"
          ]
        ]
      },
      "aside_summary": [
        {
          "k": "Finding",
          "v": "Positive estimates in 15 people"
        },
        {
          "k": "Scope",
          "v": "Each person contributed repeated scans. Positive estimates can still be uncertain."
        }
      ],
      "checklist": [
        "Each person contributed repeated scans. Positive estimates can still be uncertain.",
        "All scans came from one scanner at one echo time. Breathing, slight movements and fluid flow could contribute. A control interval spanning zero does not establish a difference between the two signals."
      ],
      "technical_notes": [
        {
          "heading": "Data behind the comparison",
          "body": "The regional analysis summarised ten recordings (OpenNeuro ds005127). The directional analysis combines participant estimates across 41.15 hours of sleep (127 scans, 15 people; external summary — de-identified inputs held outside this public repo). The 95% intervals use estimated between-person variation and 14 degrees of freedom. Detailed slope (1.355, 1.114 to 1.597) exceeds 1.0 and frontal slope (0.568, 0.326 to 0.809) falls below 1.0. In the awake three-echo comparison (ds008792, n = 8), 2 rose linearly, 1 was flat/non-linear (sub-011, R² = 0.0045), and 5 fell (sub-013 TE3/TE1 = 9.44×; sub-010 air = −9.3 mrad, 40% of its CSF shift)."
        },
        {
          "heading": "Interpretation",
          "body": "The signal followed the predicted direction in this dataset. A slope of one would match the predicted scale. The detailed estimate was larger, and the frontal estimate smaller. Neither establishes a direct electrical origin."
        },
        {
          "heading": "Scope of the numerical checks",
          "body": "The public notebook checks the ten-recording regional comparison and separate awake measurements. The pooled estimates for 127 scans were checked from saved summaries using archived participant uncertainties. The inputs for the 127-scan analysis are absent from this public package."
        }
      ],
      "bibtex": "@misc{hussey2027_233,\n  author = {Daniel R. Hussey},\n  title = {Can MRI detect the electrical activity of a sleeping brain?},\n  year = {2027},\n  url = {https://danhussey.github.io/conjecture-audit/#233}\n}",
      "chart": {
        "title": "People with a positive estimate",
        "rows": [
          [
            "Detailed prediction",
            15
          ],
          [
            "Frontal prediction",
            15
          ],
          [
            "Brightness control",
            8
          ]
        ],
        "max": 15,
        "unit": "",
        "note": "Each person contributed repeated scans. Positive estimates can still be uncertain."
      },
      "sections": [
        {
          "heading": "Why this matters",
          "paragraphs": [
            "A direct measure of electrical activity could help locate brain signals during sleep. Blood flow and movement can also change the scanner signal."
          ]
        },
        {
          "heading": "The hypothesis",
          "paragraphs": [
            "The idea is that scalp electrical recordings predict the direction and timing of changes in MRI phase, a property of the recorded signal."
          ]
        },
        {
          "heading": "What we did",
          "paragraphs": [
            "One analysis compared broad regions in ten recordings. A separate analysis tested the predicted direction across 127 scans from 15 people. Repeated scans of one person contribute to a single participant estimate."
          ]
        },
        {
          "heading": "What we found",
          "paragraphs": [
            "In the regional comparison, the peak association was stronger in fluid spaces than in the cortex in all ten recordings. This comparison could not test the predicted direction. In the directional analysis both phase estimates were positive in all 15 people. The brightness control was positive in eight.",
            "In the ten-recording lag curve, outside-head air also dipped at 0 s (mean |r| = 0.0411 vs. 0.0505 at +9 s), mirroring the cortical dip (0.0474 vs. 0.0534). One high-motion recording (sub-00067, median FD 0.143 mm, 112 of 402 volumes kept) raised group means above medians (CSF 0.0730 mean vs. 0.0662 median; cortex 0.0589 mean vs. 0.0506 median)."
          ]
        },
        {
          "heading": "What we can conclude",
          "paragraphs": [
            "The signal followed the predicted direction in this dataset. A slope of one would match the predicted scale. The detailed estimate was larger, and the frontal estimate smaller. Neither establishes a direct electrical origin."
          ]
        },
        {
          "heading": "What remains uncertain",
          "paragraphs": [
            "All scans came from one scanner at one echo time. Breathing, slight movements and fluid flow could contribute. A control interval spanning zero does not establish a difference between the two signals."
          ]
        },
        {
          "heading": "What would settle it",
          "paragraphs": [
            "A separate dataset with independent physiological measurements and different scanner settings could help distinguish those explanations."
          ]
        },
        {
          "heading": "Reproduce the findings",
          "paragraphs": [
            "The public notebook checks the ten-recording regional comparison and separate awake measurements. The pooled estimates for 127 scans were checked from saved summaries using archived participant uncertainties. The inputs for the 127-scan analysis are absent from this public package."
          ]
        }
      ],
      "figure_note": "The regional comparison covers ten sleep recordings. The separate awake comparison examines echo time. Neither figure set represents the 127-scan analysis.",
      "search_keywords": [
        "233",
        "sleep",
        "MRI",
        "fMRI",
        "BOLD",
        "EEG",
        "phase",
        "multi-echo",
        "OpenNeuro",
        "ds005127",
        "ds008792",
        "CSF",
        "ventricle",
        "Siemens",
        "Cima.X",
        "sub-00067",
        "Wilcoxon",
        "p =",
        "r =",
        "127",
        "15"
      ]
    },
    {
      "slug": "188-45",
      "conjecture_ids": [
        188,
        45
      ],
      "code": "#188 + #45",
      "verdict": "MODEL",
      "domain": "Protein modelling",
      "date": "2 January 2027",
      "read_time": "2 min read",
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
          "version_audited": "v3 · first public release"
        },
        {
          "label": "Anthropic Catalog #45",
          "url": "https://conjectures.claude.com/genome-gazing/45",
          "version_audited": "v3 · first public release"
        }
      ],
      "title": "Can protein models tell which parts of a protein fit together?",
      "short_title": "Protein pairing",
      "dek": "Four models recognised repeating patterns. The scores gave no reliable answer about which parts actually pair up. The physical question remains open.",
      "abstract": "The results give a reason to be cautious about using model confidence to infer physical pairing. The models could distinguish patterns very well while disagreeing about the proposed contacts. These data leave both pairing rules unresolved.",
      "stat_line": "Two scores gave conflicting rankings",
      "figures": [
        {
          "is_explainer": true,
          "mobile": {
            "html": "assets/explainers/c188-mobile.html",
            "hires": "assets/mobile/c188-mobile.png",
            "webp": "assets/mobile/c188-mobile.webp",
            "preview": "assets/mobile/c188-mobile-preview.webp",
            "height": 9093,
            "preview_height": 1107
          },
          "webp": "assets/cards/c188_c45_card0_explainer.webp",
          "hires": "assets/cards_hires/c188_c45_card0_explainer.png",
          "label": "Figure 1 · Overview",
          "title": "Pattern recognition and physical pairing",
          "caption": "Pattern recognition and physical pairing. The scores describe predictions on synthetic examples. Physical pairing remains unmeasured."
        },
        {
          "webp": "assets/cards/card1_grammar_vs_pairing.webp",
          "hires": "assets/cards_hires/card1_grammar_vs_pairing.png",
          "label": "Figure 2",
          "title": "Repeats compared with scrambled sequences",
          "caption": "Multi-metric comparison across four models on synthetic composition-matched #188 designs (plus separate #45 split ipTM row). Showing multiple metrics per model avoids single-metric selection. Exact unblocked p₂ₛ values ignore cycle grouping; physical binding remains unmeasured."
        },
        {
          "webp": "assets/cards/card3_md_starting_basin.webp",
          "hires": "assets/cards_hires/card3_md_starting_basin.png",
          "label": "Figure 3",
          "title": "Starting shapes in the simulations",
          "caption": "Seven 20 ns OpenMM MD trajectories (1-ns rolling mean; first saved frame t = 0.2 ns post-equilibration). MM1 (solid red, mean 6.08 Å, runs 4.89 & 7.26 Å) and R1 (dashed amber, mean 5.49 Å, runs 5.03 & 5.95 Å) started in extended helical hairpins; M1 (blue, mean 2.20 Å) started compact."
        },
        {
          "webp": "assets/cards/card2_c45_inversion.webp",
          "hires": "assets/cards_hires/card2_c45_inversion.png",
          "label": "Figure 4",
          "title": "Two confidence scores for six designs",
          "caption": "Boltz-2.2.1 two-chain (split) rankings for the six separate #45 designs (C(6,2) = 15 labelings). pLDDT AUROC 0.875 (p₂ₛ = 0.2667) vs. ipTM AUROC 0.000 (p₂ₛ = 0.1333); neither reaches p < 0.05. Single-chain mode: pLDDT p₂ₛ = 0.3333, ipTM flat at 0.0 (p₂ₛ = 1.0)."
        }
      ],
      "metrics_table": {
        "caption": "Ranking results across two tasks",
        "headers": [
          "Comparison",
          "Result"
        ],
        "rows": [
          [
            "Repeat versus scrambled",
            "93–100%"
          ],
          [
            "Proposed versus mismatched",
            "0–67%"
          ],
          [
            "Local confidence, separate test",
            "7 of 8"
          ],
          [
            "Interface confidence, separate test",
            "0 of 8"
          ]
        ]
      },
      "aside_summary": [
        {
          "k": "Finding",
          "v": "Two scores gave conflicting rankings"
        },
        {
          "k": "Scope",
          "v": "The same six designs contributed to eight comparisons."
        }
      ],
      "checklist": [
        "The same six designs contributed to eight comparisons.",
        "The first test drew its synthetic examples from one protein family. One model saw only a subset. The second test used synthetic examples and had just two predicted matches among its six two-chain designs. Simulations also began from different shapes, so differences in movement are hard to interpret. Neither test supplied direct measurements of which pairs bind."
      ],
      "technical_notes": [
        {
          "heading": "Data behind the comparison",
          "body": "Multi-metric check across the first test (#188, composition-matched synthetic designs grouped into 6 cycle blocks; unblocked exact two-sided permutation p₂ₛ ignores cycle correlation): ESM-2 anti-diagonal contact map scored 0.00 (p = 0.0001, inverted) while ESM-2 pseudo-log-likelihood (pll_mean) scored 0.653 (p = 0.336); ESMFold mean inter-arm PAE scored 0.667 (p = 0.291); Boltz-2 two-chain pLDDT scored 0.389 (p = 0.494) and ipTM scored 0.528 (p = 0.892); Chai-1 single-chain pTM (12 designs in AUROC, 16 total incl. 4 split) scored 0.667 (p = 0.548). OpenMM MD (7 × 20 ns = 140 ns) started MM1 and R1 from extended helical hairpins (4.1–4.5× larger water boxes) and M1 from a compact β-like fold."
        },
        {
          "heading": "Interpretation",
          "body": "The results give a reason to be cautious about using model confidence to infer physical pairing. The models could distinguish patterns very well while disagreeing about the proposed contacts. These data leave both pairing rules unresolved."
        },
        {
          "heading": "Scope of the numerical checks",
          "body": "The command python3 reproduce.py --audit 188-45 passed 27 checks on archived outputs. The two rankings above can also be counted directly in c45_boltz2_scores.csv. This verifies the reported scores without rerunning the models or establishing physical binding."
        }
      ],
      "bibtex": "@misc{hussey2027_188-45,\n  author = {Daniel R. Hussey},\n  title = {Can protein models tell which parts of a protein fit together?},\n  year = {2027},\n  url = {https://danhussey.github.io/conjecture-audit/#188-45}\n}",
      "chart": {
        "title": "Intended pairs ranked higher",
        "rows": [
          [
            "Local confidence",
            7
          ],
          [
            "Interface confidence",
            0
          ]
        ],
        "max": 8,
        "unit": " / 8",
        "note": "The same six designs contributed to eight comparisons."
      },
      "sections": [
        {
          "heading": "Why this matters",
          "paragraphs": [
            "Researchers use predicted structures to choose which ideas to pursue. A model can give a high score because a protein has a familiar pattern. That leaves room for a mistake if the scientific question concerns how two specific parts fit together."
          ]
        },
        {
          "heading": "The hypothesis",
          "paragraphs": [
            "Two proposals describe rules for how individual building blocks on neighbouring protein strands might pair up. One concerns repetitive bacterial proteins (#188), the other proteins from viruses that infect bacteria (#45). The review asks whether model scores can distinguish the pairings each rule predicts."
          ]
        },
        {
          "heading": "What we did",
          "paragraphs": [
            "The first comparison asked whether four models could distinguish repeating sequences from scrambled ones. A harder comparison kept the overall ingredients the same and asked whether scores favoured sequences that followed the proposed rule. A separate analysis of the second proposal compared two kinds of confidence score from the same model."
          ]
        },
        {
          "heading": "What we found",
          "paragraphs": [
            "For the bacterial proteins, the models ranked a repeating sequence above a scrambled one in roughly 93–100% of comparisons. On the harder question, the corresponding figures ranged from 0% to 67% across the reported scores. A random ranking averages 50%. A score of zero means the ranking ran entirely in the opposite direction.",
            "For the viral proteins (#45), six two-chain (split) designs gave eight comparisons between two intended matches and four decoys. Strand confidence (pLDDT) favoured intended matches in 7 of 8 comparisons (AUROC 0.875, exact unblocked two-sided permutation p = 0.2667). Interface confidence (ipTM) favoured them in 0 of 8 (AUROC 0.000, p = 0.1333). With C(6,2) = 15 possible labelings, neither reaches p < 0.05. In single-chain mode, pLDDT gave p = 0.3333 and ipTM was flat at 0.0 (p = 1.0)."
          ]
        },
        {
          "heading": "What we can conclude",
          "paragraphs": [
            "The results give a reason to be cautious about using model confidence to infer physical pairing. The models could distinguish patterns very well while disagreeing about the proposed contacts. These data leave both pairing rules unresolved."
          ]
        },
        {
          "heading": "What remains uncertain",
          "paragraphs": [
            "The first test drew its synthetic examples from one protein family. One model saw only a subset. The second test used synthetic examples and had just two predicted matches among its six two-chain designs. Simulations also began from different shapes, so differences in movement are hard to interpret. Neither test supplied direct measurements of which pairs bind.",
            "With two intended matches among six designs, there are just 15 possible choices of the two positive labels. The eight rankings share designs."
          ]
        },
        {
          "heading": "What would settle it",
          "paragraphs": [
            "The decisive evidence would be independently measured pairings across several unrelated families. Those measurements would let us judge which model scores, if any, predict actual contacts."
          ]
        },
        {
          "heading": "Reproduce the findings",
          "paragraphs": [
            "The command python3 reproduce.py --audit 188-45 passed 27 checks on archived outputs. The two rankings above can also be counted directly in c45_boltz2_scores.csv. This verifies the reported scores without rerunning the models or establishing physical binding."
          ]
        }
      ],
      "figure_note": "The scores describe predictions on synthetic examples. Physical pairing remains unmeasured.",
      "search_keywords": [
        "188",
        "45",
        "188-45",
        "protein",
        "pairing",
        "Bifidobacterium",
        "phage",
        "ESM",
        "ESM-2",
        "ESMFold",
        "Boltz",
        "Boltz-2",
        "Chai",
        "Chai-1",
        "OpenMM",
        "MD",
        "molecular dynamics",
        "AUROC",
        "pLDDT",
        "ipTM",
        "pTM",
        "PAE",
        "AMBER14SB",
        "TIP3P",
        "p ="
      ]
    },
    {
      "slug": "255",
      "conjecture_ids": [
        255
      ],
      "code": "#255",
      "verdict": "OBSERVATION",
      "domain": "Gut virus surveys",
      "date": "2 January 2027",
      "read_time": "2 min read",
      "colab_url": "https://colab.research.google.com/github/danhussey/conjecture-audit/blob/main/notebooks/audit_255_gubaphage.ipynb",
      "repro_cmd": "python3 reproduce.py --audit 255",
      "repro_files": [
        "reproduce/data/c255_gubaphage_basecall.csv",
        "reproduce/data/c255_uhgv_detected_ids.txt"
      ],
      "catalog_urls": [
        {
          "label": "Anthropic Catalog #255",
          "url": "https://conjectures.claude.com/genome-gazing/255",
          "version_audited": "v1"
        }
      ],
      "title": "How much can a sequencing method change our picture of gut viruses?",
      "short_title": "Gut viruses",
      "dek": "Two platforms detected 53 versus 3 reference genomes from the same virus group in one stool sample. For a comparison group, the order reversed.",
      "abstract": "The choice of platform was associated with a large difference in which viruses appeared in this specimen. Nanopore detected the most comparison genomes, making a general shortage of detections an incomplete explanation. A chemical change to DNA is one plausible explanation for the pattern.",
      "stat_line": "53 versus 3 reference matches",
      "figures": [
        {
          "is_explainer": true,
          "mobile": {
            "html": "assets/explainers/c255-mobile.html",
            "hires": "assets/mobile/c255-mobile.png",
            "webp": "assets/mobile/c255-mobile.webp",
            "preview": "assets/mobile/c255-mobile-preview.webp",
            "height": 9015,
            "preview_height": 1116
          },
          "webp": "assets/cards/c255_card0_explainer.webp",
          "hires": "assets/cards_hires/c255_card0_explainer.png",
          "label": "Figure 1 · Overview",
          "title": "Detecting gut viruses",
          "caption": "Detecting gut viruses. Counts refer to reference matches in one specimen. Several references can match the same virus."
        },
        {
          "webp": "assets/cards/c255_card1_same_stool_crossover.webp",
          "hires": "assets/cards_hires/c255_card1_same_stool_crossover.png",
          "label": "Figure 2",
          "title": "Reference matches in one stool sample",
          "caption": "Reference matches in stool 21BR240s1 against the 300-genome UHGV panel (141 Gubaphage + 159 GC-matched control references). Multiple references can match one virus, and Illumina also missed 40 of 53 HiFi matches."
        },
        {
          "webp": "assets/cards/c255_card2_context_collapse.webp",
          "hires": "assets/cards_hires/c255_card2_context_collapse.png",
          "label": "Figure 3",
          "title": "Reading errors by surrounding DNA letters",
          "caption": "Pooled sequenced-strand cytosine error by motif with 95% Wilson CIs (assuming independent bases; clustering widens uncertainty). R9.4.1 GCA error remained 16.3–21.1%; R10.4.1 GCA has 165 covered bases (11 errors)."
        },
        {
          "webp": "assets/cards/c255_card3_at_rich_islands.webp",
          "hires": "assets/cards_hires/c255_card3_at_rich_islands.png",
          "label": "Figure 4",
          "title": "Reading errors in regions rich in A and T",
          "caption": "Non-GCA cytosine error inside each genome's most AT-rich 1-kb window vs. rest of genome. Both R10.4.1 (14/242 bases) and R9.4.1 PromethION include only n = 1 genome."
        }
      ],
      "metrics_table": {
        "caption": "Reference genomes matched in stool 21BR240s1 (300-genome UHGV panel)",
        "headers": [
          "Platform",
          "Target refs (/141)",
          "Control refs (/159)"
        ],
        "rows": [
          [
            "PacBio HiFi",
            "53 (37.6%)",
            "12 (7.5%)"
          ],
          [
            "Nanopore R10.4.1",
            "3 (2.1%)",
            "23 (14.5%)"
          ],
          [
            "Illumina",
            "13 (9.2%)",
            "12 (7.5%)"
          ]
        ]
      },
      "aside_summary": [
        {
          "k": "Finding",
          "v": "53 versus 3 reference matches"
        },
        {
          "k": "Scope",
          "v": "One stool specimen. A single virus can match several references."
        }
      ],
      "checklist": [
        "One stool specimen. A single virus can match several references.",
        "There was only one specimen with this three-way comparison. The numbers count reference genomes meeting a detection rule. Closely related genomes may share matching reads, so subtracting 3 from 53 cannot establish that 50 distinct viruses were missed. Differences in sample preparation, coverage and similarity to reference genomes could also affect the counts."
      ],
      "technical_notes": [
        {
          "heading": "Data behind the comparison",
          "body": "In specimen 21BR240s1 (ENA PRJEB90666), the 300-genome UHGV panel comprised 141 Flandersviridae/Gubaphage references and 159 GC-matched controls. The 92 detected IDs present in c255_gubaphage_basecall.csv are listed in c255_uhgv_detected_ids.txt; the full 300-genome FASTA is external. Error rates are pooled across bases without genome clustering: R10.4.1 GCA had 11/165 errors (6.7%, Wilson 95% CI 3.8–11.5%) vs. non-GCA 676/2,770 (24.4%, 22.8–26.0%); R9.4.1 GCA error remained 16.3–21.1%. AT-rich 1-kb windows cover only n = 1 genome on R10.4.1 (14/242 bases, 5.8% [3.5–9.5%]) and n = 1 genome on R9.4.1 PromethION (1,002/3,149)."
        },
        {
          "heading": "Interpretation",
          "body": "The choice of platform was associated with a large difference in which viruses appeared in this specimen. Nanopore detected the most comparison genomes, making a general shortage of detections an incomplete explanation. A chemical change to DNA is one plausible explanation for the pattern."
        },
        {
          "heading": "Scope of the numerical checks",
          "body": "The command python3 reproduce.py --audit 255 passed 36 checks. For specimen 21BR240s1, the script counts distinct reference identifiers already present in the filtered table. It does not recheck the original read filtering or identify a chemical change."
        }
      ],
      "bibtex": "@misc{hussey2027_255,\n  author = {Daniel R. Hussey},\n  title = {How much can a sequencing method change our picture of gut viruses?},\n  year = {2027},\n  url = {https://danhussey.github.io/conjecture-audit/#255}\n}",
      "chart": {
        "title": "Reference genomes detected",
        "rows": [
          [
            "PacBio HiFi",
            53
          ],
          [
            "Nanopore",
            3
          ],
          [
            "Illumina",
            13
          ]
        ],
        "max": 53,
        "unit": "",
        "note": "One stool specimen. A single virus can match several references."
      },
      "sections": [
        {
          "heading": "Why this matters",
          "paragraphs": [
            "Surveys of gut viruses often rely on matching genetic material to known genomes. If the measurement method favours some groups, two surveys could appear to disagree about the biology even when they examine the same sample."
          ]
        },
        {
          "heading": "The hypothesis",
          "paragraphs": [
            "A proposal about gut viruses called Gubaphages (#255) suggests that chemical changes to their DNA make parts of it unusually hard for one sequencing technology to read. The detection gap and its chemical explanation are separate questions."
          ]
        },
        {
          "heading": "What we did",
          "paragraphs": [
            "The analysis compared three sets of sequencing results from one specimen against the same panel of reference genomes. It also counted detections for other viruses with similar DNA letter composition and compared how often the instruments misread particular letters."
          ]
        },
        {
          "heading": "What we found",
          "paragraphs": [
            "In the Nanopore data, the error rate for the DNA letter C varied from 6.7% to 24.4% depending on the surrounding letters. The corresponding Illumina rates were 1.5% and 1.7%.",
            "All three Nanopore target matches appeared among the 53 PacBio matches. The difference of 50 refers to reference identifiers in this sample."
          ]
        },
        {
          "heading": "What we can conclude",
          "paragraphs": [
            "The choice of platform was associated with a large difference in which viruses appeared in this specimen. Nanopore detected the most comparison genomes, making a general shortage of detections an incomplete explanation. A chemical change to DNA is one plausible explanation for the pattern."
          ]
        },
        {
          "heading": "What remains uncertain",
          "paragraphs": [
            "There was only one specimen with this three-way comparison. The numbers count reference genomes meeting a detection rule. Closely related genomes may share matching reads, so subtracting 3 from 53 cannot establish that 50 distinct viruses were missed. Differences in sample preparation, coverage and similarity to reference genomes could also affect the counts."
          ]
        },
        {
          "heading": "What would settle it",
          "paragraphs": [
            "Evidence from more independently collected specimens would show how often the gap recurs. Direct chemical evidence would be needed to identify a modification and tie it to the reading errors."
          ]
        },
        {
          "heading": "Reproduce the findings",
          "paragraphs": [
            "The command python3 reproduce.py --audit 255 passed 36 checks. For specimen 21BR240s1, the script counts distinct reference identifiers already present in the filtered table. It does not recheck the original read filtering or identify a chemical change."
          ]
        }
      ],
      "figure_note": "Counts refer to reference matches in one specimen. Several references can match the same virus.",
      "search_keywords": [
        "255",
        "gut",
        "virus",
        "virome",
        "gubaphage",
        "Flandersviridae",
        "phage",
        "PacBio",
        "HiFi",
        "Revio",
        "Nanopore",
        "ONT",
        "R10.4.1",
        "R9.4.1",
        "Illumina",
        "NextSeq",
        "ENA",
        "PRJEB90666",
        "PRJEB49168",
        "ERR15468882",
        "ERR15479330",
        "ERR15463326",
        "ERR7625372",
        "ERR7625319",
        "UHGV",
        "GCA",
        "AT-rich",
        "Fisher",
        "p =",
        "OR"
      ]
    },
    {
      "slug": "98",
      "conjecture_ids": [
        98
      ],
      "code": "#98",
      "verdict": "OBSERVATION",
      "domain": "Bacterial immunity",
      "date": "2 January 2027",
      "read_time": "2 min read",
      "colab_url": "https://colab.research.google.com/github/danhussey/conjecture-audit/blob/main/notebooks/audit_98_crispr.ipynb",
      "repro_cmd": "python3 reproduce.py --audit 98",
      "repro_files": [
        "reproduce/data/c98_crispr_sites.csv"
      ],
      "catalog_urls": [
        {
          "label": "Anthropic Catalog #98",
          "url": "https://conjectures.claude.com/genome-gazing/98",
          "version_audited": "v3 · first public release"
        }
      ],
      "title": "Why does DNA become harder to read near bacterial immune targets?",
      "short_title": "DNA reading errors",
      "dek": "In two bacterial species, sequencing errors clustered near sites recognised by a bacterial defence system. The cause remains unknown.",
      "abstract": "The association between candidate targets and reduced reading accuracy appeared in two species using different comparisons. The first species also offers evidence against a simple change in the majority DNA sequence. The data cannot establish that the defence system caused a chemical mark.",
      "stat_line": "21.37% versus 86.15% exact matches",
      "figures": [
        {
          "is_explainer": true,
          "mobile": {
            "html": "assets/explainers/c98-mobile.html",
            "hires": "assets/mobile/c98-mobile.png",
            "webp": "assets/mobile/c98-mobile.webp",
            "preview": "assets/mobile/c98-mobile-preview.webp",
            "height": 9564,
            "preview_height": 1112
          },
          "webp": "assets/cards/c98_card0_explainer.webp",
          "hires": "assets/cards_hires/c98_card0_explainer.png",
          "label": "Figure 1 · Overview",
          "title": "Reading accuracy at bacterial immune targets",
          "caption": "Reading accuracy at bacterial immune targets. In the first species, the five-site subset had 74 exact readings out of 1,157 (6.40%). Including the sixth site gives 303 out of 1,418 (21.37%)."
        },
        {
          "webp": "assets/cards/c98_card1_two_systems.webp",
          "hires": "assets/cards_hires/c98_card1_two_systems.png",
          "label": "Figure 2",
          "title": "Target and comparison sites in two species",
          "caption": "Flank-normalized accuracy ratios in two bacterial species. In A. aminovalerica, OR = 0.044 is for all 6 candidates pooled (21.37%); the 5-site subset (6.40%) has OR = 0.011. In F. columnare, exact MWU p = 4.1 × 10⁻⁹ is one-sided (≈ 8.2 × 10⁻⁹ two-sided); methylated GGCC median is 0.036 (n = 80)."
        },
        {
          "webp": "assets/cards/c98_card2_illumina_kill_test.webp",
          "hires": "assets/cards_hires/c98_card2_illumina_kill_test.png",
          "label": "Figure 3",
          "title": "Cross-checking the majority sequence",
          "caption": "Paired Illumina MiSeq vs. native Nanopore MinION across 114 A. aminovalerica sites, with zoomed inset for MAF 0.00–0.05 (111 of 114 sites). Four unguided TTC sites also fell below 60% exact with low Illumina MAF (down to aa_ctrl_30 at 33.0%)."
        },
        {
          "webp": "assets/cards/c98_card3_strand_offset.webp",
          "hires": "assets/cards_hires/c98_card3_strand_offset.png",
          "label": "Figure 4",
          "title": "Reading errors on opposite strands",
          "caption": "Pooled per-position peak errors on opposite read directions across the 5 disrupted A. aminovalerica sites (n+ = 589, n− = 568 reads). Nanopore reads both strands 5′→3′; reverse reads run 3′←5′ relative to the + reference. Both covalent adducts and asymmetric k-mer basecaller error can shift peaks across strands."
        }
      ],
      "metrics_table": {
        "caption": "Exact readings in the first species",
        "headers": [
          "Sites",
          "Exact readings",
          "Percentage"
        ],
        "rows": [
          [
            "All six candidates",
            "303 / 1,418",
            "21.37%"
          ],
          [
            "Five-site subset",
            "74 / 1,157",
            "6.40%"
          ],
          [
            "105 comparison sites",
            "20,678 / 24,003",
            "86.15%"
          ]
        ]
      },
      "aside_summary": [
        {
          "k": "Finding",
          "v": "21.37% versus 86.15% exact matches"
        },
        {
          "k": "Scope",
          "v": "One candidate site read normally. Leaving it out makes the difference look larger."
        }
      ],
      "checklist": [
        "One candidate site read normally. Leaving it out makes the difference look larger.",
        "Thousands of readings came from very few candidate locations. The sixth candidate shows how much the summary depends on which sites are included. The two species were assessed with different measures, and effects of local DNA sequence on instrument accuracy remain possible."
      ],
      "technical_notes": [
        {
          "heading": "Data behind the comparison",
          "body": "A. aminovalerica (SRR34988030 MinION + SRR35295652 MiSeq) counts exact 10-mers; pooled counts weight sites by depth. Five-site OR = 0.0110 (74/1,157 vs. 20,678/24,003); six-site pooled OR = 0.0437 (303/1,418 vs. 20,678/24,003). Both aa_sp20_mm6_5 (87.7% exact) and aa_sp3_mm6_4 (21.5% exact) have 6 mismatches. Four unguided TTC sites fell below 60% exact with low Illumina MAF: aa_ctrl_30 (33.0%, MAF 0.00565), aa_ctrl_10 (49.2%, MAF 0.000), aa_ctrl_40 (58.6%, MAF 0.00893), and aa_ctrl_74 (59.9%, MAF 0.00641). F. columnare (SRR23653020 GridION, no Illumina) uses PAM/flank ratios; exact MWU p = 4.093e-9 is one-sided."
        },
        {
          "heading": "Interpretation",
          "body": "The association between candidate targets and reduced reading accuracy appeared in two species using different comparisons. The first species also offers evidence against a simple change in the majority DNA sequence. The data cannot establish that the defence system caused a chemical mark."
        },
        {
          "heading": "Scope of the numerical checks",
          "body": "The command python3 reproduce.py --audit 98 passed 18 checks on archived site summaries. The pooled counts above use all six candidates in the first species. These checks cover summary arithmetic and leave the original site selection and chemistry unverified."
        }
      ],
      "bibtex": "@misc{hussey2027_98,\n  author = {Daniel R. Hussey},\n  title = {Why does DNA become harder to read near bacterial immune targets?},\n  year = {2027},\n  url = {https://danhussey.github.io/conjecture-audit/#98}\n}",
      "chart": {
        "title": "Exact readings in the first species",
        "rows": [
          [
            "All six candidates",
            21.37
          ],
          [
            "Five-site subset",
            6.4
          ],
          [
            "105 comparison sites",
            86.15
          ]
        ],
        "max": 100,
        "unit": "%",
        "note": "One candidate site read normally. Leaving it out makes the difference look larger."
      },
      "sections": [
        {
          "heading": "Why this matters",
          "paragraphs": [
            "An apparent change in a DNA sequence can come from the way an instrument reads it. Distinguishing a genuine sequence change from a reading error matters when interpreting how bacteria defend themselves against viruses."
          ]
        },
        {
          "heading": "The hypothesis",
          "paragraphs": [
            "The proposal (#98) asks whether a bacterial defence system called CRISPR can be associated with chemical marks at particular DNA sites. Those marks might alter how a sequencing instrument reads the DNA even when its underlying letters stay the same."
          ]
        },
        {
          "heading": "What we did",
          "paragraphs": [
            "The study compared how often Nanopore readings exactly matched a short reference sequence at candidate targets and at comparison sites. A second technology provided a cross-check in the first species. In another species, the analysis compared each site's accuracy with that of its immediate surroundings."
          ]
        },
        {
          "heading": "What we found",
          "paragraphs": [
            "In the first species (A. aminovalerica), 303 of 1,418 readings (21.37%, OR = 0.044) matched exactly across all six candidates, compared with 20,678 of 24,003 (86.15%) at 105 comparison sites. One candidate (aa_sp20, 6 mismatches) read normally at 87.7%. At the other five sites — including aa_sp3, which also has 6 mismatches (21.5%) — 74 of 1,157 readings (6.40%, OR = 0.011) matched exactly. Mismatch count alone does not separate those two outcomes. The second technology found no majority-sequence change at the six candidates (max MAF 0.0196), though four unguided TTC sites also fell below 60% exact accuracy with low Illumina MAF (33.0%–59.9%).",
            "In the second species (F. columnare, no Illumina cross-check in this dataset), all five close matches were harder to read than their surroundings. The median ratio of local accuracy to surrounding accuracy was 0.167 at those sites and 1.023 at 180 comparison sites (exact Mann–Whitney p = 4.1 × 10⁻⁹, one-sided; ≈ 8.2 × 10⁻⁹ two-sided). One target (fcol_sp13) sat in a 40.6%-exact flank (ratio 0.556), and the shifted-PAM control (fcol_sp1) had raw accuracy 48.3% (ratio 0.824 against a 58.6% flank)."
          ]
        },
        {
          "heading": "What we can conclude",
          "paragraphs": [
            "The association between candidate targets and reduced reading accuracy appeared in two species using different comparisons. The first species also offers evidence against a simple change in the majority DNA sequence. The data cannot establish that the defence system caused a chemical mark."
          ]
        },
        {
          "heading": "What remains uncertain",
          "paragraphs": [
            "Thousands of readings came from very few candidate locations. The sixth candidate shows how much the summary depends on which sites are included. The two species were assessed with different measures, and effects of local DNA sequence on instrument accuracy remain possible."
          ]
        },
        {
          "heading": "What would settle it",
          "paragraphs": [
            "Two questions need independent evidence. Is there a physical change to the DNA at these locations? If so, is the defence system responsible? The sequencing error pattern alone cannot answer either question."
          ]
        },
        {
          "heading": "Reproduce the findings",
          "paragraphs": [
            "The command python3 reproduce.py --audit 98 passed 18 checks on archived site summaries. The pooled counts above use all six candidates in the first species. These checks cover summary arithmetic and leave the original site selection and chemistry unverified."
          ]
        }
      ],
      "figure_note": "In the first species, the five-site subset had 74 exact readings out of 1,157 (6.40%). Including the sixth site gives 303 out of 1,418 (21.37%).",
      "search_keywords": [
        "98",
        "CRISPR",
        "Cas9",
        "Cascade",
        "PAM",
        "TTC",
        "NNNNNTAAA",
        "DNA",
        "Anaerocolumna",
        "aminovalerica",
        "Flavobacterium",
        "columnare",
        "ATCC 49512",
        "Nanopore",
        "MinION",
        "GridION",
        "Illumina",
        "MiSeq",
        "MEGAHIT",
        "SRA",
        "PRJNA1305322",
        "SRR35295652",
        "SRR34988030",
        "SRR23653020",
        "NC_016510.2",
        "GGCC",
        "MAF",
        "SNP",
        "p <",
        "p =",
        "OR"
      ]
    }
  ]
};
