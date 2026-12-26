---
title: "Reaction Engineering & Process Control — 25 MCQs with Explanations"
description: "25 exam-level chemical engineering MCQs covering rate laws, Arrhenius kinetics, CSTR vs PFR Levenspiel sizing, RTD, heterogeneous catalysis, Thiele modulus, PID tuning, Laplace dynamics, cascade control, and safety."
subject: chemical-engineering
subjectName: "Chemical Engineering"
topic: reaction-engineering-and-process-control
topicName: "Reaction Engineering & Process Control"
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
    question: "What are the SI units of the reaction rate constant k for an elementary second-order liquid-phase reaction (−rA = k·CA²)?"
    options:
      - "m⁶ / (mol² · s)"
      - "s⁻¹"
      - "mol / (m³ · s)"
      - "m³ / (mol · s)"
    answer: 3
    explanation: "Since reaction rate (−rA) always carries units mol/(m³·s) and CA² carries mol²/m⁶, dividing yields k units = (mol/m³·s) / (mol²/m⁶) = m³/(mol·s). General formula for order n: (concentration)^(1−n) · time⁻¹."
    keyConcept: "Reaction Rate Constant Units"
    examTip: "Order 0: mol/(m³·s); Order 1: s⁻¹; Order 2: m³/(mol·s) (or L/(mol·s))."
    testedIn:
      - FPSC
      - NTS
  - id: 2
    question: "For a first-order irreversible reaction (A → products) carried out in a constant-volume batch reactor, how does the half-life (t1/2) depend on initial concentration CA0?"
    options:
      - "Inversely proportional to CA0"
      - "Proportional to CA0²"
      - "Completely independent of CA0 (t1/2 = ln(2) / k)"
      - "Directly proportional to CA0"
    answer: 2
    explanation: "Integrating −dCA/dt = k·CA yields CA = CA0·exp(−kt). Setting CA = CA0/2 cancels CA0 completely, leaving t1/2 = 0.693 / k. By contrast, zero-order half-life scales with CA0 and second-order scales as 1/CA0."
    keyConcept: "Reaction Order Half-Life Formulas"
    examTip: "Easy exam check: 0th ∝ CA0; 1st = constant; 2nd ∝ 1/CA0."
    testedIn:
      - FPSC
      - PPSC
  - id: 3
    question: "According to the Arrhenius equation k = A·exp(−Ea / RT), how does a higher activation energy (Ea) affect a reaction's temperature sensitivity?"
    options:
      - "Eliminates the need for any catalyst"
      - "Makes reaction rate totally insensitive to temperature"
      - "Causes rate constant to drop when temperature rises"
      - "Makes the reaction rate much MORE sensitive to temperature changes (steeper slope on ln k vs. 1/T)"
    answer: 3
    explanation: "Taking natural logarithms yields ln k = ln A − (Ea/R)·(1/T). A steeper activation barrier Ea magnifies fractional change in k for a given ΔT, meaning high-Ea reactions accelerate dramatically when heated (and pose higher runaway risk)."
    keyConcept: "Arrhenius Equation and Activation Energy"
    examTip: "A catalyst lowers Ea by opening an alternative pathway without changing ΔG° or equilibrium constant Keq."
    testedIn:
      - PPSC
      - KPPSC
  - id: 4
    question: "For any isothermal positive-order (n > 0) irreversible reaction at the same conversion and feed rate, how do the required volumes of a single CSTR and a PFR compare?"
    options:
      - "PFR volume is always infinite"
      - "PFR volume is strictly smaller than CSTR volume"
      - "CSTR volume is always smaller than PFR volume"
      - "Both volumes are strictly equal for all orders"
    answer: 1
    explanation: "On a Levenspiel plot of (FA0 / −rA) versus conversion X, PFR volume equals the area under the curve, whereas CSTR volume equals the rectangle evaluated at the lowest exit concentration (lowest rate). Because rate falls monotonically with X, the rectangle exceeds the curve area."
    keyConcept: "Levenspiel Plot: CSTR vs. PFR Volume"
    examTip: "Exception: for autocatalytic reactions (where rate peaks at intermediate X), a CSTR followed by a PFR can beat a single PFR!"
    testedIn:
      - FPSC
      - KPPSC
  - id: 5
    question: "What happens to the total required reactor volume if N equal-sized CSTRs are connected in series for a positive-order reaction at fixed overall conversion?"
    options:
      - "Total volume decreases monotonically, approaching ideal PFR volume as N → ∞"
      - "Total volume stays identical to one single large CSTR"
      - "Conversion drops to zero"
      - "Total volume increases toward infinity"
    answer: 0
    explanation: "Splitting one big CSTR into smaller tanks in series keeps early stages operating at higher reactant concentrations and faster rates. On the Levenspiel plot, stacked smaller rectangles hug the smooth curve closer, converging strictly onto PFR behavior as N grows large."
    keyConcept: "CSTRs in Series Approaching PFR"
    examTip: "In practice, 3 to 5 CSTRs in series already capture most of the volume savings of an ideal PFR."
    testedIn:
      - FPSC
      - PPSC
  - id: 6
    question: "What is 'space time' (τ = V / v0) in continuous-flow chemical reactors?"
    options:
      - "Time required to process one reactor volume of feed measured at inlet conditions"
      - "Total downtime spent cleaning catalyst tubes annually"
      - "Inverse of the reaction activation energy"
      - "Time required to heat a batch vessel from 25 °C to 100 °C"
    answer: 0
    explanation: "Space time τ = V/v0 equals mean residence time only when volumetric flow rate remains constant (no liquid density change or gas mole/T/P change). Its reciprocal, space velocity (SV = 1/τ), measures reactor volumes processed per hour (e.g., GHSV, LHSV)."
    keyConcept: "Space Time vs. Mean Residence Time"
    examTip: "For variable-density gas reactions producing extra moles (εA > 0), actual mean residence time is shorter than τ."
    testedIn:
      - PPSC
      - NTS
  - id: 7
    question: "In Residence Time Distribution (RTD) testing, what does an 'early peak plus long tail' E(t) curve in a continuous reactor typically diagnose?"
    options:
      - "Perfect ideal plug flow"
      - "Channeling/bypassing (early spike) combined with stagnant dead zones (long slow tail)"
      - "Instantaneous equilibrium completion"
      - "Zero flow entering the vessel"
    answer: 1
    explanation: "Injecting an inert tracer pulse reveals real flow non-idealities. Part of the fluid short-circuits straight to the exit (causing premature concentration spikes), while trapped pockets exchange slowly (creating trailing tails). Variance σ² measures dispersion breadth from plug flow (σ² = 0)."
    keyConcept: "Residence Time Distribution (RTD) Diagnostics"
    examTip: "Check consistency: area under E(t) must equal 1, and mean residence time tm = ∫ t·E(t) dt."
    testedIn:
      - FPSC
      - KPPSC
  - id: 8
    question: "For parallel competing reactions A → D (desired, order α1) and A → U (undesired, order α2), if α1 > α2, how should reactant concentration CA be maintained to maximize selectivity?"
    options:
      - "Dilute feed heavily with inert nitrogen"
      - "Run strictly under vacuum"
      - "Keep CA as low as possible in a single CSTR"
      - "Keep CA as HIGH as possible using a PFR (or batch reactor) without dilution"
    answer: 3
    explanation: "Instantaneous selectivity equals S_DU = rD/rU = (k1/k2)·CA^(α1 − α2). When α1 > α2, the exponent is positive, so high reactant concentration favors the desired product strongly—making plug-flow or batch operation (no backmixing dilution) superior to a CSTR."
    keyConcept: "Selectivity in Parallel Reactions"
    examTip: "If α1 < α2 (desired reaction has lower order), deliberately keep CA LOW using a CSTR or semi-batch slow feed!"
    testedIn:
      - FPSC
      - PPSC
  - id: 9
    question: "What does a large 'Thiele modulus' (φ >> 1) indicate for a porous heterogeneous solid catalyst pellet?"
    options:
      - "The pellet is completely isothermal and non-porous"
      - "Intraparticle pore diffusion is much slower than surface reaction (diffusion-limited), producing a low effectiveness factor η ≈ 1/φ"
      - "Surface chemical reaction is completely rate-controlling (η ≈ 1)"
      - "The catalyst has zero surface area"
    answer: 1
    explanation: "Thiele modulus squares the ratio of intrinsic reaction rate to pore-diffusion rate (φ² = k·L² / De). When φ >> 1, reactants consume rapidly near the outer shell, starving the pellet interior and wasting costly catalyst core (η << 1). Shrinking pellet size raises η."
    keyConcept: "Thiele Modulus & Effectiveness Factor"
    examTip: "Internal diffusion limitation cuts apparent measured activation energy roughly in HALF (Ea,app ≈ Ea,true / 2)."
    testedIn:
      - FPSC
      - KPPSC
  - id: 10
    question: "For a reversible exothermic reaction (like Haber–Bosch ammonia synthesis, N2 + 3H2 ⇌ 2NH3), why is there an optimal intermediate operating temperature rather than running extremely hot or cold?"
    options:
      - "Low temperature favors high equilibrium yield (Le Chatelier) but gives slow kinetics; high temperature speeds rate but depresses equilibrium conversion"
      - "Ammonia decomposes below 50 °C"
      - "Pressure has no effect on gas equilibria"
      - "High temperature raises equilibrium conversion while freezing the catalyst"
    answer: 0
    explanation: "By van't Hoff's equation, exothermic Keq decreases exponentially as temperature climbs, limiting ultimate equilibrium conversion. Yet rate constant k climbs with T. Industrial converters stage inter-cooled adiabatic beds or pick an optimum T (~400–450 °C with iron catalyst)."
    keyConcept: "Reversible Exothermic Reaction Optimization"
    examTip: "Because 4 gas moles form 2 moles in NH3 synthesis, high pressure (150–300 bar) shifts equilibrium strongly forward."
    testedIn:
      - FPSC
      - NTS
  - id: 11
    question: "What is the standard transfer function G(s) of a first-order lag chemical process (such as a perfectly mixed heated tank) with steady-state gain Kp and time constant τp?"
    options:
      - "(τp·s) / (τp·s + 1)"
      - "Kp / (τp·s + 1)"
      - "Kp · (τp·s + 1)"
      - "Kp / s²"
    answer: 1
    explanation: "Unsteady energy or mass balance around a single stirred tank yields τp·(dy/dt) + y = Kp·u. Applying the Laplace transform with zero initial deviation gives Y(s)/U(s) = Kp / (τp·s + 1), reaching 63.2% of its final step change after t = τp."
    keyConcept: "First-Order Process Transfer Function"
    examTip: "A pure transport time delay (dead time θ) inside a pipe multiplies the transfer function by e^(−θs), destabilizing feedback!"
    testedIn:
      - FPSC
      - PPSC
  - id: 12
    question: "In chemical process control, which dynamic element represents the hardest challenge for feedback loop stability because it adds continuous increasing phase lag without altering gain magnitude?"
    options:
      - "Simple mixing tank"
      - "Pneumatic I/P transducer"
      - "Proportional gain amplifier"
      - "Pure transport time delay (dead time e^(−θs))"
    answer: 3
    explanation: "Dead time θ shifts signal phase by −θω radians (growing unboundedly with frequency) while keeping gain magnitude equal to 1. This sharply erodes phase margin, forcing conservative controller tuning or advanced Smith-predictor compensation."
    keyConcept: "Dead Time (Transport Delay) Effect"
    examTip: "Keep thermocouples and flow sensors close to process control valves to minimize loop dead time."
    testedIn:
      - PPSC
      - KPPSC
  - id: 13
    question: "What is the classic 'offset' problem exhibited by a Proportional-only (P) feedback controller regulating a self-regulating process?"
    options:
      - "Control valve locks wide open permanently"
      - "Output drops strictly to zero regardless of error"
      - "Process temperature oscillates at 10 kHz"
      - "After a sustained load disturbance or setpoint change, a permanent steady-state error (offset) remains unless integral action is added"
    answer: 3
    explanation: "Since u(t) = u_bias + Kc·e(t), holding a new steady-state valve opening away from u_bias requires a non-zero residual error e_ss ≠ 0. Raising proportional gain Kc shrinks offset but eventually drives the loop unstable; adding Integral (I) action eliminates offset completely."
    keyConcept: "Proportional Offset and PI Action"
    examTip: "Flow loops use PI (fast, noisy → avoid D); Temperature loops use PID (slow, high lag → D anticipates overshoot)."
    testedIn:
      - FPSC
      - NTS
  - id: 14
    question: "What does 'integral windup' (reset windup) describe in a PID process controller?"
    options:
      - "Continuous accumulation of error by the integral term while the final control valve is saturated (0% or 100%), causing severe overshoot after error clears"
      - "Mechanical rusting of a control valve stem"
      - "Noise amplification by derivative filtering"
      - "Loss of instrument air pressure in winter"
    answer: 0
    explanation: "When a large disturbance pegs a valve fully open, error persists and the integrator keeps winding up huge stored output. Even once temperature reaches setpoint, the valve stays pinned wide open until opposite error unwinds the integrator. Anti-windup clamps integration during saturation."
    keyConcept: "PID Integral Windup & Anti-Windup"
    examTip: "All modern DCS and PLC controllers include built-in anti-windup clamping or external-reset feedback."
    testedIn:
      - PPSC
      - KPPSC
  - id: 15
    question: "What is the primary benefit of 'cascade control' (an inner secondary loop nested inside an outer primary loop, e.g., reactor temperature resetting jacket coolant flow)?"
    options:
      - "Eliminates the need for a control valve"
      - "Replaces all temperature sensors with pressure gauges"
      - "Quickly rejects fast disturbances occurring in the secondary loop before they propagate to upset the slow primary variable"
      - "Doubles dead time deliberately"
    answer: 2
    explanation: "If coolant supply pressure drops suddenly, a fast inner flow loop corrects the valve within seconds—before reactor temperature even begins to drift. For stability, the inner slave loop must always be substantially faster (3–5×) than the outer master loop."
    keyConcept: "Cascade Control Strategy"
    examTip: "Classic pairing: Primary (master) = slow temperature/composition/level; Secondary (slave) = fast flow/pressure."
    testedIn:
      - FPSC
      - KPPSC
  - id: 16
    question: "How does 'feedforward control' differ fundamentally from 'feedback control'?"
    options:
      - "Feedforward measures incoming disturbances directly and takes corrective action BEFORE the controlled variable deviates from setpoint"
      - "Feedback adjusts before a disturbance enters the process"
      - "Feedforward uses only binary ON/OFF switches"
      - "Feedforward ignores all disturbance sensors"
    answer: 0
    explanation: "Feedback must wait for an error to appear before reacting, whereas feedforward anticipates the disturbance impact using a process model. Because models are imperfect and unmeasured disturbances exist, industrial plants almost always combine feedforward + feedback trim."
    keyConcept: "Feedforward vs. Feedback Control"
    examTip: "Feedforward alone cannot guarantee zero offset or compensate for unmeasured disturbances—pair it with feedback PI trim."
    testedIn:
      - FPSC
      - PPSC
  - id: 17
    question: "In Ziegler–Nichols closed-loop (ultimate-cycle) PID tuning, which two experimental parameters are measured at the onset of sustained constant-amplitude oscillation?"
    options:
      - "Valve Cv and pipe roughness (ε)"
      - "Dead time (θ) and vessel volume (V)"
      - "Reynolds number (Re) and Prandtl number (Pr)"
      - "Ultimate gain (Ku) and ultimate period (Pu)"
    answer: 3
    explanation: "Switching to P-only mode, gain Kc is raised carefully until output exhibits sustained sinusoidal oscillation. That critical gain is Ku and its peak-to-peak cycle time is Pu. Empirical Ziegler–Nichols formulas compute aggressive starting P, PI, or PID settings directly (e.g., PID: Kc = 0.6·Ku)."
    keyConcept: "Ziegler-Nichols Tuning Method"
    examTip: "Ziegler–Nichols targets a 1/4 decay ratio (fairly oscillatory); chemical plants often detune gain slightly for smoother margins."
    testedIn:
      - FPSC
      - KPPSC
  - id: 18
    question: "When selecting an 'equal-percentage' versus a 'linear' control valve trim characteristic, when is an equal-percentage valve strongly preferred?"
    options:
      - "Only for dry solid powder hoppers"
      - "When line friction consumes most of the total system pressure drop at high flows (so valve ΔP shrinks with rising flow)"
      - "Only for emergency ON/OFF relief vents"
      - "When pressure drop across the valve stays perfectly constant at all flows"
    answer: 1
    explanation: "As flow rises, pipe friction reduces available pressure drop across the control valve, distorting an installed linear valve's gain. An equal-percentage valve increases flow exponentially with stem lift, compensating for falling ΔP to keep installed gain nearly linear across operating range."
    keyConcept: "Control Valve Inherent Characteristics"
    examTip: "Fail-Safe selection: Air-to-Open (Fail-Closed) for steam/fuel feed valves; Air-to-Close (Fail-Open) for cooling water valves!"
    testedIn:
      - PPSC
      - KPPSC
  - id: 19
    question: "What does 'fail-open' (air-to-close) valve failure action typically protect in an exothermic chemical reactor?"
    options:
      - "Feed pump oil reservoir"
      - "Cooling-water supply valve so coolant floods the jacket automatically if instrument air or power fails"
      - "Steam heater supply line"
      - "Fuel gas burner inlet"
    answer: 1
    explanation: "During an instrument air loss or electrical outage, springs drive valves to their safest de-energized position. Reactor fuel/reactant feed valves fail CLOSED (to halt heat generation), while jacket cooling-water valves fail OPEN (to prevent thermal runaway)."
    keyConcept: "Fail-Safe Control Valve Design"
    examTip: "Always base fail-open vs. fail-closed selection strictly on worst-case process hazard analysis (HAZOP)."
    testedIn:
      - FPSC
      - NTS
  - id: 20
    question: "In process safety engineering, what does the acronym 'HAZOP' stand for?"
    options:
      - "Hydraulic Automated Zone Operating Procedure"
      - "Hazardous Air Zone Optimization Protocol"
      - "Hazard and Operability Study"
      - "Heat And Zero-Order Pressure"
    answer: 2
    explanation: "HAZOP is a structured, team-based brainstorming audit applying guide words (NO, MORE, LESS, REVERSE, PART OF) to process parameters (flow, temperature, pressure, level) across P&ID nodes to uncover potential safety hazards and operational bottlenecks systematically."
    keyConcept: "HAZOP Process Safety Study"
    examTip: "SIS (Safety Instrumented Systems) operate completely independently of the basic process control system (BPCS) for SIL integrity."
    testedIn:
      - FPSC
      - PPSC
  - id: 21
    question: "What causes 'thermal runaway' inside a cooled exothermic CSTR when heat generation curve Q_gen(T) intersects the linear heat-removal line Q_rem(T)?"
    options:
      - "At an unstable operating point where dQ_gen/dT > dQ_rem/dT, any tiny upward temperature nudge causes generation to outpace cooling continuously"
      - "Heat transfer coefficient U climbs to infinity"
      - "Cooling water inlet stays too cold"
      - "Stirrer motor shuts off during endothermic reactions"
    answer: 0
    explanation: "Exothermic heat generation forms an S-shaped Arrhenius curve, while jacket cooling is linear in T. Stability demands that the slope of cooling exceed the slope of generation (dQ_rem/dT > dQ_gen/dT) at steady state; otherwise ignition and runaway occur."
    keyConcept: "Thermal Stability of Exothermic CSTRs"
    examTip: "Multiple steady states commonly occur in exothermic CSTRs: low-conversion extinguished, unstable middle, and high-conversion ignited."
    testedIn:
      - PPSC
      - KPPSC
  - id: 22
    question: "What is the 'ratio control' scheme commonly used in industrial chemical reactors or combustion burners?"
    options:
      - "Keeping reactor pressure equal to vacuum"
      - "Splitting output evenly across two identical tanks"
      - "Measuring a wild (uncontrolled) feed stream flow and multiplying by a fixed ratio k to set the setpoint of a controlled secondary stream (e.g., air-to-fuel)"
      - "Dividing temperature by viscosity"
    answer: 2
    explanation: "Ratio control preserves precise stoichiometric proportions despite fluctuating primary demand—such as adjusting air flow smoothly whenever furnace fuel gas varies—ensuring complete safe combustion and consistent reactant stoichiometry without manual operator recalculation."
    keyConcept: "Ratio Control in Process Plants"
    examTip: "Combine ratio control with an oxygen-trim analyzer feedback loop in boilers to minimize excess-air stack losses."
    testedIn:
      - FPSC
      - NTS
  - id: 23
    question: "In the 'shrinking core model' (SCM) for non-catalytic gas–solid reactions (like ore roasting or coal char combustion), what are the three possible rate-controlling resistances?"
    options:
      - "Pump head, NPSH, and impeller slip"
      - "Viscosity, surface tension, and density"
      - "Radiation, conduction, and buoyancy"
      - "External gas-film diffusion, diffusion through the porous ash layer, and chemical reaction at the unreacted core surface"
    answer: 3
    explanation: "As gas reacts with a solid particle, reaction proceeds inward leaving a porous inert ash shell around a shrinking unreacted core. Plotting conversion-time data against the three distinct algebraic SCM equations identifies which step governs overall conversion time."
    keyConcept: "Shrinking Core Model (SCM)"
    examTip: "Reaction-controlled time scales as particle radius R; ash-diffusion-controlled time scales as R² (stronger size effect!)."
    testedIn:
      - PPSC
      - KPPSC
  - id: 24
    question: "In process instrumentation, what does a standard '4–20 mA' current loop offer over a simple '0–5 V' analog signal transmission line?"
    options:
      - "Ability to carry 3-phase AC power directly"
      - "Doubles the thermocouple temperature limit"
      - "Immunity to voltage drops over long cable runs plus 'live zero' (4 mA) that distinguishes true zero reading from a broken wire (0 mA)"
      - "Zero wiring cost over wireless radio"
    answer: 2
    explanation: "Because current stays identical everywhere in a series loop, wire resistance introduces zero signal error over hundreds of meters. Equally vital, using 4 mA as zero-scale lets the DCS immediately raise a fault alarm whenever loop current drops to 0 mA (open wire/dead sensor)."
    keyConcept: "4–20 mA Current Loop Standard"
    examTip: "Passing 4–20 mA through a precision 250 Ω resistor converts it neatly to a 1–5 V DC input."
    testedIn:
      - FPSC
      - NTS
  - id: 25
    question: "What does the 'P&ID' (Piping and Instrumentation Diagram) display that a simpler 'PFD' (Process Flow Diagram) omits?"
    options:
      - "Project financial ROI and payback period"
      - "Rough overall chemical stoichiometry only"
      - "Exact valve types, instrument tag numbers (TIC, FIC, PSV), control loops, pipe sizes/materials, and safety interlocks"
      - "High-level company organizational charts"
    answer: 2
    explanation: "A PFD communicates overall process concept, major equipment, and material/energy balance streams. A P&ID serves as the detailed engineering blueprint for construction, DCS programming, HAZOP reviews, commissioning, and plant maintenance—showing every valve, line spec, sensor, and interlock."
    keyConcept: "PFD vs. P&ID Documentation"
    examTip: "ISA tag prefixes: F = Flow, T = Temperature, P = Pressure, L = Level; Suffixes: I = Indicator, C = Controller, T = Transmitter."
    testedIn:
      - FPSC
      - PPSC
---
