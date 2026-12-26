---
title: "Structural Analysis & Concrete Design — 25 MCQs with Explanations"
description: "25 exam-level civil engineering MCQs covering determinacy, influence lines, moment distribution, Euler buckling, Mohr's circle, ACI 318 reinforced concrete beams/columns/slabs, prestressing, and steel connections."
subject: civil-engineering
subjectName: "Civil Engineering"
topic: structural-analysis-and-concrete-design
topicName: "Structural Analysis & Concrete Design"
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
    question: "A planar truss contains j joints, m members, and r external reaction components. What is the condition for it to be statically determinate internally and externally?"
    options:
      - "m − r = 2j"
      - "m + r = 3j"
      - "m + r = 2j"
      - "m = 2j + r"
    answer: 2
    explanation: "Each pin joint in a 2D plane provides two independent equilibrium equations (ΣFx = 0 and ΣFy = 0), totaling 2j equations. Unknowns comprise m axial member forces plus r support reactions. Hence determinacy requires m + r = 2j (assuming geometric stability)."
    keyConcept: "Static Determinacy of Plane Trusses"
    examTip: "For 3D space trusses, each joint gives 3 equilibrium equations, so the criterion becomes m + r = 3j."
    testedIn:
      - FPSC
      - KPPSC
  - id: 2
    question: "What is the degree of static indeterminacy of a fixed–fixed beam subjected to general transverse and horizontal loads?"
    options:
      - "2"
      - "1"
      - "4"
      - "3"
    answer: 3
    explanation: "Each fixed support resists three reaction components (vertical, horizontal, and moment), producing r = 6 total unknowns. In 2D statics there are only 3 global equilibrium equations (ΣFx, ΣFy, ΣM). Therefore, degree of indeterminacy = 6 − 3 = 3."
    keyConcept: "Indeterminacy of Beams and Frames"
    examTip: "If only vertical loads act (no axial force), a fixed–fixed beam reduces to 2nd-degree indeterminate."
    testedIn:
      - PPSC
      - KPPSC
  - id: 3
    question: "What is the midpoint deflection of a simply supported beam (span L, flexural rigidity EI) carrying a central point load P?"
    options:
      - "5wL⁴ / (384EI)"
      - "PL³ / (48EI)"
      - "PL³ / (3EI)"
      - "PL² / (16EI)"
    answer: 1
    explanation: "Double integration of EI·y'' = M(x) for a simply supported beam with central concentrated load P yields maximum deflection δ = PL³ / (48EI) at mid-span, and end slope θ = PL² / (16EI)."
    keyConcept: "Standard Beam Deflection Formulas"
    examTip: "Memorize the classic quartet: Cantilever tip P = PL³/3EI; Cantilever UDL = wL⁴/8EI; SS center P = PL³/48EI; SS UDL = 5wL⁴/384EI."
    testedIn:
      - FPSC
      - NTS
  - id: 4
    question: "What is the maximum bending moment at the fixed end of a propped cantilever beam of span L carrying a uniform load w across its entire length?"
    options:
      - "wL² / 2"
      - "wL² / 8"
      - "wL² / 16"
      - "wL² / 12"
    answer: 1
    explanation: "By compatibility (zero deflection at the roller prop), the prop carries reaction R = (3/8)wL while the fixed end takes (5/8)wL. Summing moments about the fixed support yields M_fixed = wL²/2 − (3/8)wL² = wL² / 8 (hogging)."
    keyConcept: "Propped Cantilever Bending Moments"
    examTip: "For a fixed–fixed beam with UDL, end moments are wL²/12 (hogging) and mid-span moment is wL²/24 (sagging)."
    testedIn:
      - FPSC
      - PPSC
  - id: 5
    question: "In Hardy Cross's moment distribution method, what is the 'carry-over factor' (COF) for a prismatic beam member whose far end is FIXED?"
    options:
      - "0"
      - "+1.0"
      - "−0.5"
      - "+0.5"
    answer: 3
    explanation: "When a moment M is applied to the near hinged end of a uniform prismatic beam while the far end stays rigidly fixed against rotation, slope-deflection equations prove an induced moment of exactly +M/2 develops at the far end (COF = +1/2)."
    keyConcept: "Moment Distribution Carry-Over Factor"
    examTip: "Relative stiffness is 4EI/L for a fixed far end, and 3EI/L (with COF = 0) for a pinned far end."
    testedIn:
      - FPSC
      - KPPSC
  - id: 6
    question: "What does an 'influence line' (ILD) for a structural beam plot along the horizontal axis?"
    options:
      - "The variation of a specific function (reaction, shear, or moment) at one fixed point as a unit moving load travels across the span"
      - "The bending moment diagram under a fixed dead load"
      - "The thermal expansion coefficient versus temperature"
      - "The exact deflected shape under wind pressure"
    answer: 0
    explanation: "Unlike a shear/moment diagram (which plots variation along the entire beam for a stationary load), an influence line holds one section fixed and charts its response as a 1 kN unit load crosses the bridge—essential for highway/rail live-load placement."
    keyConcept: "Influence Lines and Müller-Breslau Principle"
    examTip: "Müller-Breslau principle: releasing the restraint produces a deflected shape directly proportional to the ILD."
    testedIn:
      - PPSC
      - KPPSC
  - id: 7
    question: "According to Euler's column buckling formula Pcr = π²EI / (KL)², what is the theoretical effective length factor (K) for a column fixed at BOTH ends?"
    options:
      - "0.7"
      - "2.0"
      - "1.0"
      - "0.5"
    answer: 3
    explanation: "Both ends clamped against rotation create inflection points at quarter-heights (L/4 from each end), leaving an effective pin-ended buckling segment of Le = 0.5L. Thus a fixed–fixed column carries 4× the Euler critical load of a pinned–pinned column."
    keyConcept: "Euler Buckling Effective Length Factors"
    examTip: "Theoretical K values: Pinned–Pinned = 1.0; Fixed–Fixed = 0.5; Fixed–Pinned = 0.7; Fixed–Free (flagpole) = 2.0."
    testedIn:
      - FPSC
      - NTS
  - id: 8
    question: "For a 2D state of plane stress with normal stresses σx, σy and shear stress τxy, what is the radius R of Mohr's circle?"
    options:
      - "(σx + σy) / 2"
      - "sqrt(((σx − σy) / 2)² + τxy²)"
      - "sqrt(σx² + σy²)"
      - "|σx − σy|"
    answer: 1
    explanation: "Mohr's circle is centered on the normal-stress axis at σ_avg = (σx + σy)/2. Plotting coordinates (σx, τxy) gives hypotenuse radius R = sqrt(((σx − σy)/2)² + τxy²), which also equals the absolute maximum in-plane shear stress τmax."
    keyConcept: "Mohr's Circle and Principal Stresses"
    examTip: "Principal stresses equal σ1,2 = σ_avg ± R; principal planes always experience zero shear stress."
    testedIn:
      - FPSC
      - PPSC
  - id: 9
    question: "In a rectangular beam cross-section of width b and depth d, how does the maximum transverse shear stress (τmax) compare to the average shear stress (τavg = V/bd)?"
    options:
      - "τmax = 2.0 × τavg"
      - "τmax = 1.33 × τavg"
      - "τmax = τavg uniformly"
      - "τmax = 1.5 × τavg (occurring at the neutral axis)"
    answer: 3
    explanation: "From Jourawski's formula τ = VQ / (Ib), shear stress varies parabolically across a rectangle—zero at the top and bottom fibers and peaking at the centroidal neutral axis at (3/2)·(V/bd) = 1.5 × τavg."
    keyConcept: "Shear Stress Distribution in Beams"
    examTip: "Circular cross-section: τmax = (4/3)·τavg; Triangle (neutral axis): τmax = 1.5·τavg (occurs at h/2, not centroid)."
    testedIn:
      - PPSC
      - NTS
  - id: 10
    question: "What is the 'kern' (middle-third rule) of a rectangular masonry or concrete column section of width b subjected to eccentric axial compression?"
    options:
      - "Resultant load must stay within the middle third (|e| ≤ b/6) to prevent any tensile stress in the section"
      - "Load must lie strictly at the extreme edge"
      - "Steel reinforcement must be placed outside the mortar"
      - "Eccentricity e must exceed b/2"
    answer: 0
    explanation: "Combined stress equals σ = P/A ± (P·e·y)/I. For a rectangle, setting minimum edge stress to zero yields P/(bd) = 6Pe/(b²d), solving to e = b/6 on either side of the centroid—defining a tension-free core width of b/3."
    keyConcept: "Middle-Third Rule (No Tension Criterion)"
    examTip: "For a circular solid column of diameter D, the no-tension kern diameter equals D/4 (e ≤ D/8)."
    testedIn:
      - FPSC
      - KPPSC
  - id: 11
    question: "In ACI 318 Strength Design (Ultimate Strength Design) of reinforced concrete, what is the standard load-combination factor equation for dead load (D) and live load (L)?"
    options:
      - "U = 1.0D + 1.0L"
      - "U = 1.4D + 1.7L"
      - "U = 0.9D + 1.0L"
      - "U = 1.2D + 1.6L"
    answer: 3
    explanation: "Modern ACI 318 (and Building Code of Pakistan) specifies factored ultimate load U = 1.2D + 1.6L (or 1.4D when dead load governs alone). Dead loads receive a smaller factor because their magnitude is known with much lower statistical uncertainty than live loads."
    keyConcept: "ACI 318 Factored Load Combinations"
    examTip: "Older ACI codes used 1.4D + 1.7L; current ACI 318 uses 1.2D + 1.6L."
    testedIn:
      - FPSC
      - PPSC
  - id: 12
    question: "Why do reinforced concrete design codes intentionally favor 'under-reinforced' beams over 'over-reinforced' beams?"
    options:
      - "Concrete fails slowly with wide visible cracks before steel yields"
      - "Under-reinforced beams cost more steel"
      - "Under-reinforced beams fail in a ductile manner—steel yields first with large deflections and warning cracks before concrete crushes"
      - "Over-reinforced beams crack less under snow"
    answer: 2
    explanation: "In an under-reinforced section, tension steel reaches yield strain before extreme-fiber concrete reaches ultimate crushing strain (0.003). This gives ample visible deflection and cracking warning prior to collapse, unlike sudden brittle explosive crushing in over-reinforced sections."
    keyConcept: "Ductile Under-Reinforced Beam Design"
    examTip: "ACI 318 guarantees tension-controlled ductility (φ = 0.90) by keeping net tensile steel strain εt ≥ 0.005."
    testedIn:
      - FPSC
      - KPPSC
  - id: 13
    question: "Under ACI 318 Whitney's equivalent rectangular stress block for concrete with f'c ≤ 28 MPa (4000 psi), what are the stress intensity and depth factor β1?"
    options:
      - "Stress = 1.0 f'c and β1 = 1.0"
      - "Stress = 0.50 f'c and β1 = 0.75"
      - "Stress = 0.85 f'c and β1 = 0.85"
      - "Stress = 0.67 f'c and β1 = 0.65"
    answer: 2
    explanation: "Whitney's stress block replaces the curved concrete compression diagram with a uniform block of magnitude 0.85 f'c extending depth a = β1·c from the compression fiber. Factor β1 equals 0.85 up to f'c = 28 MPa, stepping down linearly above it to 0.65."
    keyConcept: "Whitney Equivalent Stress Block"
    examTip: "Maximum assumed usable concrete compressive strain in ACI 318 is εcu = 0.003."
    testedIn:
      - FPSC
      - PPSC
  - id: 14
    question: "Under ACI 318, what is the primary purpose of vertical steel stirrups placed inside a reinforced concrete beam?"
    options:
      - "To resist diagonal tension (shear forces) and hold longitudinal reinforcement in proper cage alignment"
      - "To stop moisture from leaving the formwork"
      - "To resist longitudinal flexural tension at mid-span"
      - "To increase concrete unit weight"
    answer: 0
    explanation: "Near supports where shear force peaks, principal tensile stresses act roughly at 45°, producing diagonal cracking. Closed vertical stirrups cross those cracks, arresting brittle diagonal-tension failure while also providing lateral confinement during concrete placement."
    keyConcept: "Shear Reinforcement (Stirrups)"
    examTip: "Critical design section for shear near a face-bearing support is located at distance d from the face of the support."
    testedIn:
      - PPSC
      - NTS
  - id: 15
    question: "In reinforced concrete columns, what is the primary structural distinction between 'spirally reinforced' and 'tied' columns?"
    options:
      - "Continuous spiral hoops provide superior core confinement, greater ductility, and higher strength reduction factor (φ = 0.75 vs. 0.65)"
      - "Tied columns require no longitudinal steel bars"
      - "Tied columns always fail silently with zero deflection"
      - "Spirals are made exclusively of timber"
    answer: 0
    explanation: "After outer cover concrete spalls under severe overload, tightly wound circular spirals continue confining the concrete core triaxially, imparting remarkable toughness and post-peak ductility. ACI 318 therefore rewards spiral columns with φ = 0.75 compared with φ = 0.65 for tied columns."
    keyConcept: "Tied vs. Spiral RC Columns"
    examTip: "ACI minimum/maximum longitudinal steel ratio in tied/spiral columns is 1% to 8% of gross area Ag."
    testedIn:
      - FPSC
      - KPPSC
  - id: 16
    question: "What distinguishes a 'one-way slab' from a 'two-way slab' in reinforced concrete building floors?"
    options:
      - "Two-way slabs must be thicker than 500 mm"
      - "Ratio of long span to short span (L / S): if L/S ≥ 2, bending acts predominantly one way across the short span"
      - "One-way slabs carry loads in concrete only without rebar"
      - "One-way slabs are always triangular"
    answer: 1
    explanation: "When rectangular slab panel length L is at least twice its width S, stiffness along the short direction dominates and over 95% of load transfers parallel to S (one-way slab). For L/S < 2, flexural curvature occurs appreciably along both axes (two-way slab)."
    keyConcept: "One-Way vs. Two-Way Slab Behavior"
    examTip: "In one-way slabs, main flexural steel runs along the short span S; shrinkage/temperature steel runs along L."
    testedIn:
      - PPSC
      - NTS
  - id: 17
    question: "In prestressed concrete design, what is the key difference between 'pre-tensioning' and 'post-tensioning'?"
    options:
      - "Pre-tensioning induces tension inside the concrete rather than compression"
      - "Pre-tensioning uses bamboo while post-tensioning uses steel"
      - "In pre-tensioning, tendons are stressed BEFORE concrete is cast; in post-tensioning, tendons are stressed AFTER concrete hardens inside ducts"
      - "Post-tensioning cannot be performed at bridge sites"
    answer: 2
    explanation: "Pre-tensioning tensions high-strength steel strands between rigid factory abutments, pours concrete around them, and releases strands once cured—relying on bond transfer. Post-tensioning threads tendons through sheaths cast in concrete and jacks them against end anchorages after strength gain."
    keyConcept: "Pre-Tensioning vs. Post-Tensioning"
    examTip: "Pre-tensioning suits precast factory beams/sleepers; post-tensioning excels for long cast-in-situ box-girder bridges."
    testedIn:
      - FPSC
      - PPSC
  - id: 18
    question: "Which chemical compound (Bogue's compound) in Ordinary Portland Cement contributes predominantly to EARLY strength gain (first 7 days)?"
    options:
      - "Gypsum (CaSO4·2H2O)"
      - "Dicalcium silicate (C2S — Belite)"
      - "Tricalcium silicate (C3S — Alite)"
      - "Tetracalcium aluminoferrite (C4AF)"
    answer: 2
    explanation: "C3S hydrates rapidly with moderate-to-high heat evolution, driving most initial setting strength over the first 7 to 28 days. C2S hydrates slowly over months to build long-term ultimate strength, while C3A causes flash setting (retarded by adding gypsum)."
    keyConcept: "Bogue Compounds of Portland Cement"
    examTip: "C3S = early strength; C2S = late/ultimate strength; C3A = flash set & sulfate attack; Gypsum = retarder."
    testedIn:
      - FPSC
      - KPPSC
  - id: 19
    question: "Why is a 'development length' (Ld) specified for deformed reinforcing bars in concrete structures?"
    options:
      - "To embed sufficient bar length so steel–concrete bond transfers the bar's full yield stress without pull-out failure"
      - "To protect workers from sunburn on site"
      - "To keep concrete color consistent"
      - "To speed up truck unloading"
    answer: 0
    explanation: "A reinforcing bar cannot develop its yield capacity instantaneously at a cut end. Adequate embedment length past critical moment sections builds mechanical interlock along deformed ribs so tension transfers cleanly into concrete via bond stress instead of slipping out."
    keyConcept: "Bond Stress and Development Length"
    examTip: "Standard 90° or 180° hooks reduce required embedment length sharply where tight column widths limit straight bars."
    testedIn:
      - PPSC
      - KPPSC
  - id: 20
    question: "According to ACI 318, what is the standard minimum clear concrete cover required for cast-in-place reinforcing steel in footings cast directly against and permanently exposed to earth?"
    options:
      - "20 mm (3/4 in)"
      - "50 mm (2 in)"
      - "40 mm (1.5 in)"
      - "75 mm (3 in)"
    answer: 3
    explanation: "Concrete poured directly against soil faces irregular excavation tolerances, ground moisture, and aggressive ions. ACI 318 mandates 75 mm (3 in) clear cover to safeguard steel against corrosion and ensure fire durability (versus 40 mm for interior beams/columns)."
    keyConcept: "Minimum Clear Concrete Cover"
    examTip: "Remember ACI cover trio: Slab (interior) = 20 mm; Beam/Column = 40 mm; Cast against earth = 75 mm."
    testedIn:
      - FPSC
      - NTS
  - id: 21
    question: "What is 'plastic hinge' formation in plastic analysis of steel or ductile reinforced concrete frames?"
    options:
      - "An elastic buckling failure of slender rods"
      - "A localized cross-section that yields completely at plastic moment Mp and rotates at nearly constant moment until a collapse mechanism forms"
      - "A rubber hinge installed in expansion joints"
      - "A sudden brittle shear fracture of column concrete"
    answer: 1
    explanation: "Once extreme fibers reach yield and yielding spreads across the full depth, the section reaches its plastic moment Mp and rotates freely under constant moment, shedding extra load to less-stressed sections. Collapse occurs only once enough hinges form to create a kinematic mechanism."
    keyConcept: "Plastic Analysis and Shape Factor"
    examTip: "Shape factor S = Mp / My = Zp / Ze equals 1.5 for a rectangle and ~1.12–1.15 for standard steel I-sections."
    testedIn:
      - FPSC
      - KPPSC
  - id: 22
    question: "What is the approximate modulus of elasticity of normal-weight concrete (Ec in MPa) specified by ACI 318?"
    options:
      - "Ec = 250 × sqrt(f'c) MPa"
      - "Ec = 4700 × sqrt(f'c) MPa"
      - "Ec = 200,000 MPa"
      - "Ec = 1000 × f'c MPa"
    answer: 1
    explanation: "ACI 318 expresses concrete stiffness empirically as Ec = 4700·sqrt(f'c) in SI units (or 57,000·sqrt(f'c) in psi) for normal-weight concrete (~2400 kg/m³). For comparison, structural reinforcing steel has Es ≈ 200,000 MPa (200 GPa)."
    keyConcept: "Modulus of Elasticity of Concrete"
    examTip: "For 28 MPa concrete, Ec ≈ 4700 × 5.29 ≈ 24,870 MPa (~25 GPa), yielding modular ratio n ≈ 8."
    testedIn:
      - PPSC
      - KPPSC
  - id: 23
    question: "In reinforced concrete retaining walls, which structural phenomenon governs failure when horizontal earth-pressure forces overcome base friction?"
    options:
      - "Sliding instability (typically requiring factor of safety ≥ 1.5 against sliding)"
      - "Flexural fatigue of the parapet"
      - "Creep buckling of the backfill sand"
      - "Punching shear at the top coping"
    answer: 0
    explanation: "Cantilever retaining walls are checked against three global stability modes: overturning (FS ≥ 2.0), sliding (FS ≥ 1.5), and bearing capacity beneath the toe (FS ≥ 3.0). A concrete shear key beneath the footing adds passive soil resistance to boost sliding safety."
    keyConcept: "Retaining Wall Stability Checks"
    examTip: "Provide weep holes and granular filter drainage behind stems to relieve destructive hydrostatic water pressure."
    testedIn:
      - FPSC
      - PPSC
  - id: 24
    question: "In a simply supported steel I-beam under pure vertical bending, which component carries the MAJORITY of the bending moment versus the MAJORITY of the vertical shear force?"
    options:
      - "Stiffeners carry all bending moment"
      - "Web carries bending; flanges carry shear"
      - "Both carry equal shear uniformly"
      - "Flanges carry most bending moment; web carries most vertical shear force"
    answer: 3
    explanation: "Concentrating steel area inside top and bottom flanges maximizes second moment of area (I) and section modulus (S) far from the neutral axis to resist bending efficiently. Meanwhile, the thin vertical web spans between flanges and resists shear stress distribution."
    keyConcept: "I-Beam Structural Efficiency"
    examTip: "Transverse web stiffeners prevent diagonal shear buckling in deep, slender steel plate girders."
    testedIn:
      - PPSC
      - NTS
  - id: 25
    question: "What causes 'creep' deformation in hardened structural concrete over months and years?"
    options:
      - "Short-term elastic impact from passing cars"
      - "Chemical neutralization by atmospheric nitrogen"
      - "Sustained long-term compressive stress gradually expelling adsorbed water from C–S–H gel pores"
      - "Freeze–thaw spalling at road curbs"
    answer: 2
    explanation: "Unlike shrinkage (which occurs even without load), creep is time-dependent strain under sustained stress caused by moisture migration and viscous sliding in hydrated cement paste. Creep increases long-term beam deflections roughly 2 to 3 times immediate elastic deflection."
    keyConcept: "Creep vs. Shrinkage in Concrete"
    examTip: "Adding compression steel (A's) in beams significantly reduces long-term creep deflection multipliers (λΔ)."
    testedIn:
      - FPSC
      - KPPSC
---
