---
title: "DC & AC Machines and Transformers — 25 MCQs with Explanations"
description: "25 exam-level electrical engineering MCQs covering transformer testing, equivalent circuits, DC motor/generator characteristics, induction motor slip and torque, and synchronous machine stability."
subject: electrical-engineering
subjectName: "Electrical Engineering"
topic: dc-and-ac-machines-transformers
topicName: "DC & AC Machines and Transformers"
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
    question: "At what loading condition does a single-phase power transformer achieve maximum efficiency?"
    options:
      - "When copper loss equals iron (core) loss"
      - "When operated strictly at no-load"
      - "When iron loss equals zero"
      - "When copper loss is twice the iron loss"
    answer: 0
    explanation: "Efficiency is maximized when variable copper loss (I²R) equals constant core loss (hysteresis plus eddy-current loss). At this fractional load k = sqrt(Pi / Pcu_fl), the derivative of efficiency with respect to load current becomes zero, minimizing total losses per output unit."
    keyConcept: "Maximum Transformer Efficiency"
    examTip: "All-day efficiency favors low core loss because distribution transformers stay energized 24 hours even at light loads."
    testedIn:
      - FPSC
      - PPSC
  - id: 2
    question: "In the open-circuit test of a power transformer, which side is normally energized and what loss is primarily measured?"
    options:
      - "Both sides energized simultaneously to measure stray load loss"
      - "High-voltage side energized to measure full-load copper loss"
      - "High-voltage side short-circuited to measure leakage reactance"
      - "Low-voltage side energized at rated voltage and frequency to measure core (iron) loss"
    answer: 3
    explanation: "The open-circuit test is performed on the low-voltage winding at rated voltage and frequency for safety and convenient metering. Because the no-load current is only 2–5% of rated current, I²R copper loss is negligible, so the wattmeter reads core loss accurately."
    keyConcept: "Open-Circuit Transformer Test"
    examTip: "OC test = LV side, rated V, measures core loss and shunt branch (R0, X0). SC test = HV side, rated I, measures copper loss and series branch."
    testedIn:
      - FPSC
      - KPPSC
  - id: 3
    question: "What happens to the hysteresis loss of a transformer if both supply voltage and frequency are doubled while keeping core flux density constant?"
    options:
      - "Remains unchanged"
      - "Increases by a factor of four"
      - "Doubles directly with frequency"
      - "Drops to half of its original value"
    answer: 2
    explanation: "By Steinmetz's formula, hysteresis loss is Ph = Kh · Bm^n · f · V. Since V/f stays constant when both voltage and frequency double, maximum flux density Bm remains unchanged. Therefore, hysteresis loss scales linearly with frequency f and doubles exactly."
    keyConcept: "Steinmetz Hysteresis Loss Law"
    examTip: "With constant Bm, hysteresis loss varies as f while eddy-current loss varies as f²."
    testedIn:
      - FPSC
      - NTS
  - id: 4
    question: "Which three-phase transformer connection eliminates third-harmonic circulating components by providing a closed path for triplen magnetizing currents?"
    options:
      - "Star–star without neutral grounding"
      - "Zigzag–star without delta tertiary"
      - "Delta–star (or any connection containing a closed delta winding)"
      - "Open-delta (V–V) connection"
    answer: 2
    explanation: "Third-harmonic (triplen) currents are in phase across all three lines and cannot flow in an ungrounded star winding. A closed delta winding provides a low-impedance circulating path for these currents, keeping the core flux and secondary phase voltages sinusoidal."
    keyConcept: "Three-Phase Harmonics in Transformers"
    examTip: "Star–star power transformers often include a small unloaded delta tertiary winding solely to suppress third-harmonic voltages."
    testedIn:
      - PPSC
      - KPPSC
  - id: 5
    question: "What is the main advantage of an autotransformer over a two-winding transformer of equal kVA rating?"
    options:
      - "Lower copper volume, higher efficiency, and smaller physical size"
      - "Ability to handle infinite short-circuit fault current safely"
      - "Complete electrical isolation between primary and secondary"
      - "Higher voltage regulation at lagging power factors"
    answer: 0
    explanation: "An autotransformer shares a single winding between primary and secondary, transferring part of the power conductively and part inductively. This reduces copper weight by a factor of (1 − K), where K is the voltage ratio, yielding lower losses and better regulation."
    keyConcept: "Autotransformer Copper Saving"
    examTip: "Never use an autotransformer where galvanic isolation is required for safety, because primary and secondary share a direct conductive path."
    testedIn:
      - FPSC
      - NTS
  - id: 6
    question: "In the short-circuit test of a transformer, why is the required applied voltage typically only 5% to 10% of rated voltage?"
    options:
      - "To maximize magnetic flux density in the steel core"
      - "To measure the magnetizing reactance accurately"
      - "To drive rated full-load current through the small internal series impedance only"
      - "To prevent the wattmeter pointer from reversing direction"
    answer: 2
    explanation: "With the low-voltage winding short-circuited, the total opposition is solely the small winding resistance and leakage reactance. Applying 5–10% of rated voltage circulates full-load current, keeping core flux and iron loss negligible while accurately determining equivalent series impedance and copper loss."
    keyConcept: "Short-Circuit Transformer Test"
    examTip: "Percent impedance voltage (%Z) equals the percentage of rated voltage required in the SC test to pass rated current."
    testedIn:
      - PPSC
      - KPPSC
  - id: 7
    question: "Which condition is NOT strictly required for successful parallel operation of two single-phase transformers?"
    options:
      - "Equal voltage transformation ratio"
      - "Identical kVA power ratings"
      - "Identical polarity"
      - "Same per-unit impedance and X/R ratio for proportional load sharing"
    answer: 1
    explanation: "Transformers of unequal kVA ratings can operate safely in parallel provided they share identical polarity, same turns/voltage ratio, and equal per-unit impedances. Equal kVA is unnecessary; each transformer simply carries load proportional to its own rating when per-unit impedances match."
    keyConcept: "Parallel Operation of Transformers"
    examTip: "Matching polarity is the single most critical condition—wrong polarity creates a dead short-circuit loop."
    testedIn:
      - FPSC
      - PPSC
  - id: 8
    question: "What is the role of the commutator in a DC generator?"
    options:
      - "To reduce eddy-current losses inside the stator frame"
      - "To mechanically rectify alternating armature EMF into unidirectional DC at the brushes"
      - "To step up the generated voltage like an autotransformer"
      - "To maintain constant field excitation during overload"
    answer: 1
    explanation: "Individual armature coils moving alternately past north and south poles always generate alternating EMF. The segmented copper commutator rotates with the shaft and reverses coil connections to the stationary carbon brushes every half-revolution, producing pulsating DC output at the terminals."
    keyConcept: "Commutator Action in DC Machines"
    examTip: "A DC generator produces AC inside its armature; the commutator converts it to DC externally."
    testedIn:
      - FPSC
      - NTS
  - id: 9
    question: "In a DC machine, what causes armature reaction?"
    options:
      - "The magnetic flux produced by armature current distorting and weakening the main field flux"
      - "Residual magnetism remaining in the yoke after shutdown"
      - "Thermal expansion of the laminated rotor teeth"
      - "Friction between the carbon brushes and commutator segments"
    answer: 0
    explanation: "When load current flows through the armature conductors, it establishes a cross-magnetizing MMF perpendicular to the main pole axis. This shifts the magnetic neutral axis in the direction of rotation (generator) and slightly weakens net pole flux through saturation."
    keyConcept: "Armature Reaction in DC Machines"
    examTip: "Interpoles (commutating poles) cancel armature reaction in the commutating zone, while compensating windings cancel it under the pole faces."
    testedIn:
      - FPSC
      - KPPSC
  - id: 10
    question: "Which winding arrangement is chosen for a DC generator that must deliver very high current at relatively low voltage?"
    options:
      - "Concentric single-phase stator winding"
      - "Lap winding with parallel paths equal to the number of poles (A = P)"
      - "Open-circuit damper winding"
      - "Wave winding with two parallel paths"
    answer: 1
    explanation: "In a simplex lap winding, the number of parallel paths equals the number of poles (A = P). Dividing total armature current across more parallel paths increases current capacity while keeping coil voltage low. Wave winding has only A = 2 paths for high-voltage applications."
    keyConcept: "Lap vs. Wave Armature Winding"
    examTip: "Mnemonic: Lap = Large current, Low voltage (A = P). Wave = High voltage (A = 2)."
    testedIn:
      - PPSC
      - KPPSC
  - id: 11
    question: "If a DC shunt motor's field circuit opens accidentally while running lightly loaded, what is the immediate danger?"
    options:
      - "Field flux drops to residual magnetism, causing dangerous runaway overspeed"
      - "The armature rotates backward at half speed"
      - "The motor immediately halts with zero current"
      - "The terminal voltage reverses polarity"
    answer: 0
    explanation: "Since DC motor speed obeys N ∝ (V − IaRa) / Φ, losing the shunt field reduces flux Φ drastically toward weak residual magnetism. To rebuild back EMF, the armature accelerates rapidly to destructive speeds unless protected by a no-volt release coil."
    keyConcept: "DC Shunt Motor Field Failure"
    examTip: "Four-point starters include an overload coil and no-volt hold coil to disconnect the armature if field excitation is lost."
    testedIn:
      - FPSC
      - NTS
  - id: 12
    question: "What is the primary function of interpoles (commutating poles) installed between the main poles of a DC machine?"
    options:
      - "To provide residual magnetism for self-excitation"
      - "To cool the armature bearings using forced airflow"
      - "To double the shaft output torque at rated current"
      - "To neutralize reactance voltage and cross-magnetizing flux for sparkless commutation"
    answer: 3
    explanation: "Connected in series with the armature, interpoles produce a localized opposing flux strictly proportional to load current along the geometric neutral axis. This cancels both the armature cross-flux and coil self-inductance (reactance voltage), eliminating brush sparking without shifting brush holders."
    keyConcept: "Interpoles and Sparkless Commutation"
    examTip: "In a generator, interpole polarity matches the next main pole ahead in the direction of rotation."
    testedIn:
      - FPSC
      - PPSC
  - id: 13
    question: "A 6-pole, 50 Hz three-phase induction motor runs at 960 rpm under full load. What is its percentage slip?"
    options:
      - "10%"
      - "4%"
      - "6%"
      - "2%"
    answer: 1
    explanation: "Synchronous speed is Ns = 120f / P = (120 × 50) / 6 = 1000 rpm. Percentage slip is s = ((Ns − N) / Ns) × 100 = ((1000 − 960) / 1000) × 100 = 4%, which lies in the normal full-load range."
    keyConcept: "Induction Motor Slip Calculation"
    examTip: "Rotor electrical frequency equals slip times supply frequency: fr = s × f."
    testedIn:
      - FPSC
      - KPPSC
  - id: 14
    question: "For a three-phase induction motor operating at slip s, what is the frequency of the induced rotor current?"
    options:
      - "(1 − s) × f"
      - "f / s"
      - "f independent of slip"
      - "s × f"
    answer: 3
    explanation: "The rotor cuts the rotating stator magnetic field at relative speed Ns − N = s·Ns. Consequently, rotor EMF and current oscillate at fr = P(s·Ns)/120 = s·f. At standstill (s = 1), fr equals supply frequency f; near no-load it drops to 1–2 Hz."
    keyConcept: "Rotor Frequency in Induction Motors"
    examTip: "Because fr = s·f is very small during normal running, rotor core losses are typically negligible."
    testedIn:
      - PPSC
      - NTS
  - id: 15
    question: "At what value of slip does a three-phase induction motor develop its maximum (pull-out) torque?"
    options:
      - "When synchronous speed equals zero"
      - "When rotor resistance equals zero"
      - "When rotor resistance R2 equals slip times standstill rotor reactance (R2 = s·X20)"
      - "When slip equals unity regardless of parameters"
    answer: 2
    explanation: "Differentiating the torque equation with respect to slip shows peak torque occurs at sm = R2 / X20. Increasing rotor resistance via external resistors in a slip-ring motor shifts maximum torque toward starting (s = 1) without altering its peak magnitude."
    keyConcept: "Maximum Torque Condition in Induction Motors"
    examTip: "Tmax is independent of rotor resistance R2, whereas the slip sm at which Tmax occurs is directly proportional to R2."
    testedIn:
      - FPSC
      - KPPSC
  - id: 16
    question: "Why is a star–delta starter used for large squirrel-cage three-phase induction motors?"
    options:
      - "To eliminate the need for overload relays"
      - "To reduce starting line current and torque to one-third of direct-on-line (DOL) values"
      - "To double the steady-state synchronous speed"
      - "To increase starting torque by a factor of three"
    answer: 1
    explanation: "Connecting stator windings in star during startup applies V_line / sqrt(3) across each phase instead of full line voltage. Phase current drops by sqrt(3) and line current drops by (sqrt(3))² = 3, reducing both starting current surge and starting torque to one-third of DOL values."
    keyConcept: "Star-Delta Motor Starting"
    examTip: "Star–delta starting requires six stator terminals accessible in the terminal box so windings can reconfigure from Y to Δ."
    testedIn:
      - FPSC
      - PPSC
  - id: 17
    question: "In a three-phase induction motor, what is the ratio of rotor copper loss to rotor input power (air-gap power Pg)?"
    options:
      - "s / (1 − s)"
      - "s (slip)"
      - "1 / s"
      - "1 − s"
    answer: 1
    explanation: "Power balance in the rotor divides air-gap power Pg into rotor copper loss Pcu = s·Pg and gross mechanical power developed Pm = (1 − s)·Pg. Thus, Pcu : Pm : Pg = s : (1 − s) : 1, showing why low slip ensures high rotor efficiency."
    keyConcept: "Induction Motor Rotor Power Stages"
    examTip: "High-slip operation wastes substantial air-gap power as heat inside the rotor bars."
    testedIn:
      - FPSC
      - NTS
  - id: 18
    question: "What causes 'crawling' in a squirrel-cage three-phase induction motor?"
    options:
      - "Reverse phase sequence at the main breaker"
      - "Open-circuiting of one stator supply fuse only"
      - "Space harmonics (especially the 7th harmonic) creating a dip in the torque–speed curve near one-seventh synchronous speed"
      - "Excessive bearing lubrication at high ambient temperature"
    answer: 2
    explanation: "Non-sinusoidal stator MMF produces odd space harmonics; the forward-rotating 7th harmonic generates a synchronous speed of Ns/7 and a local motoring-to-generating torque dip. If load torque intersects this dip, the motor stabilizes and crawls sluggishly near one-seventh of rated speed."
    keyConcept: "Crawling and Harmonic Torques"
    examTip: "Cogging (magnetic locking) happens at zero speed when stator and rotor slot counts share a common factor; skewing slots mitigates it."
    testedIn:
      - PPSC
      - KPPSC
  - id: 19
    question: "What is the primary purpose of skewing the rotor slots in a squirrel-cage induction motor?"
    options:
      - "To allow brush gear installation on the shaft"
      - "To increase rotor copper losses during full load"
      - "To double the air-gap radial length"
      - "To reduce magnetic hum, slot harmonic torques, and prevent cogging (magnetic locking)"
    answer: 3
    explanation: "Tilting rotor bars at a slight angle relative to the shaft axis averages out tooth-by-tooth flux pulsations along the core length. This minimizes stator-rotor tooth locking at standstill (cogging), softens magnetic noise, and suppresses harmonic torque dips during acceleration."
    keyConcept: "Rotor Slot Skewing"
    examTip: "Skewing slightly increases rotor leakage reactance and length, creating a minor reduction in maximum torque."
    testedIn:
      - FPSC
      - PPSC
  - id: 20
    question: "When an over-excited synchronous motor runs at no-load with negligible losses, what power factor does it draw and what is it called?"
    options:
      - "Unity power factor; called a synchronous inverter"
      - "0.5 lagging power factor; called a rotary converter"
      - "Leading power factor; called a synchronous condenser"
      - "Zero lagging power factor; called an induction reactor"
    answer: 2
    explanation: "Increasing DC field excitation makes internal EMF Eb exceed terminal voltage V, so the synchronous motor supplies reactive power (VARs) to the grid just like a capacitor bank. Operating unloaded solely for power factor correction, it is known as a synchronous condenser."
    keyConcept: "Synchronous Condenser and V-Curves"
    examTip: "Over-excited synchronous motor = leading PF (acts like capacitor). Over-excited synchronous generator = lagging PF (delivers VARs)."
    testedIn:
      - FPSC
      - KPPSC
  - id: 21
    question: "What is the function of damper (amortisseur) windings embedded in the pole faces of a synchronous motor?"
    options:
      - "To provide induction-motor starting torque and damp out rotor hunting oscillations"
      - "To convert three-phase stator current into DC"
      - "To regulate exciter brush voltage automatically"
      - "To insulate the DC field winding from the rotor shaft"
    answer: 0
    explanation: "Synchronous motors have zero net starting torque at standstill. Short-circuited copper damper bars act like a squirrel cage during startup to accelerate the rotor near synchronous speed, and during normal operation oppose relative rotor swings (hunting) by generating damping currents."
    keyConcept: "Damper Windings in Synchronous Machines"
    examTip: "In synchronous generators, damper windings also help balance unbalanced phase loads and suppress negative-sequence fields."
    testedIn:
      - FPSC
      - NTS
  - id: 22
    question: "For a cylindrical-rotor synchronous generator delivering power to an infinite bus, at what load angle δ does steady-state power transfer reach its theoretical maximum?"
    options:
      - "δ = 45°"
      - "δ = 0°"
      - "δ = 180°"
      - "δ = 90°"
    answer: 3
    explanation: "Ignoring armature resistance, electrical power output is P = (E·V / Xs) · sin(δ), where δ is the angle between excitation EMF E and bus voltage V. Since sin(δ) peaks at unity for δ = 90°, steady-state stability requires operating well below 90°."
    keyConcept: "Power-Angle Curve and Static Stability"
    examTip: "For salient-pole machines, reluctance torque adds a sin(2δ) term, shifting peak power to slightly less than 90°."
    testedIn:
      - FPSC
      - KPPSC
  - id: 23
    question: "Why is the pitch factor (kp) and distribution factor (kd) always less than unity in a practical AC alternator winding?"
    options:
      - "Because stator laminations block fundamental flux"
      - "Because armature resistance exceeds reactance"
      - "Because rotor speed always exceeds synchronous speed"
      - "Because coil voltages are slightly out of phase, adding vectorially rather than arithmetically"
    answer: 3
    explanation: "Distributing coils across multiple slots and short-pitching coil span shifts adjacent induced EMFs by small electrical angles. Their phasor sum is smaller than their arithmetic sum (kw = kp·kd < 1), sacrificing slight fundamental voltage to dramatically suppress harmful slot and odd harmonics."
    keyConcept: "Winding Factor (kp and kd)"
    examTip: "Short-pitching a coil by one-fifth of pole pitch (36° electrical) eliminates the 5th harmonic completely."
    testedIn:
      - PPSC
      - KPPSC
  - id: 24
    question: "Which voltage regulation method for a synchronous generator is generally called the 'pessimistic method' because it yields a higher regulation value than actual test performance?"
    options:
      - "Synchronous Impedance (EMF) method"
      - "Magnetomotive Force (MMF) method"
      - "Zero Power Factor (Potier) method"
      - "American Standards Association (ASA) method"
    answer: 0
    explanation: "The synchronous impedance (EMF) method uses the unsaturated open-circuit curve together with the short-circuit characteristic to compute a constant, overestimated synchronous reactance Xs. Because it ignores core saturation under load, it over-predicts voltage drop and is termed pessimistic."
    keyConcept: "Alternator Voltage Regulation Methods"
    examTip: "EMF method = pessimistic (high regulation); MMF method = optimistic (low regulation); Potier/ZPF = most accurate."
    testedIn:
      - FPSC
      - PPSC
  - id: 25
    question: "Which type of rotor construction is standard in high-speed (3000 rpm at 50 Hz) steam-turbine driven alternators?"
    options:
      - "Cylindrical (non-salient pole) smooth rotor with 2 or 4 poles"
      - "Permanent-magnet disk rotor with external brushes"
      - "Large-diameter salient-pole rotor with 40 poles"
      - "Wound-rotor induction cage with external liquid rheostat"
    answer: 0
    explanation: "Turbo-alternators operate at 1500 or 3000 rpm (50 Hz), requiring small-diameter, axially long cylindrical rotors machined from solid forged steel. This geometry minimizes centrifugal stress, windage losses, and acoustic noise, unlike protruding salient-pole rotors reserved for low-speed hydro units."
    keyConcept: "Cylindrical vs. Salient-Pole Alternators"
    examTip: "Steam/gas turbines = high speed, 2–4 poles, cylindrical rotor. Hydro turbines = low speed, many poles, salient-pole rotor."
    testedIn:
      - FPSC
      - NTS
---
