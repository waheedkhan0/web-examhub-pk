---
title: Power Systems, Switchgear & Measurements — 15 MCQs with Explanations
description: 15 unique exam-level electrical engineering MCQs covering three-phase systems, fault analysis, relays, circuit breakers, synchronous generators, and electrical measurements.
subject: electrical-engineering
subjectName: Electrical Engineering
topic: power-systems-and-protection
topicName: Power Systems, Switchgear & Measurements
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
    question: In a balanced three-phase star (wye) connected system, how is the line-to-line voltage VL related to the phase voltage Vph?
    options:
      - VL = sqrt(3) × Vph
      - VL = Vph
      - VL = 3 × Vph
      - VL = Vph / sqrt(3)
    answer: 0
    explanation: Because the three phase voltages are 120° apart, subtracting two adjacent phase vectors yields a line-to-line magnitude of sqrt(3) × Vph (approximately 1.732 × Vph), while line current equals phase current.
    keyConcept: Three-Phase Star Connection
    examTip: "Star: VL = sqrt(3)·Vph and IL = Iph. Delta: VL = Vph and IL = sqrt(3)·Iph."
    testedIn:
      - FPSC
      - KPPSC
  - id: 2
    question: Which protective relay is specifically installed on oil-immersed power transformers to detect incipient internal faults such as insulation breakdown and gas evolution?
    options:
      - Distance (impedance) relay
      - Buchholz relay
      - Thermal overload relay
      - Reverse power relay
    answer: 1
    explanation: Installed in the pipe between the main transformer tank and the conservator, the gas-actuated Buchholz relay detects slow gas bubbles from minor arcing (alarm) and sudden oil surges from severe internal faults (trip).
    keyConcept: Transformer Internal Protection
    examTip: Buchholz relays work ONLY on oil-immersed transformers with conservator tanks, never on dry-type units.
    testedIn:
      - FPSC
      - PPSC
  - id: 3
    question: Which type of fault occurs most frequently on overhead high-voltage AC transmission lines?
    options:
      - Three-phase symmetrical fault
      - Double line-to-line fault without ground
      - Single line-to-ground (SLG) fault
      - Open-conductor fault on all three phases
    answer: 2
    explanation: Single line-to-ground faults account for roughly 70 to 80 percent of overhead transmission line faults, commonly triggered by lightning flashovers, tree contact, wind sway, or broken insulators.
    keyConcept: Transmission Line Fault Statistics
    examTip: SLG faults are the most common, while three-phase bolted faults are the rarest but generally the most severe.
    testedIn:
      - FPSC
      - KPPSC
  - id: 4
    question: What is the primary purpose of the 'skin effect' phenomenon in AC power conductors carrying high-frequency or heavy currents?
    options:
      - Current flows strictly through the exact center core of the wire
      - Insulation strength doubles automatically with frequency
      - Conductor weight drops to zero at 50 Hz
      - Current crowds toward the conductor surface, raising effective AC resistance compared with DC resistance
    answer: 3
    explanation: Alternating magnetic flux links more strongly with the interior of a conductor than with its outer layers, inducing opposing eddy currents near the center. This pushes current toward the perimeter, increasing AC resistance and heating loss.
    keyConcept: Skin Effect in AC Conductors
    examTip: Skin effect increases with frequency, conductor diameter, and magnetic permeability; stranded ACSR conductors help manage it.
    testedIn:
      - FPSC
      - NTS
  - id: 5
    question: In power systems, what is the role of 'bundled conductors' on extra-high-voltage (EHV) transmission lines (e.g., 500 kV)?
    options:
      - To prevent birds from landing near towers
      - To eliminate the need for steel towers
      - To increase effective geometric mean radius (GMR), reducing corona discharge, radio interference, and line inductance
      - To convert AC power directly into DC
    answer: 2
    explanation: Grouping two or more sub-conductors per phase with spacers lowers the electric field gradient at the conductor surface. This raises the corona inception voltage, reduces audible noise and energy loss, and lowers inductive reactance.
    keyConcept: EHV Bundled Conductors and Corona
    examTip: Bundling decreases inductance (L) and increases capacitance (C), raising the surge impedance loading (SIL) of the line.
    testedIn:
      - FPSC
      - KPPSC
  - id: 6
    question: Why should the secondary winding of a live Current Transformer (CT) never be left open-circuited while primary current flows?
    options:
      - Without secondary demagnetizing current, the core saturates and dangerous high peak voltages appear across the open terminals
      - The primary conductor will melt immediately into liquid
      - The metering clock will run backward forever
      - Earth potential reverses polarity across the substation
    answer: 0
    explanation: Under normal loading, secondary current opposes primary magnetomotive force (MMF). Opening the secondary removes that opposition, driving huge net magnetizing flux into the core and inducing hazardous voltage spikes and severe core heating.
    keyConcept: Current Transformer Safety Rule
    examTip: Always short-circuit a CT secondary before removing a connected meter or relay.
    testedIn:
      - FPSC
      - PPSC
  - id: 7
    question: In an electrical measuring instrument such as a PMMC (Permanent Magnet Moving Coil) galvanometer, what type of quantity can it measure directly?
    options:
      - Only high-frequency RF signals
      - Pure AC RMS power without a rectifier
      - Three-phase reactive energy directly
      - Direct current (DC) average values accurately
    answer: 3
    explanation: PMMC instruments produce deflecting torque proportional to instantaneous current direction. On AC, torque reverses every half cycle and the pointer cannot follow it, reading zero average; adding a bridge rectifier enables AC measurement.
    keyConcept: PMMC vs. Moving Iron Instruments
    examTip: PMMC = DC only (linear scale); Moving-Iron = AC & DC (non-linear square-law scale, reads RMS).
    testedIn:
      - FPSC
      - NTS
  - id: 8
    question: What does the term 'ferranti effect' describe on a long, lightly loaded or open-circuited AC transmission line?
    options:
      - Frequency drops below 25 Hz during daytime
      - Receiving-end voltage rises higher than sending-end voltage due to line charging current flowing through inductance
      - Power factor becomes strictly zero lagging
      - Steel towers lose all tensile strength
    answer: 1
    explanation: Distributed shunt capacitance draws a leading charging current through the line's series inductance, producing a voltage rise toward the receiving end. Shunt reactors are installed at EHV substations to absorb reactive power and suppress this rise.
    keyConcept: Ferranti Effect and Shunt Compensation
    examTip: Shunt reactors counteract Ferranti voltage rise at light load; shunt capacitors boost voltage at heavy inductive load.
    testedIn:
      - FPSC
      - KPPSC
  - id: 9
    question: Which insulating gas is widely used in modern extra-high-voltage Gas-Insulated Switchgear (GIS) and circuit breakers for its superior arc-quenching and dielectric strength?
    options:
      - Sulfur hexafluoride (SF6)
      - Carbon monoxide (CO)
      - Hydrogen (H2)
      - Oxygen (O2)
    answer: 0
    explanation: SF6 is an electronegative gas that readily captures free electrons during arcing, rapidly restoring dielectric strength between separating contacts. It enables compact switchgear footprints, though leaks must be minimized because of its high global warming potential.
    keyConcept: SF6 Arc Quenching
    examTip: Vacuum breakers dominate medium voltage (11–33 kV); SF6 dominates high and extra-high voltage (132–500 kV).
    testedIn:
      - FPSC
      - PPSC
  - id: 10
    question: "In a synchronous generator (alternator), the frequency f of the generated voltage depends directly on rotor speed N (rpm) and number of poles P as:"
    options:
      - f = (N × P) / 60
      - f = 120 / (N × P)
      - f = (N + P) / 120
      - f = (N × P) / 120
    answer: 3
    explanation: Rearranging the synchronous speed equation N = 120f / P yields f = NP / 120. Thus a 2-pole turbo-alternator must spin at 3000 rpm to produce standard 50 Hz grid power in Pakistan.
    keyConcept: Alternator Speed-Frequency Relation
    examTip: "Pakistan uses a 50 Hz grid: 2-pole = 3000 rpm, 4-pole = 1500 rpm."
    testedIn:
      - FPSC
      - NTS
  - id: 11
    question: Which phenomenon limits the efficiency of DC motors by generating an opposing voltage inside the spinning armature conductors?
    options:
      - Skin effect
      - Hysteresis creep
      - Back EMF (counter-electromotive force)
      - Magnetic levitation
    answer: 2
    explanation: As armature conductors rotate inside the field flux, Faraday's law induces a voltage (Eb) opposing the supply voltage V. Net armature current becomes Ia = (V − Eb) / Ra, which is why starting current is dangerously high when Eb = 0.
    keyConcept: DC Motor Back EMF
    examTip: "Back EMF makes a DC motor self-regulating: heavier load slows speed slightly, lowers Eb, and draws extra current to meet torque."
    testedIn:
      - FPSC
      - KPPSC
  - id: 12
    question: In power-system economics, what does a plant's 'load factor' measure?
    options:
      - Ratio of peak load to installed capacity
      - Ratio of average load over a period to the maximum demand during that period
      - Ratio of reactive energy to active energy
      - Total transmission loss divided by fuel cost
    answer: 1
    explanation: Load Factor = Average Load / Maximum Demand, always less than or equal to 1. A higher load factor indicates smoother, more consistent utilization of generating equipment and lower cost per unit of energy produced.
    keyConcept: Power Plant Load Factor
    examTip: "Keep definitions sharp: Load factor = Avg / Max demand; Diversity factor = Sum of individual max demands / Coincident max demand (>1)."
    testedIn:
      - FPSC
      - PPSC
  - id: 13
    question: What is the primary function of an overhead shield (earth/ground) wire strung above phase conductors on high-voltage transmission towers?
    options:
      - To intercept direct lightning strokes and divert surge current safely to tower footing ground
      - To carry three-phase load current to factories
      - To boost line capacitance for power-factor correction
      - To support fiber-optic telephone lines only
    answer: 0
    explanation: Placed at the apex of transmission towers, grounded shield wires form a protective shielding angle over live phase conductors. Lightning strikes hit the earth wire first and discharge through the tower structure into the ground.
    keyConcept: Lightning Shielding on Overhead Lines
    examTip: Effective shielding requires both a proper protective angle and low tower footing resistance.
    testedIn:
      - FPSC
      - KPPSC
  - id: 14
    question: "In control systems, adding an integral (I) term to a proportional (P) controller primarily helps to:"
    options:
      - Increase steady-state error permanently
      - Remove all phase lag from the plant
      - Eliminate steady-state error for a step input
      - Convert analog feedback to binary pulses
    answer: 2
    explanation: The integral action accumulates residual error over time, continuing to adjust the controller output until steady-state error reaches zero. However, excessive integral gain can reduce phase margin and increase overshoot.
    keyConcept: PID Controller Action
    examTip: P = fast response (leaves offset), I = eliminates steady-state error, D = dampens overshoot and improves stability.
    testedIn:
      - FPSC
      - NTS
  - id: 15
    question: Why is a 'DC series motor' never started under no-load (completely unloaded) conditions?
    options:
      - It refuses to develop any starting torque
      - It immediately acts as a step-up transformer
      - Its commutator turns into permanent magnets
      - With near-zero load current, field flux drops sharply and speed can accelerate to dangerously destructive levels
    answer: 3
    explanation: Because speed is roughly inversely proportional to flux (N ∝ Eb / phi) and field current equals armature current in a series motor, removing the mechanical load drops flux toward residual levels, causing runaway overspeed.
    keyConcept: DC Series Motor Characteristics
    examTip: DC series motors give very high starting torque—ideal for traction and cranes—always coupled securely to their load.
    testedIn:
      - FPSC
      - PPSC
---
