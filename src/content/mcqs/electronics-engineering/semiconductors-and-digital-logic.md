---
title: Semiconductors, Op-Amps & Digital Logic — 12 MCQs with Explanations
description: 12 unique exam-level electronics engineering MCQs covering diodes, BJTs, MOSFETs, op-amps, Boolean algebra, flip-flops, and sampling theory.
subject: electronics-engineering
subjectName: Electronics Engineering
topic: semiconductors-and-digital-logic
topicName: Semiconductors, Op-Amps & Digital Logic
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
    question: Which diode is intentionally operated in the reverse breakdown region to maintain a nearly constant voltage across a load?
    options:
      - Schottky diode
      - Zener diode
      - Varactor diode
      - Tunnel diode
    answer: 1
    explanation: A Zener diode is heavily doped to exhibit a sharp, predictable reverse breakdown voltage. When reverse-biased beyond that threshold with a current-limiting resistor in series, it serves as a simple shunt voltage regulator.
    keyConcept: Zener Voltage Regulation
    examTip: Schottky diodes are known for low forward drop and fast switching; varactors act as voltage-controlled capacitors.
    testedIn:
      - FPSC
      - KPPSC
  - id: 2
    question: Approximately what is the typical forward voltage drop across a conducting silicon p-n junction diode at room temperature?
    options:
      - 0.2 V
      - 0.3 V
      - 0.7 V
      - 1.8 V
    answer: 2
    explanation: Silicon has a bandgap of about 1.1 eV, and a standard silicon junction conducts significantly around 0.6 V to 0.7 V forward bias. Germanium diodes turn on around 0.3 V, while LEDs require higher voltages depending on color.
    keyConcept: Silicon Diode Knee Voltage
    examTip: Use 0.7 V for silicon BJTs (VBE) and silicon diodes unless the problem specifies an ideal diode.
    testedIn:
      - FPSC
      - NTS
  - id: 3
    question: In an ideal operational amplifier (op-amp), what are the theoretical values of open-loop voltage gain and input impedance?
    options:
      - Zero gain and zero input impedance
      - Unity gain and 50 ohm input impedance
      - Infinite gain and zero input impedance
      - Infinite gain and infinite input impedance
    answer: 3
    explanation: An ideal op-amp exhibits infinite open-loop differential gain, infinite input impedance (zero input current), zero output impedance, and infinite bandwidth. With negative feedback, these traits enforce the virtual short approximation between inputs.
    keyConcept: Ideal Op-Amp Model
    examTip: "Remember: ideal output impedance is zero, while ideal input impedance and CMRR are both infinite."
    testedIn:
      - FPSC
      - PPSC
  - id: 4
    question: "According to De Morgan's first theorem, the complement of a logical OR operation NOT(A + B) is equivalent to:"
    options:
      - A' + B'
      - A · B
      - A' · B'
      - A' · B
    answer: 2
    explanation: De Morgan's laws state that NOT(A + B) = A' · B' and NOT(A · B) = A' + B'. In gate terms, a NOR gate is functionally identical to an AND gate with inverted inputs.
    keyConcept: De Morgan's Theorems
    examTip: Use the mnemonic 'break the bar, change the sign' to simplify Boolean complements rapidly.
    testedIn:
      - FPSC
      - NTS
  - id: 5
    question: Which single logic gate is classified as a universal gate because it alone can implement any Boolean function?
    options:
      - NAND gate
      - XOR gate
      - AND gate
      - OR gate
    answer: 0
    explanation: Both NAND and NOR are universal gates because tying inputs together creates NOT, and combining them builds AND and OR operations. AND, OR, or XOR alone cannot generate every possible truth table.
    keyConcept: Universal Logic Gates
    examTip: If both NAND and NOR appear, check which one is asked; standard exams usually list one of them alongside non-universal gates.
    testedIn:
      - FPSC
      - KPPSC
  - id: 6
    question: "According to the Nyquist-Shannon sampling theorem, to reconstruct a band-limited signal with maximum frequency fmax without aliasing, the sampling rate fs must satisfy:"
    options:
      - fs >= fmax / 2
      - fs >= fmax
      - fs >= 4 × fmax
      - fs >= 2 × fmax
    answer: 3
    explanation: Sampling at least twice the highest frequency component prevents spectral copies from overlapping in the frequency domain. When fs falls below 2 × fmax, high-frequency components fold back as lower-frequency distortion known as aliasing.
    keyConcept: Nyquist Sampling Theorem
    examTip: Telephone voice is band-limited near 3.4–4 kHz, which is why PCM telephony samples at 8 kHz.
    testedIn:
      - FPSC
      - NTS
  - id: 7
    question: In a bipolar junction transistor (BJT), which operating region is used for linear voltage amplification?
    options:
      - Cutoff region
      - Active (forward-active) region
      - Saturation region
      - Reverse-breakdown region
    answer: 1
    explanation: In the forward-active region, the base-emitter junction is forward-biased and the base-collector junction is reverse-biased. Here collector current responds nearly linearly to base current (IC = beta × IB), enabling faithful signal amplification.
    keyConcept: BJT Operating Regions
    examTip: Cutoff and saturation act as open and closed switches in digital circuits; linear amplifiers bias the Q-point in the active region.
    testedIn:
      - FPSC
      - KPPSC
  - id: 8
    question: What is the key difference between a combinational logic circuit and a sequential logic circuit?
    options:
      - Sequential circuits depend on both current inputs and past state stored in memory elements
      - Combinational circuits operate only on AC signals
      - Combinational circuits always use flip-flops
      - Sequential circuits cannot use a clock signal
    answer: 0
    explanation: Combinational circuits such as adders and multiplexers produce outputs determined solely by present inputs. Sequential circuits such as counters and shift registers incorporate latches or flip-flops so their outputs depend on input history.
    keyConcept: Combinational vs. Sequential Logic
    examTip: Look for feedback paths or storage elements (latches/flip-flops) to identify a sequential design.
    testedIn:
      - FPSC
      - PPSC
  - id: 9
    question: "A MOSFET is considered a voltage-controlled device primarily because:"
    options:
      - It has no source or drain terminals
      - It operates strictly in forward breakdown
      - Its conductivity decreases when any voltage is applied
      - Its gate terminal is insulated by a thin oxide layer and draws virtually zero DC current
    answer: 3
    explanation: The metal-oxide-semiconductor gate structure forms a capacitor insulated from the channel by silicon dioxide. Varying the gate-to-source electric field modulates channel conductivity while requiring negligible static gate current.
    keyConcept: MOSFET Insulated Gate Control
    examTip: Compare BJT (current-controlled, lower input impedance) with MOSFET (voltage-controlled, very high DC input impedance).
    testedIn:
      - FPSC
      - KPPSC
  - id: 10
    question: Which flip-flop eliminates the invalid/forbidden input state present in an SR flip-flop by toggling when both inputs are high?
    options:
      - D flip-flop
      - T flip-flop
      - JK flip-flop
      - Basic NOR latch
    answer: 2
    explanation: A JK flip-flop extends the SR design with feedback from Q and Q'. When J = 1 and K = 1 on an active clock edge, the output reliably toggles to its opposite state instead of producing an indeterminate condition.
    keyConcept: JK Flip-Flop Behavior
    examTip: Connecting J and K together turns a JK flip-flop into a T (toggle) flip-flop useful for frequency division.
    testedIn:
      - FPSC
      - NTS
  - id: 11
    question: What does a high Common-Mode Rejection Ratio (CMRR) indicate about a differential amplifier?
    options:
      - It amplifies noise identical on both inputs strongly
      - It strongly amplifies differential signals while suppressing signals common to both inputs
      - It consumes maximum standby power
      - It converts digital pulses into sine waves
    answer: 1
    explanation: CMRR is the ratio of differential voltage gain to common-mode voltage gain, usually expressed in decibels. A high CMRR means the amplifier rejects mains hum and interference appearing equally on both input lines.
    keyConcept: Common-Mode Rejection Ratio (CMRR)
    examTip: Instrumentation amplifiers used in biomedical and sensor front-ends are chosen for very high CMRR.
    testedIn:
      - FPSC
      - KPPSC
  - id: 12
    question: What is the main advantage of negative feedback in an electronic amplifier?
    options:
      - It stabilizes gain, reduces distortion, and extends usable bandwidth
      - It increases open-loop gain without limit
      - It guarantees sustained oscillation
      - It completely eliminates the need for a power supply
    answer: 0
    explanation: Although negative feedback sacrifices raw voltage gain, it stabilizes closed-loop gain against component aging and temperature drift, improves linearity by reducing harmonic distortion, and widens the amplifier bandwidth proportionally.
    keyConcept: Negative Feedback Effects
    examTip: "Gain-bandwidth product stays roughly constant for voltage-feedback op-amps: lower closed-loop gain yields wider bandwidth."
    testedIn:
      - FPSC
      - PPSC
---
