---
title: "Control Systems & Instrumentation — 25 MCQs with Explanations"
description: "25 exam-level electrical engineering MCQs covering transfer functions, Routh–Hurwitz stability, root locus, Bode and Nyquist plots, steady-state error, transducers, and bridges."
subject: electrical-engineering
subjectName: "Electrical Engineering"
topic: control-systems-and-instrumentation
topicName: "Control Systems & Instrumentation"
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
    question: "For a standard negative unity-feedback control system with forward transfer function G(s), what is the closed-loop transfer function T(s)?"
    options:
      - "G(s) / (1 + G(s))"
      - "1 / (1 + G(s))"
      - "G(s) / (1 − G(s))"
      - "G(s) × (1 + G(s))"
    answer: 0
    explanation: "In a negative-feedback loop with feedback factor H(s), output satisfies C = G·(R − H·C), yielding C/R = G / (1 + GH). Setting unity feedback H(s) = 1 reduces this directly to G(s) / (1 + G(s)), whose denominator is the characteristic equation."
    keyConcept: "Closed-Loop Transfer Function"
    examTip: "Positive feedback flips the denominator sign to (1 − GH), which is used in oscillators rather than regulators."
    testedIn:
      - FPSC
      - NTS
  - id: 2
    question: "A linear time-invariant (LTI) control system is BIBO stable if and only if all poles of its closed-loop transfer function lie:"
    options:
      - "Outside the unit circle in the s-plane"
      - "Directly on the imaginary (jω) axis"
      - "Strictly on the positive real axis"
      - "Strictly in the open left-half of the s-plane"
    answer: 3
    explanation: "Each closed-loop pole s = σ + jω yields a natural response term proportional to e^(σt). For bounded inputs to produce bounded outputs decaying to zero naturally, every pole must possess a strictly negative real part (σ < 0)."
    keyConcept: "Pole Locations and BIBO Stability"
    examTip: "Simple distinct poles on the jω axis give marginal stability (sustained oscillation); repeated jω poles are unstable."
    testedIn:
      - FPSC
      - KPPSC
  - id: 3
    question: "In the Routh–Hurwitz stability criterion, the number of closed-loop poles located in the right-half s-plane equals:"
    options:
      - "The sum of all coefficients in the last row"
      - "The number of sign changes in the first column of the Routh array"
      - "The count of zero entries in the characteristic polynomial"
      - "The highest power of s in the polynomial"
    answer: 1
    explanation: "The Routh table tests polynomial roots algebraically without factoring. After forming rows from characteristic-equation coefficients, each sign reversal going down the first column strictly corresponds to one root with a positive real part (unstable right-half plane pole)."
    keyConcept: "Routh-Hurwitz Criterion"
    examTip: "A necessary first check: every coefficient of the characteristic polynomial must exist and share the same sign."
    testedIn:
      - FPSC
      - PPSC
  - id: 4
    question: "What is the steady-state error of a Type 1 unity-feedback system when excited by a unit step input?"
    options:
      - "1 / (1 + Kp)"
      - "1 / Kv"
      - "Zero"
      - "Infinity"
    answer: 2
    explanation: "A Type 1 system contains one open-loop integrator (1/s pole at the origin). Consequently, its position error constant Kp = lim(s→0) G(s) = ∞, making the step steady-state error ess = 1 / (1 + Kp) = 0."
    keyConcept: "System Type and Steady-State Error"
    examTip: "Type 0 tracks step with offset; Type 1 tracks step with zero error and ramp with 1/Kv error; Type 2 tracks ramp with zero error."
    testedIn:
      - FPSC
      - KPPSC
  - id: 5
    question: "For an underdamped second-order system with damping ratio ζ (0 < ζ < 1), decreasing ζ toward zero causes the percentage peak overshoot (%OS) to:"
    options:
      - "Decrease monotonically to 0%"
      - "Remain fixed at 16.3%"
      - "Increase rapidly toward 100%"
      - "Become negative"
    answer: 2
    explanation: "Percentage overshoot obeys %OS = 100 · exp(−πζ / sqrt(1 − ζ²)). As damping ratio ζ decreases toward zero, the negative exponent approaches zero and %OS climbs toward 100%, signifying lightly damped sustained ringing."
    keyConcept: "Second-Order Transient Response"
    examTip: "Memorize ζ = 0.707 → ~4.3% overshoot, and ζ = 0.5 → ~16.3% overshoot for fast exam checks."
    testedIn:
      - PPSC
      - KPPSC
  - id: 6
    question: "What is the settling time (ts) of a standard second-order system using the ±2% tolerance criterion?"
    options:
      - "1 / (ζωn)"
      - "2·ζ / ωn"
      - "π / (ωn·sqrt(1 − ζ²))"
      - "4 / (ζωn)"
    answer: 3
    explanation: "The transient envelope decays as exp(−ζωnt), defining time constant τ = 1/(ζωn). After four time constants (4τ), the exponential envelope drops below e^(−4) ≈ 0.018 (under 2%), giving ts = 4/(ζωn) for ±2% settling (and 3τ for ±5%)."
    keyConcept: "Settling Time Formula"
    examTip: "Pole distance left of the jω axis equals ζωn; pushing poles farther left always speeds up settling time."
    testedIn:
      - FPSC
      - NTS
  - id: 7
    question: "In Mason's gain formula applied to a signal-flow graph, what does the denominator Δ represent?"
    options:
      - "1 − (sum of individual loop gains) + (sum of gain products of two non-touching loops) − ..."
      - "Ratio of output node to feedback node"
      - "Total number of branches minus total nodes"
      - "Sum of all forward-path gains only"
    answer: 0
    explanation: "Mason's gain rule evaluates T = (1/Δ) Σ PkΔk directly from a signal-flow graph. The graph determinant Δ systematically accounts for feedback loop interactions using alternating sums of single loop gains, pairs of non-touching loops, triples, and higher combinations."
    keyConcept: "Mason's Gain Formula"
    examTip: "Two loops are 'non-touching' only when they share zero common nodes."
    testedIn:
      - FPSC
      - PPSC
  - id: 8
    question: "In a root-locus plot, where do the locus branches start (K = 0) and where do they terminate (K → ∞)?"
    options:
      - "Start at open-loop zeros; end at open-loop poles"
      - "Start on the jω axis; end strictly at -∞"
      - "Start at open-loop poles; end at open-loop zeros (or infinity)"
      - "Start at origin only; end at +1"
    answer: 2
    explanation: "The characteristic equation is 1 + K·G(s)H(s) = 0, so G(s)H(s) = −1/K. As K → 0, denominator poles drive |GH| → ∞. As K → ∞, numerator zeros (finite or P−Z zeros at infinity) drive |GH| → 0."
    keyConcept: "Root Locus Starting and Ending Points"
    examTip: "The number of asymptotes escaping to infinity equals (number of finite poles P − finite zeros Z)."
    testedIn:
      - FPSC
      - KPPSC
  - id: 9
    question: "On a Bode plot of a minimum-phase system, what is the asymptotic magnitude slope contributed by a single simple pole at corner frequency ωc for ω >> ωc?"
    options:
      - "−20 dB/decade (or −6 dB/octave)"
      - "−40 dB/decade"
      - "+20 dB/decade"
      - "0 dB/decade"
    answer: 0
    explanation: "A simple first-order factor 1/(1 + jω/ωc) has magnitude |H| ≈ ωc/ω for ω >> ωc. Converting to decibels yields 20 log10(ωc/ω), which drops linearly by 20 dB each time frequency increases tenfold (one decade), while phase approaches −90°."
    keyConcept: "Bode Plot Asymptotic Slopes"
    examTip: "Simple zero = +20 dB/dec, +90°; simple pole = −20 dB/dec, −90°; double pole = −40 dB/dec, −180°."
    testedIn:
      - FPSC
      - NTS
  - id: 10
    question: "How is 'phase margin' (PM) defined on the open-loop frequency response G(jω)H(jω) of a control system?"
    options:
      - "180° minus phase at DC"
      - "180° plus the open-loop phase angle measured at the gain crossover frequency (where |GH| = 1 or 0 dB)"
      - "Magnitude in dB measured at −180° phase shift"
      - "Frequency where phase crosses −90°"
    answer: 1
    explanation: "Phase margin measures how much extra phase lag the loop can tolerate before hitting the critical −180° instability point at unity gain. Thus PM = 180° + ∠G(jωgc)H(jωgc). Practical well-damped designs typically target 45° to 60°."
    keyConcept: "Gain Margin and Phase Margin"
    examTip: "Both GM (in dB) and PM (in degrees) must be positive for a minimum-phase closed-loop system to be stable."
    testedIn:
      - FPSC
      - KPPSC
  - id: 11
    question: "What does adding a 'lead compensator' primarily do to the response of a feedback control system?"
    options:
      - "Adds −90° phase lag near crossover frequency"
      - "Lowers steady-state gain to zero"
      - "Adds positive phase lead near crossover, increasing phase margin, bandwidth, and transient speed"
      - "Decreases bandwidth and makes transient response much slower"
    answer: 2
    explanation: "A lead network places its zero closer to the origin than its pole, introducing positive phase shift across a target band. Placed near gain crossover, it boosts phase margin, reduces overshoot, widens bandwidth, and accelerates settling speed."
    keyConcept: "Lead vs. Lag Compensators"
    examTip: "Lead = improves transient response & stability margin (acts like PD). Lag = improves steady-state accuracy (acts like PI)."
    testedIn:
      - PPSC
      - KPPSC
  - id: 12
    question: "In state-space control analysis, the controllability matrix for an n-state linear system ẋ = Ax + Bu is given by:"
    options:
      - "[A  AB  A²B ... A^nB]"
      - "[B  A  B² ... A^(n−1)]"
      - "[C  CA  CA² ... CA^(n−1)]^T"
      - "[B  AB  A²B ... A^(n−1)B]"
    answer: 3
    explanation: "Kalman's controllability criterion states that an n-dimensional system is completely state-controllable if and only if the matrix [B  AB  A²B ... A^(n−1)B] has full row rank n. This guarantees an input u(t) can drive every state between arbitrary values."
    keyConcept: "Kalman Controllability Criterion"
    examTip: "Remember: Controllability uses (A, B) with AB columns; Observability uses (A, C) with CA rows."
    testedIn:
      - FPSC
      - KPPSC
  - id: 13
    question: "Which AC bridge circuit is specifically used for accurately measuring the unknown inductance of a medium-Q coil (1 < Q < 10)?"
    options:
      - "Kelvin double bridge"
      - "Maxwell's inductance-capacitance bridge"
      - "Wien bridge"
      - "Schering bridge"
    answer: 1
    explanation: "Maxwell's bridge balances an unknown inductive coil against a known standard capacitance in the opposite arm, yielding balance equations independent of frequency. It works best for medium-Q coils; Hay's bridge is preferred for high-Q coils (Q > 10)."
    keyConcept: "AC Bridge Selection Guide"
    examTip: "Maxwell = medium-Q L; Hay = high-Q L; Schering = capacitance & tan δ; Wien = frequency; Kelvin double = very low R."
    testedIn:
      - FPSC
      - PPSC
  - id: 14
    question: "Which bridge network is designed specifically to measure very low resistances (below 1 Ω) by eliminating lead and contact resistance errors?"
    options:
      - "Kelvin double bridge"
      - "Anderson bridge"
      - "De Sauty bridge"
      - "Wheatstone bridge"
    answer: 0
    explanation: "Standard Wheatstone bridges suffer large error when contact and lead resistances rival the measured shunt or bar resistance. The Kelvin double bridge adds an extra pair of ratio arms that cancel connecting-lead voltage drops cleanly down to micro-ohms."
    keyConcept: "Kelvin Double Bridge"
    examTip: "For extremely high insulation resistance (mega-ohms), use a Megger or loss-of-charge method instead."
    testedIn:
      - PPSC
      - NTS
  - id: 15
    question: "What is the primary operating principle of an LVDT (Linear Variable Differential Transformer) transducer?"
    options:
      - "Thermoelectric Seebeck EMF between dissimilar metals"
      - "Differential mutual inductance variation as a movable ferromagnetic core shifts flux between two opposing secondary coils"
      - "Piezoelectric voltage generation across quartz crystals"
      - "Change in semiconductor junction capacitance under light"
    answer: 1
    explanation: "An LVDT drives a central primary coil with AC while two identical secondary coils sit symmetrically in series-opposition. Displacing the soft-iron core boosts voltage in one secondary and lowers the other, yielding a linear differential output whose phase indicates direction."
    keyConcept: "LVDT Displacement Transducer"
    examTip: "LVDT is passive/inductive, frictionless, gives infinite resolution, and is widely used for precision linear displacement."
    testedIn:
      - FPSC
      - KPPSC
  - id: 16
    question: "How is the 'gauge factor' (GF) of a metallic bonded resistance strain gauge defined?"
    options:
      - "Absolute resistance multiplied by voltage"
      - "Change in temperature divided by resistance"
      - "Force divided by cross-sectional area"
      - "Fractional change in electrical resistance divided by fractional change in length (ΔR/R) / (ΔL/L)"
    answer: 3
    explanation: "Gauge factor GF = (ΔR/R) / ε expresses strain sensitivity, where ε = ΔL/L is mechanical strain. Metal foil gauges typically exhibit GF ≈ 2 (dominated by geometry change via Poisson's ratio), whereas semiconductor strain gauges exceed 100 via piezoresistive effects."
    keyConcept: "Strain Gauge Sensitivity"
    examTip: "A dummy gauge in an adjacent Wheatstone bridge arm cancels ambient temperature drift accurately."
    testedIn:
      - FPSC
      - NTS
  - id: 17
    question: "What is the difference between 'accuracy' and 'precision' in electrical instrumentation?"
    options:
      - "Precision measures closeness to the true value; accuracy measures pointer speed"
      - "Both terms mean exactly the same specification"
      - "Accuracy measures closeness to the true value; precision measures repeatability among repeated readings"
      - "Precision applies strictly to analog meters only"
    answer: 2
    explanation: "An instrument with a fixed zero offset can produce tightly clustered (highly precise) readings that are still far from the actual true value (poor accuracy). Calibration eliminates systematic bias to make precise measurements accurate."
    keyConcept: "Accuracy vs. Precision"
    examTip: "Precision minimizes random scatter; accuracy requires both high precision and negligible systematic error."
    testedIn:
      - PPSC
      - NTS
  - id: 18
    question: "Which two physical laws explain the operation of a standard industrial thermocouple used for high-temperature measurement?"
    options:
      - "Kirchhoff's current law and Ohm's law"
      - "Hall effect and Joule's heating law"
      - "Faraday's law and Lenz's law"
      - "Seebeck effect (EMF proportional to temperature difference between junctions)"
    answer: 3
    explanation: "A thermocouple joins two dissimilar metals (such as Chromel and Alumel in Type K) at a hot measuring junction and a cold reference junction. By the Seebeck effect, a small millivolt EMF develops directly related to the temperature gradient between the junctions."
    keyConcept: "Thermocouples and RTDs"
    examTip: "Thermocouples are self-generating (active) transducers; RTDs (like Pt100) are passive sensors requiring excitation current."
    testedIn:
      - FPSC
      - PPSC
  - id: 19
    question: "Why is a 'two-wattmeter method' capable of measuring total three-phase power for both balanced and unbalanced loads?"
    options:
      - "Because wattmeters automatically ignore reactive power"
      - "By Blondel's theorem, any three-wire system without a neutral needs only (n − 1) = 2 wattmeters"
      - "Because power factor cannot drop below 0.5"
      - "Because three-phase voltage always equals 400 V"
    answer: 1
    explanation: "Blondel's theorem proves that an n-wire system requires (n − 1) wattmeter elements with their voltage coils referenced to the remaining wire. In any three-wire three-phase load (balanced or unbalanced), W1 + W2 strictly equals total active power."
    keyConcept: "Two-Wattmeter Power Measurement"
    examTip: "At PF = 0.5 lagging, one wattmeter reads zero; below PF = 0.5, that meter reads negative and its coil must be reversed."
    testedIn:
      - FPSC
      - KPPSC
  - id: 20
    question: "What does a 'piezoelectric transducer' (e.g., quartz or barium titanate) excel at measuring, and what is its main limitation?"
    options:
      - "Ideal for measuring slow ocean tides over days"
      - "Ideal for steady DC static weight; fails under vibration"
      - "Ideal for measuring pure DC magnetic fields"
      - "Ideal for dynamic pressure, shock, and acceleration; cannot measure steady static loads due to charge leakage"
    answer: 3
    explanation: "Mechanical deformation generates an electric charge proportional to applied force in piezoelectric crystals. Because finite input impedance of measuring amplifiers rapidly drains that charge, piezoelectric sensors excel at dynamic vibrations and pulses but cannot sustain true static DC outputs."
    keyConcept: "Piezoelectric Transducer Characteristics"
    examTip: "Static pressure or slowly varying weight → use strain gauge load cells or LVDTs instead of piezo sensors."
    testedIn:
      - PPSC
      - KPPSC
  - id: 21
    question: "When extending the current range of a PMMC ammeter by adding a shunt resistor Rs in parallel with meter resistance Rm, what is the multiplying factor m = I / Im?"
    options:
      - "m = Rm / Rs"
      - "m = 1 + (Rm / Rs)"
      - "m = 1 − (Rs / Rm)"
      - "m = Rs / (Rm + Rs)"
    answer: 1
    explanation: "Because shunt and meter coil share identical parallel voltage (Im·Rm = Is·Rs) and total current is I = Im + Is, solving gives Rs = Rm / (m − 1), equivalently m = 1 + Rm/Rs. Manganin is chosen for Rs because of its negligible temperature coefficient."
    keyConcept: "Ammeter Shunt and Voltmeter Multiplier"
    examTip: "For a voltmeter multiplier resistor in series: Rse = Rm × (m − 1), made of high-stability manganin."
    testedIn:
      - FPSC
      - NTS
  - id: 22
    question: "In a Cathode Ray Oscilloscope (CRO), if two equal-frequency sinusoidal signals applied to X and Y inputs produce a straight diagonal line slanted at 45°, what is their phase difference?"
    options:
      - "0° (in phase)"
      - "45°"
      - "90°"
      - "180° with unequal frequency"
    answer: 0
    explanation: "Lissajous patterns visualize phase and frequency ratios. Equal-amplitude, equal-frequency waves with 0° phase shift satisfy y = x (45° line in quadrants I and III), whereas 90° phase shift draws a circle, and intermediate angles create ellipses."
    keyConcept: "CRO Lissajous Patterns"
    examTip: "For frequency ratio fy/fx, count horizontal tangencies divided by vertical tangencies on the Lissajous loop."
    testedIn:
      - FPSC
      - PPSC
  - id: 23
    question: "What causes 'creep' in an electromechanical induction-type energy meter (kWh meter), and how is it prevented?"
    options:
      - "Excessive series coil heating; fixed by thick oil"
      - "Broken brake magnet; fixed by reversing line phase"
      - "Slow disc rotation under voltage alone at zero load; fixed by drilling two opposite holes in the aluminum disc"
      - "Dust on the glass window; fixed by grounding the cover"
    answer: 2
    explanation: "Slight over-compensation for bearing friction can make the aluminum disc rotate slowly even when load current is zero, overcharging consumers. Drilling two diametrically opposite holes distorts eddy currents so the disc locks magnetically when holes align beneath the shunt pole."
    keyConcept: "Energy Meter Creep Compensation"
    examTip: "Permanent brake magnets provide damping torque proportional to disc speed, ensuring RPM matches true watts."
    testedIn:
      - PPSC
      - KPPSC
  - id: 24
    question: "Which type of damping is inherently employed in a standard Permanent Magnet Moving Coil (PMMC) analog instrument?"
    options:
      - "Fluid-friction viscous oil damping"
      - "Air-friction damping with a piston cylinder"
      - "Eddy-current damping induced in the aluminum coil former"
      - "Spring-pendulum gravity damping"
    answer: 2
    explanation: "As the aluminum former carrying the moving coil swings across the strong radial field of the permanent magnet, eddy currents are induced in the metal frame. By Lenz's law, these currents create a smooth retarding torque proportional to angular velocity."
    keyConcept: "Damping Mechanisms in Analog Meters"
    examTip: "PMMC = eddy-current damping; Moving-iron & electrodynamometer (weak fields) = air-friction damping."
    testedIn:
      - FPSC
      - NTS
  - id: 25
    question: "In the Nyquist stability criterion, for an open-loop system with P right-half-plane poles, how many encirclements N of the critical point (−1 + j0) must the Nyquist plot make for closed-loop stability?"
    options:
      - "P counter-clockwise encirclements (N = −P in clockwise convention)"
      - "P clockwise encirclements regardless of sign"
      - "Always zero encirclements even if P > 0"
      - "Exactly 2P clockwise encirclements"
    answer: 0
    explanation: "By Cauchy's argument principle, Z = N + P, where Z is the number of unstable closed-loop poles, P is unstable open-loop poles, and N is net clockwise encirclements of (−1 + j0). For stability (Z = 0), we require N = −P (counter-clockwise)."
    keyConcept: "Nyquist Stability Criterion"
    examTip: "If the open-loop plant itself is stable (P = 0), closed-loop stability simply requires zero encirclements of (−1, 0)."
    testedIn:
      - FPSC
      - KPPSC
---
