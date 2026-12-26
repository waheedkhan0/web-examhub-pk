---
title: "Classical Mechanics & Waves — 25 MCQs with Explanations"
description: "25 exam-level MCQs on projectile motion, rotational dynamics, angular momentum, work-energy theorem, SHM, standing waves, Doppler effect, Bernoulli's equation, and viscosity."
subject: physics
subjectName: Physics
topic: classical-mechanics-and-waves
topicName: "Classical Mechanics & Waves"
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
    question: "A projectile is launched from level ground with initial speed v0 at elevation angle θ (neglecting air resistance). At which pair of launch angles will it achieve the exact same horizontal range?"
    options:
      - "Complementary angles (θ and 90° − θ), such as 30° and 60°"
      - "Supplementary angles (θ and 180° − θ)"
      - "Angles differing by 60° (e.g., 20° and 80°)"
      - "Only at 45° and 90°"
    answer: 0
    explanation: "Horizontal range R = (v0^2·sin 2θ)/g. Because sin(2(90° − θ)) = sin(180° − 2θ) = sin(2θ), any complementary angle pair produces identical range, although the higher angle stays aloft longer and peaks higher."
    keyConcept: "Projectile Range Symmetry"
    examTip: "Maximum range occurs at θ = 45° where sin(90°) = 1, yielding Rmax = v0^2/g = 4 × Hmax."
    testedIn:
      - MDCAT
      - FSc
      - FPSC
  - id: 2
    question: "What happens to the kinetic energy of a body if its linear momentum (p) is doubled while its mass (m) remains constant?"
    options:
      - "It stays unchanged"
      - "It doubles"
      - "It becomes four times larger"
      - "It drops by half"
    answer: 2
    explanation: "Kinetic energy relates directly to momentum via K = p^2 / (2m). Doubling p at fixed mass squares the numerator factor (2^2 = 4), quadrupling kinetic energy. Conversely, doubling K increases momentum only by √2."
    keyConcept: "Kinetic Energy–Momentum Relation"
    examTip: "Memorize both forms: K = p^2/(2m) and p = √(2mK) — frequent MDCAT numerical shortcut."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 3
    question: "A figure skater spins on frictionless ice and pulls her outstretched arms tightly inward, cutting her moment of inertia (I) in half. How do her angular velocity (ω) and rotational kinetic energy change?"
    options:
      - "ω halves; rotational KE stays constant"
      - "ω doubles; rotational KE doubles"
      - "ω doubles; rotational KE stays constant"
      - "ω quadruples; rotational KE halves"
    answer: 1
    explanation: "With zero external torque, angular momentum L = Iω is conserved, so halving I doubles ω. However, rotational KE = L^2/(2I) doubles because the skater performs positive internal muscular work while pulling her arms inward."
    keyConcept: "Conservation of Angular Momentum"
    examTip: "Angular momentum stays strictly conserved, while rotational kinetic energy increases when radius shrinks."
    testedIn:
      - MDCAT
      - FPSC
  - id: 4
    question: "What is the exact moment of inertia (I) of a solid uniform sphere of mass M and radius R rotating about an axis passing through its center?"
    options:
      - "MR^2"
      - "(1/2)MR^2"
      - "(2/3)MR^2"
      - "(2/5)MR^2"
    answer: 3
    explanation: "Because mass in a solid sphere concentrates closer to the central axis than in a hollow spherical shell, its coefficient is smallest: (2/5)MR^2. A hollow thin-walled shell has (2/3)MR^2, a solid disk (1/2)MR^2, and a thin hoop MR^2."
    keyConcept: "Moments of Inertia Comparison"
    examTip: "Rolling down an incline from rest, smallest I/(MR^2) wins: Solid sphere (0.4) > Solid cylinder (0.5) > Hollow sphere (0.67) > Hoop (1.0)."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 5
    question: "If the length (L) of a simple pendulum is quadrupled (4L) while keeping local gravitational acceleration g unchanged, how does its time period (T) change?"
    options:
      - "Doubles (2T)"
      - "Quadruples (4T)"
      - "Halves (T/2)"
      - "Stays identical (T)"
    answer: 0
    explanation: "For small amplitudes, the period of a simple pendulum is T = 2π√(L/g), completely independent of bob mass. Replacing L by 4L yields √4 = 2, doubling the oscillation period."
    keyConcept: "Simple Pendulum Period"
    examTip: "A seconds pendulum (T = 2 s) has length ≈ 0.994 m (~1 m) at Earth's surface (g = 9.8 m/s^2)."
    testedIn:
      - MDCAT
      - FSc
  - id: 6
    question: "In an organ pipe that is closed at ONE end and open at the other (length L, sound speed v), which harmonic frequencies can resonate?"
    options:
      - "All integer harmonics (f, 2f, 3f, 4f...)"
      - "Only even harmonics (2f, 4f, 6f...)"
      - "Only odd harmonics (f1, 3f1, 5f1... with f1 = v/4L)"
      - "Only a single frequency f = v/L"
    answer: 2
    explanation: "A closed end enforces a displacement node while the open end forms an antinode. This fits an odd number of quarter-wavelengths inside L: L = (2n−1)λ/4, giving resonant frequencies fn = (2n−1)v/(4L)—strictly odd harmonics."
    keyConcept: "Standing Waves in Closed Organ Pipes"
    examTip: "Open pipe (both ends open): f1 = v/(2L), ALL harmonics; Closed pipe (one closed): f1 = v/(4L), ODD harmonics only."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 7
    question: "An ambulance siren emitting frequency f0 = 600 Hz races directly toward a stationary listener at 34 m/s (speed of sound v = 340 m/s). What frequency does the listener hear?"
    options:
      - "545 Hz"
      - "667 Hz"
      - "600 Hz"
      - "720 Hz"
    answer: 1
    explanation: "For a source approaching a stationary observer, the Doppler formula is f' = f0 · [v / (v − vs)]. Substituting values: f' = 600 × [340 / (340 − 34)] = 600 × (340/306) ≈ 666.7 Hz."
    keyConcept: "Doppler Effect Calculation"
    examTip: "Sign rule: approaching always raises pitch (smaller denominator for moving source, larger numerator for moving observer)."
    testedIn:
      - MDCAT
      - FPSC
  - id: 8
    question: "Two tuning forks of frequencies 256 Hz and 260 Hz are sounded together simultaneously. What beat frequency is perceived by the human ear?"
    options:
      - "258 Hz"
      - "516 Hz"
      - "1 Hz"
      - "4 Hz (four loud–soft cycles per second)"
    answer: 3
    explanation: "Periodic constructive and destructive interference between two close frequencies creates beats whose frequency equals their absolute difference: fbeat = |f1 − f2| = |260 − 256| = 4 Hz."
    keyConcept: "Beats Phenomenon"
    examTip: "The human ear can clearly distinguish beats only when |f1 − f2| is below roughly 10 Hz."
    testedIn:
      - MDCAT
      - FSc
  - id: 9
    question: "Which fundamental physical principle underlies Bernoulli's equation (P + 1/2 ρv^2 + ρgh = constant) for steady, incompressible, non-viscous fluid flow?"
    options:
      - "Conservation of mechanical energy per unit volume"
      - "Conservation of electric charge"
      - "Conservation of angular momentum"
      - "Second law of thermodynamics"
    answer: 0
    explanation: "Bernoulli's equation equates the work done by pressure differences to changes in kinetic energy (1/2 ρv^2) and gravitational potential energy (ρgh) per unit fluid volume. Faster flow through a narrower constriction reduces static pressure (Venturi effect)."
    keyConcept: "Bernoulli's Equation & Fluid Dynamics"
    examTip: "Continuity equation A1v1 = A2v2 expresses mass conservation; Bernoulli expresses energy conservation."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 10
    question: "If a 2 kg object executes simple harmonic motion (SHM) with amplitude A = 0.10 m and angular frequency ω = 10 rad/s, what is its maximum acceleration (amax)?"
    options:
      - "1.0 m/s^2"
      - "2.0 m/s^2"
      - "10 m/s^2"
      - "20 m/s^2"
    answer: 2
    explanation: "In SHM, acceleration obeys a = −ω^2·x, peaking at the extreme displacements (x = ±A). Thus amax = ω^2·A = (10 rad/s)^2 × 0.10 m = 100 × 0.10 = 10 m/s^2, completely independent of mass."
    keyConcept: "SHM Kinematics (vmax & amax)"
    examTip: "At mean position (x = 0): velocity is MAX (ωA), acceleration = 0. At extremes (x = ±A): velocity = 0, acceleration is MAX (ω^2A)."
    testedIn:
      - MDCAT
      - FSc
  - id: 11
    question: "What is the approximate escape velocity required for a rocket launched from Earth's surface (ignoring atmospheric drag) to break free from Earth's gravity permanently?"
    options:
      - "7.9 km/s"
      - "11.2 km/s"
      - "2.4 km/s"
      - "42.1 km/s"
    answer: 1
    explanation: "Equating initial kinetic energy to gravitational potential energy yields vesc = √(2GM/R) = √(2gR). Using g = 9.8 m/s^2 and R = 6.37 × 10^6 m gives ≈ 11.2 km/s—independent of projectile mass."
    keyConcept: "Escape Velocity vs. Orbital Velocity"
    examTip: "Low-Earth orbital speed vorb = √(gR) ≈ 7.9 km/s, so escape velocity is strictly √2 × vorb ≈ 11.2 km/s."
    testedIn:
      - MDCAT
      - FPSC
      - PPSC
  - id: 12
    question: "When a sound wave travels from dry air into warm ocean water, which wave quantity remains strictly CONSTANT while speed and wavelength change?"
    options:
      - "Frequency (f)"
      - "Wavelength (λ)"
      - "Wave speed (v)"
      - "Amplitude (A)"
    answer: 0
    explanation: "Frequency is fixed exclusively by the vibrating source generating the wave and never changes across a media boundary. Because v = fλ and sound travels ~4.3 times faster in water than air, wavelength stretches proportionally."
    keyConcept: "Wave Refraction & Frequency Invariance"
    examTip: "Sound travels FASTEST in solids > liquids > gases; light travels fastest in vacuum > gases > liquids > solids."
    testedIn:
      - MDCAT
      - FSc
  - id: 13
    question: "According to Newton's universal law of gravitation, how does the gravitational attraction force change if the distance between two point masses is tripled?"
    options:
      - "Drops to 1/3 of the original force"
      - "Triples"
      - "Drops to 1/6 of the original force"
      - "Drops to 1/9 of the original force"
    answer: 3
    explanation: "Gravitation follows an inverse-square law: F = G·m1·m2 / r^2. Replacing separation r with 3r divides the force by (3)^2 = 9, reducing attraction sharply as objects move apart."
    keyConcept: "Inverse-Square Law of Gravitation"
    examTip: "Altitude g drops as g' = g·[R/(R+h)]^2; depth d below surface drops linearly as g' = g·(1 − d/R)."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 14
    question: "According to Stokes' law for a small spherical raindrop falling through viscous air (viscosity η, radius r, speed v), what formula gives the upward viscous drag force?"
    options:
      - "F = 2π·η·r·v"
      - "F = 6π·η·r·v"
      - "F = 4π·η·r^2·v"
      - "F = (4/3)π·r^3·ρ·g"
    answer: 1
    explanation: "Stokes' drag force F = 6π·η·r·v balances net weight minus buoyancy at terminal velocity (vt ∝ r^2). Consequently, larger raindrops fall significantly faster than tiny mist droplets suspended in clouds."
    keyConcept: "Stokes' Law & Terminal Velocity"
    examTip: "If radius of a falling droplet doubles, its terminal velocity quadruples (vt ∝ r^2)!"
    testedIn:
      - MDCAT
      - FSc
  - id: 15
    question: "If a longitudinal mechanical wave vibrates in a horizontal slinky spring, how are particles of the medium displaced relative to the direction of wave energy propagation?"
    options:
      - "Perpendicular to wave propagation"
      - "In rigid circular orbits only"
      - "Parallel (back and forth along the same line) to wave propagation, forming compressions and rarefactions"
      - "Particles drift permanently to the far end of the spring"
    answer: 2
    explanation: "Longitudinal waves (like sound in air or seismic P-waves) oscillate medium particles parallel to energy transfer, creating alternating high-pressure compressions and low-pressure rarefactions. Only transverse waves can be polarized."
    keyConcept: "Longitudinal vs. Transverse Waves"
    examTip: "A key diagnostic test: ONLY transverse waves exhibit polarization; sound waves in air cannot be polarized."
    testedIn:
      - MDCAT
      - FPSC
  - id: 16
    question: "What is the exact work done by a conservative force (such as gravity or an ideal spring force) in moving a particle around ANY complete closed path?"
    options:
      - "Zero"
      - "Always positive (+mgh)"
      - "Always equal to kinetic friction loss"
      - "Equal to twice the potential energy"
    answer: 0
    explanation: "Work done by a conservative force depends purely on start and end coordinates, never on path geometry. Returning to the initial position means ΔU = 0, so closed-loop line integral ∮F·dr = 0."
    keyConcept: "Conservative Forces & Closed-Loop Work"
    examTip: "Gravity, electrostatic Coulomb force, and ideal springs are conservative; air drag and sliding friction are non-conservative."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 17
    question: "In an ideal perfectly elastic head-on collision between two identical billiard balls (m1 = m2), where ball 1 moves at speed v and ball 2 is initially stationary, what occurs immediately after impact?"
    options:
      - "Both stick together and move at v/2"
      - "Ball 1 rebounds backward at −v"
      - "Both balls move forward at v"
      - "Ball 1 stops dead (0) and ball 2 moves forward at speed v"
    answer: 3
    explanation: "Conservation of both linear momentum and kinetic energy for equal masses forces a complete exchange of velocities. Thus ball 1 transfers 100% of its momentum and kinetic energy cleanly to ball 2."
    keyConcept: "Elastic Collision Velocity Exchange"
    examTip: "Coefficient of restitution e = 1 for perfectly elastic collisions, e = 0 for perfectly inelastic (stick-together) collisions."
    testedIn:
      - MDCAT
      - FSc
  - id: 18
    question: "By how many decibels (dB) does sound intensity level increase when the physical acoustic intensity (I) increases by a factor of 100?"
    options:
      - "2 dB"
      - "20 dB"
      - "10 dB"
      - "100 dB"
    answer: 1
    explanation: "Sound level is logarithmic: Δβ = 10·log10(I2/I1). Multiplying intensity by 100 gives log10(100) = 2, so Δβ = 10 × 2 = +20 dB (every ×10 intensity jump adds +10 dB)."
    keyConcept: "Decibel Scale Logarithms"
    examTip: "Quick chart: ×2 intensity ≈ +3 dB; ×10 = +10 dB; ×100 = +20 dB; ×1000 = +30 dB."
    testedIn:
      - MDCAT
      - FPSC
  - id: 19
    question: "According to Kepler's Third Law of Planetary Motion, the square of a planet's orbital period (T^2) around the Sun is directly proportional to what orbital dimension?"
    options:
      - "First power of radius (r)"
      - "Square of orbital eccentricity (e^2)"
      - "Cube of its semi-major axis (a^3)"
      - "Fourth power of planet mass (M^4)"
    answer: 2
    explanation: "Balancing gravitational force with centripetal force yields T^2 = (4π^2 / G·Msun)·a^3. Therefore, outer planets orbit far more slowly; quadrupling orbital radius multiplies orbital period by 4^(3/2) = 8."
    keyConcept: "Kepler's Third Law (T^2 ∝ a^3)"
    examTip: "Kepler's 2nd law (equal areas in equal times) is a direct consequence of angular momentum conservation."
    testedIn:
      - MDCAT
      - FSc
  - id: 20
    question: "Which condition defines the maximum possible efficiency (η) of a reversible Carnot heat engine operating between hot reservoir TH = 600 K and cold sink TC = 300 K?"
    options:
      - "50% (η = 1 − TC/TH)"
      - "100%"
      - "25%"
      - "75%"
    answer: 0
    explanation: "Carnot efficiency depends strictly on absolute Kelvin temperatures: η = 1 − (TC/TH) = 1 − (300/600) = 0.50, or 50%. No real heat engine operating between those two reservoirs can exceed this theoretical limit."
    keyConcept: "Carnot Engine Maximum Efficiency"
    examTip: "ALWAYS convert Celsius to Kelvin (K = °C + 273) before computing Carnot efficiency—using °C is the #1 exam trap."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 21
    question: "What is the SI unit of impulse (J = F·Δt), and which physical quantity shares the exact same dimensions [M L T−1]?"
    options:
      - "Joule; work"
      - "Newton·second (N·s); linear momentum"
      - "Watt; power"
      - "Pascal; pressure"
    answer: 1
    explanation: "By the impulse-momentum theorem (J = Favg·Δt = Δp), impulse equals change in linear momentum. Thus 1 N·s = 1 kg·m/s, sharing exact base dimensions [M L T−1]."
    keyConcept: "Impulse–Momentum Theorem"
    examTip: "Airbags and crumple zones extend collision duration Δt so the same Δp requires much smaller average force Favg."
    testedIn:
      - MDCAT
      - FSc
  - id: 22
    question: "Why does increasing the temperature of dry air cause the speed of sound to rise noticeably (≈ +0.61 m/s per °C)?"
    options:
      - "Sound waves transform into radio waves"
      - "Gravity weakens in warm air"
      - "Air density rises rapidly when heated"
      - "Speed obeys v = √(γRT/M), so faster rms molecular speeds transmit pressure pulses quicker"
    answer: 3
    explanation: "In an ideal gas at constant composition, Newton-Laplace sound speed is proportional to √T (Kelvin). Raising temperature speeds up molecular thermal collisions, transmitting compressions faster—while isothermal pressure changes alone do not affect sound speed."
    keyConcept: "Laplace's Speed of Sound Formula"
    examTip: "At constant temperature, changing atmospheric pressure has NO effect on speed of sound in an ideal gas (P/ρ stays constant)."
    testedIn:
      - MDCAT
      - FPSC
  - id: 23
    question: "What physical quantity equals the exact area enclosed inside a pressure–volume (P–V) indicator diagram for a complete cyclic thermodynamic process?"
    options:
      - "Total entropy change"
      - "Net internal energy stored"
      - "Net mechanical work done during one cycle"
      - "Specific heat capacity at constant volume"
    answer: 2
    explanation: "Since infinitesimal expansion work is dW = P·dV, integrating around a closed loop yields the enclosed area. Clockwise cycles produce positive net work output (heat engines); counterclockwise cycles require net work input (refrigerators)."
    keyConcept: "P–V Diagrams & Cyclic Work"
    examTip: "Isochoric (constant volume) lines are vertical and perform ZERO work (dV = 0)."
    testedIn:
      - MDCAT
      - FSc
  - id: 24
    question: "What determines the exact value of Young's modulus (Y = stress / strain) for a stretched copper wire?"
    options:
      - "Only the intrinsic material (copper) and temperature, independent of wire length or thickness"
      - "The wire's length squared"
      - "The cross-sectional area exclusively"
      - "The mass suspended from the ceiling"
    answer: 0
    explanation: "Young's modulus is an intensive material property quantifying stiffness in the linear elastic (Hooke's law) region. Cutting a copper wire in half changes its spring constant k, but its Young's modulus Y stays identical."
    keyConcept: "Elastic Moduli (Stress & Strain)"
    examTip: "Units of Young's modulus, bulk modulus, shear modulus, and stress are all Pascals (N/m^2); strain is dimensionless."
    testedIn:
      - MDCAT
      - FSc
      - PPSC
  - id: 25
    question: "In a standing wave generated along a stretched guitar string fixed at both ends, what is the exact distance between one node and the immediately adjacent antinode?"
    options:
      - "One full wavelength (λ)"
      - "One quarter-wavelength (λ/4)"
      - "One half-wavelength (λ/2)"
      - "Two wavelengths (2λ)"
    answer: 1
    explanation: "Consecutive nodes are separated by λ/2, and consecutive antinodes are also λ/2 apart. Because an antinode lies midway between two adjacent nodes, node-to-antinode spacing equals exactly λ/4."
    keyConcept: "Standing Wave Node/Antinode Spacing"
    examTip: "String wave speed is v = √(T/μ); tightening tension T raises pitch while thicker string μ lowers pitch."
    testedIn:
      - MDCAT
      - FSc
---
