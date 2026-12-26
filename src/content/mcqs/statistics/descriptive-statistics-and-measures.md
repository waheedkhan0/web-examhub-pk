---
title: Descriptive Statistics & Measures — 25 Exam-Level MCQs
description: 25 unique exam-level MCQs on central tendency, dispersion, skewness, kurtosis, index numbers, z-scores, and measurement scales for FPSC, PPSC, KPPSC, NTS, and HEC-HAT.
subject: statistics
subjectName: Statistics
topic: descriptive-statistics-and-measures
topicName: Descriptive Statistics & Measures
author: ExamHub.pk
updatedDate: "2026-12-26"
difficulty: Exam-Level
targetExams:
  - FPSC
  - PPSC
  - KPPSC
  - NTS
  - HEC-HAT
questions:
  - id: 1
    question: Which scale of measurement has equal intervals between consecutive values but lacks a true absolute zero point?
    options:
      - Interval scale
      - Nominal scale
      - Ordinal scale
      - Ratio scale
    answer: 0
    explanation: An interval scale preserves equal distances between values, yet zero is an arbitrary reference point rather than complete absence of the attribute—such as Celsius temperature, where 20°C is not twice as hot as 10°C.
    keyConcept: Scales of Measurement
    examTip: Ratio scales allow meaningful ratios because zero indicates none (weight, income, Kelvin temperature).
    testedIn:
      - FPSC
      - PPSC
      - HEC-HAT
  - id: 2
    question: For any set of distinct positive numbers, what is the exact ordering among the Arithmetic Mean (AM), Geometric Mean (GM), and Harmonic Mean (HM)?
    options:
      - GM < HM < AM
      - HM < GM < AM
      - AM < GM < HM
      - HM < AM < GM
    answer: 1
    explanation: By the classical mean inequality, HM ≤ GM ≤ AM holds for all positive data, with strict inequality whenever the observations are not all equal. All three coincide only when every value in the dataset is identical.
    keyConcept: Inequality of Means
    examTip: Use HM for averaging rates/speeds over equal distances and GM for multiplicative growth rates.
    testedIn:
      - FPSC
      - KPPSC
      - NTS
  - id: 3
    question: What is the harmonic mean of the two numbers 4 and 6?
    options:
      - "4.9"
      - "5.0"
      - "5.2"
      - "4.8"
    answer: 3
    explanation: For two observations a and b, HM = 2ab / (a + b) = (2 × 4 × 6) / (4 + 6) = 48 / 10 = 4.8. Notice 4.8 < GM (4.90) < AM (5.0), confirming the mean inequality.
    keyConcept: Harmonic Mean Calculation
    examTip: A motorist traveling equal distances at 40 km/h and 60 km/h averages 48 km/h, not 50 km/h.
    testedIn:
      - PPSC
      - NTS
      - HEC-HAT
  - id: 4
    question: "Find the geometric mean of the dataset: 4, 8, and 16."
    options:
      - "8.00"
      - "7.50"
      - "10.00"
      - "9.33"
    answer: 0
    explanation: "The geometric mean of n positive observations is the nth root of their product: (4 × 8 × 16)^(1/3) = 512^(1/3) = 8. Because the terms form a geometric progression, GM equals the middle term."
    keyConcept: Geometric Mean Calculation
    examTip: If any observation is zero, the geometric mean collapses to zero; negative values make it undefined.
    testedIn:
      - FPSC
      - PPSC
  - id: 5
    question: "What is the median of the unsorted observations: 12, 5, 19, 7, 15, 22?"
    options:
      - "13.5"
      - "14.0"
      - "13.0"
      - "12.5"
    answer: 0
    explanation: "Sorting the data yields 5, 7, 12, 15, 19, 22. With an even count (n = 6), the median is the average of the 3rd and 4th ordered terms: (12 + 15) / 2 = 13.5."
    keyConcept: Median for Even Sample Size
    examTip: Always sort values in ascending or descending order before locating the middle position.
    testedIn:
      - NTS
      - KPPSC
  - id: 6
    question: Using Karl Pearson's empirical relationship for a moderately skewed distribution, if Mean = 20 and Median = 22, what is the approximate Mode?
    options:
      - "16"
      - "26"
      - "21"
      - "24"
    answer: 1
    explanation: The empirical relation is Mode ≈ 3(Median) − 2(Mean). Substituting the values gives 3(22) − 2(20) = 66 − 40 = 26. Because Mode > Median > Mean, this distribution is negatively (left) skewed.
    keyConcept: Empirical Relationship Among Averages
    examTip: Rearrange as Mean − Mode ≈ 3(Mean − Median) to double-check signs quickly.
    testedIn:
      - FPSC
      - PPSC
      - KPPSC
  - id: 7
    question: For the sample {2, 4, 6, 8, 10}, what is the unbiased sample variance (s²)?
    options:
      - "10"
      - "8"
      - √10
      - "40"
    answer: 0
    explanation: The sample mean is 6, and squared deviations are 16 + 4 + 0 + 4 + 16 = 40. Dividing by n − 1 = 4 (Bessel's correction) yields s² = 10, whereas dividing by n = 5 gives population variance 8.
    keyConcept: Sample Variance vs. Population Variance
    examTip: Watch carefully whether a question specifies a sample (divide by n − 1) or a population (divide by N).
    testedIn:
      - FPSC
      - HEC-HAT
      - NTS
  - id: 8
    question: Which sum is mathematically guaranteed to equal zero for any finite dataset with arithmetic mean x̄?
    options:
      - Sum of signed deviations Σ(x − x̄)
      - Sum of squared deviations Σ(x − x̄)²
      - Sum of reciprocals Σ(1/x)
      - Sum of absolute deviations Σ|x − x̄|
    answer: 0
    explanation: Positive and negative deviations around the arithmetic mean always cancel exactly, so Σ(x − x̄) = Σx − nx̄ = nx̄ − nx̄ = 0. Meanwhile, Σ(x − x̄)² is positive unless every observation equals x̄.
    keyConcept: Properties of Arithmetic Mean
    examTip: The mean minimizes Σ(x − a)², while the median minimizes Σ|x − a|.
    testedIn:
      - PPSC
      - KPPSC
  - id: 9
    question: Group A has 20 students with a mean score of 60, and Group B has 30 students with a mean score of 70. What is the combined mean?
    options:
      - "68"
      - "64"
      - "65"
      - "66"
    answer: 3
    explanation: Combined mean equals (n₁x̄₁ + n₂x̄₂) / (n₁ + n₂) = (20×60 + 30×70) / 50 = (1200 + 2100) / 50 = 3300 / 50 = 66. It lies closer to 70 because Group B carries greater weight.
    keyConcept: Combined Arithmetic Mean
    examTip: Never simply average the two group means unless the group sizes n₁ and n₂ are identical.
    testedIn:
      - FPSC
      - NTS
      - PPSC
  - id: 10
    question: A distribution has a mean of 50 and a standard deviation of 10. What is its Coefficient of Variation (CV)?
    options:
      - 500%
      - 5%
      - 40%
      - 20%
    answer: 3
    explanation: CV = (Standard Deviation / Mean) × 100% = (10 / 50) × 100% = 20%. Being unit-free, CV allows fair comparison of relative dispersion between datasets measured in different units or having widely different means.
    keyConcept: Coefficient of Variation
    examTip: Lower CV implies greater consistency or uniformity in performance and returns.
    testedIn:
      - FPSC
      - PPSC
      - KPPSC
  - id: 11
    question: If every observation X is transformed into Y = 3X + 10 and SD(X) = 4, what is SD(Y)?
    options:
      - "12"
      - "14"
      - "22"
      - "36"
    answer: 0
    explanation: "Adding a constant (+10) shifts location without affecting spread, whereas multiplying by 3 scales standard deviation by |3|: SD(Y) = 3 × SD(X) = 3 × 4 = 12, and Var(Y) = 9 × 16 = 144."
    keyConcept: Change of Origin and Scale
    examTip: Standard deviation depends on scale only (not origin); variance multiplies by the square of the scale factor.
    testedIn:
      - FPSC
      - HEC-HAT
  - id: 12
    question: Given Q₁ = 24 and Q₃ = 44, what is the upper Tukey fence used to flag potential high outliers on a box plot?
    options:
      - "64"
      - "54"
      - "74"
      - "84"
    answer: 2
    explanation: The interquartile range is IQR = Q₃ − Q₁ = 44 − 24 = 20. Tukey's upper fence equals Q₃ + 1.5 × IQR = 44 + 30 = 74. Values exceeding 74 are marked as outliers.
    keyConcept: Interquartile Range and Outlier Fences
    examTip: Lower outlier fence is Q₁ − 1.5 × IQR; extreme outliers sit beyond ±3 × IQR from the quartiles.
    testedIn:
      - FPSC
      - HEC-HAT
      - PPSC
  - id: 13
    question: In a positively (right) skewed unimodal distribution, which ordering of central tendency measures typically holds?
    options:
      - Median < Mode < Mean
      - Mode < Mean < Median
      - Mode < Median < Mean
      - Mean < Median < Mode
    answer: 2
    explanation: A long right tail pulls the arithmetic mean upward most strongly, the median shifts modestly in the same direction, and the mode remains at the peak—yielding Mode < Median < Mean (e.g., household incomes).
    keyConcept: Skewness and Central Tendency
    examTip: The mean is always pulled furthest toward the tail of a skewed distribution.
    testedIn:
      - FPSC
      - PPSC
      - KPPSC
  - id: 14
    question: Calculate Bowley's coefficient of skewness when Q₁ = 20, Median (Q₂) = 25, and Q₃ = 40.
    options:
      - "0.25"
      - "0.50"
      - "0.75"
      - "-0.50"
    answer: 1
    explanation: Bowley's quartile skewness is (Q₃ + Q₁ − 2Q₂) / (Q₃ − Q₁) = (40 + 20 − 50) / (40 − 20) = 10 / 20 = +0.50, indicating positive skewness because the upper quartile sits farther from the median.
    keyConcept: Bowley's Coefficient of Skewness
    examTip: Bowley's measure always lies between −1 and +1 and is preferred for open-ended distributions.
    testedIn:
      - FPSC
      - KPPSC
  - id: 15
    question: For a normal (mesokurtic) distribution, what are the standard values of Pearson's kurtosis (β₂) and excess kurtosis (γ₂)?
    options:
      - β₂ = 1 and γ₂ = 1
      - β₂ = 3 and γ₂ = 0
      - β₂ = 0 and γ₂ = 3
      - β₂ = 3 and γ₂ = 3
    answer: 1
    explanation: Pearson's β₂ = μ₄ / σ⁴ equals 3 for a normal curve. Excess kurtosis γ₂ = β₂ − 3 centers the normal benchmark at 0; leptokurtic distributions have γ₂ > 0 (heavier tails) and platykurtic have γ₂ < 0.
    keyConcept: Kurtosis Classification
    examTip: "Mnemonic: Lepto = 'leaping' tall peak/fat tails (β₂ > 3); Platy = 'platypus' flat top (β₂ < 3)."
    testedIn:
      - FPSC
      - PPSC
      - KPPSC
  - id: 16
    question: By Chebyshev's inequality, for ANY distribution with finite variance, at least what fraction of observations fall within k = 3 standard deviations of the mean?
    options:
      - 75.0%
      - 88.9%
      - 99.7%
      - 95.0%
    answer: 1
    explanation: Chebyshev's theorem guarantees at least 1 − 1/k² of any dataset lies within ±k SD of the mean. For k = 3, 1 − 1/9 = 8/9 ≈ 88.9%. The 99.7% figure requires normality (Empirical Rule).
    keyConcept: Chebyshev's Theorem
    examTip: For k = 2, Chebyshev gives at least 75%, whereas the Empirical Rule gives about 95% for bell-shaped data.
    testedIn:
      - FPSC
      - HEC-HAT
  - id: 17
    question: If exam scores follow a normal distribution with mean 70 and standard deviation 5, what is the z-score of a student scoring 85?
    options:
      - "2.5"
      - "2.0"
      - "3.5"
      - "3.0"
    answer: 3
    explanation: The standardized z-score is z = (x − μ) / σ = (85 − 70) / 5 = 15 / 5 = +3.0. This score lies three standard deviations above the mean, placing the student above roughly 99.87% of peers.
    keyConcept: Standardization and Z-Scores
    examTip: Converting a dataset to z-scores always produces a mean of 0 and a standard deviation of 1.
    testedIn:
      - NTS
      - HEC-HAT
      - PPSC
  - id: 18
    question: Which measure of central tendency equals the 50th percentile (P₅₀), the 5th decile (D₅), and the 2nd quartile (Q₂)?
    options:
      - Arithmetic mean
      - Midrange
      - Median
      - Mode
    answer: 2
    explanation: By definition, the median splits ordered data into two equal 50% halves, making it identical to Q₂, D₅, and P₅₀. Quartiles divide data into quarters, deciles into tenths, and percentiles into hundredths.
    keyConcept: Fractiles and Quantiles
    examTip: IQR spans P₂₅ to P₇₅, capturing the middle 50% of observations.
    testedIn:
      - PPSC
      - KPPSC
      - NTS
  - id: 19
    question: What is the mean deviation about the arithmetic mean for the dataset {4, 6, 8, 10, 12}?
    options:
      - "2.4"
      - "3.2"
      - "2.8"
      - "2.0"
    answer: 0
    explanation: The mean is 8, so the absolute deviations |x − x̄| are 4, 2, 0, 2, and 4, summing to 12. Dividing by n = 5 gives Mean Deviation = 12 / 5 = 2.4.
    keyConcept: Mean Absolute Deviation
    examTip: Mean deviation uses absolute values instead of squares, making it less sensitive to extreme outliers than variance.
    testedIn:
      - FPSC
      - KPPSC
  - id: 20
    question: Which statistical measure is most appropriate for summarizing a categorical variable such as blood type or favorite smartphone brand?
    options:
      - Geometric mean
      - Mode
      - Standard deviation
      - Median
    answer: 1
    explanation: Nominal categories have neither numerical distance nor inherent rank order, so arithmetic means, medians, and standard deviations are meaningless. Only the mode (most frequent category) and frequency proportions validly summarize nominal data.
    keyConcept: Choosing Measures by Data Type
    examTip: Nominal → Mode; Ordinal → Median/Mode; Interval/Ratio skewed → Median/IQR; Symmetric → Mean/SD.
    testedIn:
      - PPSC
      - NTS
      - HEC-HAT
  - id: 21
    question: What weights does the Laspeyres price index use when comparing current-year prices against base-year prices?
    options:
      - Geometric mean of prices
      - Average of base- and current-year quantities
      - Base-year quantities (q₀)
      - Current-year quantities (q₁)
    answer: 2
    explanation: Laspeyres index = (Σp₁q₀ / Σp₀q₀) × 100 uses fixed base-year quantities, which tends to overstate inflation because it ignores consumer substitution toward cheaper goods. Paasche uses current-year quantities (q₁).
    keyConcept: Laspeyres vs. Paasche Price Indices
    examTip: Fisher's ideal index equals the geometric mean of Laspeyres and Paasche indices and satisfies factor reversal.
    testedIn:
      - FPSC
      - PPSC
      - KPPSC
  - id: 22
    question: Which index number satisfies both the Time Reversal Test and the Factor Reversal Test?
    options:
      - Simple aggregative index
      - Paasche index
      - Laspeyres index
      - Fisher's ideal index
    answer: 3
    explanation: Fisher's index, defined as √(Laspeyres × Paasche), is termed 'ideal' because P₀₁ × P₁₀ = 1 (time reversal) and P₀₁ × Q₀₁ = Value Index (factor reversal), unlike Laspeyres or Paasche individually.
    keyConcept: Index Number Consistency Tests
    examTip: Marshall-Edgeworth satisfies time reversal approximately, but Fisher satisfies both tests algebraically.
    testedIn:
      - FPSC
      - KPPSC
  - id: 23
    question: A student earns 80 (weight 2), 90 (weight 3), and 70 (weight 5) in three assessments. What is the weighted average score?
    options:
      - "76"
      - "80"
      - "82"
      - "78"
    answer: 3
    explanation: Weighted mean = Σ(wx) / Σw = (2×80 + 3×90 + 5×70) / (2 + 3 + 5) = (160 + 270 + 350) / 10 = 780 / 10 = 78. The unweighted mean (80) ignores the heavier 50% assessment.
    keyConcept: Weighted Arithmetic Mean
    examTip: Course GPAs are classic weighted means using credit hours as weights.
    testedIn:
      - NTS
      - PPSC
  - id: 24
    question: Which graphical display best reveals the five-number summary (minimum, Q₁, median, Q₃, maximum) and flags outliers simultaneously?
    options:
      - Pie chart
      - Ogive curve
      - Box-and-whisker plot
      - Stem-and-leaf display
    answer: 2
    explanation: A box plot displays Q₁, Q₂, and Q₃ inside the box, extends whiskers to the furthest non-outlier observations, and plots points beyond the Tukey fences individually—ideal for comparing multiple distributions side by side.
    keyConcept: Five-Number Summary Visualization
    examTip: Histograms show shape/modality clearly, while box plots excel at comparing spread and skewness across groups.
    testedIn:
      - HEC-HAT
      - FPSC
  - id: 25
    question: When constructing a histogram for grouped data with UNEQUAL class widths, what must be plotted on the vertical axis?
    options:
      - Cumulative frequency
      - Raw class frequency
      - Frequency density (frequency ÷ class width)
      - Class midpoint
    answer: 2
    explanation: In a histogram, bar area—not height—must represent frequency. When class widths differ, plotting frequency density on the vertical axis ensures that Area = Density × Width equals the true class frequency without visual distortion.
    keyConcept: Histograms with Unequal Class Intervals
    examTip: Plotting raw frequency with unequal widths exaggerates wider intervals visually.
    testedIn:
      - FPSC
      - PPSC
      - KPPSC
---
