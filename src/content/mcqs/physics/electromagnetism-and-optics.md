---
title: "Electromagnetism & Optics — 25 MCQs with Explanations"
description: "25 exam-level MCQs on Gauss's law, capacitors, Kirchhoff's rules, Lorentz force, Faraday's law, Lenz's law, RLC resonance, interference, diffraction, polarization, and lenses."
subject: physics
subjectName: Physics
topic: electromagnetism-and-optics
topicName: "Electromagnetism & Optics"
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
    question: "Two identical parallel-plate air capacitors each of capacitance C are connected first in parallel and then in series. What is the ratio of Cparallel to Cseries?"
    options:
      - "4 : 1"
      - "2 : 1"
      - "1 : 4"
      - "1 : 2"
    answer: 0
    explanation: "In parallel, capacitances add directly (Cp = C + C = 2C). In series, reciprocals add (1/Cs = 1/C + 1/C → Cs = C/2). Therefore, the ratio Cp / Cs = (2C) / (C/2) = 4 : 1."
    keyConcept: "Series vs. Parallel Capacitors"
    examTip: "Capacitor rules are the exact opposite of resistor rules: parallel adds directly for C, series adds directly for R."
    testedIn:
      - MDCAT
      - FSc
      - FPSC
  - id: 2
    question: "What happens to the electrostatic potential energy stored inside an isolated charged parallel-plate capacitor (disconnected from its battery) when a dielectric slab of constant κ = 4 is inserted fully between the plates?"
    options:
      - "Quadruples (4U)"
      - "Doubles (2U)"
      - "Drops to one-fourth (U/4)"
      - "Remains unchanged (U)"
    answer: 2
    explanation: "Disconnected from the battery, charge Q stays strictly fixed while capacitance rises to κC = 4C. From U = Q^2/(2C), energy decreases by factor κ (to U/4) because the electric field pulls the dielectric inward, doing mechanical work."
    keyConcept: "Dielectric Insertion Energy Change"
    examTip: "Battery disconnected → Q constant (U drops to U/κ); Battery connected → V constant (U rises to κU)."
    testedIn:
      - MDCAT
      - FSc
  - id: 3
    question: "Which fundamental physical conservation law underlies Kirchhoff's Voltage Law (KVL: algebraic sum of potential drops around any closed loop equals zero)?"
    options:
      - "Conservation of electric charge"
      - "Conservation of energy"
      - "Conservation of angular momentum"
      - "Conservation of magnetic flux"
    answer: 1
    explanation: "Because electrostatic potential equals potential energy per unit charge, a charge traversing a closed loop back to its starting node experiences zero net energy change. Kirchhoff's Current Law (KCL) expresses conservation of electric charge."
    keyConcept: "Kirchhoff's Laws Conservation Principles"
    examTip: "KCL (junction rule) = conservation of charge; KVL (loop rule) = conservation of energy."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 4
    question: "How much mechanical work is performed by a uniform static magnetic field (B) on a charged particle (q) moving steadily with velocity (v) perpendicular to the field?"
    options:
      - "q·v·B·d"
      - "(1/2)mv^2"
      - "q·v/B"
      - "Strictly zero (0 J)"
    answer: 3
    explanation: "The magnetic Lorentz force F = q(v × B) always points strictly perpendicular to the instantaneous velocity vector v. Since W = F·d·cos(90°) = 0, a static magnetic field curves the trajectory (circle/helix) without changing particle speed or kinetic energy."
    keyConcept: "Magnetic Force Does Zero Work"
    examTip: "Magnetic fields change velocity DIRECTION only; electric fields change speed and kinetic energy."
    testedIn:
      - MDCAT
      - FPSC
  - id: 5
    question: "According to Lenz's law, why does the negative sign appear in Faraday's law of electromagnetic induction (ε = −N·dΦB/dt)?"
    options:
      - "Induced current always flows to generate a magnetic field opposing the flux change that produced it"
      - "Magnetic flux is always numerically negative"
      - "Induced EMF always reverses battery polarity randomly"
      - "Wire resistance cancels half the voltage"
    answer: 0
    explanation: "Lenz's law enforces conservation of energy: if induced current reinforced the flux change, it would create self-accelerating energy from nothing. Mechanical work must be supplied against the opposing magnetic force to drive current."
    keyConcept: "Faraday's & Lenz's Laws"
    examTip: "To remember flux units: 1 Weber (Wb) = 1 T·m^2; 1 Tesla = 1 N/(A·m)."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 6
    question: "In a series RLC AC circuit driven at its exact resonant frequency (ω0 = 1/√(LC)), what are the circuit's total impedance (Z) and phase angle (φ) between voltage and current?"
    options:
      - "Z = ∞ and φ = 90°"
      - "Z = XL + XC and φ = 45°"
      - "Z = R (minimum impedance) and φ = 0° (purely resistive)"
      - "Z = 0 and φ = 180°"
    answer: 2
    explanation: "At resonance, inductive reactance equals capacitive reactance (XL = XC), so their opposite reactive drops cancel completely in Z = √(R^2 + (XL − XC)^2). Impedance drops to minimum R, current peaks, and power factor cos(φ) = 1."
    keyConcept: "Series RLC AC Resonance"
    examTip: "Power factor cos(φ) = R/Z; purely inductive or capacitive loads consume ZERO average real power."
    testedIn:
      - MDCAT
      - FSc
  - id: 7
    question: "An ideal step-up transformer has 200 primary turns and 1,000 secondary turns. If 120 V AC RMS at 5 A is fed into the primary coil, what are the secondary voltage and current?"
    options:
      - "24 V and 25 A"
      - "600 V and 1 A"
      - "600 V and 5 A"
      - "120 V and 1 A"
    answer: 1
    explanation: "For an ideal transformer, Vs/Vp = Ns/Np = 1,000/200 = 5, so Vs = 5 × 120 V = 600 V. By energy conservation (Vp·Ip = Vs·Is), current drops by the same factor: Is = 5 A / 5 = 1 A."
    keyConcept: "Ideal Transformer Ratios"
    examTip: "Transformers work strictly with alternating current (AC), never steady DC, because changing magnetic flux is required."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 8
    question: "In Young's double-slit experiment (slit spacing d, screen distance D, monochromatic light λ), what happens to fringe spacing (Δy = λD/d) if the whole apparatus is submerged inside water (refractive index n = 1.33)?"
    options:
      - "Increases by a factor of 1.33"
      - "Stays identical"
      - "Drops to zero (fringes vanish)"
      - "Shrinks to Δy/1.33 because wavelength shortens inside water (λ' = λ/n)"
    answer: 3
    explanation: "When light enters water, frequency stays fixed while speed slows to c/n, compressing wavelength to λ' = λ/n. Because fringe width Δy is directly proportional to λ, interference bands pack 1.33 times closer together."
    keyConcept: "Young's Double-Slit Fringe Spacing"
    examTip: "Remember: red light (longer λ) produces wider fringes than violet light (shorter λ)."
    testedIn:
      - MDCAT
      - FPSC
  - id: 9
    question: "What physical phenomenon limits total internal reflection (TIR), utilized in fiber-optic cables to guide light pulses across continents?"
    options:
      - "Light traveling from denser to rarer medium at an angle of incidence exceeding the critical angle (θc = arcsin(n2/n1))"
      - "Light entering a denser medium from vacuum at 0°"
      - "Diffraction around sharp opaque edges"
      - "Absorption of blue light by glass coatings"
    answer: 0
    explanation: "When n1 > n2 and θi exceeds θc, Snell's law cannot produce a real refracted angle, so 100% of incident optical energy reflects back inside the core glass. Fiber optics use low-cladding index to maintain continuous TIR."
    keyConcept: "Total Internal Reflection & Optical Fibers"
    examTip: "For diamond (n ≈ 2.42) in air, θc is tiny (~24.4°), trapping light internally and giving brilliant sparkle."
    testedIn:
      - MDCAT
      - FSc
  - id: 10
    question: "A cylindrical copper wire of resistance R is uniformly stretched until its length doubles (2L), keeping its total volume constant. What is its new electrical resistance?"
    options:
      - "2R"
      - "R/2"
      - "4R"
      - "8R"
    answer: 2
    explanation: "Volume V = A·L stays constant, so doubling length halves cross-sectional area (A' = A/2). From R = ρL/A, the new resistance becomes R' = ρ(2L)/(A/2) = 4ρL/A = 4R."
    keyConcept: "Resistance Scaling Under Stretching"
    examTip: "Quick shortcut for stretched wire at constant volume: Rnew = n^2 · Rold (where n = new length / old length)."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 11
    question: "Which phenomenon proves conclusively that visible light waves are TRANSVERSE electromagnetic waves rather than longitudinal waves?"
    options:
      - "Refraction through glass prisms"
      - "Polarization by Polaroid filters or reflection at Brewster's angle"
      - "Interference in thin soap films"
      - "Doppler frequency shift"
    answer: 1
    explanation: "Reflection, refraction, diffraction, and interference occur in both longitudinal and transverse waves. Only transverse waves restrict oscillations to a single plane perpendicular to propagation (polarization); Malus's law I = I0·cos^2(θ) quantifies transmitted intensity."
    keyConcept: "Polarization & Brewster's Law"
    examTip: "At Brewster's angle (tan θp = n), reflected light is 100% plane-polarized perpendicular to the plane of incidence."
    testedIn:
      - MDCAT
      - FPSC
  - id: 12
    question: "Inside a hollow spherical metallic conductor carrying a net static charge +Q in electrostatic equilibrium, what are the electric field (E) and electric potential (V) at its center?"
    options:
      - "E = kQ/R^2 and V = 0"
      - "E = 0 and V = 0"
      - "E = kQ/R and V = kQ/R^2"
      - "E = 0 and V = kQ/R (constant throughout the interior)"
    answer: 3
    explanation: "By Gauss's law, since zero charge lies inside the cavity, E = 0 everywhere inside the conductor (Faraday cage shielding). Because E = −dV/dr = 0, potential remains spatially uniform and equal to its surface value kQ/R."
    keyConcept: "Gauss's Law Inside Hollow Conductors"
    examTip: "Classic trap: students assume E = 0 implies V = 0. Inside a charged conducting shell, E = 0 while V ≠ 0!"
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 13
    question: "What is the exact optical power (in diopters) of a converging glass lens whose focal length is +25 cm?"
    options:
      - "+4.0 D"
      - "+0.25 D"
      - "−4.0 D"
      - "+25 D"
    answer: 0
    explanation: "Lens power P = 1 / f (with focal length strictly in meters). Converting +25 cm = +0.25 m gives P = 1 / 0.25 = +4.0 diopters. Diverging (concave) lenses carry negative power."
    keyConcept: "Optical Power of Lenses (Diopters)"
    examTip: "Myopia (nearsightedness) needs concave (−D) lenses; hyperopia (farsightedness) needs convex (+D) lenses."
    testedIn:
      - MDCAT
      - FSc
  - id: 14
    question: "Two long parallel straight wires carry steady electric currents in the SAME direction. What magnetic force acts between them?"
    options:
      - "Strong repulsive force pushing them apart"
      - "Zero force regardless of current"
      - "Attractive force pulling the two wires together"
      - "Vertical twisting torque only"
    answer: 2
    explanation: "Applying right-hand rules to wire 1's concentric magnetic field and wire 2's current yields a Lorentz force directed toward wire 1. Parallel same-direction currents attract; antiparallel opposite-direction currents repel."
    keyConcept: "Force Between Parallel Current Wires"
    examTip: "Magnitude per unit length: F/L = (μ0·I1·I2)/(2πd) — historically used to define the ampere."
    testedIn:
      - MDCAT
      - FSc
  - id: 15
    question: "In a Maxwell electromagnetic wave propagating freely through vacuum along the +x axis, how are the oscillating electric field (E), magnetic field (B), and propagation velocity (c) mutually oriented?"
    options:
      - "E parallel to B and both parallel to c"
      - "E, B, and c are mutually perpendicular (forming a right-handed triad: E × B along c)"
      - "E perpendicular to c, but B parallel to c"
      - "Only E oscillates; B stays static"
    answer: 1
    explanation: "Electromagnetic waves are self-propagating transverse waves traveling at c = 1/√(μ0ε0) ≈ 3.0 × 10^8 m/s. E and B oscillate in phase, mutually orthogonal to each other and to the direction of energy flow (Poynting vector)."
    keyConcept: "Electromagnetic Wave Structure"
    examTip: "Field amplitude ratio in vacuum satisfies E0 / B0 = c."
    testedIn:
      - MDCAT
      - FPSC
  - id: 16
    question: "What causes the colored iridescent swirling patterns visible on thin floating soap bubbles or oil slicks on wet asphalt?"
    options:
      - "Total internal reflection inside spherical raindrops"
      - "Dispersion solely through glass edges"
      - "Polarization by ambient nitrogen gas"
      - "Thin-film interference between light waves reflected from the top and bottom film surfaces"
    answer: 3
    explanation: "Waves reflected off the upper air–film boundary (often undergoing a 180° phase shift) interfere with waves reflected from the lower film–air/water boundary. Depending on film thickness and wavelength, specific colors reinforce constructively while others cancel."
    keyConcept: "Thin-Film Interference"
    examTip: "A 180° (λ/2) phase inversion occurs ONLY when light reflects from a medium of HIGHER refractive index."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 17
    question: "In a balanced Wheatstone bridge circuit, what exact current flows through the central galvanometer bridging the middle nodes?"
    options:
      - "Zero current (when R1/R2 = R3/R4)"
      - "Maximum short-circuit current"
      - "Half the battery current"
      - "Alternating resonant current"
    answer: 0
    explanation: "When opposite arm ratios match (R1/R2 = R3/R4), both bridge nodes sit at identical electric potential. With zero potential difference across the galvanometer, null deflection occurs—enabling high-precision measurement of unknown resistance."
    keyConcept: "Balanced Wheatstone Bridge"
    examTip: "Meter bridge and potentiometer are practical null-deflection instruments minimizing loading error."
    testedIn:
      - MDCAT
      - FSc
  - id: 18
    question: "Which phenomenon accounts for the reddish hue of the Sun during sunrise and sunset while the midday sky overhead appears bright blue?"
    options:
      - "Gravitational lensing by the Moon"
      - "Nuclear fusion shifting frequency in evening"
      - "Rayleigh scattering (intensity ∝ 1/λ^4) preferentially removing shorter blue wavelengths along the long twilight path"
      - "Total internal reflection off the ozone layer"
    answer: 2
    explanation: "Tiny atmospheric N2 and O2 molecules scatter shorter-wavelength blue/violet light roughly 5–10 times more strongly than red light (∝ 1/λ^4). At sunset, sunlight traverses a much thicker slice of air, leaving mostly unscattered red-orange light."
    keyConcept: "Rayleigh Scattering"
    examTip: "Clouds appear white because large water droplets scatter all visible wavelengths equally (Mie scattering)."
    testedIn:
      - MDCAT
      - FPSC
      - PPSC
  - id: 19
    question: "How is a moving-coil galvanometer converted into a sensitive DC ammeter capable of measuring large electric currents safely?"
    options:
      - "By connecting a very high resistance (multiplier) in series"
      - "By connecting a very low resistance (shunt) in parallel"
      - "By replacing the coil with glass"
      - "By removing the permanent magnet"
    answer: 1
    explanation: "A low-resistance parallel shunt bypasses the vast majority of total circuit current around the delicate galvanometer coil, keeping overall ammeter resistance tiny so inserting it in series does not alter circuit current."
    keyConcept: "Galvanometer Conversion (Ammeter vs. Voltmeter)"
    examTip: "Ammeter = LOW shunt in parallel (inserted in series); Voltmeter = HIGH multiplier in series (inserted in parallel)."
    testedIn:
      - MDCAT
      - FSc
  - id: 20
    question: "According to the Rayleigh criterion for circular optical apertures (diameter D, light wavelength λ), how can the angular resolving power of an astronomical telescope be improved?"
    options:
      - "Use a smaller aperture mirror and longer infrared waves"
      - "Shorten the eyepiece focal length only"
      - "Cover half the lens with dark paper"
      - "Increase aperture diameter (D) or observe at shorter wavelength (λ)"
    answer: 3
    explanation: "Minimum resolvable angular separation is θmin = 1.22·λ/D. Making θmin smaller requires a wider objective mirror/lens (larger D) or shorter wavelength radiation, minimizing diffraction blurring between closely spaced stars."
    keyConcept: "Rayleigh Resolution Criterion"
    examTip: "Electron microscopes achieve nanometer resolution because high-energy electrons have far shorter de Broglie wavelengths than visible light."
    testedIn:
      - MDCAT
      - FPSC
  - id: 21
    question: "What causes the net drift velocity (vd) of conduction electrons in a current-carrying copper wire to be remarkably slow (~0.1 mm/s) even though a light bulb turns on instantaneously when switched?"
    options:
      - "The electric field signal propagates along the wire at nearly the speed of light, mobilizing free electrons everywhere at once"
      - "Protons actually carry the current rapidly"
      - "Copper atoms melt instantaneously"
      - "Batteries launch photons through wire cores"
    answer: 0
    explanation: "Individual electrons suffer frequent lattice collisions and drift slowly (vd = I / nAq). However, closing the switch establishes an electromagnetic wave/electric field near light speed throughout the entire conductor, shifting all resident electrons simultaneously."
    keyConcept: "Drift Velocity vs. Electric Field Speed"
    examTip: "Remember: current I = n·e·A·vd; typical metallic electron drift is fractions of a millimeter per second."
    testedIn:
      - MDCAT
      - FSc
  - id: 22
    question: "Why does the terminal voltage (Vt) of a real battery drop below its rated EMF (ε) whenever it delivers current (I) to an external load resistor?"
    options:
      - "Electrons lose charge permanently inside the copper wire"
      - "Kirchhoff's law fails under high current"
      - "An internal potential drop (I·r) occurs across the battery's own internal resistance r (Vt = ε − Ir)"
      - "EMF instantly halves when connected"
    answer: 2
    explanation: "Electrolytes and electrodes inside every real cell impose finite internal resistance r. Current flowing through the cell loses voltage Ir internally as Joule heat, leaving only Vt = ε − Ir available to the external circuit."
    keyConcept: "EMF vs. Terminal Voltage"
    examTip: "During charging, current reverses into the battery and terminal voltage EXCEEDS EMF: Vt = ε + Ir."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 23
    question: "Which material class exhibits strong negative magnetic susceptibility (weakly repelled by external magnetic fields) and lacks any permanent atomic magnetic dipoles?"
    options:
      - "Ferromagnetic (iron, nickel)"
      - "Diamagnetic (bismuth, copper, water)"
      - "Paramagnetic (aluminum, oxygen)"
      - "Superparamagnetic"
    answer: 1
    explanation: "All electrons in diamagnetic atoms are spin-paired. By Lenz's law at the atomic scale, an external field induces tiny opposing orbital currents that weakly repel the material out of regions of strong magnetic field."
    keyConcept: "Magnetic Material Classification"
    examTip: "Above the Curie temperature, ferromagnetic iron loses domain alignment and turns paramagnetic!"
    testedIn:
      - MDCAT
      - FPSC
  - id: 24
    question: "In geometric optics, where must an object be placed in front of a single thin converging (convex) lens (focal length f) to produce a magnified, upright, virtual image (magnifying glass)?"
    options:
      - "Inside the focal length (object distance p < f)"
      - "Exactly at 2f"
      - "Beyond 2f"
      - "At optical infinity"
    answer: 0
    explanation: "When 0 < p < f, refracted rays diverge after exiting the lens. Tracing them backward creates an enlarged, erect, virtual image on the same side of the lens as the object—exactly how a magnifying glass operates."
    keyConcept: "Thin Convex Lens Image Formation"
    examTip: "Convex lens forms real inverted images for all p > f; virtual upright enlarged image ONLY when p < f."
    testedIn:
      - MDCAT
      - FSc
  - id: 25
    question: "Which equation gives the exact magnetic field magnitude (B) inside the core of a very long air-filled solenoid having n turns per unit length carrying steady current I?"
    options:
      - "B = μ0·I / (2πr)"
      - "B = μ0·n·I"
      - "B = μ0·I / (2R)"
      - "B = μ0·n^2 / I"
    answer: 1
    explanation: "Applying Ampère's law around a rectangular loop running inside and outside an ideal solenoid yields a nearly uniform axial interior field B = μ0·n·I (independent of solenoid radius). Inserting a soft-iron core multiplies B by relative permeability μr."
    keyConcept: "Magnetic Field of a Solenoid"
    examTip: "Match formulas: Long wire = μ0I/(2πr); center of circular loop = μ0I/(2R); inside solenoid = μ0nI."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
---
