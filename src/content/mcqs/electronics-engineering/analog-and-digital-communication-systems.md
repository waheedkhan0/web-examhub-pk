---
title: "Analog & Digital Communication Systems — 25 MCQs with Explanations"
description: "25 exam-level electronics engineering MCQs covering AM/SSB/FM modulation, Carson's rule, Shannon–Hartley capacity, PCM quantization, BPSK/QPSK/QAM, matched filters, waveguides, and antennas."
subject: electronics-engineering
subjectName: "Electronics Engineering"
topic: analog-and-digital-communication-systems
topicName: "Analog & Digital Communication Systems"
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
    question: "In standard Amplitude Modulation (AM) with modulation index m = 1 (100% modulation), what percentage of the total transmitted power lies in the carrier alone?"
    options:
      - "66.7%"
      - "50%"
      - "100%"
      - "33.3%"
    answer: 0
    explanation: "Total AM power obeys Pt = Pc · (1 + m²/2). At m = 1, Pt = 1.5·Pc, so the carrier consumes Pc / (1.5·Pc) = 2/3 ≈ 66.7% of total power while each sideband carries only 16.7%—highlighting AM's low power efficiency."
    keyConcept: "AM Power Distribution"
    examTip: "At 100% AM modulation, sidebands carry just 33.3% combined; SSB-SC puts 100% of power into intelligence."
    testedIn:
      - FPSC
      - PPSC
  - id: 2
    question: "What are the primary advantages of Single-Sideband Suppressed-Carrier (SSB-SC) modulation over conventional double-sideband AM?"
    options:
      - "Doubles bandwidth and triples carrier power"
      - "Requires only an envelope detector at the receiver"
      - "Cuts required transmission bandwidth in half (to fm) and saves up to 83.3% of transmitter power at m = 1"
      - "Eliminates all noise permanently"
    answer: 2
    explanation: "Because both AM sidebands carry mirror-image message information and the carrier holds no intelligence, suppressing the carrier and one sideband reduces bandwidth from 2fm to fm and focuses 100% of RF power into message content—widely used in HF aviation and marine voice links."
    keyConcept: "SSB-SC vs. DSB-AM Efficiency"
    examTip: "Trade-off: SSB requires a complex coherent receiver with a precise local carrier oscillator."
    testedIn:
      - FPSC
      - KPPSC
  - id: 3
    question: "According to Carson's rule, what is the approximate transmission bandwidth required for a wideband FM signal with peak frequency deviation Δf = 75 kHz and maximum message frequency fm = 15 kHz?"
    options:
      - "150 kHz"
      - "75 kHz"
      - "90 kHz"
      - "180 kHz"
    answer: 3
    explanation: "Carson's empirical rule captures ~98% of FM signal power within bandwidth BT ≈ 2(Δf + fm). Substituting Δf = 75 kHz and fm = 15 kHz gives BT = 2(75 + 15) = 180 kHz (standard commercial FM broadcast channel allocation)."
    keyConcept: "Carson's Rule for FM Bandwidth"
    examTip: "FM modulation index β = Δf / fm. For commercial FM above, β = 75 / 15 = 5."
    testedIn:
      - FPSC
      - NTS
  - id: 4
    question: "What is the purpose of applying 'pre-emphasis' at an FM transmitter and matching 'de-emphasis' at the FM receiver?"
    options:
      - "To convert stereo FM directly into AM"
      - "To boost high-frequency audio before transmission and attenuate it afterward, suppressing triangular FM noise at high baseband frequencies"
      - "To replace the intermediate-frequency (IF) amplifier"
      - "To double the RF carrier frequency"
    answer: 1
    explanation: "FM demodulator noise power spectral density rises parabolically (∝ f²), disproportionately corrupting weak high-frequency audio treble. Boosting treble in pre-emphasis before transmission and restoring flat audio response via de-emphasis in the receiver slashes high-frequency noise drastically."
    keyConcept: "FM Pre-Emphasis and De-Emphasis"
    examTip: "Typical time constant τ = 75 μs (North America/Pakistan broadcast variants) or 50 μs (Europe)."
    testedIn:
      - PPSC
      - KPPSC
  - id: 5
    question: "According to the Shannon–Hartley channel capacity theorem, what is the maximum error-free data rate C for an AWGN channel of bandwidth B and signal-to-noise ratio SNR?"
    options:
      - "C = B² / (1 + SNR)"
      - "C = B × SNR"
      - "C = B × log2(1 + SNR)"
      - "C = 2B × log10(SNR)"
    answer: 2
    explanation: "Shannon's capacity limit sets an absolute theoretical ceiling on reliable communication bits per second: C = B·log2(1 + S/N). Notice bandwidth scales capacity linearly whereas increasing power (SNR) yields only logarithmic diminishing returns."
    keyConcept: "Shannon-Hartley Capacity Theorem"
    examTip: "Always convert SNR from decibels to linear ratio first: SNR_linear = 10^(SNR_dB / 10)."
    testedIn:
      - FPSC
      - PPSC
  - id: 6
    question: "For a 3 kHz telephone voice channel with a signal-to-noise ratio of 30 dB (SNR = 1000), roughly what is its Shannon capacity?"
    options:
      - "Approximately 30 kbps"
      - "90 kbps"
      - "3 kbps"
      - "9 kbps"
    answer: 0
    explanation: "Applying C = B·log2(1 + SNR) with B = 3000 Hz and SNR = 10^(30/10) = 1000 yields C = 3000 × log2(1001) ≈ 3000 × 9.97 ≈ 29.9 kbps (just under 30 kbps)."
    keyConcept: "Shannon Capacity Numerical Application"
    examTip: "Handy approximation: log2(1000) ≈ 10 because 2^10 = 1024."
    testedIn:
      - FPSC
      - KPPSC
  - id: 7
    question: "What causes 'aliasing' when converting an analog signal into digital samples?"
    options:
      - "Passing the signal through an anti-aliasing low-pass filter"
      - "Transmitting bits using fiber-optic cable"
      - "Using too many quantization bits per sample"
      - "Sampling below the Nyquist rate (fs < 2·fmax), causing high-frequency spectral replicas to fold back and overlap baseband frequencies"
    answer: 3
    explanation: "Sampling replicates the original spectrum every fs Hz. If fs < 2·fmax, adjacent replicas overlap irreversibly, disguising high frequencies as false low-frequency tones (aliasing). An analog anti-aliasing low-pass filter must precede sampling to band-limit the input."
    keyConcept: "Aliasing and Anti-Aliasing Filter"
    examTip: "Standard PSTN voice limits bandwidth to ~3.4 kHz and samples at 8 kHz (above 2 × 3.4 = 6.8 kHz)."
    testedIn:
      - FPSC
      - NTS
  - id: 8
    question: "In Pulse Code Modulation (PCM), if a voice signal is sampled at 8 kHz and quantized with 8 bits per sample, what is the resulting bit rate?"
    options:
      - "16 kbps"
      - "128 kbps"
      - "64 kbps"
      - "8 kbps"
    answer: 2
    explanation: "PCM bit rate equals sampling frequency multiplied by bits per sample: Rb = fs × n = 8,000 samples/s × 8 bits/sample = 64,000 bps (64 kbps)—the foundational DS0 voice channel standard in digital telephony."
    keyConcept: "PCM Bit Rate Calculation"
    examTip: "European E1 trunk multiplexes 32 time slots of 64 kbps = 2.048 Mbps total."
    testedIn:
      - PPSC
      - NTS
  - id: 9
    question: "Why is 'companding' (μ-law or A-law nonlinear compression/expansion) applied in digital telephone PCM systems?"
    options:
      - "To double the required voice bandwidth"
      - "To improve signal-to-quantization-noise ratio (SQNR) for weak low-amplitude signals using fewer bits"
      - "To remove all silence gaps between words"
      - "To convert digital bits directly into RF carriers"
    answer: 1
    explanation: "Uniform quantization yields constant noise step size, starving quiet speech passages of SNR. Companding assigns finer quantization levels near zero amplitude and coarser levels at peaks, giving near-constant SQNR across a wide dynamic range using only 8 bits."
    keyConcept: "PCM Companding (μ-law and A-law)"
    examTip: "North America & Japan use μ-law; Europe, Pakistan, and ITU E1 systems use A-law companding."
    testedIn:
      - FPSC
      - KPPSC
  - id: 10
    question: "In 'delta modulation' (DM), what distortion occurs when the input analog signal rises faster than the staircase approximation's maximum step rate?"
    options:
      - "Thermal shot noise"
      - "Intermodulation distortion"
      - "Slope overload distortion"
      - "Granular noise"
    answer: 2
    explanation: "Delta modulation outputs 1 bit per sample indicating a fixed ±Δ vertical step. If input slope |dm/dt| exceeds Δ·fs, the staircase falls behind the true waveform (slope overload). Conversely, too large a Δ causes granular hunting noise on flat segments."
    keyConcept: "Delta Modulation Distortion"
    examTip: "Avoid slope overload by ensuring step slope Δ × fs ≥ max |dm/dt|."
    testedIn:
      - PPSC
      - KPPSC
  - id: 11
    question: "How many bits per symbol are transmitted by 16-QAM (16-state Quadrature Amplitude Modulation)?"
    options:
      - "8 bits per symbol"
      - "16 bits per symbol"
      - "2 bits per symbol"
      - "4 bits per symbol"
    answer: 3
    explanation: "An M-ary constellation encodes k = log2(M) bits per symbol. For 16-QAM (16 unique amplitude/phase points), k = log2(16) = 4 bits/symbol, quadrupling spectral efficiency relative to BPSK at the cost of tighter SNR requirements."
    keyConcept: "M-ary Digital Modulation Efficiency"
    examTip: "BPSK = 1 bit/sym; QPSK = 2; 8-PSK = 3; 16-QAM = 4; 64-QAM = 6; 256-QAM = 8."
    testedIn:
      - FPSC
      - PPSC
  - id: 12
    question: "What is the primary purpose of using a 'matched filter' at the receiver front-end of a digital communication link?"
    options:
      - "To maximize carrier frequency offset"
      - "To suppress antenna VSWR reflections"
      - "To maximize the output signal-to-noise ratio (SNR) at the sampling instant in additive white Gaussian noise (AWGN)"
      - "To compress video frames using MPEG"
    answer: 2
    explanation: "A filter whose impulse response mirrors a time-reversed version of the expected pulse shape h(t) = s(T − t) maximizes peak signal power relative to white noise variance precisely at symbol sampling instant t = T, minimizing bit error probability."
    keyConcept: "Matched Filter Principle"
    examTip: "Mathematically, a matched filter performs the exact same detection as a correlator receiver at t = T."
    testedIn:
      - FPSC
      - KPPSC
  - id: 13
    question: "What causes 'Intersymbol Interference' (ISI) in band-limited baseband digital transmission, and which pulse shape minimizes it?"
    options:
      - "Low antenna height; fixed by dipole tilting"
      - "Excessive laser power; fixed by doubling fiber loss"
      - "Overlapping pulse tails spreading across adjacent symbol instants; minimized by Nyquist / raised-cosine pulse shaping"
      - "DC battery ripple; fixed by half-wave diodes"
    answer: 2
    explanation: "Sharp bandwidth limits smear rectangular pulses out in time so one bit's tail contaminates neighboring sampling instants (ISI). Shaping spectra with a raised-cosine filter forces pulse tails through exact zero crossings at every adjacent symbol instant."
    keyConcept: "ISI and Nyquist Pulse Shaping"
    examTip: "Eye diagram vertical opening shows noise margin; horizontal opening shows timing-jitter tolerance; closing indicates ISI."
    testedIn:
      - PPSC
      - KPPSC
  - id: 14
    question: "In the superheterodyne receiver architecture, what is the 'image frequency' (f_im) when high-side local oscillator injection (f_LO = f_RF + f_IF) is used?"
    options:
      - "f_RF / 2"
      - "f_RF + 2·f_IF"
      - "f_RF − f_IF"
      - "f_RF + f_IF"
    answer: 1
    explanation: "Any station positioned f_IF above the local oscillator mixes down to the exact same IF difference: f_im − f_LO = f_IF, so f_im = f_LO + f_IF = f_RF + 2·f_IF. A selective front-end RF preselector filter must reject this image before mixing."
    keyConcept: "Image Frequency Rejection"
    examTip: "Standard AM broadcast IF = 455 kHz, so image sits 910 kHz above the tuned station; FM IF = 10.7 MHz."
    testedIn:
      - FPSC
      - NTS
  - id: 15
    question: "What physical quantity equals the 'characteristic impedance' (Z0) of a lossless transmission line with inductance L and capacitance C per unit length?"
    options:
      - "sqrt(L / C)"
      - "1 / (2π·sqrt(LC))"
      - "L / C"
      - "sqrt(L × C)"
    answer: 0
    explanation: "For a uniform lossless line (R = G = 0), voltage-to-current wave ratio equals Z0 = sqrt(L/C) purely real and independent of frequency. Terminating the line in ZL = Z0 yields zero reflections and VSWR = 1."
    keyConcept: "Transmission Line Characteristic Impedance"
    examTip: "Common standards: coaxial TV/RF = 75 Ω or 50 Ω; twisted pair = 100–120 Ω."
    testedIn:
      - FPSC
      - PPSC
  - id: 16
    question: "If a 50 Ω lossless transmission line is terminated with a purely resistive load of 150 Ω, what is the Voltage Standing Wave Ratio (VSWR)?"
    options:
      - "0.5"
      - "3.0"
      - "1.5"
      - "2.0"
    answer: 1
    explanation: "Reflection coefficient Γ = (ZL − Z0) / (ZL + Z0) = (150 − 50) / (150 + 50) = 0.5. Thus VSWR = (1 + |Γ|) / (1 − |Γ|) = 1.5 / 0.5 = 3.0 (matching ZL / Z0 = 3 directly)."
    keyConcept: "VSWR and Reflection Coefficient"
    examTip: "Perfect match: Γ = 0, VSWR = 1. Open or short circuit: |Γ| = 1, VSWR = ∞."
    testedIn:
      - FPSC
      - KPPSC
  - id: 17
    question: "What is the 'dominant mode' of electromagnetic wave propagation inside a standard rectangular hollow metal waveguide (where broad wall a > height b)?"
    options:
      - "TE10 mode"
      - "TEM mode"
      - "TM11 mode"
      - "TE01 mode"
    answer: 0
    explanation: "Hollow single-conductor waveguides cannot support TEM waves because there is no inner return conductor. The lowest cutoff frequency occurs for TE10 (fc = c / 2a), making TE10 the dominant single-mode operating regime."
    keyConcept: "Rectangular Waveguide Dominant Mode"
    examTip: "Remember: TEM requires ≥2 isolated conductors (coax, parallel wire, microstrip); waveguides never carry TEM."
    testedIn:
      - PPSC
      - KPPSC
  - id: 18
    question: "What is the radiation resistance of a standard ideal half-wave dipole antenna located in free space?"
    options:
      - "377 Ω"
      - "300 Ω"
      - "Approximately 73 Ω"
      - "50 Ω"
    answer: 2
    explanation: "Integrating radiated Poynting flux around a resonant λ/2 center-fed dipole yields a radiation resistance of approximately 73.1 Ω (near 73 + j42.5 Ω for exact half-wave, trimmed ~5% shorter for pure resonance). A folded dipole quadruples this to ~292–300 Ω."
    keyConcept: "Half-Wave Dipole Radiation Resistance"
    examTip: "Quarter-wave vertical monopole over perfect ground = half of dipole ≈ 36.5 Ω. Free-space intrinsic impedance η0 = 377 Ω."
    testedIn:
      - FPSC
      - NTS
  - id: 19
    question: "Which physical mechanism keeps laser light guided inside the core of a step-index optical fiber?"
    options:
      - "Total internal reflection (requiring core refractive index n1 strictly greater than cladding index n2)"
      - "Ionospheric skywave refraction"
      - "Electrostatic attraction of photons"
      - "Metallic skin-effect conduction"
    answer: 0
    explanation: "When light inside a higher-index core (n1) strikes the lower-index cladding boundary (n2 < n1) shallower than the critical angle, 100% of optical power reflects back internally with minimal loss. Numerical aperture quantifies acceptance angle: NA = sqrt(n1² − n2²)."
    keyConcept: "Optical Fiber Total Internal Reflection"
    examTip: "Single-mode fiber eliminates modal dispersion by using a tiny core (~8–10 μm), enabling long-haul Tbps links."
    testedIn:
      - FPSC
      - PPSC
  - id: 20
    question: "According to the Friis free-space transmission equation, if the distance d between two radio antennas doubles, the received signal power:"
    options:
      - "Remains unchanged"
      - "Halves (−3 dB)"
      - "Drops to one-eighth (−9 dB)"
      - "Drops to one-fourth (−6 dB)"
    answer: 3
    explanation: "Received power follows Pr = Pt·Gt·Gr·(λ / 4πd)². Because power scales inversely with distance squared (1/d²), doubling separation reduces received power by a factor of 2² = 4, equivalent to a 6 dB additional free-space path loss."
    keyConcept: "Friis Free-Space Path Loss"
    examTip: "Doubling carrier frequency also cuts λ in half, adding another 6 dB of free-space path loss."
    testedIn:
      - PPSC
      - KPPSC
  - id: 21
    question: "What is the key advantage of 'OFDM' (Orthogonal Frequency-Division Multiplexing) used in Wi-Fi, 4G LTE, and 5G networks?"
    options:
      - "It splits a wideband stream across many tightly packed orthogonal narrowband subcarriers, resisting multipath fading and ISI"
      - "It doubles the speed of light in vacuum"
      - "It uses only one analog AM carrier"
      - "It needs no antennas whatsoever"
    answer: 0
    explanation: "By overlapping sinc-shaped subcarriers placed at exact orthogonal spacing Δf = 1/Tsym, OFDM achieves high spectral efficiency without guard bands. Long symbol durations plus a cyclic prefix neutralize severe frequency-selective multipath fading cleanly with simple one-tap equalization."
    keyConcept: "OFDM Spectral Efficiency & Multipath Immunity"
    examTip: "Major drawback of OFDM: high Peak-to-Average Power Ratio (PAPR), forcing power amplifiers to back off."
    testedIn:
      - FPSC
      - KPPSC
  - id: 22
    question: "Which error-control technique detects multi-bit burst errors reliably in Ethernet frames and digital storage using polynomial modulo-2 division?"
    options:
      - "Simple single-bit even parity"
      - "CRC (Cyclic Redundancy Check)"
      - "Manchester line encoding"
      - "Hamming distance 1 repetition"
    answer: 1
    explanation: "CRC appends a short remainder computed by modulo-2 polynomial division of message bits by a standardized generator polynomial. Receivers divide the received frame; any non-zero remainder flags corruption with vastly higher burst-error detection probability than simple parity bits."
    keyConcept: "Cyclic Redundancy Check (CRC)"
    examTip: "CRC detects errors only (it requests retransmission); Hamming/Reed-Solomon/LDPC perform Forward Error Correction (FEC)."
    testedIn:
      - FPSC
      - NTS
  - id: 23
    question: "What is 'Manchester line encoding' valued for in baseband Ethernet (10BASE-T) links?"
    options:
      - "It uses zero bandwidth"
      - "It requires 4-level PAM signaling"
      - "It encrypts packets with AES-256 automatically"
      - "It guarantees a mid-bit voltage transition in every symbol period for self-clocking synchronization and zero DC component"
    answer: 3
    explanation: "Manchester coding represents logic 0 and 1 as opposite polarity transitions in the middle of every bit interval. This embeds clock timing directly into the data stream (preventing sync loss on long 0/1 runs) while balancing DC average to zero."
    keyConcept: "Baseband Line Coding (Manchester)"
    examTip: "Trade-off: Manchester requires double the transition rate (higher bandwidth) compared with NRZ coding."
    testedIn:
      - PPSC
      - NTS
  - id: 24
    question: "In satellite communications, why is the uplink frequency (Earth-to-satellite) always higher than the downlink frequency (satellite-to-Earth)?"
    options:
      - "Satellites cannot receive signals below 100 GHz"
      - "Higher frequencies suffer greater path loss and rain fade, which ground stations easily compensate for with high-power transmitters and large dishes"
      - "Higher frequencies ignore atmospheric oxygen completely"
      - "Downlink travels much shorter distance than uplink"
    answer: 1
    explanation: "Ground Earth stations enjoy abundant AC power and huge high-gain parabolic antennas to overcome larger free-space and atmospheric loss at higher uplink frequencies (e.g., 6 GHz up / 4 GHz down in C-band). Weight- and solar-limited satellites conserve power on the lower downlink."
    keyConcept: "Satellite Uplink vs. Downlink Frequencies"
    examTip: "Standard bands: C-band (6/4 GHz), Ku-band (14/12 GHz), Ka-band (30/20 GHz)—always higher number first for uplink."
    testedIn:
      - FPSC
      - PPSC
  - id: 25
    question: "Which layer of the atmospheric regions enables long-distance HF (3–30 MHz) radio skywave communication beyond the horizon?"
    options:
      - "Stratosphere"
      - "Troposphere"
      - "Mesopause ozone crust"
      - "Ionosphere (especially E and F layers)"
    answer: 3
    explanation: "Solar ultraviolet radiation ionizes free electrons across the upper ionosphere (roughly 60–400 km altitude). Free-electron plasma refracts HF radio waves below the critical frequency back toward Earth, permitting transcontinental multi-hop skip communication."
    keyConcept: "Skywave Propagation & Ionosphere"
    examTip: "VHF/UHF (>30 MHz) penetrates the ionosphere cleanly, so satellites and TV rely on line-of-sight propagation."
    testedIn:
      - FPSC
      - NTS
---
