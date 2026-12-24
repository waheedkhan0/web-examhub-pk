---
title: Hydraulics, Surveying & Structural Mechanics — 15 MCQs with Explanations
description: 15 unique exam-level civil engineering MCQs covering Bernoulli's equation, open-channel flow, surveying errors, stress/strain, beams, trusses, and pavement design.
subject: civil-engineering
subjectName: Civil Engineering
topic: hydraulics-surveying-and-transport
topicName: Hydraulics, Surveying & Structural Mechanics
author: ExamHub.pk
updatedDate: "2026-12-23"
difficulty: Exam-Level
targetExams:
  - FPSC
  - PPSC
  - KPPSC
  - NTS
questions:
  - id: 1
    question: "Bernoulli's equation for steady, incompressible, inviscid fluid flow along a streamline expresses conservation of:"
    options:
      - Total mechanical energy per unit weight (pressure head + velocity head + elevation head)
      - Angular momentum only
      - Surface tension alone
      - Electrical charge
    answer: 0
    explanation: Bernoulli's theorem states that p/(rho·g) + v²/(2g) + z remains constant along a streamline when friction and heat transfer are neglected. Real pipe systems add a head-loss term (Darcy-Weisbach) for friction.
    keyConcept: Bernoulli's Energy Equation
    examTip: "Check the four assumptions: steady, incompressible, inviscid (frictionless), and along the same streamline."
    testedIn:
      - FPSC
      - KPPSC
  - id: 2
    question: In open-channel hydraulics, the dimensionless Froude number (Fr = v / sqrt(g·D)) distinguishes which flow regimes?
    options:
      - Compressible vs. incompressible gas flow
      - Laminar vs. turbulent pipe seepage
      - Elastic vs. plastic soil yielding
      - Subcritical (Fr < 1), critical (Fr = 1), and supercritical (Fr > 1) free-surface flow
    answer: 3
    explanation: The Froude number compares inertial forces to gravitational forces in open channels such as canals and spillways. A hydraulic jump occurs when fast, shallow supercritical flow transitions abruptly to slow, deep subcritical flow.
    keyConcept: Froude Number and Hydraulic Jump
    examTip: A hydraulic jump dissipates excess destructive energy downstream of dams and barrages.
    testedIn:
      - FPSC
      - PPSC
  - id: 3
    question: In an idealized pin-jointed plane truss, what type of internal force do the straight members carry when loads are applied strictly at the joints?
    options:
      - Heavy bending moments at mid-member
      - Pure axial force only (tension or compression)
      - Torsional shear couples only
      - Transverse shear exclusively
    answer: 1
    explanation: Frictionless pinned joints cannot transmit moments, and loads applied only at joints create two-force members carrying purely axial tension or compression. This simplifies analysis using the method of joints or sections.
    keyConcept: Ideal Truss Behavior
    examTip: "Condition for a statically determinate plane truss: m + r = 2j (members + reactions = 2 × joints)."
    testedIn:
      - FPSC
      - KPPSC
  - id: 4
    question: In chain and tape surveying, which type of error always follows a consistent rule or formula (like tape thermal expansion) and can be mathematically corrected?
    options:
      - Systematic (cumulative) error
      - Random (accidental) error
      - Blunder caused by misreading 6 as 9
      - Unpredictable wind gust reading
    answer: 0
    explanation: Systematic errors (temperature, pull, sag, incorrect tape length) bias measurements in a predictable direction and accumulate proportionally with distance. They can be eliminated by calibration and applying correction equations.
    keyConcept: Surveying Error Types
    examTip: Gross blunders are caught by repeat checking; systematic errors are fixed by formulas; random errors are minimized statistically.
    testedIn:
      - FPSC
      - PPSC
  - id: 5
    question: What is the key structural difference between a 'flexible pavement' (asphalt) and a 'rigid pavement' (reinforced concrete)?
    options:
      - Rigid pavement melts rapidly in summer sunlight
      - Flexible pavement has zero subgrade support
      - Rigid pavement uses loose gravel without cement
      - Flexible pavement distributes wheel loads via grain-to-grain layered transfer, while rigid pavement distributes loads via slab flexural (bending) action
    answer: 3
    explanation: Asphalt roads rely on stacked layers (surface, base, sub-base) spreading stress outward onto the soil subgrade. Concrete slabs bridge minor weak spots through high flexural stiffness, giving longer service life with higher initial cost.
    keyConcept: Flexible vs. Rigid Pavements
    examTip: Concrete pavements need expansion, contraction, and dowel joints to manage thermal movement and load transfer.
    testedIn:
      - FPSC
      - KPPSC
  - id: 6
    question: "In mechanics of materials, 'Poisson's ratio' is defined as the negative ratio of:"
    options:
      - Axial stress to axial strain
      - Shear stress to shear modulus
      - Lateral (transverse) strain to longitudinal (axial) strain within the elastic limit
      - Bending moment to section modulus
    answer: 2
    explanation: When a bar is stretched lengthwise, it typically narrows sideways. Poisson's ratio (nu = −lateral strain / axial strain) lies near 0.25–0.33 for most metals and roughly 0.15–0.20 for normal concrete.
    keyConcept: Poisson's Ratio
    examTip: For isotropic materials, theoretical bounds are −1.0 to +0.5 (rubber approaches 0.5, incompressible).
    testedIn:
      - FPSC
      - NTS
  - id: 7
    question: What is the primary purpose of 'expansion joints' installed in long concrete bridges and building roofs?
    options:
      - To weaken the foundation deliberately
      - To allow safe thermal expansion and contraction without inducing severe cracking stresses
      - To collect rainwater directly onto reinforcement bars
      - To prevent concrete from curing
    answer: 1
    explanation: Concrete expands when heated and shrinks when cooled or dried. Restrained movement generates large tensile or compressive forces; expansion joints filled with compressible sealant safely absorb those movements.
    keyConcept: Thermal Movement and Joints
    examTip: Contraction (control) joints create predetermined straight crack lines; expansion joints provide full physical separation gaps.
    testedIn:
      - FPSC
      - KPPSC
  - id: 8
    question: In reinforced concrete design, what is the purpose of providing 'nominal clear cover' around steel reinforcing bars?
    options:
      - To protect steel from corrosion, fire exposure, and ensure proper concrete-to-steel bond
      - To make beams heavier so they float less
      - To hide rust that already destroyed the bars
      - To eliminate the need for stirrups
    answer: 0
    explanation: Sufficient concrete cover shields embedded steel against moisture, chlorides, and carbonation while slowing temperature rise during fire. It also allows aggregates to pack around bars and transfer stresses reliably.
    keyConcept: Concrete Cover Durability
    examTip: Harsh exposure conditions (marine, coastal, soil contact) require thicker clear cover than dry interior slabs.
    testedIn:
      - FPSC
      - PPSC
  - id: 9
    question: What is the function of vertical 'stirrups' placed along a reinforced concrete beam near its supports?
    options:
      - To double the concrete's water-cement ratio
      - To replace top compression steel completely
      - To resist diagonal tension caused by high shear forces and confine longitudinal reinforcement
      - To mark formwork stripping dates
    answer: 2
    explanation: Shear forces peak near beam supports, generating inclined diagonal tension cracks. Closed loop stirrups cross those potential crack planes, carrying shear stress and holding main bars securely during concrete placement.
    keyConcept: Shear Reinforcement (Stirrups)
    examTip: Stirrup spacing is tighter near supports (high shear) and wider near mid-span (low shear).
    testedIn:
      - FPSC
      - KPPSC
  - id: 10
    question: "In soil mechanics, 'consolidation' refers specifically to the:"
    options:
      - Rapid expulsion of air from dry sand using a vibrating roller
      - Melting of bedrock under volcanic lava
      - Freezing of surface moisture during winter
      - Gradual time-dependent volume reduction of saturated fine-grained clay as excess pore water drains under sustained load
    answer: 3
    explanation: Unlike compaction (which expels air rapidly from unsaturated soil), consolidation occurs slowly over months or years in low-permeability saturated clays as added foundation loads transfer from pore water to the soil skeleton.
    keyConcept: Compaction vs. Consolidation
    examTip: Compaction = expelling air (mechanical, quick); Consolidation = expelling pore water (sustained load, slow).
    testedIn:
      - FPSC
      - PPSC
  - id: 11
    question: In the Darcy-Weisbach equation for pipe friction head loss, head loss hf varies directly with which power of average flow velocity v?
    options:
      - Square of velocity (v²)
      - Linearly (v)
      - Inverse of velocity (1/v)
      - Independent of velocity
    answer: 0
    explanation: The formula hf = f·(L/D)·(v² / 2g) shows that doubling flow velocity quadruples frictional head loss (assuming roughly constant friction factor f). Pipe diameter D appears inversely in the denominator.
    keyConcept: Darcy-Weisbach Pipe Loss
    examTip: For laminar flow (Re < 2000), friction factor f = 64 / Re.
    testedIn:
      - FPSC
      - NTS
  - id: 12
    question: What does a 'contour line' represent on a topographic engineering survey map?
    options:
      - A buried electrical cable route
      - A line connecting points of equal vertical elevation above a reference datum
      - The shortest highway between two capitals
      - A boundary showing equal population density
    answer: 1
    explanation: Every point along a single contour line shares the exact same elevation. Closely spaced contours signal steep terrain, widely spaced contours represent gentle slopes, and closed loops indicate hills or depressions.
    keyConcept: Topographic Contour Interpretation
    examTip: Contour lines never cross each other (except in rare overhanging cliffs) and never split into two.
    testedIn:
      - FPSC
      - PPSC
  - id: 13
    question: What is the key role of 'gypsum' (CaSO4·2H2O) added in small quantities (3–5%) during the grinding of Portland cement clinker?
    options:
      - To turn cement bright red
      - To dissolve aggregates completely
      - To act as a retarder preventing 'flash setting' of cement so concrete stays workable long enough to place
      - To lower 28-day strength intentionally to zero
    answer: 2
    explanation: Tricalcium aluminate (C3A) reacts violently with water on contact. Gypsum slows that reaction by forming ettringite, controlling initial setting time to give crews practical time for mixing, hauling, and compacting concrete.
    keyConcept: Role of Gypsum in Portland Cement
    examTip: C3S gives early strength (7 days); C2S gives later long-term strength; C3A causes heat and flash set (retarded by gypsum).
    testedIn:
      - FPSC
      - KPPSC
  - id: 14
    question: In construction management, what is the 'critical path' in a Critical Path Method (CPM) project network?
    options:
      - The shortest sequence of optional tasks
      - The path with the cheapest material cost only
      - Any activity performed after project handover
      - The longest-duration sequence of dependent activities determining the minimum total project completion time (zero float)
    answer: 3
    explanation: Any delay to an activity on the critical path delays the entire project's finish date because critical activities have zero total float (slack). Non-critical paths have positive float.
    keyConcept: CPM Critical Path and Float
    examTip: To shorten project duration (crashing), focus resources specifically on critical-path activities.
    testedIn:
      - FPSC
      - PPSC
  - id: 15
    question: What is the purpose of 'weep holes' built into concrete or masonry retaining walls?
    options:
      - To allow roots to split the wall open
      - To increase lateral soil pressure on the base
      - To allow trapped groundwater behind the wall to drain out, preventing excessive hydrostatic pressure buildup
      - To store concrete samples for testing
    answer: 2
    explanation: Saturated backfill exerts severe horizontal water pressure in addition to earth pressure, risking overturning or sliding failure. Weep holes connected to gravel filter drains relieve that pore pressure safely.
    keyConcept: Retaining Wall Drainage
    examTip: Check stability of retaining walls against overturning, sliding, and bearing capacity failure.
    testedIn:
      - FPSC
      - KPPSC
---
