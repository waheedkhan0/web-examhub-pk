---
title: "Heat, Mass Transfer & Unit Operations — 25 MCQs with Explanations"
description: "25 exam-level chemical engineering MCQs covering conduction/convection/radiation, LMTD, dimensionless numbers, Fick's law, distillation (McCabe-Thiele), absorption, extraction, drying, filtration, and humidification."
subject: chemical-engineering
subjectName: "Chemical Engineering"
topic: heat-mass-transfer-and-unit-operations
topicName: "Heat, Mass Transfer & Unit Operations"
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
    question: "What is the 'critical radius of insulation' (rc) for a long cylindrical steam pipe with thermal conductivity of insulation k and outer convective coefficient h?"
    options:
      - "k / h"
      - "h / k"
      - "2k / h"
      - "sqrt(k / h)"
    answer: 0
    explanation: "Adding insulation increases conductive resistance but simultaneously enlarges outer convective surface area, lowering convective resistance. Minimizing total resistance yields rc = k/h for a cylinder (and 2k/h for a sphere); heat loss actually rises until outer radius reaches rc."
    keyConcept: "Critical Radius of Insulation"
    examTip: "Insulating thin electrical wires (small r < rc) improves cooling, whereas large steam pipes (r > rc) always lose less heat when insulated."
    testedIn:
      - FPSC
      - PPSC
  - id: 2
    question: "Which dimensionless number represents the ratio of internal conductive thermal resistance inside a solid to external convective resistance at its surface?"
    options:
      - "Biot number (Bi = h·Lc / k_solid)"
      - "Prandtl number (Pr)"
      - "Nusselt number (Nu)"
      - "Peclet number (Pe)"
    answer: 0
    explanation: "Biot number uses solid conductivity k_solid (unlike Nusselt number, which uses fluid conductivity k_fluid). When Bi < 0.1, internal temperature gradients are negligible and the lumped-capacitance transient heating/cooling model applies accurately."
    keyConcept: "Biot Number vs. Nusselt Number"
    examTip: "Bi uses k_SOLID (lumped capacitance valid if Bi < 0.1); Nu uses k_FLUID (measures convective enhancement over pure conduction)."
    testedIn:
      - FPSC
      - KPPSC
  - id: 3
    question: "For the same inlet and outlet fluid temperatures, why does a counter-current shell-and-tube heat exchanger require less heat-transfer area than a co-current (parallel-flow) exchanger?"
    options:
      - "It doubles fluid thermal conductivity"
      - "It completely eliminates tube fouling"
      - "It maintains a higher Log-Mean Temperature Difference (LMTD) and lets cold outlet exit hotter than hot outlet"
      - "It operates with zero pressure drop"
    answer: 2
    explanation: "In counter-flow, the hottest heating stream meets the hottest exiting cold stream, distributing temperature driving force more uniformly along the tubes. This yields a strictly larger LMTD (ΔTlm) and thus smaller required area A = Q / (U·ΔTlm)."
    keyConcept: "Counter-Current Heat Exchangers & LMTD"
    examTip: "If ΔT1 = ΔT2 everywhere in counter-flow, LMTD equals ΔT directly without dividing zero by zero."
    testedIn:
      - FPSC
      - NTS
  - id: 4
    question: "What does the 'Prandtl number' (Pr = ν / α = Cp·μ / k) physically compare in convective heat transfer?"
    options:
      - "Inertial force to gravitational force"
      - "Radiation emission to blackbody limit"
      - "Mass diffusivity to momentum diffusivity"
      - "Momentum diffusivity (velocity boundary layer thickness) to thermal diffusivity (thermal boundary layer thickness)"
    answer: 3
    explanation: "Prandtl number is purely a fluid property linking viscosity and thermal conductivity. Liquid metals (Pr << 1) grow thick thermal boundary layers rapidly; gases sit near Pr ≈ 0.7; viscous lubricating oils (Pr >> 1) develop thin thermal layers inside thick velocity layers."
    keyConcept: "Prandtl, Schmidt, and Lewis Numbers"
    examTip: "Analogies: Pr = momentum/heat (ν/α); Sc = momentum/mass (ν/DAB); Le = heat/mass (α/DAB = Sc/Pr)."
    testedIn:
      - PPSC
      - KPPSC
  - id: 5
    question: "According to the Stefan–Boltzmann law for thermal radiation, doubling the absolute surface temperature (in Kelvin) of a blackbody multiplies its total emissive power by:"
    options:
      - "2"
      - "4 (2²)"
      - "16 (2⁴)"
      - "8 (2³)"
    answer: 2
    explanation: "Blackbody total emissive power follows Eb = σ·T⁴, where σ = 5.67 × 10⁻⁸ W/(m²·K⁴) and T is absolute temperature in Kelvin. Doubling T scales emissive power by 2⁴ = 16 times, making radiation dominant in high-temperature furnaces."
    keyConcept: "Stefan-Boltzmann Fourth-Power Law"
    examTip: "Always convert °C to Kelvin (T + 273.15) before plugging temperatures into radiation equations!"
    testedIn:
      - FPSC
      - NTS
  - id: 6
    question: "What happens to the 'overall heat-transfer coefficient' (U) over time in an industrial heat exchanger, and how is this accounted for during design?"
    options:
      - "Only radiative exchangers suffer fouling"
      - "U rises steadily due to smooth scaling"
      - "Fouling eliminates all thermal resistance"
      - "Deposits and scale add fouling resistance (Rf), lowering U; designers oversize area using empirical fouling factors"
    answer: 3
    explanation: "Mineral scales, corrosion products, biofilms, and coke coat heat-transfer walls with low-conductivity layers, raising total resistance: 1/U = 1/hi + Rfi + (dx/k) + Rfo + 1/ho. TEMA fouling factors build margin to extend operating cycles between cleanings."
    keyConcept: "Fouling Factors in Heat Exchangers"
    examTip: "Assign the dirtier, more corrosive, or higher-pressure fluid inside the tube side because tubes are easier to clean mechanically."
    testedIn:
      - PPSC
      - KPPSC
  - id: 7
    question: "In the McCabe–Thiele graphical method for binary distillation, what does the 'q-line' represent?"
    options:
      - "Maximum steam pressure inside the reboiler"
      - "Diameter of the sieve tray downcomers"
      - "The thermal condition (liquid/vapor quality) of the feed stream, intersecting the rectifying and stripping operating lines"
      - "Cooling water flow rate to the condenser"
    answer: 2
    explanation: "Feed quality factor q equals the moles of liquid entering the stripping section per mole of feed fed. The q-line slope is q/(q − 1): vertical for saturated liquid (q = 1), horizontal for saturated vapor (q = 0), and intermediate for two-phase feeds."
    keyConcept: "McCabe-Thiele q-Line Interpretation"
    examTip: "Remember: q = 1 (saturated liquid, vertical line); q = 0 (saturated vapor, horizontal line); q > 1 (subcooled liquid, slopes right)."
    testedIn:
      - FPSC
      - PPSC
  - id: 8
    question: "In a distillation column operated at 'total reflux' (zero distillate withdrawn, all vapor condensed and returned), how does the required number of equilibrium stages behave?"
    options:
      - "Approaches infinity"
      - "Equals exactly zero"
      - "Reaches its absolute MINIMUM theoretical stage count (Nmin, estimated by Fenske's equation)"
      - "Doubles compared with minimum reflux"
    answer: 2
    explanation: "At total reflux (R = ∞), operating lines collapse onto the 45° diagonal (y = x), maximizing driving distance between operating and equilibrium curves. This gives the fewest theoretical trays possible (Nmin via Fenske equation), whereas operating at Rmin demands infinite trays."
    keyConcept: "Reflux Ratio Limits (Rmin vs. Total Reflux)"
    examTip: "Optimal economic reflux ratio typically sits at 1.2 to 1.5 times Rmin, balancing capital tray cost against reboiler/condenser steam cost."
    testedIn:
      - FPSC
      - KPPSC
  - id: 9
    question: "What causes 'flooding' inside a tray or packed distillation/absorption column?"
    options:
      - "Insufficient steam supplied to the reboiler"
      - "Complete condensation of vapor inside the sump"
      - "Cooling water temperature dropping below 20 °C"
      - "Excessively high upward vapor velocity preventing liquid from flowing downward, causing liquid entrainment and sharp pressure-drop spike"
    answer: 3
    explanation: "As upward gas velocity climbs, interfacial drag impedes liquid descent down packing or tray downcomers. Beyond the flooding point, liquid accumulates, pressure drop shoots sharply upward, and separation efficiency collapses. Conversely, too low a vapor velocity causes tray 'weeping'."
    keyConcept: "Column Flooding vs. Weeping"
    examTip: "Columns are typically designed to run near 70–85% of flooding velocity for safe, flexible turndown margin."
    testedIn:
      - FPSC
      - PPSC
  - id: 10
    question: "When separating a close-boiling or minimum-boiling azeotropic mixture (like 95.6 wt% ethanol–water) where relative volatility α ≈ 1, which technique overcomes the azeotropic barrier?"
    options:
      - "Increasing column tray count to 500 in plain distillation"
      - "Azeotropic distillation (adding an entrainer), extractive distillation, or pressure-swing distillation"
      - "Running the column at total reflux forever"
      - "Lowering reboiler pressure to near zero without entrainer"
    answer: 1
    explanation: "At an azeotrope, vapor and liquid compositions are identical (y = x, α = 1), halting ordinary fractional distillation regardless of tray count. Adding a third solvent/entrainer (e.g., benzene/cyclohexane or ethylene glycol) shifts relative volatility, or pressure swing relocates the azeotropic point."
    keyConcept: "Breaking Azeotropes in Distillation"
    examTip: "Molecular sieves (adsorption) are also widely used today for dehydrating fuel-grade ethanol past the azeotrope."
    testedIn:
      - PPSC
      - KPPSC
  - id: 11
    question: "According to Fick's first law of binary molecular diffusion, the molar diffusive flux JA relative to molar average velocity is proportional to:"
    options:
      - "The negative concentration gradient (−DAB · dCA / dz)"
      - "Fluid dynamic viscosity"
      - "Total absolute pressure divided by area"
      - "Temperature squared"
    answer: 0
    explanation: "Fick's law mirrors Fourier's heat-conduction law: JA = −DAB·(dCA/dz), stating that species migrate naturally from higher toward lower concentration (minus sign). Binary diffusivity DAB in gases scales roughly as T^(3/2) / P."
    keyConcept: "Fick's Law of Diffusion"
    examTip: "In liquids, DAB is roughly 10,000 times smaller than in gases (10⁻⁹ vs. 10⁻⁵ m²/s) and follows Stokes–Einstein (∝ T/μ)."
    testedIn:
      - FPSC
      - NTS
  - id: 12
    question: "In the two-film theory of gas–liquid mass transfer (Whitman's model), where does the controlling mass-transfer resistance lie when absorbing a SPARINGLY soluble gas (like O2 into water)?"
    options:
      - "Entirely in the bulk vapor stream"
      - "Entirely in the gas-side boundary film"
      - "Equally zero in both phases"
      - "Predominantly in the liquid-side boundary film"
    answer: 3
    explanation: "Overall liquid-side resistance equals 1/KL = 1/kL + 1/(H·kG). Sparingly soluble gases exhibit a steep Henry's law constant H (low solubility), making gas-side term negligible so liquid-film diffusion governs absorption speed. Very soluble gases (NH3, HCl) are gas-film controlled."
    keyConcept: "Two-Film Theory Controlling Resistance"
    examTip: "Sparingly soluble (O2, CO2 in water) = liquid-film controlled; Highly soluble (NH3, SO2, HCl) = gas-film controlled."
    testedIn:
      - FPSC
      - KPPSC
  - id: 13
    question: "What does 'relative volatility' (αAB) measure in vapor–liquid equilibrium separation?"
    options:
      - "Ratio of liquid densities ρA / ρB"
      - "Ratio of equilibrium vapor-to-liquid mole fraction ratios: αAB = (yA/xA) / (yB/xB)"
      - "Column diameter divided by tray spacing"
      - "Heat of vaporization divided by latent heat of fusion"
    answer: 1
    explanation: "For an ideal system obeying Raoult's law, αAB reduces simply to the ratio of pure-component vapor pressures (Psat_A / Psat_B). Larger αAB means easier distillation with fewer trays; at αAB = 1, distillation cannot separate the components."
    keyConcept: "Relative Volatility in Distillation"
    examTip: "Equilibrium curve equation: y = αx / (1 + (α − 1)x)."
    testedIn:
      - PPSC
      - NTS
  - id: 14
    question: "What happens during the 'constant-rate period' of convective solids drying?"
    options:
      - "Moisture content stops changing entirely"
      - "Surface stays wet with free unbound moisture; evaporation rate stays steady at the wet-bulb temperature"
      - "Solid temperature jumps rapidly up to the dry-bulb air temperature"
      - "Internal moisture diffusion through deep dry pores slows drying sharply"
    answer: 1
    explanation: "While capillary forces replenish the solid surface continuously, evaporation behaves just like a free water pool cooled by latent heat to the air's wet-bulb temperature. Once surface dry spots appear (critical moisture content), the falling-rate period begins."
    keyConcept: "Constant-Rate vs. Falling-Rate Drying"
    examTip: "Bound moisture exerts vapor pressure lower than pure water; equilibrium moisture content (EMC) marks the drying limit at given humidity."
    testedIn:
      - FPSC
      - PPSC
  - id: 15
    question: "For an unsaturated air–water vapor mixture, how are the dry-bulb temperature (Tdb), wet-bulb temperature (Twb), and dew-point temperature (Tdp) ordered?"
    options:
      - "Tdb > Twb > Tdp"
      - "Tdp > Twb > Tdb"
      - "Twb > Tdb > Tdp"
      - "All three are always identical"
    answer: 0
    explanation: "Evaporative cooling lowers a wetted thermometer bulb below dry-bulb temperature until latent loss balances sensible heat gain. Dew point is lower still (temperature requiring full condensation saturation). Only at 100% relative humidity do all three converge (Tdb = Twb = Tdp)."
    keyConcept: "Psychrometric Chart Temperatures"
    examTip: "For air–water systems, Lewis number Le ≈ 1, so adiabatic saturation temperature nearly equals wet-bulb temperature."
    testedIn:
      - PPSC
      - NTS
  - id: 16
    question: "In 'liquid–liquid extraction', what does the 'selectivity' (β) of an extracting solvent relative to a feed solute and carrier solvent represent?"
    options:
      - "Boiling point difference divided by viscosity"
      - "Total mixer power per cubic meter"
      - "Ratio of equilibrium distribution coefficients of solute to carrier (analogous to relative volatility in distillation)"
      - "Solvent price per kilogram"
    answer: 2
    explanation: "A useful extraction solvent dissolves solute strongly while rejecting the original carrier liquid, keeping β > 1 (ideally >> 1). Just as α = 1 blocks distillation, β = 1 prevents any separation on a ternary tie-line diagram."
    keyConcept: "Liquid-Liquid Extraction Selectivity"
    examTip: "Extract phase = solvent-rich stream holding solute; Raffinate phase = residual feed-carrier stream depleted of solute."
    testedIn:
      - FPSC
      - KPPSC
  - id: 17
    question: "What is the 'HTU × NTU' design equation used to size packed gas-absorption or stripping columns?"
    options:
      - "Column diameter D = HTU / NTU"
      - "Flooding velocity = HTU × NTU"
      - "Pressure drop ΔP = HTU + NTU"
      - "Packed bed height Z = HTU × NTU (Height of a Transfer Unit × Number of Transfer Units)"
    answer: 3
    explanation: "Replacing discrete equilibrium trays with continuous differential mass transfer expresses height Z = HOG × NOG. NOG measures separation difficulty (driving-force integral), while HOG reflects packing efficiency, gas/liquid flow rates, and interfacial area."
    keyConcept: "Packed Tower Sizing (HTU and NTU)"
    examTip: "Higher-efficiency structured packings shrink HTU dramatically, allowing shorter towers for the same NTU duty."
    testedIn:
      - FPSC
      - KPPSC
  - id: 18
    question: "In constant-pressure cake filtration of a slurry through a filter press, how does the instantaneous filtration rate (dV/dt) change as filter cake thickness builds up?"
    options:
      - "Stays perfectly constant forever"
      - "Increases exponentially with time"
      - "Decreases continuously because hydraulic resistance rises linearly with accumulated cake volume"
      - "Oscillates sinusoidally"
    answer: 2
    explanation: "Darcy's filtration equation states dV/dt = A²·ΔP / (μ·(α·c·V + Rm·A)). As filtered volume V grows, deposited cake resistance α·c·V climbs steadily while ΔP stays fixed, yielding a straight line on a (t/V) versus V plot."
    keyConcept: "Constant-Pressure Cake Filtration"
    examTip: "Filter aids (like diatomaceous earth) increase cake porosity and sharply cut specific cake resistance α for slimy/gelatinous slurries."
    testedIn:
      - PPSC
      - KPPSC
  - id: 19
    question: "What is the primary mechanical advantage of a 'multi-effect evaporator' over a single-effect evaporator?"
    options:
      - "It eliminates scaling on heat-transfer tubes"
      - "Vapor generated in one effect serves as the heating steam for the next lower-pressure effect, multiplying steam economy"
      - "It lowers boiling point to freezing"
      - "It needs no vacuum pump at all"
    answer: 1
    explanation: "Steam economy measures kg water evaporated per kg fresh steam supplied (~0.8 in a single effect). Cascading N effects at progressively lower pressures reuses latent heat repeatedly, lifting steam economy roughly to 0.8·N (at the expense of higher capital cost)."
    keyConcept: "Multiple-Effect Evaporator Steam Economy"
    examTip: "Forward feed needs no inter-effect pumps; backward feed handles viscous hot concentrated liquor more efficiently."
    testedIn:
      - FPSC
      - NTS
  - id: 20
    question: "What happens at the 'minimum fluidization velocity' (Umf) inside a fluidized bed of solid catalyst particles?"
    options:
      - "All particles blow completely out of the cyclone top"
      - "Upward fluid drag force exactly balances the buoyant weight of the solid particles, suspending the bed like a boiling liquid"
      - "Pressure drop drops abruptly to zero"
      - "Particles fuse into a solid concrete slab"
    answer: 1
    explanation: "At Umf, frictional drag across the bed equals effective bed weight per unit area (ΔP = (1 − εmf)(ρp − ρf)g·L). Beyond Umf, bed voidage expands and pressure drop stays nearly flat while gas–solid mixing and heat transfer become exceptionally uniform."
    keyConcept: "Fluidization Mechanics (Umf)"
    examTip: "Use Ergun's equation to compute pressure drop across packed beds before fluidization begins."
    testedIn:
      - FPSC
      - PPSC
  - id: 21
    question: "According to the 'Ergun equation' for pressure drop through a packed bed of spherical particles, what two energy-loss mechanisms are summed?"
    options:
      - "Viscous/laminar friction (Blake–Kozeny, ∝ v) plus inertial/turbulent losses (Burke–Plummer, ∝ v²)"
      - "Electrostatic discharge plus acoustic loss"
      - "Radiative loss plus magnetic hysteresis"
      - "Evaporative cooling plus condensation"
    answer: 0
    explanation: "Ergun combines the low-Reynolds Blake–Kozeny linear-velocity term (150·μ(1−ε)²v / (ε³dp²)) with the high-Reynolds Burke–Plummer quadratic-velocity term (1.75·ρ(1−ε)v² / (ε³dp)), accurately spanning laminar, transitional, and turbulent packed-bed flow."
    keyConcept: "Ergun Packed-Bed Pressure Drop"
    examTip: "Pressure drop varies dramatically with void fraction ε via the cubic ε³ denominator—slight compaction spikes ΔP sharply!"
    testedIn:
      - PPSC
      - KPPSC
  - id: 22
    question: "Which size-reduction law states that the mechanical energy required to crush a solid is proportional to the NEW surface area created?"
    options:
      - "Rittinger's law"
      - "Bond's third law"
      - "Stokes' settling law"
      - "Kick's law"
    answer: 0
    explanation: "Classical comminution laws cover distinct particle-size regimes: Kick's law (energy ∝ volume reduction ratio, coarse crushing), Bond's law (energy ∝ 1/sqrt(Dp) − 1/sqrt(Df), intermediate grinding), and Rittinger's law (energy ∝ new surface area 1/Dp − 1/Df, fine grinding)."
    keyConcept: "Comminution Laws (Kick, Bond, Rittinger)"
    examTip: "Order coarse → fine: Kick → Bond (work index Wi) → Rittinger."
    testedIn:
      - FPSC
      - NTS
  - id: 23
    question: "In gas-solid separation, how does a 'cyclone separator' capture micron-sized dust particles from an exhaust gas stream?"
    options:
      - "By charging particles with 50 kV DC plates"
      - "By spinning gas in a helical vortex so centrifugal force flings denser particles outward to collide with the wall and slide into the hopper"
      - "By chemical neutralization with caustic soda"
      - "By passing gas through ultra-fine HEPA paper"
    answer: 1
    explanation: "Cyclones contain zero moving parts, handle high temperatures/pressures reliably, and remove particles roughly > 5–10 μm via strong radial centrifugal acceleration. Finer sub-micron fumes require baghouse filters or electrostatic precipitators (ESPs)."
    keyConcept: "Cyclone Separators and Gas Cleaning"
    examTip: "Smaller cyclone diameter boosts centrifugal force and lowers cut size d50, though pressure drop increases."
    testedIn:
      - PPSC
      - NTS
  - id: 24
    question: "In liquid-side heat transfer, what is the purpose of 'Kern's rule' or baffles installed perpendicular to tubes inside a shell-and-tube exchanger?"
    options:
      - "To keep the tube side completely unpressurized"
      - "To lower shell-side heat-transfer coefficient"
      - "To prevent tube-side liquid from freezing"
      - "To support long tube bundles structurally and force shell-side fluid into turbulent cross-flow across tubes, boosting h_o"
    answer: 3
    explanation: "Without segmental baffles, shell-side fluid streams axially along low-resistance outer channels with weak heat transfer. Baffles force repeated zig-zag cross-flow across the tube bank while simultaneously preventing flow-induced tube vibration and sagging."
    keyConcept: "Shell-and-Tube Baffle Function"
    examTip: "Typical segmental baffle cut is 20–25% of shell inner diameter, balancing cross-flow velocity against allowable shell-side ΔP."
    testedIn:
      - FPSC
      - PPSC
  - id: 25
    question: "What does the 'Reynolds analogy' (or Chilton–Colburn j-factor analogy: jH = jD = f/2) allow chemical engineers to estimate?"
    options:
      - "Standard entropy of combustion from molecular weight"
      - "Catalyst pore volume from particle density"
      - "Convective heat-transfer and mass-transfer coefficients directly from fluid friction-factor (pressure-drop) measurements"
      - "Equilibrium vapor pressure from critical temperature"
    answer: 2
    explanation: "Because momentum, heat, and mass share identical turbulent eddy transport mechanisms across boundary layers, Chilton–Colburn extends Reynolds analogy to fluids with Pr ≠ 1 and Sc ≠ 1 via jH = St·Pr^(2/3) = jD = StM·Sc^(2/3) = f/2."
    keyConcept: "Chilton-Colburn Heat/Mass/Momentum Analogy"
    examTip: "The analogy holds cleanly for skin friction (flat plates, smooth pipes), not for form drag around blunt cylinders."
    testedIn:
      - FPSC
      - KPPSC
---
