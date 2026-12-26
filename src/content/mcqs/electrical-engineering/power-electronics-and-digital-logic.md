---
title: "Power Electronics & Digital Logic — 25 MCQs with Explanations"
description: "25 exam-level electrical engineering MCQs covering SCR/thyristor behavior, rectifiers, DC-DC choppers, PWM inverters, IGBT/MOSFET switching, combinational logic, and flip-flops."
subject: electrical-engineering
subjectName: "Electrical Engineering"
topic: power-electronics-and-digital-logic
topicName: "Power Electronics & Digital Logic"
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
    question: "Once a silicon-controlled rectifier (SCR / thyristor) is triggered into conduction by a gate pulse, how can it be turned off in a DC circuit?"
    options:
      - "By applying a tiny negative pulse to the cathode only"
      - "By increasing the anode-to-cathode forward voltage"
      - "By forcing anode current below the holding current IH using external commutation circuitry"
      - "By simply removing the positive gate signal"
    answer: 2
    explanation: "An SCR behaves as a latching four-layer PNPN device. Once anode current exceeds latching current IL, regenerative feedback keeps it ON even after gate current stops. Turn-off requires reducing anode current below the smaller holding current IH for reverse recovery."
    keyConcept: "SCR Latching and Holding Current"
    examTip: "Note that Latching current (IL, turn-on threshold) is always larger than Holding current (IH, turn-off threshold), typically IL ≈ 2–3·IH."
    testedIn:
      - FPSC
      - PPSC
  - id: 2
    question: "What is the purpose of connecting an RC snubber circuit directly in parallel across a power thyristor (SCR)?"
    options:
      - "To limit the rate of rise of forward voltage (dv/dt) and prevent false turn-on"
      - "To step up the gate triggering frequency"
      - "To rectify AC directly into smooth DC"
      - "To increase forward conduction voltage drop"
    answer: 0
    explanation: "Rapid voltage transients across a blocking SCR push displacement current ic = Cj·(dv/dt) through its internal junction capacitance, triggering unintended turn-on. A parallel RC snubber shunts transient energy away, suppressing dv/dt and damping switching voltage spikes."
    keyConcept: "Snubber Circuits (dv/dt Protection)"
    examTip: "RC parallel snubber protects against high dv/dt; a small series inductor (di/dt inductor) limits rate of rise of current."
    testedIn:
      - FPSC
      - KPPSC
  - id: 3
    question: "Which power semiconductor device combines the high input impedance (voltage-controlled gate) of a MOSFET with the low on-state conduction loss of a BJT?"
    options:
      - "IGBT (Insulated Gate Bipolar Transistor)"
      - "Schottky barrier diode"
      - "Zener voltage regulator"
      - "TRIAC"
    answer: 0
    explanation: "An IGBT integrates an insulated-gate MOS input channel driving a bipolar output stage. It needs minimal gate drive power while conducting high collector currents at low saturation voltage, making it dominant in medium-to-high power drives (1 kW to MW range)."
    keyConcept: "Power Semiconductor Device Comparison"
    examTip: "MOSFET = fastest switching, lower voltage (<600 V); IGBT = medium speed, high power; Thyristor/GTO = highest power, slow."
    testedIn:
      - FPSC
      - NTS
  - id: 4
    question: "What is the average output voltage Vdc of a single-phase full-wave controlled bridge rectifier feeding a continuous-current inductive load at firing angle α?"
    options:
      - "(Vm / 2π) · cos α"
      - "Vm · sin α"
      - "(Vm / π) · (1 + cos α)"
      - "(2Vm / π) · cos α"
    answer: 3
    explanation: "Under continuous conduction with an inductive load, each pair of diagonal SCRs conducts for a full 180° interval from α to π + α. Integrating Vm·sin(ωt) over that interval divided by π gives Vdc = (2Vm / π)·cos(α)."
    keyConcept: "Single-Phase Controlled Rectifier"
    examTip: "For α > 90°, cos(α) becomes negative, allowing regenerative inverter-mode power flow back into the AC supply."
    testedIn:
      - FPSC
      - KPPSC
  - id: 5
    question: "What is the role of a 'freewheeling diode' placed across a highly inductive load fed by a controlled rectifier or DC chopper?"
    options:
      - "To provide a path for inductive energy during turn-off, preventing negative voltage spikes and improving power factor"
      - "To short-circuit the positive supply permanently"
      - "To eliminate the need for input circuit breakers"
      - "To double the AC supply frequency"
    answer: 0
    explanation: "When supply voltage reverses or a chopper switch opens, inductor current cannot drop instantaneously. The antiparallel freewheeling diode conducts that circulating load current harmlessly, clamping load voltage near zero, preventing destructive v = L·di/dt spikes, and keeping output voltage positive."
    keyConcept: "Freewheeling Diode Function"
    examTip: "Freewheeling action stops an inductive load from feeding power back during half-cycles, improving input displacement power factor."
    testedIn:
      - PPSC
      - KPPSC
  - id: 6
    question: "For an ideal DC–DC buck (step-down) converter operating in continuous conduction mode with duty cycle D (0 < D < 1), the output voltage Vo equals:"
    options:
      - "Vs × D / (1 − D)"
      - "Vs / (1 − D)"
      - "Vs / D"
      - "D × Vs"
    answer: 3
    explanation: "Applying inductor volt-second balance over one switching period T gives (Vs − Vo)·DT = Vo·(1 − D)T. Solving for Vo yields Vo = D·Vs directly, so output voltage is always less than or equal to input source voltage."
    keyConcept: "Buck, Boost, and Buck-Boost Ratios"
    examTip: "Memorize CCM ratios: Buck = D·Vs; Boost = Vs/(1−D); Buck-Boost = −Vs·D/(1−D)."
    testedIn:
      - FPSC
      - NTS
  - id: 7
    question: "Which bidirectional three-terminal thyristor switch is commonly used in AC light dimmers and single-phase AC fan speed controllers?"
    options:
      - "GTO"
      - "Varactor diode"
      - "DIAC"
      - "TRIAC"
    answer: 3
    explanation: "A TRIAC functions equivalently to two SCRs wired in antiparallel sharing a single gate terminal. It conducts during both positive and negative AC half-cycles when triggered, enabling compact phase-angle AC power control for lamps, heaters, and universal motors."
    keyConcept: "TRIAC AC Phase Control"
    examTip: "A DIAC is often placed in series with a TRIAC gate to give symmetrical breakover firing in both half-cycles."
    testedIn:
      - PPSC
      - NTS
  - id: 8
    question: "In a single-phase full-bridge voltage-source inverter (VSI) operating in 180° square-wave mode with DC bus voltage Vdc, what is the RMS value of the fundamental output voltage component?"
    options:
      - "(2·sqrt(2) / π) · Vdc ≈ 0.90 × Vdc"
      - "Vdc / sqrt(2)"
      - "Vdc / 2"
      - "π · Vdc / 4"
    answer: 0
    explanation: "Fourier expansion of a ±Vdc square wave yields fundamental peak V1p = 4Vdc/π. Dividing by sqrt(2) gives the fundamental RMS voltage V1,rms = (2·sqrt(2)/π)·Vdc ≈ 0.9003·Vdc, while total output waveform RMS remains Vdc."
    keyConcept: "Full-Bridge Inverter Fourier Analysis"
    examTip: "For a half-bridge inverter (±Vdc/2 square wave), the fundamental RMS value is halved to ≈ 0.45·Vdc."
    testedIn:
      - FPSC
      - KPPSC
  - id: 9
    question: "What is the main advantage of Sinusoidal Pulse Width Modulation (SPWM) over square-wave switching in DC-to-AC inverters?"
    options:
      - "It prevents fundamental output frequency from changing"
      - "It shifts dominant harmonic energy to high switching frequencies, simplifying output filtering and controlling voltage magnitude"
      - "It doubles the DC input battery voltage automatically"
      - "It completely eliminates switching losses in all transistors"
    answer: 1
    explanation: "Comparing a low-frequency sinusoidal reference against a high-frequency triangular carrier produces pulse widths varying sinusoidally. Adjusting modulation index ma controls fundamental RMS voltage smoothly, while low-order harmonics (3rd, 5th, 7th) are eliminated or pushed near the carrier frequency."
    keyConcept: "Sinusoidal PWM (SPWM) Inverters"
    examTip: "Keeping modulation index ma ≤ 1 stays in the linear region; ma > 1 enters overmodulation with low-order harmonics."
    testedIn:
      - FPSC
      - PPSC
  - id: 10
    question: "What type of power electronic converter directly converts AC at one fixed frequency (e.g., 50 Hz) to AC at a lower variable frequency without an intermediate DC link?"
    options:
      - "Dual-active-bridge DC converter"
      - "Cycloconverter"
      - "Buck-boost regulator"
      - "Three-phase diode bridge"
    answer: 1
    explanation: "A cycloconverter synthesizes a lower-frequency AC waveform directly from segments of the input AC supply using antiparallel controlled thyristor bridges. It is favored for very high-power, low-speed drives like cement kilns, ball mills, and ship propulsion."
    keyConcept: "Cycloconverter vs. VFD"
    examTip: "Output frequency of a naturally commutated cycloconverter is typically limited to under one-third of input frequency."
    testedIn:
      - PPSC
      - KPPSC
  - id: 11
    question: "What is the difference between a 'half-wave' and a 'full-wave' controlled rectifier regarding the fundamental ripple frequency for a 50 Hz AC source?"
    options:
      - "Half-wave = 100 Hz; Full-wave = 50 Hz"
      - "Both produce 25 Hz ripple"
      - "Half-wave = 50 Hz; Full-wave = 100 Hz"
      - "Half-wave = 150 Hz; Full-wave = 300 Hz"
    answer: 2
    explanation: "A half-wave rectifier passes one pulse per AC cycle, yielding a ripple frequency equal to line frequency (50 Hz). A full-wave rectifier folds the negative half-cycle upward, generating two pulses per cycle (100 Hz), requiring smaller filter components."
    keyConcept: "Rectifier Ripple Frequency"
    examTip: "A 3-phase 6-pulse bridge rectifier produces 6 × 50 = 300 Hz ripple—far easier to smooth than single-phase."
    testedIn:
      - FPSC
      - NTS
  - id: 12
    question: "In an ideal boost (step-up) DC–DC converter operating in continuous conduction mode at duty cycle D = 0.6 with Vs = 12 V, what is the steady-state output voltage Vo?"
    options:
      - "24 V"
      - "19.2 V"
      - "30 V"
      - "7.2 V"
    answer: 2
    explanation: "Inductor volt-second balance for a boost converter yields Vo = Vs / (1 − D). Substituting Vs = 12 V and D = 0.6 gives Vo = 12 / (1 − 0.6) = 12 / 0.4 = 30 V."
    keyConcept: "Boost Converter Calculation"
    examTip: "Practical boost converters lose efficiency above D ≈ 0.85 because parasitic resistance causes voltage gain to collapse."
    testedIn:
      - FPSC
      - PPSC
  - id: 13
    question: "Which logic gate outputs HIGH (1) ONLY when an odd number of its inputs are HIGH?"
    options:
      - "AND gate"
      - "XOR (Exclusive-OR) gate"
      - "NOR gate"
      - "XNOR gate"
    answer: 1
    explanation: "An XOR gate performs modulo-2 addition (A ⊕ B = A'B + AB'). Extending this to multiple inputs acts as an odd-parity checker, outputting logic 1 strictly when the count of 1-inputs is odd (1, 3, 5, ...)."
    keyConcept: "XOR / Parity Logic"
    examTip: "XOR is the sum output bit of a half adder; AND produces the carry output bit."
    testedIn:
      - FPSC
      - NTS
  - id: 14
    question: "What is the minimum number of 2-input NAND gates required to realize a 2-input XOR function?"
    options:
      - "5"
      - "2"
      - "4"
      - "3"
    answer: 2
    explanation: "The classic minimized NAND-only XOR circuit requires exactly 4 two-input NAND gates: G1 = (AB)', G2 = (A·G1)', G3 = (B·G1)', and output Y = (G2·G3)' = A'B + AB'. Using NOR gates instead requires 5 gates for XOR."
    keyConcept: "Universal Gate Synthesis Count"
    examTip: "Minimum 2-input NAND counts: NOT=1, AND=2, OR=3, XOR=4, XNOR=5."
    testedIn:
      - PPSC
      - KPPSC
  - id: 15
    question: "In Boolean algebra, the simplified result of the expression A + A'B is:"
    options:
      - "AB"
      - "A + B"
      - "1"
      - "A'B"
    answer: 1
    explanation: "Applying the distributive absorption law gives A + A'B = (A + A')(A + B) = 1 · (A + B) = A + B. This identity eliminates redundant complement terms rapidly during gate-level simplification and Karnaugh-map checks."
    keyConcept: "Boolean Absorption Law"
    examTip: "Dual rule: A·(A' + B) = A·B, useful when simplifying Product-of-Sums (POS) expressions."
    testedIn:
      - FPSC
      - NTS
  - id: 16
    question: "How many cells exist in a Karnaugh map (K-map) used to simplify a Boolean function of 4 variables?"
    options:
      - "8"
      - "4"
      - "16"
      - "12"
    answer: 2
    explanation: "A Karnaugh map displays one cell per minterm (truth-table row). For n independent binary variables, there are 2^n distinct input combinations; thus a 4-variable K-map contains 2^4 = 16 cells ordered in Gray code so adjacent cells differ by one bit."
    keyConcept: "Karnaugh Map Structure"
    examTip: "Remember wrap-around adjacency: top/bottom rows and leftmost/rightmost columns are logically adjacent on a K-map."
    testedIn:
      - FPSC
      - PPSC
  - id: 17
    question: "What is the decimal value of the signed 8-bit two's complement binary number 1111 1010?"
    options:
      - "−5"
      - "−10"
      - "+250"
      - "−6"
    answer: 3
    explanation: "Since the MSB is 1, the number is negative. Inverting all bits gives 0000 0101 (5), and adding 1 yields 0000 0110 (6). Therefore, 1111 1010 in signed 8-bit two's complement represents −6."
    keyConcept: "Two's Complement Representation"
    examTip: "8-bit two's complement range spans −128 to +127 (asymmetric because zero uses one positive code)."
    testedIn:
      - PPSC
      - KPPSC
  - id: 18
    question: "What is the main difference between a D latch and a positive-edge-triggered D flip-flop?"
    options:
      - "A flip-flop has no clock input"
      - "A latch is level-sensitive (transparent when enable is high); a flip-flop updates only on a clock transition"
      - "A latch cannot be built from logic gates"
      - "A latch stores 8 bits while a flip-flop stores 1 bit"
    answer: 1
    explanation: "A level-sensitive latch passes D continuously to Q throughout the active enable pulse, inviting timing races inside feedback loops. An edge-triggered flip-flop samples D strictly at the rising (or falling) clock edge, making synchronous state machines deterministic."
    keyConcept: "Latches vs. Edge-Triggered Flip-Flops"
    examTip: "Edge-triggered flip-flops are essential for shift registers, synchronous counters, and pipelined CPUs."
    testedIn:
      - FPSC
      - NTS
  - id: 19
    question: "What is the 'race-around condition' in a level-triggered JK flip-flop?"
    options:
      - "When J = K = 1 and the clock pulse width exceeds propagation delay, causing Q to toggle repeatedly"
      - "When two LEDs blink out of sequence"
      - "When J = K = 0 and Q freezes"
      - "When power supply voltage drops to zero"
    answer: 0
    explanation: "With J = K = 1, the output toggles after one propagation delay tpd. If the active clock pulse remains HIGH longer than tpd, Q feeds back and toggles multiple times uncontrollably. Master–slave or edge-triggered structures eliminate this hazard."
    keyConcept: "JK Flip-Flop Race-Around Condition"
    examTip: "Prevent race-around by keeping clock pulse width < tpd or using edge-triggered / master-slave JK flip-flops."
    testedIn:
      - FPSC
      - KPPSC
  - id: 20
    question: "How many JK or D flip-flops are required as a minimum to construct a binary modulo-10 (decade / BCD) counter?"
    options:
      - "2 flip-flops"
      - "3 flip-flops"
      - "10 flip-flops"
      - "4 flip-flops"
    answer: 3
    explanation: "Each flip-flop represents one binary state bit, so n flip-flops generate up to 2^n distinct states. To count 10 unique states (0 through 9), we need 2^n ≥ 10. Since 2^3 = 8 < 10 and 2^4 = 16 ≥ 10, 4 flip-flops are required."
    keyConcept: "Modulo-N Counter Sizing"
    examTip: "General rule: minimum flip-flops = ceil(log2(N)). Unused states in a decade counter total 16 − 10 = 6."
    testedIn:
      - FPSC
      - PPSC
  - id: 21
    question: "What is the fundamental advantage of a 'synchronous counter' over a 'ripple (asynchronous) counter'?"
    options:
      - "It needs zero combinational gates between stages"
      - "All flip-flops receive the same clock edge simultaneously, eliminating cumulative propagation delay"
      - "It always runs strictly below 10 Hz"
      - "It uses half as many flip-flops for the same count"
    answer: 1
    explanation: "In a ripple counter, each stage clocks the next, so total settling delay grows as n × tpd, limiting top operating frequency and generating brief decode glitches. Synchronous counters clock every flip-flop in parallel for fast, glitch-free transitions."
    keyConcept: "Synchronous vs. Ripple Counters"
    examTip: "Use synchronous counters whenever decoding exact states or running at high clock speeds."
    testedIn:
      - PPSC
      - KPPSC
  - id: 22
    question: "How many select control lines are required for a 16-to-1 multiplexer (MUX)?"
    options:
      - "16"
      - "2"
      - "8"
      - "4"
    answer: 3
    explanation: "A multiplexer routes one of 2^n data input lines to a single output using n binary select inputs. Setting 2^n = 16 gives n = 4 select lines (S3, S2, S1, S0), allowing selection among all 16 unique addresses."
    keyConcept: "Multiplexer Select Line Formula"
    examTip: "Any Boolean function of (n + 1) variables can be implemented using a single 2^n-to-1 MUX plus an inverter."
    testedIn:
      - FPSC
      - NTS
  - id: 23
    question: "Which logic family offers the lowest static power dissipation and widest noise margin, making it dominant in modern VLSI chips?"
    options:
      - "ECL (Emitter-Coupled Logic)"
      - "RTL (Resistor-Transistor Logic)"
      - "TTL (Transistor-Transistor Logic)"
      - "CMOS (Complementary Metal-Oxide Semiconductor)"
    answer: 3
    explanation: "CMOS pairs complementary PMOS pull-up and NMOS pull-down networks so no direct DC path exists between supply and ground in steady state. Static power is near zero (leakage only), whereas ECL is fastest with very high static power consumption."
    keyConcept: "Logic Family Trade-Offs (CMOS, TTL, ECL)"
    examTip: "Fastest logic = ECL (non-saturating BJTs); lowest static power & highest density = CMOS."
    testedIn:
      - FPSC
      - PPSC
  - id: 24
    question: "What does a 'full adder' circuit have that a 'half adder' lacks?"
    options:
      - "A carry-in (Cin) input allowing cascading for multi-bit binary addition"
      - "An output enable tristate buffer"
      - "Two separate sum bits"
      - "A clock input pin"
    answer: 0
    explanation: "A half adder adds only two bits (A and B), generating Sum and Carry. A full adder adds three bits (A, B, and Cin from the previous less-significant bit), making it cascadable into multi-bit ripple-carry or carry-lookahead adders."
    keyConcept: "Half Adder vs. Full Adder"
    examTip: "One full adder can be built from two half adders plus one OR gate."
    testedIn:
      - PPSC
      - NTS
  - id: 25
    question: "Which code ensures that only a single bit changes between any two consecutive numerical values, preventing shaft-encoder glitch errors?"
    options:
      - "BCD (8421) code"
      - "ASCII code"
      - "Gray code"
      - "Excess-3 code"
    answer: 2
    explanation: "In standard binary, transitioning from 7 (0111) to 8 (1000) flips all four bits simultaneously; slight mechanical misalignment yields false intermediate readings. Gray code changes strictly one bit per adjacent step, ensuring accurate optical rotary-encoder transitions."
    keyConcept: "Gray Code and Unit-Distance Codes"
    examTip: "Gray code is also the exact column/row ordering sequence used on Karnaugh maps."
    testedIn:
      - FPSC
      - KPPSC
---
