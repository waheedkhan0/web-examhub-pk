---
title: "Hydraulics, Surveying & Transportation — 25 MCQs with Explanations"
description: "25 exam-level civil engineering MCQs covering Manning's open-channel flow, hydraulic jump, specific energy, pumps, leveling and curvature correction, total station/traverse, geometric highway design, and Marshall/pavement engineering."
subject: civil-engineering
subjectName: "Civil Engineering"
topic: hydraulics-surveying-and-transportation
topicName: "Hydraulics, Surveying & Transportation"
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
    question: "In open-channel hydraulics, Manning's formula for uniform flow velocity (SI units) is V = (1/n)·R^(2/3)·S^(1/2). What is the hydraulic radius R?"
    options:
      - "Flow depth multiplied by channel width"
      - "Wetted perimeter divided by cross-sectional area (P / A)"
      - "Half of the top water surface width"
      - "Cross-sectional flow area divided by wetted perimeter (A / P)"
    answer: 3
    explanation: "Hydraulic radius R = A / P measures channel conveyance efficiency by comparing flow area against boundary friction contact length. Note that R is NOT half the width or depth (except for a wide channel where R ≈ depth y)."
    keyConcept: "Manning's Equation and Hydraulic Radius"
    examTip: "For a full circular pipe of diameter D, R = (πD²/4) / (πD) = D/4 (identical when half-full!)."
    testedIn:
      - FPSC
      - PPSC
  - id: 2
    question: "Which dimensionless number distinguishes subcritical, critical, and supercritical regimes in open-channel flow?"
    options:
      - "Weber number (We)"
      - "Mach number (Ma)"
      - "Reynolds number (Re)"
      - "Froude number (Fr = V / sqrt(g·D))"
    answer: 3
    explanation: "Froude number balances inertial forces against gravitational forces, where D = A/T is hydraulic depth. Fr < 1 denotes slow tranquil subcritical flow; Fr = 1 is critical (minimum specific energy); and Fr > 1 is rapid shooting supercritical flow."
    keyConcept: "Froude Number in Open Channels"
    examTip: "Disturbances (surface ripples) travel upstream only in subcritical flow (Fr < 1), never in supercritical flow."
    testedIn:
      - FPSC
      - KPPSC
  - id: 3
    question: "For a rectangular open channel carrying steady discharge q per unit width, what is the condition for the MOST hydraulically efficient (economical) cross-section?"
    options:
      - "Bottom width b = 4y"
      - "Bottom width b = 2y (hydraulic radius R = y / 2)"
      - "Slope S = 0.5"
      - "Bottom width b = depth y"
    answer: 1
    explanation: "Minimizing wetted perimeter P = b + 2y for fixed area A = b·y yields b = 2y (a half-square profile). This minimizes friction contact, excavation cost, and lining area while maximizing discharge velocity for a given slope."
    keyConcept: "Most Economical Channel Section"
    examTip: "For a trapezoidal channel, best efficiency makes sloping side length equal to half the top width (R = y/2)."
    testedIn:
      - PPSC
      - KPPSC
  - id: 4
    question: "In a hydraulic jump occurring in a horizontal rectangular channel, how does flow regime transition and what happens to specific energy?"
    options:
      - "Uniform laminar to laminar with zero head loss"
      - "Critical to critical with constant velocity"
      - "Supercritical (Fr1 > 1) to subcritical (Fr2 < 1) with significant energy dissipation as turbulence"
      - "Subcritical to supercritical with energy gained"
    answer: 2
    explanation: "A hydraulic jump is a standing shock transition where rapid shallow flow abruptly deepens and slows across a turbulent roller. Momentum is conserved between sequent depths y1 and y2, while mechanical head loss ΔE = (y2 − y1)³ / (4·y1·y2) dissipates destructive spillway energy."
    keyConcept: "Hydraulic Jump and Energy Dissipation"
    examTip: "Stilling basins below dam spillways intentionally force hydraulic jumps to protect downstream riverbeds from scouring."
    testedIn:
      - FPSC
      - NTS
  - id: 5
    question: "In pressurized pipe flow, the Darcy–Weisbach friction head loss hf equals f·(L/D)·(V²/2g). What does the friction factor f depend on under laminar flow (Re < 2000)?"
    options:
      - "Solely on pipe wall roughness ε"
      - "Solely on Reynolds number: f = 64 / Re"
      - "Independent of fluid viscosity"
      - "On pipe diameter cubed"
    answer: 1
    explanation: "For steady laminar pipe flow, fluid layers slide smoothly past a thin stationary boundary film, completely masking surface roughness bumps. Poiseuille's analytical solution yields Darcy friction factor f = 64 / Re (Fanning factor = 16 / Re)."
    keyConcept: "Darcy-Weisbach Laminar Friction Factor"
    examTip: "In fully rough turbulent flow at high Re, f depends solely on relative roughness (ε/D) via the Moody chart."
    testedIn:
      - FPSC
      - PPSC
  - id: 6
    question: "What causes 'cavitation' damage inside centrifugal pumps and hydraulic turbine runners?"
    options:
      - "Reverse rotation of electric motor wiring"
      - "Local fluid pressure falling below liquid vapor pressure, forming vapor bubbles that implode violently in higher-pressure zones"
      - "High ambient air temperature outside the casing"
      - "Excessive chlorine content in potable water"
    answer: 1
    explanation: "When suction pressure drops below water's vapor pressure at operating temperature, flashing creates vapor cavities. Carried into high-pressure impeller regions, these bubbles collapse violently, generating micro-jets that pit steel blades and cause severe noise and vibration."
    keyConcept: "Cavitation and NPSH"
    examTip: "Prevent cavitation by keeping available Net Positive Suction Head (NPSHa) comfortably greater than required (NPSHr)."
    testedIn:
      - PPSC
      - KPPSC
  - id: 7
    question: "What is the purpose of a 'surge tank' connected near the powerhouse end of a long penstock in a hydroelectric station?"
    options:
      - "To absorb dangerous water-hammer pressure transients and supply extra water temporarily during sudden turbine load changes"
      - "To step up turbine generator voltage"
      - "To store drinking water for nearby towns"
      - "To filter floating tree leaves from turbines"
    answer: 0
    explanation: "Closing wicket gates rapidly during load rejection halts a massive water column, creating intense water-hammer shock waves. An open surge tank converts kinetic surge energy into harmless oscillating water-level rise, protecting the penstock from bursting."
    keyConcept: "Water Hammer and Surge Tanks"
    examTip: "Speed of a pressure wave in water inside rigid pipe equals c = sqrt(K / ρ) ≈ 1400 m/s (lower in elastic steel)."
    testedIn:
      - FPSC
      - KPPSC
  - id: 8
    question: "What is the combined correction for Earth's curvature and atmospheric refraction in differential surveying leveling over horizontal distance d (in km)?"
    options:
      - "+0.0673 d² m"
      - "−0.0673 d² m"
      - "+0.0785 d² m"
      - "−0.0112 d² m"
    answer: 1
    explanation: "Curvature lowers the true level surface below a horizontal line of sight (correction −0.0785 d² m). Atmospheric refraction bends sight rays slightly downward (correction +0.0112 d² m, roughly 1/7 of curvature). Combined net correction equals −0.0673 d² m."
    keyConcept: "Leveling Curvature and Refraction Correction"
    examTip: "Balancing backsight (BS) and foresight (FS) distances completely cancels curvature, refraction, and collimation errors!"
    testedIn:
      - FPSC
      - PPSC
  - id: 9
    question: "In surveying, what is the fundamental geometric difference between 'plane surveying' and 'geodetic surveying'?"
    options:
      - "Geodetic surveying measures only ocean depths"
      - "Plane surveying ignores compass north completely"
      - "Plane surveying uses only aerial drones"
      - "Plane surveying assumes Earth's surface is flat (ignoring curvature for small areas < ~250 km²); geodetic surveying accounts for Earth's spheroidal curvature"
    answer: 3
    explanation: "For local engineering sites up to roughly 250 km², neglecting spherical excess introduces negligible error (< 1 mm per km on triangles). National control networks spanning entire countries require geodetic spherical/ellipsoidal trigonometry and precise datum transformations."
    keyConcept: "Plane vs. Geodetic Surveying"
    examTip: "On a 195 km² spherical triangle on Earth, the sum of interior angles exceeds 180° by only about 1 arc-second."
    testedIn:
      - PPSC
      - NTS
  - id: 10
    question: "In compass surveying, what is 'whole-circle bearing' (WCB) corresponding to a reduced (quadrantal) bearing of S 35° W?"
    options:
      - "145°"
      - "325°"
      - "215°"
      - "55°"
    answer: 2
    explanation: "Whole-circle bearing measures clockwise from true/magnetic North (0° to 360°). South points straight at 180°. Rotating an additional 35° clockwise toward West gives WCB = 180° + 35° = 215°."
    keyConcept: "WCB and Quadrantal Bearing Conversion"
    examTip: "Quadrant rules: NE = θ; SE = 180°−θ; SW = 180°+θ; NW = 360°−θ."
    testedIn:
      - FPSC
      - NTS
  - id: 11
    question: "In a closed surveying traverse of n sides, what must the sum of the measured interior angles equal theoretically?"
    options:
      - "(n + 2) × 90°"
      - "(n − 1) × 180°"
      - "(2n − 4) × 90°"
      - "n × 180°"
    answer: 2
    explanation: "Every closed polygon with n sides can be partitioned into (n − 2) triangles, giving interior angle sum (n − 2)×180° = (2n − 4)×90°. Any discrepancy reveals angular misclosure distributed evenly across stations."
    keyConcept: "Closed Traverse Angular Closure"
    examTip: "Bowditch's (compass) rule adjusts linear latitude/departure misclosure proportionally to each line's length."
    testedIn:
      - FPSC
      - PPSC
  - id: 12
    question: "On a topographic contour map, what terrain feature do widely spaced contour lines represent compared with tightly packed contour lines?"
    options:
      - "Gentle flat slope (tight spacing indicates a steep slope)"
      - "Vertical sheer cliff"
      - "Constant overhanging ledge"
      - "Deep underground tunnel"
    answer: 0
    explanation: "Each contour connects points of equal elevation at a fixed vertical interval. Large horizontal distance between lines signifies gentle gradient, whereas closely packed lines signify rapid vertical rise (steep ground); contours only cross at vertical overhangs or caves."
    keyConcept: "Contour Map Interpretation"
    examTip: "Contour lines crossing a river valley form V-shapes pointing UPSTREAM toward higher ground."
    testedIn:
      - PPSC
      - NTS
  - id: 13
    question: "What does a 'transition curve' (such as a clothoid / spiral) achieve when inserted between a straight highway tangent and a circular horizontal curve?"
    options:
      - "Replaces asphalt binder entirely"
      - "Introduces curvature and superelevation gradually, eliminating sudden centrifugal jerk and steering shock"
      - "Doubles the posted speed limit automatically"
      - "Eliminates longitudinal road drainage"
    answer: 1
    explanation: "Entering a circular arc directly from a straight tangent instantaneously jumps lateral acceleration from 0 to v²/R. A clothoid spiral linearly increases curvature (1/r ∝ s), allowing smooth steering wheel rotation and gradual superelevation runoff from crown to banked section."
    keyConcept: "Transition Curves (Euler Spiral)"
    examTip: "For a spiral curve, radius × distance from tangent start stays constant (R·L = constant)."
    testedIn:
      - FPSC
      - KPPSC
  - id: 14
    question: "In highway geometric design, what is the standard formula relating superelevation (e), side friction factor (f), design speed (V in km/h), and curve radius (R in m)?"
    options:
      - "R = 127 × (e + f) / V"
      - "e × f = V² / (9.81R)"
      - "e + f = V² / (127R)"
      - "e − f = V / (127R)"
    answer: 2
    explanation: "Converting speed v (m/s) = V (km/h) / 3.6 inside v²/(gR) with g = 9.81 m/s² yields V² / (3.6² × 9.81 × R) ≈ V² / (127R). Both pavement banking (e) and tire-road friction (f) share resistance against outward centrifugal force."
    keyConcept: "Horizontal Curve Superelevation Formula"
    examTip: "Notice AASHTO limits max superelevation e to ~0.07–0.08 in plain terrain (0.10 in dry hills; lower where snow/ice occur)."
    testedIn:
      - FPSC
      - PPSC
  - id: 15
    question: "In traffic engineering, what are the two additive components of Stopping Sight Distance (SSD)?"
    options:
      - "Overtaking length + bridge width"
      - "Curve radius + lane width"
      - "Acceleration distance + parking length"
      - "Perception–reaction lag distance (v·tr) + braking distance (v² / 2gf)"
    answer: 3
    explanation: "A driver spotting a hazard travels v·tr (typically tr = 2.5 s per AASHTO) before touching the brake pedal, then decelerates to a halt over v² / (2g(f ± G)). Steep downhill grades lengthen stopping distance significantly."
    keyConcept: "Stopping Sight Distance (SSD)"
    examTip: "AASHTO standard driver eye height for SSD is 1.08 m (3.5 ft); object height is 0.60 m (2.0 ft)."
    testedIn:
      - FPSC
      - KPPSC
  - id: 16
    question: "What fundamental structural difference separates a 'flexible pavement' (asphalt/bituminous) from a 'rigid pavement' (Portland cement concrete)?"
    options:
      - "Flexible pavements distribute wheel loads downward grain-by-grain through layered courses; rigid slabs bridge weak spots via flexural bending strength"
      - "Rigid pavements melt easily in summer heat"
      - "Rigid pavements cannot carry heavy trucks"
      - "Flexible pavements use no granular base layers"
    answer: 0
    explanation: "Flexible asphalt relies on interlocking aggregate layers (surface, base, subbase) spreading stress gradually onto the subgrade. Rigid concrete slabs possess high flexural modulus, acting as elastic plates transferring wide-area bearing stresses cleanly over localized subgrade variations."
    keyConcept: "Flexible vs. Rigid Highway Pavements"
    examTip: "Use CBR (California Bearing Ratio) for flexible pavement thickness design; use modulus of subgrade reaction (k) for rigid slabs."
    testedIn:
      - FPSC
      - PPSC
  - id: 17
    question: "In traffic flow theory, what is the fundamental relationship linking traffic flow rate (q, veh/h), traffic density (k, veh/km), and space-mean speed (u, km/h)?"
    options:
      - "q = k / u"
      - "u = k × q"
      - "q = k × u"
      - "k = q² / u"
    answer: 2
    explanation: "Dimensional analysis confirms (veh/km) × (km/h) = veh/h. At jam density (kj), vehicles stand bumper-to-bumper (u = 0, q = 0); maximum roadway capacity (qmax) occurs at roughly half free-flow speed (uf/2) and half jam density (kj/2) under Greenshields' linear model."
    keyConcept: "Fundamental Traffic Flow Equation"
    examTip: "Space-mean speed (harmonic mean) is always ≤ time-mean speed (arithmetic mean) observed at a fixed point."
    testedIn:
      - PPSC
      - KPPSC
  - id: 18
    question: "In bituminous highway construction, what is the 'Marshall Stability Test' primarily used to determine?"
    options:
      - "Concrete cylinder 28-day compressive strength"
      - "Soil Atterberg liquid limit"
      - "Steel rebar tensile elongation"
      - "Optimum bitumen (asphalt) content maximizing stability, flow, density, and air-void balance in hot-mix asphalt"
    answer: 3
    explanation: "Cylindrical compacted asphalt specimens tested at 60 °C inside a curved breaking head measure maximum load resistance (stability) and vertical deformation (flow). Combining stability, flow, bulk density, VMA, and air voids (3–5%) establishes optimum binder percentage."
    keyConcept: "Marshall Mix Design Method"
    examTip: "Too little bitumen causes raveling/stripping; too much bitumen causes bleeding/flushing and rutting under heat."
    testedIn:
      - FPSC
      - PPSC
  - id: 19
    question: "Which hydrological method uses a dimensionless runoff coefficient (C), rainfall intensity (I), and drainage area (A) to estimate peak urban stormwater discharge Q = C·I·A?"
    options:
      - "SCS curve number routing"
      - "Muskingum channel routing"
      - "Thiessen polygon method"
      - "Rational method (valid for small catchments)"
    answer: 3
    explanation: "The Rational method suits small urban watersheds (typically < 0.5–2 km²). Rainfall intensity I corresponds to a storm duration equal to the basin's time of concentration (tc), and coefficient C captures surface imperviousness (e.g., 0.90 asphalt vs. 0.20 lawns)."
    keyConcept: "Rational Method for Peak Runoff"
    examTip: "SI shortcut: Q (m³/s) = (C × I [mm/h] × A [km²]) / 3.6."
    testedIn:
      - PPSC
      - NTS
  - id: 20
    question: "In engineering hydrology, what does a 'Unit Hydrograph' represent for a specific watershed?"
    options:
      - "Total evaporation over 365 days"
      - "Direct runoff hydrograph generated by 1 cm (or 1 inch) of uniform effective rainfall excess occurring over a specified unit duration"
      - "Daily snowpack depth measured at one gauge"
      - "Annual groundwater pumping rate"
    answer: 1
    explanation: "Sherman's Unit Hydrograph theory assumes linearity and time invariance: doubling rainfall excess doubles direct runoff ordinates while preserving the same base time. Complex multi-period storms are modeled by scaling, lagging, and superimposing individual unit hydrographs."
    keyConcept: "Unit Hydrograph Principles"
    examTip: "Subtract baseflow from total streamflow first to isolate direct runoff before deriving a unit hydrograph."
    testedIn:
      - FPSC
      - KPPSC
  - id: 21
    question: "What is the purpose of 'cant' (superelevation) on curved railway tracks?"
    options:
      - "To elevate the outer rail relative to the inner rail, counteracting centrifugal force and balancing wheel load evenly"
      - "To shorten sleeper spacing on straight sections"
      - "To eliminate steel rail thermal expansion"
      - "To tilt trains outward away from the curve center"
    answer: 0
    explanation: "Raising the outer rail by equilibrium cant e = G·v² / (g·R) (where G is track gauge) aligns the resultant of gravity and centrifugal force perpendicular to sleepers. This prevents flange climbing, uneven rail wear, and passenger discomfort on curves."
    keyConcept: "Railway Track Cant (Superelevation)"
    examTip: "Pakistan Railways standard Broad Gauge (BG) track measures 1676 mm (5 ft 6 in) inner-face-to-inner-face."
    testedIn:
      - FPSC
      - PPSC
  - id: 22
    question: "In irrigation engineering, what is the relation linking Delta (Δ, total water depth), Duty (D, hectares irrigated per cumec), and Base period (B, days)?"
    options:
      - "Δ = D / (8.64 × B)"
      - "D = 8.64 × B × Δ"
      - "Δ = 8.64 × B / D (in meters)"
      - "Δ = 86.4 × D / B"
    answer: 2
    explanation: "A continuous flow of 1 m³/s over B days supplies 86,400 × B m³ of water. Spreading that volume uniformly over D hectares (10,000 × D m²) gives depth Δ = (86,400·B) / (10,000·D) = 8.64·B / D meters."
    keyConcept: "Duty, Delta, and Base Period"
    examTip: "Notice Duty is lowest at the canal head (due to conveyance losses) and highest at the farm field outlet."
    testedIn:
      - FPSC
      - KPPSC
  - id: 23
    question: "What is a 'parshall flume' or 'broad-crested weir' used for in irrigation canals?"
    options:
      - "Measuring open-channel discharge accurately by forcing critical flow through a known constriction"
      - "Lifting groundwater from deep wells"
      - "Filtering dissolved salts chemically"
      - "Generating hydroelectric AC power"
    answer: 0
    explanation: "Constricting channel width or raising the bed forces flow through critical depth (Fr = 1), creating a unique head–discharge relationship requiring just a single upstream staff-gauge reading. Parshall flumes self-clean sediment and impose very small head loss."
    keyConcept: "Open-Channel Discharge Measurement"
    examTip: "For a sharp-crested rectangular weir, discharge scales as H^(3/2); for a V-notch (triangular) weir, as H^(5/2)."
    testedIn:
      - PPSC
      - NTS
  - id: 24
    question: "In modern electronic surveying using a 'Total Station', which three basic quantities are measured directly from an instrument setup to locate a target prism?"
    options:
      - "GPS latitude, barometric altitude, and temperature"
      - "Horizontal angle, vertical (zenith) angle, and slope distance (via EDM)"
      - "Soil plasticity, wind speed, and humidity"
      - "Compass dip, groundwater table, and rock hardness"
    answer: 1
    explanation: "A Total Station integrates an electronic theodolite with an Electronic Distance Meter (EDM) and onboard microprocessor. Measuring slope distance plus horizontal and vertical angles lets it instantly compute northing, easting, and elevation coordinates (N, E, Z)."
    keyConcept: "Total Station Surveying"
    examTip: "Reflectorless EDM mode uses visible/infrared laser pulses directly off concrete walls or rock cliffs without prisms."
    testedIn:
      - FPSC
      - NTS
  - id: 25
    question: "In highway intersections, why are 'roundabouts' often safer than conventional four-leg signalized intersections?"
    options:
      - "They reduce total vehicle conflict points dramatically and eliminate severe right-angle (T-bone) and head-on collisions"
      - "They allow cars to cross at 120 km/h continuously"
      - "They eliminate pavement markings completely"
      - "They double the number of left-turn crossings"
    answer: 0
    explanation: "A standard 4-leg intersection generates 32 vehicle–vehicle conflict points (16 crossing, 8 merging, 8 diverging). A single-lane roundabout eliminates crossing conflicts entirely, slashing conflict points down to just 8 gentle diverging/merging points at lower speeds."
    keyConcept: "Intersection Conflict Points & Safety"
    examTip: "Conflict counts: 4-leg standard = 32; 4-leg roundabout = 8; T-junction = 9."
    testedIn:
      - PPSC
      - KPPSC
---
