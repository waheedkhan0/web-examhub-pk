---
title: Circuit Analysis & Electrical Machines — 12 MCQs with Explanations
description: 12 unique exam-level electrical engineering MCQs covering Ohm's law, Kirchhoff's laws, Thevenin's theorem, AC resonance, transformers, and induction motors.
subject: electrical-engineering
subjectName: Electrical Engineering
topic: circuit-analysis-fundamentals
topicName: Circuit Analysis & Electrical Machines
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
    question: According to Kirchhoff's Current Law (KCL), the algebraic sum of currents entering and leaving any node in a lumped-element circuit is equal to what?
    options:
      - Zero
      - The source voltage divided by total impedance
      - Twice the average branch current
      - The power dissipated in the node
    answer: 0
    explanation: KCL is a direct consequence of the conservation of electric charge. Because charge cannot accumulate indefinitely at a single circuit node, the total current flowing into the node must equal the total current flowing out of it.
    keyConcept: Conservation of Charge (KCL)
    examTip: Treat entering currents as positive and leaving currents as negative (or vice versa), but keep the sign convention consistent.
    testedIn:
      - FPSC
      - KPPSC
  - id: 2
    question: For maximum power transfer from a DC linear source with Thevenin resistance Rth to a purely resistive load RL, what condition must hold?
    options:
      - RL = 0
      - RL = Rth
      - RL = Rth / 2
      - RL = 2 × Rth
    answer: 1
    explanation: The maximum power transfer theorem for DC circuits states that the load absorbs maximum power when load resistance equals the source Thevenin resistance (RL = Rth). At this matched condition, power efficiency is 50 percent.
    keyConcept: Maximum Power Transfer Theorem
    examTip: Remember that maximum power transfer gives 50% efficiency, not 100%—do not confuse maximum power with maximum efficiency.
    testedIn:
      - FPSC
      - NTS
  - id: 3
    question: In a series RLC circuit at resonance, which statement accurately describes the total impedance Z?
    options:
      - Impedance is purely capacitive and maximum
      - Impedance is purely inductive and infinite
      - Impedance is purely resistive and minimum
      - Impedance equals the sum of inductive and capacitive reactances
    answer: 2
    explanation: At the resonant frequency of a series RLC circuit, inductive reactance XL equals capacitive reactance XC and the two cancel out. Therefore total impedance reduces to the resistance R alone, which is its minimum value, producing maximum current.
    keyConcept: Series RLC Resonance
    examTip: In series resonance current peaks and impedance is minimum (R); in parallel resonance impedance peaks and line current is minimum.
    testedIn:
      - FPSC
      - PPSC
  - id: 4
    question: Which loss in a power transformer remains nearly constant from no-load to full-load at rated voltage and frequency?
    options:
      - Copper (I²R) loss in windings
      - Stray load loss in structural steel
      - Dielectric loss in cooling oil only
      - Core (iron) loss comprising hysteresis and eddy current losses
    answer: 3
    explanation: Core or iron losses depend on the applied voltage magnitude and frequency, which remain essentially fixed during normal transformer operation. Copper losses, by contrast, vary with the square of the load current.
    keyConcept: Transformer Core vs. Copper Losses
    examTip: Maximum transformer efficiency occurs when variable copper loss equals constant core loss.
    testedIn:
      - FPSC
      - KPPSC
  - id: 5
    question: "In an ideal single-phase transformer with primary turns N1 and secondary turns N2, the ratio of secondary voltage V2 to primary voltage V1 equals:"
    options:
      - N1 / N2
      - (N2 / N1)²
      - N2 / N1
      - sqrt(N1 / N2)
    answer: 2
    explanation: Faraday's law shows that induced EMF per turn is identical in both windings because they link the same mutual flux. Thus V2 / V1 = N2 / N1, while currents transform inversely as I2 / I1 = N1 / N2.
    keyConcept: Transformer Turns Ratio
    examTip: Impedance reflects by the square of the turns ratio, whereas voltage and current reflect linearly.
    testedIn:
      - FPSC
      - NTS
  - id: 6
    question: A 4-pole, 50 Hz three-phase induction motor has what synchronous speed Ns?
    options:
      - 1500 rpm
      - 750 rpm
      - 1000 rpm
      - 1200 rpm
    answer: 0
    explanation: Synchronous speed is calculated by Ns = 120f / P. Substituting f = 50 Hz and P = 4 poles gives Ns = (120 × 50) / 4 = 1500 revolutions per minute.
    keyConcept: Synchronous Speed Formula
    examTip: "Memorize common 50 Hz speeds: 2-pole = 3000 rpm, 4-pole = 1500 rpm, 6-pole = 1000 rpm, 8-pole = 750 rpm."
    testedIn:
      - FPSC
      - PPSC
  - id: 7
    question: What is the primary purpose of laminating the steel core of transformers and AC rotating machines?
    options:
      - To reduce copper loss in the windings
      - To increase the leakage flux between windings
      - To improve mechanical cooling of the shaft
      - To reduce eddy current loss by increasing electrical resistance to circulating currents
    answer: 3
    explanation: Thin insulated steel laminations break up the conductive cross-section of the core perpendicular to the magnetic flux. This greatly increases resistance along eddy-current paths, reducing eddy current losses which scale with the square of lamination thickness.
    keyConcept: Core Lamination and Eddy Currents
    examTip: Laminating reduces eddy current loss, while using silicon steel with a narrow B-H loop reduces hysteresis loss.
    testedIn:
      - FPSC
      - KPPSC
  - id: 8
    question: "The power factor of an AC load is defined as the ratio of:"
    options:
      - Reactive power (VAR) to apparent power (VA)
      - Real power (W) to apparent power (VA)
      - Apparent power (VA) to real power (W)
      - Reactive power (VAR) to real power (W)
    answer: 1
    explanation: Power factor equals cos(phi) = P / S, where P is active (real) power in watts and S is apparent power in volt-amperes. A lagging power factor close to unity minimizes line current and distribution losses.
    keyConcept: AC Power Triangle
    examTip: Inductive loads create lagging power factor; shunt capacitor banks are connected to improve (raise) power factor toward unity.
    testedIn:
      - FPSC
      - NTS
  - id: 9
    question: "To convert a balanced delta-connected resistive network with equal branch resistance RΔ into its equivalent star (wye) network, each star resistance RY equals:"
    options:
      - RΔ / 3
      - 3 × RΔ
      - RΔ / sqrt(3)
      - RΔ × sqrt(3)
    answer: 0
    explanation: "For a balanced network, the delta-to-star transformation divides each delta resistance by three: RY = RΔ / 3. Conversely, converting from star back to delta multiplies each branch resistance by three."
    keyConcept: Star-Delta Transformation
    examTip: "Quick check: delta resistance values are always larger than equivalent star values by a factor of 3."
    testedIn:
      - FPSC
      - KPPSC
  - id: 10
    question: Which protective device is specifically designed to interrupt earth-leakage fault currents and protect people from electric shock?
    options:
      - Buchholz relay
      - Lightning arrester
      - Current transformer
      - Residual Current Device (RCD / ELCB)
    answer: 3
    explanation: A Residual Current Device continuously compares live and neutral currents using a differential core. If an imbalance caused by leakage to earth exceeds its threshold (often 30 mA for personal protection), it trips the supply within milliseconds.
    keyConcept: Earth-Leakage Protection
    examTip: Do not confuse RCD (human shock protection) with MCB (overcurrent/short-circuit protection) or Buchholz relay (oil-immersed transformer internal faults).
    testedIn:
      - PPSC
      - FPSC
  - id: 11
    question: What is the time constant tau of a series RL circuit consisting of resistance R and inductance L?
    options:
      - R × L
      - R / L
      - L / R
      - 1 / (R × L)
    answer: 2
    explanation: The inductive time constant is tau = L / R (in seconds). It represents the time required for the current in a step-excited RL circuit to reach approximately 63.2 percent of its steady-state final value.
    keyConcept: First-Order RL Transient Response
    examTip: For an RC circuit tau = R × C, whereas for an RL circuit tau = L / R. Steady state is usually taken as 5 × tau.
    testedIn:
      - FPSC
      - NTS
  - id: 12
    question: Why is high-voltage transmission preferred over low-voltage transmission for carrying bulk electrical power across long distances?
    options:
      - High voltage reduces corona discharge in dry air
      - For a given power level, higher voltage lowers current and sharply reduces I²R line losses
      - High voltage eliminates the need for substations
      - Low voltage requires thicker insulation on towers
    answer: 1
    explanation: Since transmitted power P = V × I × cos(phi), stepping up the voltage reduces the line current proportionally. Because conductor heating losses are proportional to I², doubling transmission voltage reduces resistive losses to one quarter.
    keyConcept: High-Voltage Power Transmission
    examTip: Transmission efficiency rises with voltage, though insulation cost and corona discharge set practical upper limits.
    testedIn:
      - FPSC
      - KPPSC
---
