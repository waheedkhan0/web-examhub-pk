---
title: "Geotechnical & Foundation Engineering — 25 MCQs with Explanations"
description: "25 exam-level civil engineering MCQs covering soil phase relationships, USCS classification, Proctor compaction, effective stress, consolidation, shear strength, earth pressure, bearing capacity, and pile foundations."
subject: civil-engineering
subjectName: "Civil Engineering"
topic: geotechnical-and-foundation-engineering
topicName: "Geotechnical & Foundation Engineering"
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
    question: "In soil phase relationships, how is 'void ratio' (e) related to 'porosity' (n)?"
    options:
      - "e = (1 − n) / n"
      - "e = n × (1 + n)"
      - "e = n² / 2"
      - "e = n / (1 − n)"
    answer: 3
    explanation: "Void ratio is e = Vv/Vs (voids over solids), whereas porosity is n = Vv/V (voids over total volume). Substituting Vs = V − Vv and dividing numerator and denominator by V gives e = n/(1 − n), and inversely n = e/(1 + e)."
    keyConcept: "Void Ratio and Porosity Relationship"
    examTip: "Porosity n is always strictly < 1 (or < 100%), while void ratio e can exceed 1.0 in soft clays and peats."
    testedIn:
      - FPSC
      - NTS
  - id: 2
    question: "Which fundamental identity links void ratio (e), degree of saturation (S), water content (w), and specific gravity of soil solids (Gs)?"
    options:
      - "S·Gs = w·e"
      - "S·e = w·Gs"
      - "w = S·e·Gs"
      - "S·w = e·Gs"
    answer: 1
    explanation: "Starting from w = Ww/Ws = (Vw·γw)/(Vs·Gs·γw) and substituting Vw = S·Vv and e = Vv/Vs yields w = S·e / Gs. Rearranging gives the universally tested geotechnical relation S·e = w·Gs."
    keyConcept: "Fundamental Soil Phase Equation"
    examTip: "For fully saturated soil (S = 1), e simplifies directly to w × Gs."
    testedIn:
      - FPSC
      - PPSC
  - id: 3
    question: "In the Unified Soil Classification System (USCS), a clean sand (SW, well-graded sand) must satisfy which two gradation criteria?"
    options:
      - "Cu < 2 and Cc > 5"
      - "Cu ≥ 6 and Cc between 1 and 3"
      - "Cu ≥ 4 and Cc between 1 and 3"
      - "PI > 50 and LL < 30"
    answer: 1
    explanation: "The coefficient of uniformity Cu = D60/D10 measures particle-size spread, while coefficient of curvature Cc = D30²/(D10·D60) verifies smooth curve shape. USCS requires Cu ≥ 6 and 1 ≤ Cc ≤ 3 for well-graded sand (SW), and Cu ≥ 4 with 1 ≤ Cc ≤ 3 for well-graded gravel (GW)."
    keyConcept: "USCS Gradation Parameters (Cu and Cc)"
    examTip: "Remember: 6 for Sand (SW), 4 for Gravel (GW), and Cc always between 1 and 3."
    testedIn:
      - PPSC
      - KPPSC
  - id: 4
    question: "What does the 'zero air-voids curve' (100% saturation line) represent on a Proctor soil compaction plot (dry density vs. moisture content)?"
    options:
      - "The theoretical maximum dry density achievable at a given water content if all entrapped air were completely expelled"
      - "The minimum possible dry density of loose sand"
      - "The shear strength envelope at failure"
      - "The exact laboratory Optimum Moisture Content"
    answer: 0
    explanation: "Setting degree of saturation S = 1 in γd = (Gs·γw) / (1 + e) yields γd,zav = (Gs·γw) / (1 + w·Gs). Because field rollers cannot remove every microscopic air pocket, real compaction curves always lie strictly below and to the left of the ZAV curve."
    keyConcept: "Standard & Modified Proctor Compaction"
    examTip: "Raising compactive effort (Modified vs. Standard Proctor) increases maximum dry density (MDD) and LOWERS optimum moisture content (OMC)."
    testedIn:
      - FPSC
      - NTS
  - id: 5
    question: "According to Terzaghi's effective stress principle in saturated soils, effective normal stress (σ') equals:"
    options:
      - "Pore-water pressure divided by total stress"
      - "Total normal stress minus pore-water pressure (σ' = σ − u)"
      - "Total normal stress plus pore-water pressure (σ' = σ + u)"
      - "Shear stress minus cohesion"
    answer: 1
    explanation: "Water carries normal pressure but zero static shear stress. Soil skeleton deformation, volume compression, and shear strength are therefore governed strictly by the intergranular contact stress σ' = σ − u, where u is pore-water pressure."
    keyConcept: "Terzaghi's Effective Stress Principle"
    examTip: "Rising groundwater table increases pore pressure u, lowers effective stress σ', and cuts shear strength and bearing capacity."
    testedIn:
      - FPSC
      - KPPSC
  - id: 6
    question: "What is the 'critical hydraulic gradient' (ic) at which upward seepage causes quicksand (boiling) condition in cohesionless sand?"
    options:
      - "ic = e × Gs"
      - "ic = (Gs − 1) / (1 + e)"
      - "ic = (1 + e) / (Gs − 1)"
      - "ic = Gs / (1 − e)"
    answer: 1
    explanation: "Quicksand occurs when upward seepage force reduces effective vertical stress to zero: γ' = ic·γw. Since buoyant unit weight is γ' = ((Gs − 1)/(1 + e))·γw, equating gives ic = (Gs − 1)/(1 + e), typically hovering near 1.0 for quartz sands."
    keyConcept: "Quicksand / Boiling Critical Gradient"
    examTip: "Note that quicksand is a hydraulic condition (zero effective stress), not a special type of sand."
    testedIn:
      - FPSC
      - PPSC
  - id: 7
    question: "How does a 'constant-head permeameter' differ from a 'falling-head permeameter' in laboratory soil permeability testing?"
    options:
      - "Constant-head suits coarse-grained permeable soils (sand/gravel); falling-head suits fine-grained low-permeability soils (silt/clay)"
      - "Falling-head tests work only for coarse boulders"
      - "Neither test relies on Darcy's law"
      - "Constant-head tests measure plastic clay exclusively"
    answer: 0
    explanation: "Clean sands transmit measurable water volumes rapidly under a fixed head difference, making constant-head tests fast and reliable. Low-permeability clays pass negligible discharge, so tracking a slowly dropping standpipe head in a falling-head apparatus ensures precise readings."
    keyConcept: "Laboratory Permeability Tests"
    examTip: "For stratified layered soils, horizontal permeability kh is always greater than or equal to vertical permeability kv."
    testedIn:
      - PPSC
      - KPPSC
  - id: 8
    question: "What is the physical cause of 'primary consolidation' settlement in saturated fine-grained clay layers?"
    options:
      - "Thermal expansion under sunlight"
      - "Instantaneous elastic compression of quartz mineral grains"
      - "Horizontal erosion by river waves"
      - "Gradual time-dependent expulsion of pore water from clay voids as excess pore-water pressure dissipates under applied load"
    answer: 3
    explanation: "When load hits saturated clay, incompressible pore water initially absorbs the entire stress increase (Δu = Δσ). Because clay permeability is tiny, water drains slowly over months or decades, transferring stress onto the soil skeleton and shrinking void volume."
    keyConcept: "Terzaghi's Consolidation Theory"
    examTip: "Time factor Tv = (cv·t) / Hdr²; with double drainage (top and bottom sand layers), drainage path Hdr = H/2, consolidating 4× faster!"
    testedIn:
      - FPSC
      - KPPSC
  - id: 9
    question: "In geotechnical engineering, a clay soil is classified as 'overconsolidated' (OCR > 1) when:"
    options:
      - "It contains no mineral clay flakes"
      - "Its void ratio equals zero"
      - "Its past maximum effective overburden pressure (preconsolidation stress σ'c) exceeded its current effective overburden pressure (σ'0)"
      - "Its water content exceeds 200%"
    answer: 2
    explanation: "Overconsolidation Ratio OCR = σ'c / σ'0 compares historical peak pressure (from eroded glaciers, stripped overburden, or past desiccation) to today's stress. Overconsolidated clays settle much less under loads below σ'c (governed by smaller recompression index Cr than Cc)."
    keyConcept: "Overconsolidation Ratio (OCR)"
    examTip: "OCR = 1 → normally consolidated (NC); OCR > 1 → overconsolidated (OC); OCR < 1 → underconsolidated (still settling)."
    testedIn:
      - FPSC
      - PPSC
  - id: 10
    question: "What is the Mohr–Coulomb failure criterion expressing the shear strength (τf) of a cohesive–frictional soil?"
    options:
      - "τf = c' + σ'·tan φ'"
      - "τf = c' × σ' × φ'"
      - "τf = c − σ'·sin φ'"
      - "τf = σ' / tan φ'"
    answer: 0
    explanation: "Shear resistance along a potential slip plane combines two mechanisms: chemical/electrostatic cohesion intercept c' (independent of normal stress) plus interparticle friction proportional to effective normal stress (σ'·tan φ'), defining a straight failure envelope on Mohr's plane."
    keyConcept: "Mohr-Coulomb Shear Strength Envelope"
    examTip: "For pure clean dry sand, c' = 0; for saturated clay under rapid undrained loading (φu = 0), τf = cu."
    testedIn:
      - FPSC
      - NTS
  - id: 11
    question: "Which triaxial shear test procedure best simulates rapid embankment construction over a saturated soft clay layer where water has no time to drain?"
    options:
      - "California Bearing Ratio (CBR) test"
      - "Permeability constant-head test"
      - "Unconsolidated–Undrained (UU) test"
      - "Consolidated–Drained (CD) test"
    answer: 2
    explanation: "In a UU test, neither consolidation nor drainage is allowed during confining stress or axial shearing, replicating rapid short-term loading of low-permeability saturated clay. It yields undrained shear strength cu (half the deviator stress at failure, with φu = 0)."
    keyConcept: "Triaxial Tests (UU, CU, CD)"
    examTip: "UU = short-term end-of-construction clay stability; CD = long-term drained stability; CU = staged loading with pore-pressure monitoring."
    testedIn:
      - PPSC
      - KPPSC
  - id: 12
    question: "Which field test uses a 63.5 kg hammer dropped repeatedly through 76 cm to measure penetration resistance (N-value) of granular soils?"
    options:
      - "Vane shear test (VST)"
      - "Plate load test (PLT)"
      - "Standard Penetration Test (SPT)"
      - "Cone penetration test (CPT)"
    answer: 2
    explanation: "SPT drives a split-spoon sampler 45 cm into the borehole bottom; N equals the blow count for the final 30 cm (12 in). The N-value correlates empirically with sand relative density, friction angle φ, allowable bearing pressure, and liquefaction potential."
    keyConcept: "Standard Penetration Test (SPT)"
    examTip: "Use Vane Shear Test (VST) for soft sensitive saturated clays where SPT blow counts are too low and erratic."
    testedIn:
      - FPSC
      - NTS
  - id: 13
    question: "According to Rankine's earth-pressure theory for a cohesionless horizontal backfill with friction angle φ, what is the active earth-pressure coefficient (Ka)?"
    options:
      - "(1 + sin φ) / (1 − sin φ) = tan²(45° + φ/2)"
      - "1 − sin φ"
      - "sin φ / cos φ"
      - "(1 − sin φ) / (1 + sin φ) = tan²(45° − φ/2)"
    answer: 3
    explanation: "When a retaining wall yields slightly away from the soil, lateral stress drops to the active plastic limit Ka = (1 − sin φ)/(1 + sin φ). For typical sand (φ = 30°), Ka = 1/3, while passive coefficient Kp = 1/Ka = 3."
    keyConcept: "Rankine Active vs. Passive Pressure"
    examTip: "At-rest coefficient (no wall movement) follows Jaky's formula: K0 = 1 − sin φ. Order: Ka < K0 < Kp."
    testedIn:
      - FPSC
      - KPPSC
  - id: 14
    question: "How does 'soil liquefaction' occur during strong earthquakes in loose, saturated fine sandy deposits?"
    options:
      - "Clay minerals freeze solid instantly"
      - "Bedrock fractures upward through dry gravel"
      - "Sand particles chemically dissolve into groundwater"
      - "Cyclic seismic shaking spikes pore-water pressure up to total overburden stress, driving effective stress and shear strength near zero"
    answer: 3
    explanation: "Rapid cyclic shear strains force loose sand grains into tighter packing, but undrained pore water cannot escape fast enough. Pore pressure u climbs until u ≈ σ, collapsing effective stress σ' = 0 so the ground behaves transiently like a dense liquid."
    keyConcept: "Seismic Soil Liquefaction"
    examTip: "Mitigate liquefaction via vibro-compaction, stone columns, deep dynamic compaction, or dewatering/densification."
    testedIn:
      - PPSC
      - KPPSC
  - id: 15
    question: "In Terzaghi's bearing capacity equation for a shallow strip footing on purely cohesive saturated clay (φ = 0, Nc = 5.7, Nq = 1, Nγ = 0), ultimate bearing capacity qu equals:"
    options:
      - "9·c exclusively"
      - "5.7·c + γ·Df"
      - "0.5·γ·B·Nγ"
      - "c + γ·Df"
    answer: 1
    explanation: "Terzaghi's general equation is qu = c·Nc + q·Nq + 0.5·γ·B·Nγ. For undrained clay (φ = 0), substituting Nc = 5.7, Nq = 1, and Nγ = 0 reduces ultimate capacity to qu = 5.7·c + γ·Df (independent of footing width B!)."
    keyConcept: "Terzaghi's Shallow Foundation Bearing Capacity"
    examTip: "Notice that for a square footing on clay, Terzaghi applies a 1.3 shape factor to Nc: 1.3 × 5.7·c = 7.4·c."
    testedIn:
      - FPSC
      - PPSC
  - id: 16
    question: "What is the key difference between 'gross allowable bearing capacity' and 'net allowable bearing capacity' of a shallow footing?"
    options:
      - "Gross pressure is measured in meters while net is in tons"
      - "Net capacity includes only seismic wind loads"
      - "Net pressure ignores the factor of safety completely"
      - "Net capacity subtracts the removed overburden soil pressure (γ·Df) at foundation level before dividing by the factor of safety"
    answer: 3
    explanation: "Soil already supported overburden pressure q = γ·Df prior to excavation. Net ultimate capacity equals qnu = qu − γ·Df, and net allowable capacity equals qna = qnu / FS (gross allowable adds q back: qga = qna + γ·Df)."
    keyConcept: "Gross vs. Net Bearing Capacity"
    examTip: "Always verify whether structural footing loads include backfill weight when comparing against net vs. gross values."
    testedIn:
      - PPSC
      - NTS
  - id: 17
    question: "What is 'negative skin friction' (downdrag) on a deep pile foundation?"
    options:
      - "Upward buoyancy force lifting piles during floods"
      - "Friction loss inside hollow concrete pipes"
      - "Downward drag force applied to a pile when surrounding soft compressible soil settles more than the pile itself"
      - "Electrical corrosion between steel rebar and clay"
    answer: 2
    explanation: "When fresh fill, dewatering, or consolidation causes soft clay to sink downward relative to a stiff end-bearing pile, shaft friction reverses direction and pulls DOWN on the pile—adding extra compressive load instead of helping carry structural weight."
    keyConcept: "Negative Skin Friction on Piles"
    examTip: "Bitumen slip coatings or preloading soft fill reduce downdrag loads on end-bearing piles."
    testedIn:
      - FPSC
      - KPPSC
  - id: 18
    question: "What is the primary distinction between a 'mat (raft) foundation' and an 'isolated spread footing'?"
    options:
      - "Mats cannot be used beneath high-rise buildings"
      - "A mat foundation is a single continuous thick RC slab covering the entire building footprint, tying columns together to reduce differential settlement"
      - "Isolated footings support multiple towers on one slab"
      - "Rafts are constructed strictly out of timber piles"
    answer: 1
    explanation: "When weak soils cause individual footings to cover more than 50% of the building plan area—or when high differential settlement risks exist—a continuous mat distributes column loads uniformly across the entire footprint and bridges local soft pockets."
    keyConcept: "Mat (Raft) Foundations"
    examTip: "A 'compensated/floating raft' excavates soil weight equal to building weight, yielding near-zero net stress increase."
    testedIn:
      - PPSC
      - NTS
  - id: 19
    question: "According to Boussinesq's stress distribution theory for a point load Q on an elastic soil surface, how does vertical stress increase (Δσz) vary directly beneath the load with depth z?"
    options:
      - "Inversely with z² (Δσz = 3Q / (2πz²))"
      - "Constant with depth z"
      - "Inversely with z (1/z)"
      - "Inversely with z³ (1/z³)"
    answer: 0
    explanation: "Boussinesq's closed-form solution for a surface point load in a homogeneous elastic half-space yields Δσz = (3Q / 2πz²)·[1 / (1 + (r/z)²)]^(5/2). Directly below the load (r = 0), stress decays rapidly as 1/z² (pressure bulbs)."
    keyConcept: "Boussinesq Vertical Stress Distribution"
    examTip: "Significant stress bulb depth for a square footing of width B extends roughly 2B (where Δσz drops to ~10% of contact pressure)."
    testedIn:
      - FPSC
      - KPPSC
  - id: 20
    question: "In slope stability analysis of an infinite dry cohesionless sand slope with angle β and friction angle φ, what is the factor of safety (FS) against sliding?"
    options:
      - "FS = tan φ / tan β"
      - "FS = sin β / cos φ"
      - "FS = β / φ"
      - "FS = tan β / tan φ"
    answer: 0
    explanation: "Resolving weight W into shear component W·sin β and normal component W·cos β along the slip plane gives FS = (W·cos β·tan φ) / (W·sin β) = tan φ / tan β. Therefore, dry sand remains stable only up to its angle of repose (β ≤ φ)."
    keyConcept: "Infinite Slope Stability"
    examTip: "With steady parallel groundwater seepage up to the ground surface, FS drops by roughly HALF (γ'/γsat)."
    testedIn:
      - FPSC
      - PPSC
  - id: 21
    question: "What does 'group efficiency' (ηg) below 1.0 imply for closely spaced friction piles driven into soft clay?"
    options:
      - "Each pile doubles its strength automatically"
      - "Water drains upward faster than concrete cures"
      - "Overlapping stress bulbs reduce total group load capacity below the sum of individual single-pile capacities"
      - "Pile tips lift above the ground surface"
    answer: 2
    explanation: "When friction piles sit too close (center-to-center spacing < 2.5–3D), their stressed soil zones overlap and the group can punch downward as a single block. Capacity equals the lesser of block-shear failure and sum of individual piles."
    keyConcept: "Pile Group Spacing and Efficiency"
    examTip: "Minimum recommended pile spacing is typically 2.5D to 3.0D center-to-center (D = pile diameter)."
    testedIn:
      - PPSC
      - KPPSC
  - id: 22
    question: "Which field stabilization technique is most effective for improving loose granular sandy soils to depths of 10–25 m without installing structural piles?"
    options:
      - "Vibroflotation (vibro-compaction) using a vibrating probe and water jets"
      - "Spreading thin lime paste over grass"
      - "Applying asphalt emulsion spray"
      - "Painting the surface with epoxy primer"
    answer: 0
    explanation: "Vibroflotation inserts a deep cylindrical vibrator with flushing water jets into loose sands; radial vibrations collapse loose particle arches into dense packing while adding granular backfill. In contrast, lime stabilization works chemically on expansive plastic clays."
    keyConcept: "Ground Improvement Methods"
    examTip: "Lime/cement stabilization → expansive clays; Vibroflotation/dynamic compaction → loose clean sands."
    testedIn:
      - FPSC
      - PPSC
  - id: 23
    question: "What is the purpose of plotting a 'flow net' beneath a concrete gravity dam or sheet-pile wall?"
    options:
      - "To graphically determine seepage discharge, pore-water uplift pressures, and exit hydraulic gradient against piping"
      - "To calculate concrete rebar spacing"
      - "To measure earthquake acceleration spectra"
      - "To schedule truck excavation trips"
    answer: 0
    explanation: "Flow nets pair mutually orthogonal flow lines and equipotential lines solving Laplace's 2D seepage equation. Counting flow channels (Nf) and potential drops (Nd) yields seepage q = k·H·(Nf/Nd) and reveals dangerous exit gradients at the downstream toe."
    keyConcept: "Flow Nets and Piping Safety"
    examTip: "A downstream exit gradient exceeding ic / FS causes backward piping erosion; lengthen flow path with a cutoff wall or apron."
    testedIn:
      - FPSC
      - KPPSC
  - id: 24
    question: "In soil classification, what defines an 'expansive clay' (like black cotton soil) dominated by the clay mineral montmorillonite?"
    options:
      - "Low plasticity index and zero shrinkage"
      - "High permeability equal to gravel"
      - "Inability to absorb any water molecules"
      - "Very high specific surface area and huge swell–shrink volume changes upon wetting and drying"
    answer: 3
    explanation: "Montmorillonite's weakly bonded expanding 2:1 silicate sheet lattice attracts thick interlayer water films, causing massive swelling during monsoons and deep polygonal cracking in droughts. Kaolinite, by contrast, is relatively stable and non-expansive."
    keyConcept: "Clay Mineralogy (Montmorillonite vs. Kaolinite)"
    examTip: "Activity (A = PI / % clay fraction) above 1.25 indicates active expansive clays requiring deep under-reamed piles or stabilization."
    testedIn:
      - PPSC
      - NTS
  - id: 25
    question: "What does the 'sensitivity' (St) of a natural clay measure?"
    options:
      - "Sensitivity of clay to sunlight color fading"
      - "Rate of lime dissolution in rainwater"
      - "Ratio of undisturbed unconfined compressive strength to completely remolded unconfined strength at constant water content"
      - "Ratio of sand to gravel percentage"
    answer: 2
    explanation: "Disturbing or excavating flocculated marine clays breaks delicate interparticle bonds, sharply dropping shear strength. Sensitivity St = qu(undisturbed) / qu(remolded); St > 8 denotes 'extra-sensitive' or 'quick' clays prone to catastrophic flow slides."
    keyConcept: "Clay Sensitivity and Thixotropy"
    examTip: "Thixotropy describes the partial, time-dependent recovery of shear strength when remolded clay rests undisturbed."
    testedIn:
      - FPSC
      - KPPSC
---
