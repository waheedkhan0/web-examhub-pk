---
title: "Semiconductor Devices & Amplifiers — 25 MCQs with Explanations"
description: "25 exam-level electronics engineering MCQs covering semiconductor physics, diodes, BJT biasing and Early effect, MOSFET operation, op-amp circuits, oscillators, and power amplifier classes."
subject: electronics-engineering
subjectName: "Electronics Engineering"
topic: semiconductor-devices-and-amplifiers
topicName: "Semiconductor Devices & Amplifiers"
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
    question: "How does the electrical conductivity of a pure (intrinsic) semiconductor change when its temperature increases?"
    options:
      - "It decreases linearly like copper"
      - "It remains completely constant above 0 K"
      - "It drops sharply to zero at room temperature"
      - "It increases exponentially because thermal energy generates more electron-hole pairs"
    answer: 3
    explanation: "Unlike metals where rising lattice scattering lowers conductivity, intrinsic semiconductors experience a steep exponential rise in thermally generated electron-hole pairs across the band gap. This surge in carrier concentration dominates mobility loss, giving semiconductors a negative temperature coefficient of resistance."
    keyConcept: "Intrinsic Semiconductor Temperature Coefficient"
    examTip: "Silicon band gap is ~1.12 eV at 300 K; germanium is ~0.67 eV, so Ge has much higher leakage current."
    testedIn:
      - FPSC
      - NTS
  - id: 2
    question: "By what approximate factor does the reverse saturation current (Is) of a silicon p–n junction diode increase for every 10 °C rise in temperature?"
    options:
      - "Roughly doubles"
      - "Halves"
      - "Increases by 10%"
      - "Increases by a factor of 10"
    answer: 0
    explanation: "Because reverse saturation current depends strictly on thermally generated minority carriers, Is roughly doubles for every 10 °C increase (actually ~7% per °C for silicon). Simultaneously, forward voltage drop decreases by roughly 2 mV/°C at constant current."
    keyConcept: "Diode Thermal Sensitivity"
    examTip: "Remember both numbers for exams: Is doubles per +10 °C, while VBE/VD drops about −2 mV/°C."
    testedIn:
      - PPSC
      - KPPSC
  - id: 3
    question: "Which type of diode relies on majority-carrier conduction across a metal–semiconductor junction to achieve ultra-fast switching and low forward drop (0.2–0.3 V)?"
    options:
      - "Tunnel (Esaki) diode"
      - "Varactor diode"
      - "PIN diode"
      - "Schottky barrier diode"
    answer: 3
    explanation: "Because a Schottky diode replaces the p-type layer with a metal contact, virtually no minority-carrier charge storage occurs during forward conduction. Eliminating reverse-recovery storage delay enables nanosecond switching speeds and low conduction loss in SMPS rectifiers and RF mixers."
    keyConcept: "Schottky Diode Characteristics"
    examTip: "Schottky = fast switching + low VF (~0.25 V), though reverse leakage current is higher than standard silicon diodes."
    testedIn:
      - FPSC
      - PPSC
  - id: 4
    question: "Which special diode exhibits a region of negative differential resistance due to quantum-mechanical tunneling across a heavily doped junction?"
    options:
      - "Light-emitting diode (LED)"
      - "Rectifier power diode"
      - "Avalanche photodiode"
      - "Tunnel (Esaki) diode"
    answer: 3
    explanation: "Heavily doping both sides (~10^19 cm^-3) makes the depletion layer extremely narrow (<10 nm), allowing electrons to tunnel directly across the barrier at low forward bias. Beyond the peak voltage, current drops as bias rises, creating negative resistance useful in microwave oscillators."
    keyConcept: "Tunnel Diode Negative Resistance"
    examTip: "Gunn diodes and UJTs also display negative differential resistance used in oscillation/triggering circuits."
    testedIn:
      - PPSC
      - KPPSC
  - id: 5
    question: "In a varactor (varicap) diode operated under reverse bias, increasing the magnitude of the reverse voltage causes its junction capacitance to:"
    options:
      - "Oscillate at 50 Hz"
      - "Decrease because the depletion region widens"
      - "Drop suddenly to zero"
      - "Increase linearly"
    answer: 1
    explanation: "A reverse-biased p–n junction acts like a parallel-plate capacitor where the depleted region forms the dielectric gap of width W. Raising reverse voltage widens W, reducing transition capacitance Ct = εA / W—ideal for voltage-controlled oscillators (VCOs) and electronic TV/radio tuning."
    keyConcept: "Varactor Diode Capacitance Tuning"
    examTip: "Abrupt-junction varactors scale capacitance roughly as 1 / sqrt(VR + Vbi)."
    testedIn:
      - FPSC
      - NTS
  - id: 6
    question: "In a BJT, what physical phenomenon is known as the 'Early effect' (base-width modulation)?"
    options:
      - "Self-heating of the emitter terminal bond wire"
      - "Recombination of all holes in the emitter region"
      - "Saturation of collector current when base resistor opens"
      - "Narrowing of the effective neutral base width as reverse collector–base voltage increases"
    answer: 3
    explanation: "Raising reverse bias VCB expands the collector–base depletion layer into the lightly doped base, shrinking its effective width. Narrowing reduces recombination loss (raising β slightly) and produces a finite upward slope in active-region IC–VCE output curves, quantified by Early voltage VA."
    keyConcept: "Early Effect in BJTs"
    examTip: "Finite BJT output resistance equals ro ≈ VA / IC; higher Early voltage VA gives a better constant-current source."
    testedIn:
      - FPSC
      - KPPSC
  - id: 7
    question: "Which BJT amplifier configuration provides high voltage gain, high current gain, high power gain, and a 180° phase inversion between input and output?"
    options:
      - "Common-collector (CC / emitter follower)"
      - "Cascode emitter buffer"
      - "Common-emitter (CE)"
      - "Common-base (CB)"
    answer: 2
    explanation: "The common-emitter topology simultaneously amplifies both voltage and current, delivering the highest power gain among single-stage BJT configurations. Because increasing base voltage draws higher collector current through RC, output voltage VCE drops—creating a 180° phase inversion."
    keyConcept: "BJT Configurations Comparison"
    examTip: "CE = highest power gain & 180° invert; CC = unity V-gain, buffer (high Zin, low Zout); CB = best high-frequency response."
    testedIn:
      - FPSC
      - PPSC
  - id: 8
    question: "Why is the 'voltage-divider bias' circuit universally preferred over fixed-base bias for discrete BJT amplifiers?"
    options:
      - "It stabilizes the Q-point effectively against variations in transistor current gain (β) and temperature"
      - "It guarantees zero power dissipation in the transistor"
      - "It uses only one resistor instead of four"
      - "It eliminates the need for coupling capacitors"
    answer: 0
    explanation: "By holding base voltage stiffly through resistors R1 and R2 and adding emitter degeneration resistor RE, emitter voltage tracks base voltage regardless of β drift or rising leakage current. Thus collector current IC remains nearly constant across production units and temperatures."
    keyConcept: "BJT Bias Stabilization"
    examTip: "Rule of thumb for stiff divider bias: divider current ≥ 10 × IB, or RTH ≤ 0.1 × β × RE."
    testedIn:
      - FPSC
      - NTS
  - id: 9
    question: "Which BJT power amplifier class conducts for exactly 180° (one half-cycle) of the input sine wave and has a maximum theoretical efficiency of 78.5%?"
    options:
      - "Class AB"
      - "Class B"
      - "Class A"
      - "Class C"
    answer: 1
    explanation: "In Class B push-pull operation, each complementary transistor handles only one half-cycle (180° conduction angle) and stays cut off during the other, eliminating quiescent power loss. Its maximum ideal efficiency is π/4 ≈ 78.5%, compared to 25% (RC-coupled) or 50% (transformer) for Class A."
    keyConcept: "Power Amplifier Classes and Efficiency"
    examTip: "Class B suffers crossover distortion near 0 V; slight forward bias converts it to Class AB to restore linearity."
    testedIn:
      - FPSC
      - KPPSC
  - id: 10
    question: "For an enhancement-mode n-channel MOSFET to operate in the saturation (pinch-off) region used for linear amplification, which condition must hold?"
    options:
      - "VGS > Vth and VDS ≥ VGS − Vth"
      - "VDS < VGS − Vth"
      - "VGS < 0 and VDS < 0"
      - "VGS < Vth and VDS = 0"
    answer: 0
    explanation: "An inversion channel forms only once gate-to-source voltage exceeds threshold Vth. Raising drain voltage until VDS ≥ VGS − Vth pinches off the channel at the drain end, flattening drain current to ID = (1/2)kn(VGS − Vth)² so the device amplifies cleanly."
    keyConcept: "MOSFET Operating Regions"
    examTip: "Careful: MOSFET 'saturation' = BJT 'active' region (amplifier). MOSFET 'triode/linear' = BJT 'saturation' (switch)."
    testedIn:
      - FPSC
      - PPSC
  - id: 11
    question: "What is the 'Miller effect' in high-frequency inverting voltage amplifiers?"
    options:
      - "Effective multiplication of feedback capacitance between input and output by (1 − Av), lowering upper cutoff frequency"
      - "Zeroing of transistor thermal noise at DC"
      - "Doubling of supply rail voltage across inductors"
      - "Increase in collector-to-emitter breakdown rating"
    answer: 0
    explanation: "For an inverting amplifier of gain −|Av|, the voltage swing across gate-drain (or base-collector) capacitance Cgd is (1 + |Av|) times the input signal. This presents an enlarged apparent input capacitance CM = Cgd(1 + |Av|), creating a dominant low-pass pole that curtails bandwidth."
    keyConcept: "Miller Capacitance and Bandwidth"
    examTip: "Cascode amplifiers (CE followed by CB) neutralize the Miller effect by clamping the first stage's voltage gain near −1."
    testedIn:
      - PPSC
      - KPPSC
  - id: 12
    question: "For an ideal inverting operational amplifier with input resistor R1 and feedback resistor Rf, what is the closed-loop voltage gain?"
    options:
      - "R1 / Rf"
      - "−Rf / R1"
      - "−1 − (Rf / R1)"
      - "1 + (Rf / R1)"
    answer: 1
    explanation: "With infinite open-loop gain and negative feedback, the inverting node sits at virtual ground (0 V) and draws zero input current. Hence input current Vin/R1 flows entirely through Rf, making Vout = −(Vin/R1)·Rf and closed-loop gain Av = −Rf/R1."
    keyConcept: "Inverting Op-Amp Gain"
    examTip: "Non-inverting op-amp gain equals 1 + Rf/R1 (always ≥ 1) and offers much higher input impedance."
    testedIn:
      - FPSC
      - NTS
  - id: 13
    question: "What does the 'slew rate' specification of an operational amplifier measure?"
    options:
      - "The lowest frequency the op-amp can amplify"
      - "The maximum rate of change of output voltage per unit time (typically in V/μs)"
      - "The maximum allowable DC supply voltage"
      - "The ratio of input bias currents"
    answer: 1
    explanation: "Slew rate (SR = dVout/dt|max) is set by the maximum current available to charge the internal frequency-compensation capacitor. If a high-amplitude sine wave requires a slope faster than SR (2πfVp > SR), the output distorts into a triangular waveform."
    keyConcept: "Op-Amp Slew Rate Distortion"
    examTip: "Full-power bandwidth equals fmax = SR / (2π · Vp)."
    testedIn:
      - PPSC
      - KPPSC
  - id: 14
    question: "If an op-amp has a Gain-Bandwidth Product (GBWP) of 1 MHz and is configured for a closed-loop non-inverting gain of 20, what is its −3 dB bandwidth?"
    options:
      - "50 kHz"
      - "20 MHz"
      - "1 MHz"
      - "200 kHz"
    answer: 0
    explanation: "Internally compensated voltage-feedback op-amps maintain a constant gain-bandwidth product (A_cl × f_cl = GBWP). Dividing 1 MHz by the closed-loop gain of 20 yields a usable −3 dB bandwidth of 1,000 kHz / 20 = 50 kHz."
    keyConcept: "Gain-Bandwidth Product (GBWP)"
    examTip: "Negative feedback trades excess open-loop gain directly for wider bandwidth, lower distortion, and predictable gain."
    testedIn:
      - FPSC
      - PPSC
  - id: 15
    question: "Which two Barkhausen conditions must be satisfied for sustained sinusoidal oscillation in a feedback oscillator circuit?"
    options:
      - "Loop gain |Aβ| = 0 and phase shift 180°"
      - "Loop gain |Aβ| < 1 and phase shift 90°"
      - "Loop gain |Aβ| = 1 and total loop phase shift 0° or 360° (integer multiple of 2π)"
      - "Loop gain |Aβ| = 10 and phase shift 270°"
    answer: 2
    explanation: "Barkhausen's criterion requires positive feedback returning in exact phase (0° or 360°) with unity loop gain (Aβ = 1) so the regenerated signal precisely replaces loop attenuation. Practically, startups begin with |Aβ| slightly above 1 until nonlinearity stabilizes amplitude."
    keyConcept: "Barkhausen Oscillation Criterion"
    examTip: "RC phase-shift oscillators add three 60° RC stages (180°) to a 180° inverting amplifier, totaling 360°."
    testedIn:
      - FPSC
      - KPPSC
  - id: 16
    question: "In an RC phase-shift oscillator using three identical cascaded RC sections, what is the minimum voltage gain magnitude required from the inverting amplifier?"
    options:
      - "3"
      - "1"
      - "29"
      - "100"
    answer: 2
    explanation: "Each RC stage contributes 60° phase shift at oscillation frequency f = 1 / (2πRC·sqrt(6)). Combined attenuation across the three-section ladder is β = 1/29. To meet the Barkhausen condition |Aβ| = 1, the inverting amplifier must supply gain magnitude ≥ 29."
    keyConcept: "RC Phase-Shift Oscillator"
    examTip: "Contrast with Wien-bridge oscillator: needs non-inverting gain ≥ 3, oscillating at f = 1 / (2πRC)."
    testedIn:
      - PPSC
      - KPPSC
  - id: 17
    question: "Which oscillator topology distinguishes itself by using a tapped inductor (or two series inductors) and a single capacitor in its resonant tank circuit?"
    options:
      - "Hartley oscillator"
      - "Crystal Pierce oscillator"
      - "Colpitts oscillator"
      - "Wien-bridge oscillator"
    answer: 0
    explanation: "A Hartley oscillator feeds back signal from a tapped inductance (L1, L2) in parallel with one tuning capacitor C, oscillating near f = 1 / (2π·sqrt((L1+L2+2M)·C)). A Colpitts oscillator reverses this pattern, using two capacitors and one inductor."
    keyConcept: "Hartley vs. Colpitts Oscillators"
    examTip: "Easy memory trick: HaRtley uses split coil (2 L's, 1 C); Colpitts uses split Capacitor (2 C's, 1 L)."
    testedIn:
      - FPSC
      - NTS
  - id: 18
    question: "Which feedback topology increases input impedance AND decreases output impedance in an electronic amplifier?"
    options:
      - "Current-series (transconductance) feedback"
      - "Voltage-series (voltage amplifier) feedback"
      - "Voltage-shunt (transresistance) feedback"
      - "Current-shunt (current amplifier) feedback"
    answer: 1
    explanation: "Series mixing at the input always raises input impedance by (1 + Aβ), while shunt (voltage) sampling at the output always lowers output impedance by (1 + Aβ). Thus voltage-series negative feedback approximates an ideal voltage amplifier (high Zin, low Zout)."
    keyConcept: "Four Negative Feedback Topologies"
    examTip: "Input: Series↑Z, Shunt↓Z. Output sampling: Voltage(shunt)↓Z, Current(series)↑Z."
    testedIn:
      - FPSC
      - KPPSC
  - id: 19
    question: "What distinguishes a 'Schmitt trigger' from an ordinary open-loop op-amp comparator?"
    options:
      - "A Schmitt trigger incorporates positive feedback to create hysteresis (distinct upper and lower trigger thresholds)"
      - "A Schmitt trigger works strictly on 50 Hz sine waves"
      - "A Schmitt trigger has no positive supply"
      - "A Schmitt trigger uses zero resistors"
    answer: 0
    explanation: "When noisy signals hover near a single comparator threshold, output chatters rapidly. Positive feedback creates two separated thresholds (UTP and LTP) whose difference defines hysteresis voltage, delivering clean, bounce-free square waves from noisy analog inputs."
    keyConcept: "Schmitt Trigger and Hysteresis"
    examTip: "Hysteresis width (UTP − LTP) should exceed peak-to-peak noise amplitude on the input waveform."
    testedIn:
      - PPSC
      - NTS
  - id: 20
    question: "Why is a quartz crystal oscillator vastly superior in frequency stability to LC or RC oscillators?"
    options:
      - "Its resonant frequency shifts linearly with battery voltage"
      - "It operates entirely without any DC power supply"
      - "It possesses an extremely high quality factor (Q ≈ 10⁴ to 10⁶) due to its electromechanical piezoelectric resonance"
      - "It eliminates all high-frequency harmonics automatically"
    answer: 2
    explanation: "A vibrating quartz crystal exhibits huge effective inductance and minimal internal mechanical damping, producing Q factors orders of magnitude above discrete LC coils. This steep impedance-phase slope locks oscillation frequency tightly against temperature, supply, and load variations (ppm stability)."
    keyConcept: "Crystal Oscillator High-Q Stability"
    examTip: "A crystal has two closely spaced resonances: series (fs, minimum Z) and parallel (fp, maximum Z, slightly higher)."
    testedIn:
      - FPSC
      - PPSC
  - id: 21
    question: "What is the role of a 'bypass capacitor' (CE) placed in parallel across the emitter resistor RE of a common-emitter BJT amplifier?"
    options:
      - "To shift the phase angle by +90° at mid-band"
      - "To block DC bias current from leaving the emitter"
      - "To shunt AC signal current directly to ground, restoring high AC voltage gain without hurting DC bias stability"
      - "To double collector dissipation rating"
    answer: 2
    explanation: "Unbypassed RE stabilizes the DC Q-point but also introduces local negative feedback that cuts AC voltage gain to roughly RC/RE. Adding CE whose reactance Xc << RE at signal frequencies grounds the emitter for AC, preserving full mid-band gain."
    keyConcept: "Emitter Bypass Capacitor"
    examTip: "Removing CE improves linearity, widens bandwidth, and raises input impedance—at the cost of lower gain."
    testedIn:
      - PPSC
      - NTS
  - id: 22
    question: "In a 555 timer IC wired as an astable multivibrator with external resistors RA, RB and capacitor C, what determines the output frequency?"
    options:
      - "Supply voltage VCC directly"
      - "External RC time constants: f = 1.44 / ((RA + 2RB) · C)"
      - "Pin 5 decoupling capacitor value exclusively"
      - "Only the internal 5 kΩ divider resistors"
    answer: 1
    explanation: "The internal comparator thresholds sit at (1/3)VCC and (2/3)VCC, making charge and discharge times independent of VCC. Capacitor C charges through RA + RB (tH = 0.693(RA+RB)C) and discharges through RB (tL = 0.693·RB·C), yielding f ≈ 1.44 / ((RA+2RB)C)."
    keyConcept: "555 Timer Astable Operation"
    examTip: "A basic 555 astable always has duty cycle > 50% unless a steering diode bypasses RB during charging."
    testedIn:
      - FPSC
      - NTS
  - id: 23
    question: "What is the key advantage of a 'Darlington pair' formed by two directly cascaded BJTs?"
    options:
      - "Zero base-emitter turn-on voltage"
      - "Lowest possible saturation voltage VCE(sat)"
      - "Fastest nanosecond switching turn-off"
      - "Ultra-high combined current gain (β ≈ β1 × β2) and very high input impedance"
    answer: 3
    explanation: "Feeding the emitter current of the first transistor directly into the base of the second multiplies their current gains (β_total = β1β2 + β1 + β2). Trade-offs include doubled base-emitter voltage (~1.4 V) and slightly slower turn-off due to stored charge."
    keyConcept: "Darlington Pair Transistor"
    examTip: "Useful for driving heavy relays or solenoids directly from weak logic-gate outputs."
    testedIn:
      - PPSC
      - KPPSC
  - id: 24
    question: "What is the primary cause of 'thermal runaway' in an improperly biased BJT power amplifier?"
    options:
      - "Reverse polarity across the coupling capacitor"
      - "Input signal frequency exceeding unity gain"
      - "Excessive cooling fan airflow shrinking emitter resistance"
      - "Rising junction temperature increases collector current, which further raises power dissipation and temperature in a destructive positive loop"
    answer: 3
    explanation: "When temperature rises, leakage current ICBO doubles per 10 °C and VBE drops −2 mV/°C, pushing IC upward. Without emitter stabilization or proper heatsinking, heating raises IC until junction meltdown occurs. Thermal stability requires dPC/dTJ < 1/θJA."
    keyConcept: "Thermal Runaway in Power BJTs"
    examTip: "Power MOSFETs resist thermal runaway better because their channel RDS(on) has a positive temperature coefficient (shares current evenly)."
    testedIn:
      - FPSC
      - KPPSC
  - id: 25
    question: "In an active second-order Sallen–Key low-pass filter, which frequency point defines the filter's standard −3 dB cutoff frequency fc?"
    options:
      - "Where phase shift equals exactly 0°"
      - "Where input impedance drops below 1 Ω"
      - "Where voltage gain magnitude drops to 1/sqrt(2) (0.707) of its passband DC gain"
      - "Where output voltage drops to exactly zero"
    answer: 2
    explanation: "At the half-power cutoff frequency fc, output power falls to half its passband value. Because power scales with voltage squared, 20 log10(1/sqrt(2)) = −3.01 dB, leaving output voltage amplitude at 0.707 of mid-band amplitude."
    keyConcept: "Half-Power (−3 dB) Cutoff Frequency"
    examTip: "A second-order low-pass filter rolls off at −40 dB/decade above cutoff (twice the slope of a first-order RC filter)."
    testedIn:
      - FPSC
      - PPSC
---
