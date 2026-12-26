---
title: "Physical Chemistry, Thermodynamics & Kinetics — 25 MCQs with Explanations"
description: "25 exam-level MCQs on enthalpy, entropy, Gibbs free energy, Hess's law, rate laws, Arrhenius equation, Le Chatelier's principle, Nernst equation, buffers, and colligative properties."
subject: chemistry
subjectName: Chemistry
topic: physical-chemistry-thermodynamics-and-kinetics
topicName: "Physical Chemistry, Thermodynamics & Kinetics"
author: ExamHub.pk
updatedDate: "2026-12-26"
difficulty: Exam-Level
targetExams:
  - MDCAT
  - FSc
  - FPSC
  - PPSC
questions:
  - id: 1
    question: "Under which combination of signs for enthalpy change (ΔH) and entropy change (ΔS) is a chemical reaction thermodynamically spontaneous (ΔG < 0) at ALL temperatures?"
    options:
      - "ΔH < 0 (exothermic) and ΔS > 0 (increasing disorder)"
      - "ΔH > 0 and ΔS < 0"
      - "ΔH > 0 and ΔS > 0"
      - "ΔH < 0 and ΔS < 0"
    answer: 0
    explanation: "From the Gibbs equation ΔG = ΔH − TΔS, when ΔH is negative and ΔS is positive, both terms are negative for every absolute temperature T > 0 K. Hence ΔG stays strictly negative regardless of temperature."
    keyConcept: "Gibbs Free Energy Spontaneity"
    examTip: "If ΔH and ΔS are both negative, reaction is spontaneous only at LOW temperatures; both positive, only at HIGH temperatures."
    testedIn:
      - MDCAT
      - FSc
      - FPSC
  - id: 2
    question: "What is the exact unit of the rate constant (k) for a second-order overall chemical reaction when concentration is measured in mol·L−1 (M) and time in seconds?"
    options:
      - "s−1"
      - "mol·L−1·s−1"
      - "L·mol−1·s−1"
      - "L2·mol−2·s−1"
    answer: 2
    explanation: "Reaction rate always carries units of concentration per time (mol·L−1·s−1). Since Rate = k[A]^2, dividing mol·L−1·s−1 by (mol·L−1)^2 leaves L·mol−1·s−1 (M−1·s−1). For any overall order n, use the general formula M^(1−n)·s−1."
    keyConcept: "Units of Rate Constant k"
    examTip: "Shortcut: units = (mol/L)^(1−n)·s−1 → 0th: M/s; 1st: s−1; 2nd: M−1·s−1; 3rd: M−2·s−1."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 3
    question: "For a first-order decomposition reaction with rate constant k = 0.0693 s−1, what is the half-life (t1/2) of the reactant?"
    options:
      - "1.0 s"
      - "10.0 s"
      - "14.4 s"
      - "69.3 s"
    answer: 1
    explanation: "For any first-order reaction, half-life is completely independent of initial concentration: t1/2 = ln(2)/k = 0.693/k. Substituting k = 0.0693 s−1 gives t1/2 = 0.693 / 0.0693 = 10.0 seconds."
    keyConcept: "First-Order Half-Life"
    examTip: "Zero-order t1/2 ∝ [A]0; First-order t1/2 is constant; Second-order t1/2 ∝ 1/[A]0."
    testedIn:
      - MDCAT
      - FPSC
  - id: 4
    question: "In the Haber-Bosch synthesis N2(g) + 3 H2(g) ⇌ 2 NH3(g) (ΔH = −92 kJ/mol), which shift occurs when total pressure is increased at constant temperature?"
    options:
      - "Shifts left toward 4 moles of gas"
      - "Equilibrium constant Kp decreases sharply"
      - "No shift occurs because only pressure changed"
      - "Shifts right toward 2 moles of NH3(g), increasing ammonia yield"
    answer: 3
    explanation: "By Le Chatelier's principle, raising pressure favors the side with fewer moles of gaseous molecules (4 mol reactants → 2 mol NH3). Equilibrium composition moves right, though the numerical value of Kp remains unchanged unless temperature changes."
    keyConcept: "Le Chatelier's Principle (Haber Process)"
    examTip: "ONLY a change in TEMPERATURE alters the equilibrium constant (K); catalysts, pressure, and concentration never change K."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 5
    question: "According to the Arrhenius equation k = A·e^(−Ea/RT), how does doubling the rate constant when temperature rises from 298 K to 308 K occur?"
    options:
      - "A vastly larger fraction of colliding molecules possess kinetic energy exceeding the activation energy (Ea)"
      - "Activation energy drops to zero at 308 K"
      - "The enthalpy change (ΔH) becomes twice as negative"
      - "Molecular mass cuts in half"
    answer: 0
    explanation: "A modest +10 K rise increases average molecular speed only slightly (~1.7%), yet the Maxwell-Boltzmann distribution's high-energy tail expands exponentially. Thus far more collisions surpass the Ea barrier, roughly doubling reaction rate near room temperature."
    keyConcept: "Arrhenius Equation & Collision Theory"
    examTip: "Plotting ln(k) vs. 1/T gives a straight line with slope = −Ea/R and y-intercept = ln(A)."
    testedIn:
      - MDCAT
      - FSc
  - id: 6
    question: "Which law states that the total enthalpy change (ΔH) of a chemical reaction is identical whether it occurs in one single step or through a sequence of intermediate steps?"
    options:
      - "Graham's law of effusion"
      - "Raoult's law"
      - "Hess's law of constant heat summation"
      - "Dalton's law of partial pressures"
    answer: 2
    explanation: "Because enthalpy (H) is a state function depending solely on initial and final states rather than reaction pathway, Hess's law lets chemists calculate unknown reaction enthalpies (e.g., ΔHf of CO) algebraically from measurable combustion enthalpies."
    keyConcept: "Hess's Law & State Functions"
    examTip: "Internal energy (U), enthalpy (H), entropy (S), and Gibbs energy (G) are state functions; heat (q) and work (w) are path functions."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 7
    question: "What is the exact pH of an aqueous buffer prepared with equal molar concentrations of acetic acid ([HA] = 0.20 M, pKa = 4.76) and sodium acetate ([A−] = 0.20 M)?"
    options:
      - "7.00"
      - "4.76"
      - "9.24"
      - "2.38"
    answer: 1
    explanation: "By the Henderson-Hasselbalch equation, pH = pKa + log10([A−]/[HA]). When conjugate base equals weak acid concentration, the ratio is 1 and log10(1) = 0, so pH equals pKa (4.76)—the point of maximum buffer capacity."
    keyConcept: "Henderson-Hasselbalch Buffer Equation"
    examTip: "Buffers resist pH changes best within pH = pKa ± 1."
    testedIn:
      - MDCAT
      - FSc
      - FPSC
  - id: 8
    question: "In the standard electrochemical cell notation Zn(s) | Zn2+(1 M) || Cu2+(1 M) | Cu(s), given E°(Zn2+/Zn) = −0.76 V and E°(Cu2+/Cu) = +0.34 V, what is the standard cell EMF (E°cell)?"
    options:
      - "−0.42 V"
      - "+0.42 V"
      - "−1.10 V"
      - "+1.10 V"
    answer: 3
    explanation: "Oxidation occurs at the left anode (Zn → Zn2+ + 2e−) and reduction at the right cathode (Cu2+ + 2e− → Cu). E°cell = E°cathode − E°anode = +0.34 V − (−0.76 V) = +1.10 V, confirming spontaneity."
    keyConcept: "Standard Galvanic Cell Potential"
    examTip: "Never multiply standard reduction potentials (E°) by stoichiometric coefficients; E° is an intensive property."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 9
    question: "Which aqueous solution exhibits the HIGHEST boiling point elevation (ΔTb), assuming complete ideal dissociation and identical molality (0.10 m)?"
    options:
      - "AlCl3(aq) (van 't Hoff factor i = 4)"
      - "Glucose C6H12O6(aq) (i = 1)"
      - "NaCl(aq) (i = 2)"
      - "CaCl2(aq) (i = 3)"
    answer: 0
    explanation: "Colligative properties depend strictly on the total number of dissolved solute particles: ΔTb = i·Kb·m. One mole of AlCl3 yields four ions (Al3+ + 3 Cl−), producing roughly four times the boiling point rise of non-electrolyte glucose."
    keyConcept: "Colligative Properties & van 't Hoff Factor"
    examTip: "The four colligative properties are vapor pressure lowering, boiling point elevation, freezing point depression, and osmotic pressure."
    testedIn:
      - MDCAT
      - FPSC
  - id: 10
    question: "What fundamental relationship connects the thermodynamic equilibrium constant (K) with the standard Gibbs free energy change (ΔG°) at temperature T?"
    options:
      - "ΔG° = +RT·ln(K)"
      - "ΔG° = −R·T/K"
      - "ΔG° = −RT·ln(K)"
      - "ΔG° = K^(−RT)"
    answer: 2
    explanation: "From ΔG = ΔG° + RT·ln(Q), at equilibrium ΔG = 0 and Q = K, giving ΔG° = −RT·ln(K). A negative ΔG° corresponds to K > 1 (product-favored), whereas positive ΔG° implies K < 1 (reactant-favored)."
    keyConcept: "Relating ΔG° and Equilibrium Constant K"
    examTip: "When K = 1, ln(1) = 0, so ΔG° = 0 (and E°cell = 0 via ΔG° = −nFE°cell)."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 11
    question: "Which law determines the relative rates of effusion of two ideal gases through a tiny pinhole at identical temperature and pressure?"
    options:
      - "Boyle's law"
      - "Graham's law: r1/r2 = √(M2/M1)"
      - "Charles's law"
      - "Henry's law"
    answer: 1
    explanation: "At constant temperature, average kinetic energy (1/2 mv^2) is equal for both gases, so molecular speed and effusion rate scale inversely with the square root of molar mass. Thus H2 (M=2) effuses 4 times faster than O2 (M=32)."
    keyConcept: "Graham's Law of Effusion"
    examTip: "Check the ratio carefully: √(32/2) = √16 = 4 (lighter gas moves FASTER)."
    testedIn:
      - MDCAT
      - FSc
  - id: 12
    question: "What happens to the molar solubility of sparingly soluble AgCl(s) when solid NaCl is dissolved into its saturated aqueous solution at constant temperature?"
    options:
      - "Solubility increases markedly due to extra cations"
      - "Ksp doubles immediately"
      - "AgCl dissolves completely into gas"
      - "Solubility decreases due to the common-ion effect shifting equilibrium toward solid AgCl"
    answer: 3
    explanation: "For AgCl(s) ⇌ Ag+(aq) + Cl−(aq), Ksp = [Ag+][Cl−] remains fixed at constant temperature. Extra Cl− from soluble NaCl raises [Cl−], forcing equilibrium left to precipitate additional AgCl until the ion product again equals Ksp."
    keyConcept: "Common-Ion Effect & Ksp"
    examTip: "For an AB2 salt like CaF2, Ksp = 4s^3 (where s is molar solubility in pure water)."
    testedIn:
      - MDCAT
      - FPSC
  - id: 13
    question: "According to Faraday's first law of electrolysis, if a constant electric current of 9.65 A passes through molten NaCl for 100 seconds, how many moles of electrons are transferred (F = 96,500 C/mol)?"
    options:
      - "0.010 mol e−"
      - "0.100 mol e−"
      - "1.00 mol e−"
      - "10.0 mol e−"
    answer: 0
    explanation: "Total electric charge Q = I × t = 9.65 A × 100 s = 965 coulombs. Moles of electrons n = Q / F = 965 / 96,500 = 0.010 mol e−, depositing 0.010 mol (0.23 g) of sodium metal."
    keyConcept: "Faraday's Laws of Electrolysis"
    examTip: "Remember Q = I·t (time in seconds!) and 1 Faraday ≈ 96,485 C/mol (often rounded to 96,500 in exams)."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 14
    question: "Under which pair of physical conditions do real gases deviate MOST strongly from ideal gas behavior (PV = nRT)?"
    options:
      - "Very high temperature and very low pressure"
      - "Moderate pressure and vacuum"
      - "Very low temperature and very high pressure"
      - "Infinite volume and high heat"
    answer: 2
    explanation: "The ideal gas model ignores finite molecular volume and intermolecular attractions. At very high pressure molecules are squeezed closely (volume correction 'b' matters), and at very low temperature slow-moving molecules attract strongly (pressure correction 'a' matters)."
    keyConcept: "Real Gas Deviations (van der Waals)"
    examTip: "Real gases approach ideal behavior at HIGH temperature and LOW pressure."
    testedIn:
      - MDCAT
      - FSc
  - id: 15
    question: "What does the slope of a plot of 1/[A] versus time (t) represent for a reaction that obeys second-order kinetics in a single reactant?"
    options:
      - "−k"
      - "+k (positive rate constant)"
      - "ln([A]0)"
      - "−Ea/R"
    answer: 1
    explanation: "The integrated second-order rate law is 1/[A]t = kt + 1/[A]0, matching y = mx + c. Thus plotting 1/[A] vs. t yields a straight line with positive slope +k and intercept 1/[A]0."
    keyConcept: "Integrated Rate Law Graphs"
    examTip: "Linear plots identify order: [A] vs t (0th, slope −k); ln[A] vs t (1st, slope −k); 1/[A] vs t (2nd, slope +k)."
    testedIn:
      - MDCAT
      - FPSC
  - id: 16
    question: "Which statement accurately describes the First Law of Thermodynamics for a closed chemical system?"
    options:
      - "Entropy of the universe always declines"
      - "Heat flows spontaneously from cold to hot bodies"
      - "Work can be created out of pure vacuum"
      - "Internal energy change ΔU = q + w (energy is conserved, neither created nor destroyed)"
    answer: 3
    explanation: "Using the IUPAC chemistry sign convention, ΔU = q + w, where q is heat added to the system and w is work done ON the system. Any heat absorbed or compression work raises internal energy."
    keyConcept: "First Law of Thermodynamics"
    examTip: "In physics textbooks ΔU = Q − W (where W is work done BY the system)—always check the sign convention in MCQs!"
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 17
    question: "In the Nernst equation at 298 K (E = E° − (0.0592/n)·log10(Q)), what happens to the galvanic cell voltage (E) as the reaction progresses toward equilibrium and Q rises?"
    options:
      - "E decreases steadily until E = 0 V at equilibrium (Q = K)"
      - "E increases exponentially to infinity"
      - "E stays permanently equal to E°"
      - "E immediately reverses sign at half-completion"
    answer: 0
    explanation: "As reactants convert into products, the reaction quotient Q grows larger, increasing the subtracted log term (0.0592/n)·log10(Q). Voltage steadily drops until Q equals K, at which point driving force vanishes and E = 0 V (dead battery)."
    keyConcept: "Nernst Equation & Cell Equilibrium"
    examTip: "A concentration cell has identical electrodes (E° = 0), powered solely by differing ion concentrations."
    testedIn:
      - MDCAT
      - FPSC
  - id: 18
    question: "Which relation connects the pressure-based equilibrium constant (Kp) and concentration-based equilibrium constant (Kc) for a gas-phase reaction?"
    options:
      - "Kp = Kc / (RT)^Δn"
      - "Kp = Kc + RTΔn"
      - "Kp = Kc·(RT)^Δn, where Δn = moles of gaseous products − gaseous reactants"
      - "Kp = Kc^2·R·T"
    answer: 2
    explanation: "Substituting P = (n/V)RT = [C]RT into the mass-action expression yields Kp = Kc·(RT)^Δn. Only when Δn = 0 (equal gas moles on both sides, e.g., H2 + I2 ⇌ 2HI) does Kp strictly equal Kc."
    keyConcept: "Relationship Between Kp and Kc"
    examTip: "Ignore pure solids (s) and pure liquids (l) when counting Δn and writing equilibrium expressions!"
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 19
    question: "What is the exact pH of a neutral pure water sample heated to 60 °C, where its autoionization constant increases to Kw = 1.0 × 10^−13?"
    options:
      - "7.00 (always)"
      - "6.50 (still neutral because [H+] = [OH−])"
      - "7.50 (basic)"
      - "13.00"
    answer: 1
    explanation: "Water autoionization (H2O ⇌ H+ + OH−) is endothermic, so warming raises Kw to 10^−13. Thus [H+] = [OH−] = √(10^−13) = 10^−6.5 M, giving pH = 6.50. It remains strictly neutral because [H+] still equals [OH−]."
    keyConcept: "Temperature Dependence of Kw & Neutrality"
    examTip: "Neutrality means [H+] = [OH−], NOT pH = 7! pH 7 is neutral only at 25 °C."
    testedIn:
      - MDCAT
      - FPSC
  - id: 20
    question: "What does Raoult's law state about the partial vapor pressure (PA) of a volatile component A inside an ideal liquid solution?"
    options:
      - "PA equals the solute's boiling point divided by molarity"
      - "PA is inversely proportional to temperature"
      - "PA equals the pure vapor pressure P°A regardless of dilution"
      - "PA = χA · P°A (mole fraction times vapor pressure of pure A)"
    answer: 3
    explanation: "In an ideal solution (where A–B intermolecular attractions match A–A and B–B), each volatile component contributes vapor pressure strictly proportional to its mole fraction χA in the liquid phase. Positive deviations indicate weaker A–B attractions."
    keyConcept: "Raoult's Law & Ideal Solutions"
    examTip: "Azeotropes (constant-boiling mixtures like 95.6% ethanol–water) arise from large deviations from Raoult's law."
    testedIn:
      - MDCAT
      - FSc
  - id: 21
    question: "What is the role of the salt bridge (containing inert KCl or KNO3 agar) connecting the two half-cells of a Daniell galvanic cell?"
    options:
      - "Maintains electrical neutrality by migrating ions and completes the internal circuit without mixing solutions"
      - "Supplies free electrons directly into the external copper wire"
      - "Reacts with zinc to double voltage"
      - "Prevents oxidation at the anode"
    answer: 0
    explanation: "As Zn2+ accumulates in the anode compartment and Cu2+ depletes at the cathode, charge buildup would rapidly halt electron flow. Anions migrate into the anode half-cell and cations into the cathode half-cell to keep both solutions electrically neutral."
    keyConcept: "Galvanic Cell Salt Bridge"
    examTip: "Electrons flow through the external wire (anode → cathode); ions move through the salt bridge internally."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 22
    question: "In the Born-Haber cycle for calculating the lattice enthalpy of an ionic crystal like NaCl(s), which individual energy step is overwhelmingly exothermic and drives crystal stability?"
    options:
      - "Sublimation enthalpy of Na(s)"
      - "First ionization energy of Na(g)"
      - "Lattice energy released when gaseous Na+(g) and Cl−(g) condense into the crystal lattice"
      - "Bond dissociation energy of Cl2(g)"
    answer: 2
    explanation: "Sublimation, bond cleavage, and ionization all absorb substantial energy. However, strong electrostatic attraction bringing oppositely charged gaseous ions into a 3D crystal releases massive lattice enthalpy (≈ −787 kJ/mol for NaCl), rendering overall formation strongly exothermic."
    keyConcept: "Born-Haber Cycle & Lattice Energy"
    examTip: "Lattice energy increases with higher ionic charges (|q+·q−|) and smaller interionic distance (r0)."
    testedIn:
      - MDCAT
      - FPSC
  - id: 23
    question: "Which rule predicts the direction of equilibrium shift for a reaction mechanism having a rate-determining (slow) step followed by rapid equilibrium steps?"
    options:
      - "Avogadro's hypothesis"
      - "The experimental rate law matches the molecularity of the rate-determining step (and preceding equilibria)"
      - "All elementary steps must have zero order"
      - "The fastest step alone fixes the overall rate"
    answer: 1
    explanation: "Like traffic through a narrow bottleneck, overall reaction speed cannot exceed the slowest elementary step (rate-determining step). Its stoichiometry directly determines reactant orders in the rate law, substituting any reactive intermediates using fast prior equilibria."
    keyConcept: "Rate-Determining Step & Molecularity"
    examTip: "Reaction ORDER is determined experimentally (can be 0, fractional, negative); MOLECULARITY is always a positive integer for an elementary step."
    testedIn:
      - MDCAT
      - FSc
  - id: 24
    question: "Which thermodynamic law states that the entropy of a perfectly ordered pure crystalline substance approaches exactly zero as temperature approaches absolute zero (0 K)?"
    options:
      - "Zeroth Law of Thermodynamics"
      - "First Law of Thermodynamics"
      - "Second Law of Thermodynamics"
      - "Third Law of Thermodynamics"
    answer: 3
    explanation: "At 0 K, a flawless crystal occupies only a single quantum microstate (W = 1). From Boltzmann's relation S = kB·ln(W), ln(1) = 0, allowing chemists to tabulate true absolute molar entropies (S°) rather than merely relative changes."
    keyConcept: "Third Law of Thermodynamics"
    examTip: "Gas > Liquid > Solid in molar entropy; larger complex molecules possess higher S° than smaller ones."
    testedIn:
      - MDCAT
      - FPSC
      - PPSC
  - id: 25
    question: "What does Henry's law express concerning the solubility of a non-reacting gas dissolved in a liquid at constant temperature?"
    options:
      - "Gas solubility is directly proportional to the partial pressure of that gas above the liquid (C = kH·P)"
      - "Gas solubility rises exponentially as water boils"
      - "Soluble gases always precipitate when pressure increases"
      - "Only noble gases obey pressure laws"
    answer: 0
    explanation: "Doubling CO2 pressure above carbonated soda doubles dissolved CO2 concentration at constant temperature. Conversely, opening the bottle drops partial pressure to atmospheric levels, causing bubbles to escape; heating also reduces gas solubility."
    keyConcept: "Henry's Law & Gas Solubility"
    examTip: "Unlike most solids, gas solubility in water DECREASES with rising temperature—causing thermal pollution to suffocate fish."
    testedIn:
      - MDCAT
      - FSc
---
