---
title: Heat Transfer, Mass Transfer & Reaction Engineering — 15 MCQs with Explanations
description: 15 unique exam-level chemical engineering MCQs covering conduction, convection, dimensionless numbers, distillation, absorption, CSTR/PFR reactors, and fluid flow.
subject: chemical-engineering
subjectName: Chemical Engineering
topic: heat-mass-transfer-and-reaction-eng
topicName: Heat, Mass Transfer & Reaction Engineering
author: ExamHub.pk
updatedDate: "2026-12-23"
difficulty: Exam-Level
targetExams:
  - FPSC
  - KPPSC
  - PPSC
  - NTS
questions:
  - id: 1
    question: "Fourier's law of one-dimensional steady-state heat conduction states that heat flux q is proportional to:"
    options:
      - Temperature difference squared
      - Fourth power of absolute temperature
      - Fluid viscosity divided by density
      - Thermal conductivity (k) multiplied by the negative temperature gradient (−dT/dx)
    answer: 3
    explanation: Fourier's law q = −k·(dT/dx) shows heat flows spontaneously from higher to lower temperature. Metals exhibit high thermal conductivity k due to mobile electrons, whereas fiberglass and air pockets act as insulators.
    keyConcept: Fourier's Conduction Law
    examTip: Conduction = Fourier's law; Convection = Newton's law of cooling; Radiation = Stefan-Boltzmann law (T⁴).
    testedIn:
      - FPSC
      - KPPSC
  - id: 2
    question: In convective heat transfer, which dimensionless number compares convective heat transport to conductive heat transport in a fluid?
    options:
      - Prandtl number (Pr)
      - Schmidt number (Sc)
      - Nusselt number (Nu = h·L / k)
      - Mach number (Ma)
    answer: 2
    explanation: The Nusselt number quantifies how strongly convection enhances heat transfer across a fluid layer relative to pure conduction. Prandtl compares momentum diffusivity to thermal diffusivity; Schmidt compares momentum to mass diffusivity.
    keyConcept: Heat Transfer Dimensionless Numbers
    examTip: "Heat/Mass analogies: Nusselt ↔ Sherwood; Prandtl ↔ Schmidt."
    testedIn:
      - FPSC
      - KPPSC
  - id: 3
    question: In fractional distillation of a binary liquid mixture, what is 'relative volatility' (alpha)?
    options:
      - Ratio of boiling point in °C to tank height
      - Ratio of the volatility (vapor-to-liquid equilibrium ratio K) of the more volatile component to the less volatile component
      - Pressure drop across the condenser fan
      - Ratio of feed flow rate to bottoms purity
    answer: 1
    explanation: Alpha = (yA/xA) / (yB/xB). A higher alpha means easier separation requiring fewer equilibrium trays; when alpha approaches 1.0 (as in azeotropes), ordinary distillation cannot separate the mixture.
    keyConcept: Relative Volatility in Distillation
    examTip: If alpha = 1.0, vapor and liquid compositions are identical—an azeotrope requiring extractive or pressure-swing distillation.
    testedIn:
      - FPSC
      - PPSC
  - id: 4
    question: Why is a 'counter-current' shell-and-tube heat exchanger generally preferred over a co-current (parallel-flow) design?
    options:
      - Counter-current provides a larger log-mean temperature difference (LMTD) and allows the cold outlet to exceed the hot outlet temperature
      - Co-current heat exchangers cannot handle liquids
      - Counter-current eliminates the need for tubes
      - Counter-current requires zero pumping power
    answer: 0
    explanation: By flowing hot and cold streams in opposite directions, temperature driving force stays more uniform along the exchanger length, reducing required heat-transfer surface area for the same duty.
    keyConcept: Counter-Current Heat Exchangers
    examTip: LMTD for counter-current is always ≥ LMTD for co-current for identical inlet/outlet temperatures.
    testedIn:
      - FPSC
      - KPPSC
  - id: 5
    question: For a positive-order irreversible isothermal reaction (e.g., first-order or second-order), which ideal reactor generally requires a SMALLER volume to achieve the same conversion?
    options:
      - Single CSTR (Continuous Stirred Tank Reactor)
      - Open evaporation pond
      - PFR (Plug Flow Reactor)
      - Storage drum without mixing
    answer: 2
    explanation: In a PFR, reactant concentration stays high near the inlet and drops gradually along the tube, yielding higher average reaction rate. A CSTR operates uniformly at the low exit concentration, requiring more volume for positive-order kinetics.
    keyConcept: CSTR vs. PFR Performance
    examTip: For zero-order reactions, CSTR and PFR require the same volume; for positive-order, PFR < CSTR.
    testedIn:
      - FPSC
      - KPPSC
  - id: 6
    question: In chemical reaction kinetics, how does a solid heterogeneous catalyst accelerate a reaction?
    options:
      - By increasing the equilibrium conversion limit past thermodynamics
      - By supplying extra reactant mass continuously
      - By raising reactor pressure to infinity
      - By providing an alternative pathway with lower activation energy (Ea)
    answer: 3
    explanation: Catalysts adsorb reactants onto active sites, lowering Ea and speeding up both forward and reverse reaction rates equally without altering Gibbs free energy change (ΔG) or final equilibrium composition.
    keyConcept: Catalysis and Activation Energy
    examTip: Catalysts affect KINETICS (rate/time), never THERMODYNAMICS (equilibrium constant K).
    testedIn:
      - FPSC
      - PPSC
  - id: 7
    question: In distillation column design (McCabe-Thiele method), what happens to the number of theoretical trays needed when the reflux ratio (R) is increased?
    options:
      - Required trays decrease toward the minimum number of stages (at total reflux), while condenser and reboiler heat duties increase
      - Trays increase to infinity immediately
      - Product separation stops completely
      - Column diameter shrinks to zero
    answer: 0
    explanation: Higher reflux returns more liquid downward, sharpening separation per stage and lowering capital height—but at the cost of higher boil-up energy and larger column diameter. Optimal design balances capital against operating cost.
    keyConcept: Reflux Ratio Trade-Off
    examTip: At Minimum Reflux (Rmin) = infinite trays; at Total Reflux = minimum trays (Fenske equation).
    testedIn:
      - FPSC
      - KPPSC
  - id: 8
    question: Which law describes the linear relationship between the partial pressure of a dilute gas above a liquid and its equilibrium mole fraction in solution?
    options:
      - Ohm's law
      - Henry's law
      - Boyle's law
      - Stefan-Boltzmann law
    answer: 1
    explanation: Henry's law (pA = H·xA) applies well to sparingly soluble gases like oxygen or CO2 in water at modest concentrations. Raoult's law describes ideal vapor-liquid mixtures across the full composition range.
    keyConcept: Henry's Law for Gas Absorption
    examTip: Gas solubility in liquids generally decreases as temperature increases (unlike most solid salts).
    testedIn:
      - FPSC
      - NTS
  - id: 9
    question: What causes 'cavitation' inside the suction side of a centrifugal pump?
    options:
      - Excess lubricating grease inside the motor fan
      - Flow velocity falling completely to zero
      - Local fluid pressure drops below the liquid's vapor pressure, forming vapor bubbles that violently collapse at higher pressure zones
      - Air temperature dropping below 0 °C outdoors
    answer: 2
    explanation: Collapsing vapor bubbles emit shockwaves that pit impellers, trigger loud rattling noise, and sharply degrade pump head and efficiency. Engineers ensure Available NPSH exceeds Required NPSH to prevent cavitation.
    keyConcept: Centrifugal Pump Cavitation and NPSH
    examTip: "To avoid cavitation: lower suction lift, reduce friction losses on the suction line, or cool the pumped liquid."
    testedIn:
      - FPSC
      - KPPSC
  - id: 10
    question: In packed gas-absorption towers, what is 'flooding'?
    options:
      - All packing rings dissolve into clear gas
      - Tower temperature drops below freezing
      - Zero gas enters the bottom nozzle
      - Liquid holdup blocks rising gas channels due to excessive gas or liquid flow rates, causing pressure drop to spike sharply
    answer: 3
    explanation: At the flooding velocity, upward gas drag suspends liquid inside the packing voids, destroying counter-current contact and entraining liquid out the top. Columns normally operate around 60–80 percent of flooding velocity.
    keyConcept: Packed Tower Flooding
    examTip: Loading point precedes flooding point; operating between 60–80% of flooding maximizes mass transfer safely.
    testedIn:
      - FPSC
      - KPPSC
  - id: 11
    question: According to the Arrhenius equation, k = A·exp(−Ea / RT), what happens to the reaction rate constant k when temperature T increases?
    options:
      - It drops linearly to zero
      - It remains strictly constant for all reactions
      - It increases exponentially
      - It reverses sign to negative
    answer: 2
    explanation: Higher temperature increases the fraction of molecular collisions exceeding the activation energy threshold Ea, driving rapid growth in rate constant k—especially for reactions with large activation energies.
    keyConcept: Arrhenius Temperature Dependence
    examTip: "Rule of thumb: many liquid-phase reactions roughly double in rate per 10 °C rise near room temperature."
    testedIn:
      - FPSC
      - PPSC
  - id: 12
    question: What is the key physical distinction between a Newtonian fluid (like water) and a non-Newtonian fluid (like paint or blood)?
    options:
      - Newtonian fluids have constant dynamic viscosity independent of shear rate at a given temperature; non-Newtonian viscosity changes with shear rate
      - Newtonian fluids never flow through pipes
      - Non-Newtonian fluids boil at 0 °C
      - Newtonian fluids are always opaque solids
    answer: 0
    explanation: For Newtonian fluids, shear stress is strictly proportional to shear rate (tau = mu·du/dy). Shear-thinning fluids (pseudoplastics like paint) flow easier when stirred; shear-thickening fluids (dilatants like cornstarch-water) stiffen under sudden shear.
    keyConcept: Newtonian vs. Non-Newtonian Rheology
    examTip: Pseudoplastic = shear-thinning (paint, ketchup); Dilatant = shear-thickening; Bingham plastic = requires yield stress (toothpaste).
    testedIn:
      - FPSC
      - KPPSC
  - id: 13
    question: In process safety, what does a 'HAZOP' (Hazard and Operability) study systematically use to identify potential plant deviations?
    options:
      - Random guessing after an accident
      - Financial balance sheet ratios only
      - Weather forecasts from ten years ago
      - Guide words (such as NO, MORE, LESS, REVERSE) paired with process parameters (flow, pressure, temperature)
    answer: 3
    explanation: A multidisciplinary team walks node-by-node through Piping & Instrumentation Diagrams (P&IDs), applying guide words to uncover causes, consequences, and safeguards before construction or major modification.
    keyConcept: Process Safety (HAZOP Study)
    examTip: "Example deviation: 'HIGH' + 'PRESSURE' in a vessel → check relief valve (PSV) sizing and high-pressure alarms."
    testedIn:
      - FPSC
      - PPSC
  - id: 14
    question: In thermal radiation, the Stefan-Boltzmann law states that total emissive power of an ideal blackbody scales with which power of absolute temperature T?
    options:
      - T¹
      - T⁴
      - T²
      - T³
    answer: 1
    explanation: E = sigma × T⁴, where T MUST be in absolute units (kelvin or Rankine). Because of the fourth-power dependence, radiative heat transfer dominates inside high-temperature furnaces and boilers.
    keyConcept: Stefan-Boltzmann Radiation Law
    examTip: Never plug °C directly into radiation formulas—always convert to Kelvin first (K = °C + 273.15).
    testedIn:
      - FPSC
      - NTS
  - id: 15
    question: "In a continuous chemical plant, a 'mass balance' across a steady-state process with NO chemical reaction simplifies to:"
    options:
      - Mass In = Mass Out (zero accumulation)
      - Mass In = 0
      - Mass Out = 2 × Mass In
      - Accumulation = Mass In × Mass Out
    answer: 0
    explanation: The general balance is In − Out + Generation − Consumption = Accumulation. At steady state with no reaction, generation, consumption, and accumulation are all zero, reducing the equation to total mass entering equals total mass leaving.
    keyConcept: Steady-State Material Balance
    examTip: Always solve material balances on a MASS basis (or atomic basis) when reactions occur, since total moles may change.
    testedIn:
      - FPSC
      - KPPSC
---
