---
title: Communication Systems, Modulation & Microprocessors — 15 MCQs with Explanations
description: 15 unique exam-level electronics engineering MCQs covering AM/FM modulation, SNR, optical fiber, antennas, microprocessors, interrupts, and memory architectures.
subject: electronics-engineering
subjectName: Electronics Engineering
topic: communication-and-microprocessors
topicName: Communication Systems & Microprocessors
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
    question: In standard Amplitude Modulation (AM), which frequency component carries the actual message intelligence (information)?
    options:
      - The unmodulated carrier alone
      - The DC power supply ripple
      - Ground plane noise
      - The upper and lower sidebands
    answer: 3
    explanation: In full-carrier AM, the carrier signal has constant amplitude and phase regardless of the message, so it conveys zero information. All modulating information resides symmetrically within the upper and lower sidebands around the carrier.
    keyConcept: AM Spectrum and Sidebands
    examTip: Double-sideband suppressed carrier (DSB-SC) and single-sideband (SSB) save transmitter power by removing the carrier.
    testedIn:
      - FPSC
      - KPPSC
  - id: 2
    question: Why does Frequency Modulation (FM) generally offer far better noise immunity than Amplitude Modulation (AM) in broadcast radio?
    options:
      - FM uses zero bandwidth regardless of message frequency
      - FM transmitters never need antennas
      - Most atmospheric and electrical interference corrupts signal amplitude, which FM limiters can strip off without losing frequency-encoded data
      - FM waves travel exclusively underground
    answer: 2
    explanation: Because FM encodes audio in instantaneous frequency deviations rather than amplitude swings, receivers clip amplitude noise spikes using a limiter circuit before demodulation, producing a cleaner signal-to-noise ratio.
    keyConcept: FM vs. AM Noise Performance
    examTip: FM trades wider transmission bandwidth for superior noise immunity and fidelity.
    testedIn:
      - FPSC
      - PPSC
  - id: 3
    question: Which physical principle keeps light trapped inside the glass core of an optical communication fiber?
    options:
      - Total internal reflection (TIR)
      - Magnetic induction
      - Photoelectric emission
      - Thermal conduction
    answer: 0
    explanation: An optical fiber core has a higher refractive index than its surrounding cladding. Light rays striking the core-cladding boundary at angles steeper than the critical angle undergo total internal reflection and propagate miles with minimal loss.
    keyConcept: Optical Fiber Guiding Principle
    examTip: Core refractive index (n1) MUST always be greater than cladding refractive index (n2) for TIR.
    testedIn:
      - FPSC
      - NTS
  - id: 4
    question: "According to the Shannon-Hartley theorem, the theoretical maximum error-free channel capacity C (in bits per second) is given by:"
    options:
      - C = B × (S/N)²
      - C = (S/N) / B
      - C = B + S + N
      - C = B × log2(1 + S/N)
    answer: 3
    explanation: Here B is channel bandwidth in Hz and S/N is the linear signal-to-noise power ratio. Doubling bandwidth increases capacity linearly, while raising SNR produces logarithmic gains.
    keyConcept: Shannon-Hartley Capacity Theorem
    examTip: Always convert SNR from decibels (dB) to linear ratio before plugging into log2(1 + S/N).
    testedIn:
      - FPSC
      - KPPSC
  - id: 5
    question: In microprocessor architecture, what is the primary purpose of the Program Counter (PC) register?
    options:
      - To store the final product of floating-point division
      - To hold the memory address of the next instruction to be fetched
      - To drive the cooling fan speed
      - To convert digital bytes into analog voltage
    answer: 1
    explanation: During each fetch-decode-execute cycle, the CPU reads the instruction located at the address inside the Program Counter and automatically increments (or updates) it for branches, jumps, and subroutine calls.
    keyConcept: CPU Registers (Program Counter)
    examTip: Program Counter = next instruction address; Stack Pointer = top of the LIFO stack in memory.
    testedIn:
      - FPSC
      - PPSC
  - id: 6
    question: What is the key architectural difference between Harvard and Von Neumann microprocessor designs?
    options:
      - Harvard architecture uses separate buses and memory spaces for instructions and data, allowing simultaneous access
      - Von Neumann computers cannot run loops
      - Harvard systems have no ALU
      - Von Neumann processors lack clocks
    answer: 0
    explanation: By separating program memory from data memory, Harvard architectures (common in DSPs and microcontrollers) avoid the Von Neumann bottleneck and can fetch an instruction while reading or writing data in the same clock cycle.
    keyConcept: Harvard vs. Von Neumann Architecture
    examTip: General-purpose PCs use modified Harvard caches inside an overall Von Neumann memory model.
    testedIn:
      - FPSC
      - NTS
  - id: 7
    question: In a superheterodyne radio receiver, what is the main role of the 'mixer' (frequency converter) stage?
    options:
      - To amplify speaker audio volume directly to watts
      - To charge the receiver battery from lightning
      - To encrypt voice channels using RSA
      - To shift incoming RF signals of varying carrier frequencies to a single fixed Intermediate Frequency (IF)
    answer: 3
    explanation: Combining the incoming RF station signal with a tunable local oscillator shifts every tuned station down to a fixed IF (such as 455 kHz for AM or 10.7 MHz for FM). Fixed-frequency IF stages then provide sharp selectivity and high stable gain.
    keyConcept: Superheterodyne Receiver Operation
    examTip: "Standard IF values frequently asked in exams: AM = 455 kHz, FM = 10.7 MHz."
    testedIn:
      - FPSC
      - KPPSC
  - id: 8
    question: Which type of memory loses all stored information as soon as electrical power is removed?
    options:
      - Flash memory
      - Mask ROM
      - Dynamic RAM (DRAM)
      - EEPROM
    answer: 2
    explanation: DRAM stores each bit as charge on a microscopic capacitor that leaks rapidly and requires periodic refreshing. It is volatile memory, unlike ROM, Flash, and EEPROM, which retain data without power.
    keyConcept: Volatile vs. Non-Volatile Memory
    examTip: SRAM uses flip-flops (faster, used for CPU cache, no refresh); DRAM uses capacitors (denser, cheaper, used for main RAM).
    testedIn:
      - FPSC
      - PPSC
  - id: 9
    question: In digital electronics, what is the purpose of a 'multiplexer' (MUX)?
    options:
      - To store one byte permanently without power
      - To select one of several input data lines and route it to a single output line under control of select bits
      - To convert AC mains power into 5V DC
      - To divide clock frequency by 10
    answer: 1
    explanation: A 2^n-to-1 multiplexer uses n select lines to choose which input reaches the output. Beyond data routing, multiplexers can implement arbitrary Boolean logic functions directly.
    keyConcept: Multiplexer (Data Selector)
    examTip: A 4-to-1 MUX needs 2 select lines; an 8-to-1 MUX needs 3 select lines (since 2³ = 8).
    testedIn:
      - FPSC
      - NTS
  - id: 10
    question: What does the term 'attenuation' refer to in transmission lines and communication cables?
    options:
      - Progressive loss of signal power or amplitude as it travels along the medium
      - Unwanted amplification of background music
      - Matching of load impedance to characteristic impedance
      - Doubling of carrier frequency inside coaxial shields
    answer: 0
    explanation: Attenuation stems from conductor resistance, dielectric losses, and radiation, typically expressed in decibels per kilometer (dB/km). Repeaters or optical amplifiers restore attenuated signals over long-haul links.
    keyConcept: Signal Attenuation (dB/km)
    examTip: Power ratio in dB = 10·log10(P2/P1); voltage ratio (equal impedance) = 20·log10(V2/V1).
    testedIn:
      - FPSC
      - KPPSC
  - id: 11
    question: Why is impedance matching (ZL = Z0) essential when connecting a high-frequency transmitter to an antenna via coaxial cable?
    options:
      - To maximize standing waves inside the cable
      - To increase cable heating losses intentionally
      - To maximize power transfer and minimize signal reflections along the line
      - To prevent the antenna from radiating radio waves
    answer: 2
    explanation: Any mismatch between load impedance and characteristic line impedance reflects energy back toward the source, creating standing waves (VSWR > 1) that waste power and can overheat transmitter output stages.
    keyConcept: Impedance Matching and VSWR
    examTip: An ideal perfectly matched line has reflection coefficient Γ = 0 and VSWR = 1.
    testedIn:
      - FPSC
      - KPPSC
  - id: 12
    question: In an embedded microcontroller, what is an 'interrupt'?
    options:
      - A permanent hardware burn-out of the ALU
      - A command that deletes all RAM permanently
      - A battery-charging regulator
      - A signal from hardware or software that temporarily suspends the main program so the CPU can run an Interrupt Service Routine (ISR)
    answer: 3
    explanation: Interrupts let microcontrollers respond promptly to urgent events (timers, button presses, incoming UART bytes) without wasting CPU cycles continuously polling status flags.
    keyConcept: Interrupts vs. Polling
    examTip: Before jumping to an ISR, the CPU saves context (like the Program Counter) on the stack so it can resume seamlessly.
    testedIn:
      - FPSC
      - PPSC
  - id: 13
    question: Which semiconductor device acts as a light-sensitive variable resistor or current generator when illuminated by photons exceeding its bandgap energy?
    options:
      - Photodiode
      - Power relay
      - Quartz crystal
      - Variable inductor
    answer: 0
    explanation: Incident photons generate electron-hole pairs inside the depletion region of a reverse-biased photodiode, producing a photocurrent nearly proportional to light intensity. Photodiodes serve as high-speed optical fiber receivers.
    keyConcept: Optoelectronic Receivers (Photodiode)
    examTip: LEDs convert electricity to light; photodiodes and solar cells convert light to electricity.
    testedIn:
      - FPSC
      - NTS
  - id: 14
    question: What is the decimal value of the 8-bit unsigned binary number 00101101?
    options:
      - 37
      - 45
      - 53
      - 61
    answer: 1
    explanation: "Summing positional weights where bits equal 1: 32 (2⁵) + 8 (2³) + 4 (2²) + 1 (2⁰) = 45. Checking bit positions from right to left (1, 2, 4, 8, 16, 32, 64, 128) keeps conversions error-free."
    keyConcept: Binary-to-Decimal Conversion
    examTip: Odd binary numbers always end in 1; even binary numbers always end in 0.
    testedIn:
      - FPSC
      - PPSC
  - id: 15
    question: Which circuit converts a continuous analog sensor voltage into discrete binary numbers suitable for microprocessor processing?
    options:
      - Digital-to-Analog Converter (DAC)
      - Bridge rectifier
      - Analog-to-Digital Converter (ADC)
      - Voltage doubler
    answer: 2
    explanation: An ADC performs sampling, quantization, and binary encoding to translate real-world signals (temperature, pressure, audio) into digital words. A DAC performs the reverse operation for audio speakers and actuators.
    keyConcept: ADC vs. DAC Signal Chain
    examTip: "Higher bit resolution shrinks quantization step size: an N-bit ADC provides 2^N discrete output levels."
    testedIn:
      - FPSC
      - KPPSC
---
