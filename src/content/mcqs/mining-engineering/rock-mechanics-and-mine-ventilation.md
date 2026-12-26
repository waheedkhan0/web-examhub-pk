---
title: Rock Mechanics & Mine Ventilation — 25 MCQs with Explanations
description: 25 exam-level mining engineering MCQs covering rock mass classification, in-situ stress, support design, ventilation networks, fan laws, psychrometrics, and airway resistance.
subject: mining-engineering
subjectName: Mining Engineering
topic: rock-mechanics-and-mine-ventilation
topicName: Rock Mechanics & Mine Ventilation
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
    question: In Bieniawski's Rock Mass Rating (RMR) system, which of the following is NOT one of the six classification parameters?
    options:
      - Rock Quality Designation (RQD)
      - Groundwater conditions
      - Uniaxial compressive strength of intact rock
      - Bulk specific gravity of ore minerals
    answer: 3
    explanation: The RMR89 system sums ratings for five basic parameters (UCS, RQD, discontinuity spacing, discontinuity condition, and groundwater) and applies a sixth adjustment for discontinuity orientation. Ore specific gravity is not part of RMR classification.
    keyConcept: RMR Rock Mass Classification
    examTip: "Memorize the six RMR parameters: UCS, RQD, spacing, condition, groundwater, and orientation adjustment."
    testedIn:
      - FPSC
      - KPPSC
  - id: 2
    question: "Deere's Rock Quality Designation (RQD) counts only intact drill-core pieces longer than:"
    options:
      - 250 mm
      - 50 mm
      - 150 mm
      - 100 mm
    answer: 3
    explanation: RQD equals the cumulative length of sound core pieces 100 mm (4 inches) or longer divided by total core run length, expressed as a percentage. Values below 25 percent represent very poor rock mass quality.
    keyConcept: Rock Quality Designation (RQD)
    examTip: Core breaks caused purely by drilling handling are fitted back together and counted as intact pieces.
    testedIn:
      - FPSC
      - PPSC
      - NTS
  - id: 3
    question: "According to the Hoek-Brown failure criterion for jointed rock masses, the constant mi depends primarily on:"
    options:
      - Drillhole diameter
      - Ventilation air temperature
      - Depth below the surface
      - Intact rock lithology and grain texture
    answer: 3
    explanation: In the Hoek-Brown equation, mi is an empirical material constant for intact rock controlled by rock type, mineralogy, and interlocking texture, whereas the Geological Strength Index (GSI) captures jointing and weathering of the rock mass.
    keyConcept: Hoek-Brown Failure Criterion
    examTip: Distinguish intact rock strength (σci, mi) from rock mass disturbance and jointing (GSI, D).
    testedIn:
      - FPSC
      - KPPSC
  - id: 4
    question: "According to Kirsch's solution for a circular tunnel in an isotropic hydrostatic stress field (σv = σh = P0), the tangential stress at the excavation boundary equals:"
    options:
      - "0"
      - 2P0
      - P0
      - 3P0
    answer: 1
    explanation: Kirsch's equations give tangential stress σθ = P0[(1+k) - 2(1-k)cos2θ] at a circular wall. When the stress ratio k equals 1 (hydrostatic), the cosine term vanishes, leaving a uniform boundary tangential stress of 2P0.
    keyConcept: Kirsch Elastic Stress Solution
    examTip: For k = 1, wall σθ = 2P0 everywhere; for k = 0 (uniaxial), crown hits -P0 tension and sidewalls reach 3P0 compression.
    testedIn:
      - FPSC
      - KPPSC
  - id: 5
    question: In the Mohr-Coulomb failure criterion τ = c + σn tan φ, what does the angle φ represent?
    options:
      - Angle of internal friction
      - Dip angle of the coal seam
      - Angle of repose of ventilation dust
      - Strike of the major fault
    answer: 0
    explanation: The slope of the Mohr-Coulomb linear failure envelope equals tan φ, where φ is the internal friction angle controlling how shear resistance rises with normal stress σn, while c is the intercept representing intrinsic cohesion.
    keyConcept: Mohr-Coulomb Strength Envelope
    examTip: Higher confining stress boosts shear strength through the σn tan φ frictional term, not cohesion.
    testedIn:
      - FPSC
      - PPSC
      - NTS
  - id: 6
    question: Which parameter in Barton's Q-system specifically quantifies the degree of joint surface roughness?
    options:
      - Jn
      - Jr
      - Ja
      - Jw
    answer: 1
    explanation: Barton's tunneling quality index is Q = (RQD/Jn) × (Jr/Ja) × (Jw/SRF). Here Jn is joint set number, Jr is joint roughness number, Ja is joint alteration number, Jw is water reduction, and SRF is stress reduction factor.
    keyConcept: Barton Q-System Classification
    examTip: "Remember the three ratios: block size (RQD/Jn), inter-block shear strength (Jr/Ja), and active stress (Jw/SRF)."
    testedIn:
      - FPSC
      - KPPSC
  - id: 7
    question: "In a rock mechanics triaxial compression test, raising the confining pressure σ3 generally causes the peak axial strength σ1 and ductility of intact rock to:"
    options:
      - Both decrease
      - Both increase
      - Remain unchanged
      - Increase in strength but decrease in ductility
    answer: 1
    explanation: Triaxial confinement suppresses crack opening and sliding along micro-fractures, increasing both peak axial load capacity and post-yield plastic strain. At very high confinement, many rocks transition from brittle splitting to ductile deformation.
    keyConcept: Triaxial Rock Behavior
    examTip: Uniaxial tests (σ3 = 0) yield UCS; adding σ3 reveals the brittle-to-ductile transition and friction angle.
    testedIn:
      - FPSC
      - PPSC
  - id: 8
    question: Which in-situ stress measurement method uses a borehole with a bonded strain gauge cell that is subsequently overcored to relieve rock stress?
    options:
      - Hydraulic fracturing
      - Overcoring (CSIR or USBM cell)
      - Schmidt rebound hammer
      - Plate load test
    answer: 1
    explanation: Overcoring drills a pilot hole, mounts a strain or deformation gauge inside it, and concentrically drills a larger annulus to isolate the core from regional stresses. Measured elastic rebound strains yield the full 3D stress tensor.
    keyConcept: In-Situ Stress Measurement
    examTip: Overcoring works best in competent elastic rock near openings; hydraulic fracturing suits deep boreholes.
    testedIn:
      - FPSC
      - KPPSC
  - id: 9
    question: "The ratio of the average pillar stress to the pillar strength is defined as the:"
    options:
      - Bulking factor
      - Factor of safety (FoS)
      - Extraction ratio
      - Recovery ratio
    answer: 1
    explanation: Pillar stability is quantified by FoS = pillar strength / average tributary pillar stress. Designers commonly target FoS values above 1.3 to 1.6 for long-term main entries depending on uncertainty and roof consequences.
    keyConcept: Tributary Area Pillar Design
    examTip: Under tributary area theory, pillar stress equals overburden stress divided by (1 minus extraction ratio).
    testedIn:
      - FPSC
      - PPSC
      - NTS
  - id: 10
    question: "A rockburst in a deep hard-rock mine is most accurately described as:"
    options:
      - Slow swelling of wet clay shale
      - Sudden violent failure of highly stressed brittle rock releasing stored strain energy
      - Gravity collapse of loose unbolted gravel
      - Ignition of accumulated methane near the roof
    answer: 1
    explanation: Rockbursts happen when brittle rock under high mining-induced stress exceeds its load capacity and fails violently in a stiff-to-soft loading system, ejecting fragments with seismic energy. Destress blasting and yielding bolts mitigate the hazard.
    keyConcept: Rockbursts in Deep Mining
    examTip: Brittle rock plus high stress concentration plus low mine stiffness equals elevated rockburst risk.
    testedIn:
      - FPSC
      - KPPSC
  - id: 11
    question: What is the primary load-transfer mechanism of a fully grouted resin rebar rock bolt in fractured ground?
    options:
      - Magnetic attraction between steel rods
      - Continuous shear bond along the bolt-grout-rock interface
      - Hydraulic pressure maintained inside a hollow tube
      - Point anchorage only at the mechanical expansion shell
    answer: 1
    explanation: Unlike mechanical expansion-shell bolts anchored only at the toe and collar, fully resin-grouted bolts transfer load continuously via bond and shear along the entire hole length, keeping effectiveness even if the face plate is damaged.
    keyConcept: Rock Bolt Anchorage Mechanisms
    examTip: Full-column grouted bolts resist both dilation and shear across intersecting rock joints.
    testedIn:
      - FPSC
      - PPSC
  - id: 12
    question: "According to the Brazil (indirect tensile) test formula σt = 2P / (πDt), a cylindrical disc of rock is loaded along its:"
    options:
      - Axis with pure torsion
      - Flat circular faces in tension
      - Diameter in compression
      - Circumference with uniform fluid pressure
    answer: 2
    explanation: The Brazilian test compresses a thin circular disc diametrically between platens, generating nearly uniform horizontal tensile stress across the central vertical plane. It estimates tensile strength because direct gripping of brittle rock is difficult.
    keyConcept: Brazilian Indirect Tensile Test
    examTip: Intact rock tensile strength is typically only 5 to 15 percent of its uniaxial compressive strength.
    testedIn:
      - FPSC
      - KPPSC
      - NTS
  - id: 13
    question: "When two mine airways with resistances R1 and R2 are connected in parallel, their equivalent resistance Req satisfies:"
    options:
      - 1 / √Req = 1 / √R1 + 1 / √R2
      - Req = R1 + R2
      - Req = √(R1² + R2²)
      - 1 / Req = 1 / R1 + 1 / R2
    answer: 0
    explanation: In turbulent mine airflow obeying Atkinson's law (p = R·Q²), airflow is Q = √(p/R). Because parallel splits share the same pressure drop p while flows sum (Q = Q1 + Q2), dividing by √p gives 1/√Req = 1/√R1 + 1/√R2.
    keyConcept: Parallel Airway Resistance Law
    examTip: "Never copy electrical resistor rules blindly: turbulent p = RQ² makes parallel resistance follow inverse square roots."
    testedIn:
      - FPSC
      - KPPSC
  - id: 14
    question: In Hardy Cross iterative balancing of mine ventilation networks, which fundamental law ensures the net algebraic pressure drop around every closed mesh equals zero?
    options:
      - Kirchhoff's Second Law (pressure balance around loops)
      - Kirchhoff's First Law (mass/continuity at junctions)
      - Boyle's isothermal law
      - Pascal's hydrostatic law
    answer: 0
    explanation: Hardy Cross adjusts loop airflows iteratively so every closed mesh obeys Kirchhoff's Second Law (sum of head losses equals zero, including fan heads and natural ventilation pressure), while preserving junction continuity from the First Law.
    keyConcept: Hardy Cross Network Analysis
    examTip: Loop correction ΔQ = -Σ(RQ|Q|) / Σ(2R|Q|) in turbulent mine airways.
    testedIn:
      - FPSC
      - KPPSC
  - id: 15
    question: "For a geometrically similar mine fan running at constant air density, doubling the rotational speed (N) increases the airflow (Q), pressure (p), and shaft power (P) by factors of:"
    options:
      - 2, 4, and 8
      - 2, 8, and 16
      - 2, 2, and 2
      - 4, 8, and 16
    answer: 0
    explanation: The fan affinity laws state that Q is proportional to N, pressure p is proportional to N², and power P is proportional to N³. Thus doubling fan speed delivers twice the airflow at four times the pressure and eight times the power.
    keyConcept: Mine Fan Affinity Laws
    examTip: "Remember 1-2-3 exponents with fan speed N: Q ∝ N¹, p ∝ N², Power ∝ N³."
    testedIn:
      - FPSC
      - PPSC
      - NTS
  - id: 16
    question: What causes Natural Ventilation Pressure (NVP) in an underground mine with two surface shafts?
    options:
      - Static electricity generated on conveyor belts
      - Groundwater pumping rates at the sump
      - Difference in average air density between downcast and upcast air columns
      - Mechanical leakage through main airlocks
    answer: 2
    explanation: NVP arises thermally whenever the air column in the downcast shaft is cooler and denser than the warmed air column in the upcast shaft (or vice versa). That hydrostatic weight imbalance drives airflow naturally even without fans.
    keyConcept: Natural Ventilation Pressure (NVP)
    examTip: In winter, cold dense downcast air boosts NVP; in hot summers, NVP can weaken or even reverse.
    testedIn:
      - FPSC
      - KPPSC
  - id: 17
    question: Which instrument measures airflow velocity in mine airways by counting rotating blade revolutions over a timed interval?
    options:
      - Vane anemometer
      - Barometer
      - Kata thermometer
      - Sling psychrometer
    answer: 0
    explanation: A rotating vane anemometer is calibrated to convert revolutions per minute into mean air velocity in meters per second. Multiplying that velocity by the airway cross-sectional area yields total airflow quantity Q.
    keyConcept: Mine Airflow Measurement Instruments
    examTip: Use a vane anemometer for moderate velocities, a velometer/hot-wire for low speeds, and a Pitot tube for high duct speeds.
    testedIn:
      - FPSC
      - PPSC
      - NTS
  - id: 18
    question: In a psychrometric survey of a hot deep mine, what does a Kata thermometer specifically measure?
    options:
      - Barometric pressure
      - Respirable silica dust mass
      - Air cooling power (combined effect of air velocity and temperature)
      - Methane concentration in percent
    answer: 2
    explanation: The Kata thermometer is an alcohol thermometer cooled from 100 °F to 95 °F (37.8 °C to 35 °C) to gauge the convective and evaporative cooling power of moving mine air on the human body and estimate very low air speeds.
    keyConcept: Mine Climate & Kata Thermometer
    examTip: Distinguish psychrometer (wet/dry-bulb temperatures for humidity) from Kata thermometer (cooling power).
    testedIn:
      - FPSC
      - KPPSC
  - id: 19
    question: A mine airway operates at a resistance of 0.05 N·s²/m⁸ (Ns²m⁻⁸). What static pressure loss is needed to pass 40 m³/s of air?
    options:
      - 20 Pa
      - 2 Pa
      - 80 Pa
      - 40 Pa
    answer: 2
    explanation: "Applying Atkinson's resistance form p = R × Q², substitute R = 0.05 and Q = 40: p = 0.05 × 1600 = 80 Pa. Checking units confirms (N·s²/m⁸) × (m⁶/s²) = N/m² = Pascals."
    keyConcept: Atkinson Pressure Loss Calculation
    examTip: Always square Q before multiplying by R; doubling Q in the same airway quadruples p.
    testedIn:
      - FPSC
      - KPPSC
      - NTS
  - id: 20
    question: What is the purpose of installing a ventilation regulator in a parallel underground split?
    options:
      - To prevent methane desorption from coal pillars
      - To increase total mine fan efficiency above 100 percent
      - To humidify intake air prior to blasting
      - To add controlled resistance to a low-resistance split so air redistributes to high-resistance splits
    answer: 3
    explanation: In parallel ventilation, air favors the path of least resistance. A regulator (an adjustable opening in a stopping) intentionally adds resistance to an over-ventilated split so adequate fresh air is forced into the critical, higher-resistance working face.
    keyConcept: Airflow Control Using Regulators
    examTip: Place regulators on the return side of a split whenever possible to avoid interfering with haulage.
    testedIn:
      - FPSC
      - PPSC
  - id: 21
    question: "The 'equivalent orifice' of a mine is a classic ventilation metric representing:"
    options:
      - Minimum clearance around a shaft cage
      - Area of a sharp-edged circular opening offering the same resistance to airflow as the entire mine
      - Cross-sectional area of the main fan blades
      - Diameter of the smallest raise bore hole
    answer: 1
    explanation: Equivalent orifice (A ≈ 1.2·Q / √p in SI units for standard density) helps classify mines as difficult (<1 m²), medium, or easy (>2 m²) to ventilate. A larger equivalent orifice indicates lower total mine resistance.
    keyConcept: Mine Equivalent Orifice
    examTip: "Remember the inverse relationship: low mine resistance corresponds to a large equivalent orifice."
    testedIn:
      - FPSC
      - KPPSC
  - id: 22
    question: Which type of mine fan is generally preferred as a main surface fan when high pressure and high efficiency across large airflows are needed?
    options:
      - Open desk propeller fan
      - Simple free-standing box fan
      - Hand-cranked bellows
      - Centrifugal or multi-stage axial-flow fan with adjustable blades
    answer: 3
    explanation: Modern mines deploy heavy-duty centrifugal fans (high pressure, stable curve, low noise) or high-efficiency adjustable-pitch axial-flow fans (flexible duty as mine resistance evolves and easy airflow reversal during emergencies).
    keyConcept: Main Mine Fan Selection
    examTip: Backward-curved centrifugal blades have non-overloading power curves; axial fans excel at high volume and reversibility.
    testedIn:
      - FPSC
      - PPSC
  - id: 23
    question: In auxiliary heading ventilation, why is a forcing (blowing) system advantageous right at a hot, dusty dead-end face?
    options:
      - It reverses methane buoyancy underground
      - It eliminates the need for any flexible or steel ducting
      - It guarantees zero dust anywhere along the main airway
      - It projects a high-velocity jet of fresh cool air directly onto the face to scour gas pockets
    answer: 3
    explanation: A forcing duct discharges a concentrated jet that throws fresh air tens of duct diameters forward, rapidly diluting roof-level methane and cooling workers at the face. Its drawback is carrying dust and fumes back down the heading.
    keyConcept: Auxiliary Ventilation Systems
    examTip: Forcing systems excel at face gas dilution; exhausting systems pull blasting fumes straight into a duct.
    testedIn:
      - FPSC
      - KPPSC
      - NTS
  - id: 24
    question: Which condition defines 'uncontrolled recirculation' in underground mine ventilation?
    options:
      - Closing a ventilation door behind a locomotive
      - Using a cooling tower on the surface
      - Fresh surface air entering two separate intake shafts
      - Exhaust return air leaking back into an intake airway and repeatedly passing through the same workings
    answer: 3
    explanation: Uncontrolled recirculation occurs through leaking stoppings, damaged air crossings, or poorly sited booster fans, causing stale air laden with methane, CO, dust, and heat to loop repeatedly through active faces, violating mine safety regulations.
    keyConcept: Ventilation Recirculation Hazard
    examTip: Maintain positive pressure differentials from intake to return side across stoppings and air crossings.
    testedIn:
      - FPSC
      - KPPSC
  - id: 25
    question: Which term in the ventilation friction factor formula accounts for the added head loss at sharp bends, sudden expansions, and shaft cages?
    options:
      - Slaking durability index
      - Geothermal gradient
      - Poisson's ratio (ν)
      - Shock loss factor (X)
    answer: 3
    explanation: Shock losses occur wherever airflow changes direction or cross-section abruptly, dissipating turbulent energy beyond straight-wall friction. They are expressed either via a dimensionless shock factor X times velocity pressure or an equivalent straight airway length Le.
    keyConcept: Mine Airway Shock Losses
    examTip: Rounding sharp 90° corners and streamlining shaft buntons can cut shock losses drastically without enlarging fan motors.
    testedIn:
      - FPSC
      - PPSC
---
