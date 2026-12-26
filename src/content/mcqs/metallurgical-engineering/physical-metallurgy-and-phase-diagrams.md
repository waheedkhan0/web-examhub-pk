---
title: Physical Metallurgy & Phase Diagrams — 25 MCQs with Explanations
description: 25 exam-level metallurgical engineering MCQs covering crystal structures, defects, diffusion, lever rule, Fe-Fe3C invariant reactions, TTT/CCT diagrams, and strengthening mechanisms.
subject: metallurgical-engineering
subjectName: Metallurgical Engineering
topic: physical-metallurgy-and-phase-diagrams
topicName: Physical Metallurgy & Phase Diagrams
author: ExamHub.pk
updatedDate: "2026-12-26"
difficulty: Exam-Level
targetExams:
  - FPSC
  - PPSC
  - KPPSC
  - NTS
questions:
  - id: 1
    question: How many atoms belong effectively to a single Face-Centered Cubic (FCC) unit cell, and what is its Atomic Packing Factor (APF)?
    options:
      - 6 atoms, APF = 0.74
      - 4 atoms, APF = 0.74
      - 4 atoms, APF = 0.52
      - 2 atoms, APF = 0.68
    answer: 1
    explanation: An FCC cell holds 8 corner atoms (8 × 1/8 = 1) plus 6 face-centered atoms (6 × 1/2 = 3), totaling 4 atoms with an APF of 0.74—the maximum possible packing density for equal hard spheres.
    keyConcept: FCC Crystal Structure
    examTip: Memorize BCC = 2 atoms, APF 0.68, CN 8; FCC = 4 atoms, APF 0.74, CN 12; HCP = 6 atoms, APF 0.74, CN 12.
    testedIn:
      - FPSC
      - PPSC
      - NTS
  - id: 2
    question: What is the closest-packed slip system family in Face-Centered Cubic (FCC) metals such as aluminum and copper?
    options:
      - "{0001}<1120>"
      - "{111}<110>"
      - "{110}<111>"
      - "{100}<001>"
    answer: 1
    explanation: FCC metals slip along four closest-packed {111} planes in three close-packed <110> directions, yielding 12 independent slip systems. This abundant slip explains why FCC metals remain ductile even at cryogenic temperatures.
    keyConcept: FCC Slip Systems & Ductility
    examTip: FCC = {111}<110> (no ductile-to-brittle transition); BCC = {110}<111> (shows sharp DBTT).
    testedIn:
      - FPSC
      - KPPSC
  - id: 3
    question: Which crystal defect is directly responsible for macroscopic plastic deformation in crystalline metals at stresses far below the theoretical shear strength?
    options:
      - Dislocation (line defect)
      - Frenkel pair
      - Schottky vacancy
      - Twin boundary only
    answer: 0
    explanation: Plastic slip proceeds by gliding dislocations step by step across slip planes rather than shearing an entire atomic plane simultaneously, reducing the required shear stress by roughly three orders of magnitude below the theoretical bond-breaking stress.
    keyConcept: Dislocations & Plastic Slip
    examTip: Edge dislocation Burgers vector is perpendicular to the line; screw dislocation Burgers vector is parallel to the line.
    testedIn:
      - FPSC
      - PPSC
      - NTS
  - id: 4
    question: "According to the Hall-Petch relationship (σy = σ0 + ky · d⁻¹/²), refining the grain size (d) of a polycrystalline metal:"
    options:
      - Converts BCC metals into FCC metals
      - Eliminates all elastic deformation
      - Decreases both yield strength and toughness
      - Increases yield strength because more grain boundaries impede dislocation motion
    answer: 3
    explanation: Grain boundaries disrupt slip plane continuity and force dislocations to pile up. Finer grains pack more boundary area per unit volume, simultaneously raising yield strength and—uniquely among strengthening methods—improving fracture toughness.
    keyConcept: Hall-Petch Grain Boundary Strengthening
    examTip: Grain refinement is the only classic strengthening mechanism that improves both strength and toughness together.
    testedIn:
      - FPSC
      - KPPSC
      - NTS
  - id: 5
    question: According to the Hume-Rothery rules, which condition is NOT required to form an extensive substitutional solid solution between two metals?
    options:
      - Identical crystal structure
      - Atomic radii differing by less than about 15%
      - Identical melting point
      - Similar electronegativity
    answer: 2
    explanation: Hume-Rothery rules require atomic size mismatch under ~15%, same crystal structure, comparable electronegativity, and similar valence. Complete solubility occurs in Cu-Ni despite their melting points differing by nearly 370 °C.
    keyConcept: Hume-Rothery Solubility Rules
    examTip: Small solute atoms like C, N, H, B fit between host atoms as interstitial solutions instead of substituting.
    testedIn:
      - FPSC
      - PPSC
  - id: 6
    question: In the Gibbs Phase Rule for condensed systems at constant pressure (P + F = C + 1), how many degrees of freedom exist at a binary eutectic invariant point?
    options:
      - "3"
      - "0"
      - "1"
      - "2"
    answer: 1
    explanation: At a binary (C = 2) eutectic point, three phases (L, α, β) coexist in equilibrium (P = 3). Thus F = C + 1 - P = 2 + 1 - 3 = 0, meaning both temperature and phase compositions are completely fixed.
    keyConcept: Gibbs Phase Rule
    examTip: At any invariant point (eutectic, eutectoid, peritectic) in a binary diagram at constant pressure, F = 0.
    testedIn:
      - FPSC
      - KPPSC
      - NTS
  - id: 7
    question: In the Fe-Fe3C phase diagram, which invariant reaction occurs at 1493 °C and 0.17 wt% carbon?
    options:
      - "Peritectic: δ + L → γ"
      - "Monotectic: L1 → α + L2"
      - "Eutectoid: γ → α + Fe3C"
      - "Eutectic: L → γ + Fe3C"
    answer: 0
    explanation: "The Fe-Fe3C system features three classic invariant reactions: peritectic at 1493 °C (δ + L → γ), eutectic at 1147 °C and 4.3 wt% C (L → γ + Fe3C, forming ledeburite), and eutectoid at 727 °C and 0.76 wt% C (γ → α + Fe3C, pearlite)."
    keyConcept: Iron-Carbon Invariant Reactions
    examTip: "Memorize all three temperatures: Peritectic 1493 °C, Eutectic 1147 °C (4.3% C), Eutectoid 727 °C (0.76% C)."
    testedIn:
      - FPSC
      - KPPSC
  - id: 8
    question: Using the Lever Rule on a binary alloy of overall composition C0 = 30% B lying inside an α + L tie-line where Cα = 20% B and CL = 45% B, what is the weight fraction of solid α?
    options:
      - "0.40"
      - "0.60"
      - "0.20"
      - "0.80"
    answer: 1
    explanation: By the inverse lever arm rule, fraction of solid α = (CL - C0) / (CL - Cα) = (45 - 30) / (45 - 20) = 15 / 25 = 0.60 (60 wt%). The closer C0 is to α, the larger the fraction of α.
    keyConcept: Binary Lever Rule Calculation
    examTip: Always take the opposite arm on the tie line divided by total tie-line length.
    testedIn:
      - FPSC
      - PPSC
      - NTS
  - id: 9
    question: "In hypoeutectoid steel (e.g., 0.4 wt% C) cooled slowly from the austenite region to room temperature, the microconstituent that forms along prior austenite grain boundaries first is:"
    options:
      - Proeutectoid cementite
      - Bainite
      - Ledeburite
      - Proeutectoid alpha ferrite
    answer: 3
    explanation: Hypoeutectoid steels contain less than 0.76 wt% C, so cooling crosses the A3 line before A1, precipitating soft proeutectoid ferrite at austenite grain boundaries. At 727 °C, the remaining austenite transforms into lamellar pearlite.
    keyConcept: Hypoeutectoid Steel Microstructure
    examTip: Below 0.76% C → proeutectoid ferrite first; above 0.76% C → proeutectoid cementite network first.
    testedIn:
      - FPSC
      - KPPSC
  - id: 10
    question: Why does carbon steel with 0.02–0.76 wt% C achieve higher carbon solubility in austenite (γ-Fe) than in room-temperature ferrite (α-Fe)?
    options:
      - FCC austenite possesses larger octahedral interstitial sites than BCC ferrite
      - Carbon atoms become smaller in FCC iron
      - FCC iron has a lower atomic packing factor than BCC iron
      - BCC ferrite is liquid at room temperature
    answer: 0
    explanation: Even though FCC iron is packed more densely overall (APF 0.74 vs 0.68), its octahedral interstitial voids are geometrically much larger than those in BCC iron, dissolving up to 2.14 wt% C at 1147 °C versus only 0.022 wt% C in α-Fe.
    keyConcept: Interstitial Carbon Solubility
    examTip: That abrupt solubility drop during quenching traps carbon in BCC/BCT iron, creating hard martensite.
    testedIn:
      - FPSC
      - KPPSC
  - id: 11
    question: Which crystal structure does as-quenched carbon martensite possess?
    options:
      - Hexagonal Close-Packed (HCP)
      - Face-Centered Cubic (FCC)
      - Body-Centered Tetragonal (BCT)
      - Simple Cubic (SC)
    answer: 2
    explanation: Rapid quenching denies carbon atoms time to diffuse out to form cementite. Trapped carbon atoms distort the BCC iron lattice along one axis into a supersaturated Body-Centered Tetragonal (BCT) structure with high hardness and internal strain.
    keyConcept: Martensitic Transformation
    examTip: Martensite formation is diffusionless and athermal—fraction formed depends on temperature below Ms, not hold time.
    testedIn:
      - FPSC
      - PPSC
      - NTS
  - id: 12
    question: Which Fick's Law governs steady-state atomic diffusion where concentration gradient does not change with time?
    options:
      - Stokes' Law
      - Fourier's Law of radiation
      - "Fick's Second Law: ∂C/∂t = D (∂²C/∂x²)"
      - "Fick's First Law: J = -D (dC/dx)"
    answer: 3
    explanation: Fick's First Law links steady-state diffusion flux J linearly to the concentration gradient dC/dx via the diffusion coefficient D. The negative sign indicates net diffusion flows down the gradient from high to low concentration.
    keyConcept: Fick's Laws of Diffusion
    examTip: Use First Law for steady-state membrane flux; use Second Law (error function solution) for non-steady carburizing.
    testedIn:
      - FPSC
      - KPPSC
  - id: 13
    question: Which temperature dependence describes the diffusion coefficient D in solids?
    options:
      - Independent of temperature above 0 °C
      - Inversely proportional to T²
      - Linearly proportional to temperature T
      - "Arrhenius exponential: D = D0 exp(-Qd / RT)"
    answer: 3
    explanation: Solid-state diffusion is thermally activated, so D increases exponentially with absolute temperature T in Kelvin following the Arrhenius law. Small increases in carburizing or annealing temperature produce dramatic jumps in diffusion rate.
    keyConcept: Arrhenius Diffusion Equation
    examTip: Interstitial diffusion (C in Fe) has a much lower activation energy Qd than substitutional vacancy diffusion.
    testedIn:
      - FPSC
      - KPPSC
      - NTS
  - id: 14
    question: "The Kirkendall effect demonstrates experimentally that:"
    options:
      - Atoms never diffuse in solid metals
      - Vacancy diffusion of two species in a diffusion couple proceeds at unequal rates
      - Grain boundaries melt before bulk grains
      - Pure metals melt over a wide temperature range
    answer: 1
    explanation: When inert marker wires placed at the interface between two metals (like Cu and brass) migrate during annealing, it proves one species diffuses faster than the other via a vacancy mechanism, creating net mass flow and occasional Kirkendall porosity.
    keyConcept: Kirkendall Effect
    examTip: Direct proof that substitutional diffusion uses vacancies rather than simple pairwise atomic ring exchange.
    testedIn:
      - FPSC
      - KPPSC
  - id: 15
    question: In a plain carbon steel TTT (Time-Temperature-Transformation) diagram, which microconstituent forms isothermally at temperatures between the pearlite nose (~550 °C) and the Ms line?
    options:
      - Coarse pearlite
      - Bainite
      - Spheroidite
      - Delta ferrite
    answer: 1
    explanation: Below the pearlite nose, carbon diffusion slows while nucleation accelerates, yielding bainite—an acicular, non-lamellar mixture of ferrite and fine cementite particles. Upper bainite is feathery; lower bainite contains finer carbides and offers great toughness.
    keyConcept: TTT Diagram & Bainite
    examTip: Isothermal holding just above Ms produces bainite (austempering) without brittle as-quenched martensite.
    testedIn:
      - FPSC
      - PPSC
  - id: 16
    question: What effect do most common steel alloying elements (except cobalt) have on the position of the pearlite nose on a TTT diagram?
    options:
      - Shift the nose right, delaying transformation and increasing hardenability
      - Eliminate the Ms temperature entirely
      - Shift the nose left, reducing hardenability
      - Raise the eutectic melting point above 1600 °C
    answer: 0
    explanation: Elements like Cr, Mo, Mn, and Ni slow carbon diffusion and austenite decomposition, shifting the TTT curves to the right. That gives heat-treaters more time to miss the nose during slower oil or air quenches, boosting hardenability.
    keyConcept: Alloying & Hardenability
    examTip: "Cobalt is the classic exception: it actually speeds pearlite formation and shifts the nose slightly left."
    testedIn:
      - FPSC
      - KPPSC
  - id: 17
    question: In aluminum alloy 2024 or 7075, what is the sequence of precipitate phases during aging after solution treatment and quenching?
    options:
      - Supersaturated α → GP zones → θ'' → θ' → stable incoherent θ (CuAl2)
      - Stable θ → θ' → θ'' → GP zones
      - Pure liquid → eutectic → ferrite
      - Martensite → pearlite → graphite
    answer: 0
    explanation: Age hardening proceeds from coherent solute-rich Guinier-Preston (GP) zones through semi-coherent intermediate precipitates (θ'', θ') to incoherent equilibrium θ. Peak strength occurs near coherent/semi-coherent stages; overaging coarsens θ and softens the alloy.
    keyConcept: Precipitation (Age) Hardening
    examTip: "Requirement for age hardening: solid solubility must decrease steeply as temperature drops."
    testedIn:
      - FPSC
      - KPPSC
      - NTS
  - id: 18
    question: Which phenomenon during cold-working causes a metal's yield strength and hardness to rise while ductility drops?
    options:
      - Strain hardening (work hardening) from rising dislocation density and entanglement
      - Thermal softening
      - Dynamic recrystallization
      - Grain coarsening
    answer: 0
    explanation: Plastic deformation multiplies dislocations from roughly 10⁶ to 10¹² cm⁻². Dislocations intersect, jog, and pile up into tangled cell walls, resisting further glide so higher stress is needed for continued yielding.
    keyConcept: Strain Hardening Mechanism
    examTip: "Remember the classic metal trio: Recovery (stress relief) → Recrystallization (new strain-free grains) → Grain growth."
    testedIn:
      - FPSC
      - PPSC
  - id: 19
    question: During annealing of a cold-worked pure metal, the recrystallization temperature is roughly what fraction of the absolute melting temperature (Tm in Kelvin)?
    options:
      - 1.05 Tm
      - 0.33 to 0.50 Tm
      - 0.10 to 0.20 Tm
      - 0.80 to 0.90 Tm
    answer: 1
    explanation: Recrystallization replaces distorted high-dislocation grains with fresh strain-free equiaxed grains by thermally activated nucleation and boundary migration. It drops slightly with heavier prior cold work and rises when solute impurities pin boundaries.
    keyConcept: Recrystallization Temperature
    examTip: Hot working takes place above recrystallization temperature; cold working takes place below it.
    testedIn:
      - FPSC
      - PPSC
      - NTS
  - id: 20
    question: What causes the 'yield point phenomenon' (upper/lower yield points and Lüders bands) in annealed low-carbon steels?
    options:
      - Graphite flakes in iron
      - Interstitial C and N atoms forming Cottrell atmospheres that pin dislocations
      - Excessive nickel addition
      - Grain boundary melting
    answer: 1
    explanation: Small interstitial carbon and nitrogen atoms segregate into tensile stress zones around edge dislocations (Cottrell atmospheres). Once applied stress rips dislocations free, deformation propagates suddenly at a lower stress, producing visible Lüders stretcher strains.
    keyConcept: Cottrell Atmospheres & Yield Point
    examTip: A light temper-rolling skin pass (~1%) before sheet stamping frees dislocations and eliminates ugly stretcher strains.
    testedIn:
      - FPSC
      - KPPSC
  - id: 21
    question: In cast irons, which element strongly promotes graphitization (forming gray iron graphite flakes instead of brittle white iron cementite)?
    options:
      - Tellurium
      - Chromium
      - Silicon
      - Sulfur
    answer: 2
    explanation: Silicon destabilizes iron carbide (Fe3C), promoting decomposition into equilibrium graphite plus iron during slow cooling. Sulfur, chromium, and tellurium act as carbide stabilizers favoring white cast iron.
    keyConcept: Cast Iron Graphitization
    examTip: Adding small amounts of magnesium (Mg) or cerium (Ce) spheroidizes graphite into ductile (nodular) cast iron.
    testedIn:
      - FPSC
      - PPSC
  - id: 22
    question: What is the approximate Carbon Equivalent (CE) distinction separating steels from cast irons on the Fe-C phase diagram?
    options:
      - 0.76 wt% C
      - 0.2 wt% C
      - 6.67 wt% C
      - 2.14 wt% C
    answer: 3
    explanation: Alloys up to roughly 2.14 wt% C (maximum carbon solubility in austenite at 1147 °C) are classified as steels, while alloys from 2.14 to ~4.5 wt% C undergo eutectic solidification and are classified as cast irons. Pure cementite Fe3C contains 6.67 wt% C.
    keyConcept: Steels vs Cast Irons
    examTip: "Key Fe-C markers: 0.022% max in α, 0.76% eutectoid, 2.14% max in γ, 4.3% eutectic, 6.67% Fe3C."
    testedIn:
      - FPSC
      - PPSC
      - NTS
  - id: 23
    question: Which crystal plane Miller index corresponds to a plane parallel to the y- and z-axes that intercepts the x-axis at 1 unit length?
    options:
      - (111)
      - (011)
      - (100)
      - (001)
    answer: 2
    explanation: "Miller indices take reciprocals of the axis intercepts: (1, ∞, ∞) → reciprocals (1/1, 1/∞, 1/∞) = (100). Parallel planes have zero index on those axes."
    keyConcept: Miller Indices of Planes
    examTip: "Notation check: (hkl) = single plane, {hkl} = plane family, [uvw] = direction, <uvw> = direction family."
    testedIn:
      - FPSC
      - KPPSC
      - NTS
  - id: 24
    question: "According to Bragg's Law (nλ = 2d sin θ), X-ray diffraction peaks from crystalline planes occur when:"
    options:
      - Angle θ equals zero degrees
      - Specimen is completely amorphous
      - Path difference between rays reflected by adjacent planes equals an integer multiple of wavelength λ
      - X-rays are absorbed completely by free electrons
    answer: 2
    explanation: Constructive interference occurs whenever waves reflecting off parallel atomic planes separated by interplanar spacing d travel an extra path 2d sin θ = nλ. XRD uses this to identify phases, lattice parameters, and residual stresses.
    keyConcept: Bragg's Law & XRD
    examTip: Remember θ in Bragg's Law is the grazing angle to the plane—diffractometers plot 2θ on the x-axis.
    testedIn:
      - FPSC
      - KPPSC
  - id: 25
    question: Which phenomenon describes the rapid, brittle cleavage fracture of BCC metals like low-carbon steel when cooled below a critical temperature?
    options:
      - Superplasticity
      - Sensitization
      - Piezoelectricity
      - Ductile-to-Brittle Transition (DBT)
    answer: 3
    explanation: Because BCC lattice friction (Peierls stress) rises steeply at low temperature, yield stress eventually surpasses cleavage fracture stress, causing catastrophic brittle failure—famously seen in WWII Liberty ships. FCC metals lack this sharp transition.
    keyConcept: Ductile-to-Brittle Transition
    examTip: Nickel additions and fine grain size shift the DBTT downward, making steel safer for cryogenic vessels.
    testedIn:
      - FPSC
      - PPSC
---
