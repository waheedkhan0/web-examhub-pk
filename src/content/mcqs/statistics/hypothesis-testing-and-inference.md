---
title: Hypothesis Testing & Inference — 25 Exam-Level MCQs
description: 25 unique exam-level MCQs on point estimation, confidence intervals, Type I/II errors, power, p-values, z/t/chi-square tests, and non-parametric inference.
subject: statistics
subjectName: Statistics
topic: hypothesis-testing-and-inference
topicName: Hypothesis Testing & Inference
author: ExamHub.pk
updatedDate: "2026-12-26"
difficulty: Exam-Level
targetExams:
  - FPSC
  - PPSC
  - KPPSC
  - HEC-HAT
questions:
  - id: 1
    question: A population has standard deviation σ = 20. If a random sample of size n = 25 is drawn, what is the standard error of the sample mean?
    options:
      - "20.0"
      - "4.0"
      - "0.8"
      - "5.0"
    answer: 1
    explanation: Standard error of the mean is SE = σ / √n = 20 / √25 = 20 / 5 = 4.0. It measures how much sample means vary across repeated samples, shrinking with the square root of n.
    keyConcept: Standard Error of the Mean
    examTip: Quadrupling the sample size cuts the standard error in half, not to a quarter.
    testedIn:
      - FPSC
      - PPSC
      - HEC-HAT
  - id: 2
    question: For a sample of n = 36 with mean x̄ = 100 and known population σ = 12, what is the 95% confidence interval for μ?
    options:
      - "[98.04, 101.96]"
      - "[94.00, 106.00]"
      - "[96.08, 103.92]"
      - "[96.71, 103.29]"
    answer: 2
    explanation: SE = 12 / √36 = 2.0, and the critical z for 95% confidence is 1.96. Margin of error = 1.96 × 2 = 3.92, giving 100 ± 3.92 = [96.08, 103.92].
    keyConcept: Large-Sample Confidence Interval
    examTip: A 95% CI means 95% of intervals built identically from repeated samples capture the fixed parameter μ.
    testedIn:
      - FPSC
      - KPPSC
      - HEC-HAT
  - id: 3
    question: What constitutes a Type I error in hypothesis testing?
    options:
      - Failing to reject a false null hypothesis
      - Rejecting a true null hypothesis
      - Rejecting a false null hypothesis
      - Accepting a true alternative hypothesis
    answer: 1
    explanation: A Type I error (false positive) occurs when we reject H₀ even though H₀ is actually true; its probability is bounded by the significance level α. Failing to reject a false H₀ is a Type II error (β).
    keyConcept: Type I vs. Type II Errors
    examTip: "Courtroom analogy: H₀ = innocent; Type I = convicting an innocent person, Type II = acquitting a guilty one."
    testedIn:
      - FPSC
      - PPSC
      - KPPSC
  - id: 4
    question: How is the statistical power of a hypothesis test mathematically defined?
    options:
      - α + β
      - 1 − α
      - 1 − β
      - β / α
    answer: 2
    explanation: Power = 1 − β is the probability of correctly rejecting a false null hypothesis. Higher sample size, larger true effect size, lower noise, or higher α all increase power; 1 − α is the confidence level.
    keyConcept: Statistical Power
    examTip: Social and clinical studies typically aim for at least 80% power (β ≤ 0.20).
    testedIn:
      - FPSC
      - HEC-HAT
      - KPPSC
  - id: 5
    question: What is the exact definition of a p-value in classical hypothesis testing?
    options:
      - The probability of obtaining a test statistic at least as extreme as observed, assuming H₀ is true
      - The probability that the null hypothesis H₀ is true
      - The probability that the result occurred purely by chance
      - The probability of committing a Type II error
    answer: 0
    explanation: The p-value evaluates P(data as extreme or more extreme | H₀ true). It does NOT assign a probability to H₀ being true; that requires Bayesian posterior calculation incorporating a prior.
    keyConcept: Interpreting P-Values
    examTip: Reject H₀ whenever p-value ≤ α; small p-values measure evidence against H₀, not necessarily practical effect size.
    testedIn:
      - FPSC
      - PPSC
      - HEC-HAT
  - id: 6
    question: "A researcher tests H₀: μ = 50 against H₁: μ ≠ 50 with σ = 10, n = 25, and sample mean x̄ = 54. What is the calculated z-statistic?"
    options:
      - "2.0"
      - "2.5"
      - "1.6"
      - "1.0"
    answer: 0
    explanation: SE = 10 / √25 = 2.0, so z = (x̄ − μ₀) / SE = (54 − 50) / 2 = +2.0. Because |2.0| > 1.96, H₀ is rejected at α = 0.05 in a two-tailed test.
    keyConcept: One-Sample Z-Test
    examTip: Always compare |z| against 1.96 for two-tailed α = 0.05, or against 1.645 for one-tailed α = 0.05.
    testedIn:
      - FPSC
      - PPSC
  - id: 7
    question: For an upper-tailed z-test at significance level α = 0.05, what is the critical value?
    options:
      - "1.960"
      - "2.326"
      - "2.576"
      - "1.645"
    answer: 3
    explanation: Placing the entire 5% rejection region in the upper tail gives P(Z > 1.645) = 0.05. By contrast, 1.960 splits 5% across two tails, and 2.326 corresponds to one-tailed α = 0.01.
    keyConcept: One-Tailed vs. Two-Tailed Critical Values
    examTip: Choose one-tailed vs. two-tailed BEFORE looking at the data to keep α honest.
    testedIn:
      - FPSC
      - KPPSC
      - PPSC
  - id: 8
    question: In a chi-square goodness-of-fit test with 5 categories and no parameters estimated from the sample, how many degrees of freedom apply?
    options:
      - "4"
      - "5"
      - "3"
      - "6"
    answer: 0
    explanation: Degrees of freedom equal k − 1 − m, where k is the number of categories and m is the number of parameters estimated from sample data. Here df = 5 − 1 − 0 = 4.
    keyConcept: Goodness-of-Fit Degrees of Freedom
    examTip: If fitting a normal distribution (estimating mean and SD from sample), subtract m = 2 additional df.
    testedIn:
      - FPSC
      - PPSC
      - KPPSC
  - id: 9
    question: A contingency table has 3 rows and 4 columns. How many degrees of freedom are used in the chi-square test of independence?
    options:
      - "6"
      - "7"
      - "11"
      - "12"
    answer: 0
    explanation: For an r × c contingency table, df = (r − 1)(c − 1) = (3 − 1)(4 − 1) = 2 × 3 = 6. Knowing row and column marginal totals fixes the remaining cells automatically once six are filled.
    keyConcept: Test of Independence Degrees of Freedom
    examTip: Standard Pearson chi-square approximation requires expected cell counts of at least 5 in most cells.
    testedIn:
      - FPSC
      - PPSC
      - HEC-HAT
  - id: 10
    question: A paired-samples t-test compares before-and-after blood pressure for 15 patients. What are the degrees of freedom?
    options:
      - "28"
      - "14"
      - "29"
      - "15"
    answer: 1
    explanation: A paired t-test reduces each pair to a single difference score dᵢ = Afterᵢ − Beforeᵢ, turning the analysis into a one-sample t-test on n = 15 differences with df = n − 1 = 14.
    keyConcept: Paired t-Test Degrees of Freedom
    examTip: Pairing removes subject-to-subject baseline variation, often raising test power markedly.
    testedIn:
      - FPSC
      - PPSC
  - id: 11
    question: In an independent two-sample pooled t-test with n₁ = 12 and n₂ = 10, how many degrees of freedom apply?
    options:
      - "22"
      - "18"
      - "21"
      - "20"
    answer: 3
    explanation: Assuming equal population variances, the pooled t-test estimates two group means separately, leaving df = n₁ + n₂ − 2 = 12 + 10 − 2 = 20 degrees of freedom.
    keyConcept: Independent Two-Sample t-Test
    examTip: When variances appear unequal, use Welch's t-test, which adjusts df downward without pooling.
    testedIn:
      - FPSC
      - KPPSC
      - HEC-HAT
  - id: 12
    question: To estimate a population mean within margin of error E = 2 at roughly 95% confidence (using z ≈ 2) when σ = 10, what minimum sample size is required?
    options:
      - "25"
      - "100"
      - "400"
      - "50"
    answer: 1
    explanation: Using n = (zσ / E)² = (2 × 10 / 2)² = 10² = 100. Always round fractional results UP to the next whole integer to guarantee the margin of error stays at or below E.
    keyConcept: Sample Size Determination
    examTip: Halving the desired margin of error E requires four times as many observations.
    testedIn:
      - FPSC
      - PPSC
      - KPPSC
  - id: 13
    question: "When testing H₀: p = 0.50 with sample size n = 100 and observed proportion p̂ = 0.60, what is the z-test statistic?"
    options:
      - "2.0"
      - "1.6"
      - "1.0"
      - "2.4"
    answer: 0
    explanation: Under H₀, standard error is √(p₀(1 − p₀)/n) = √(0.25/100) = 0.05. Thus z = (p̂ − p₀) / SE = (0.60 − 0.50) / 0.05 = 2.0.
    keyConcept: One-Proportion Z-Test
    examTip: Hypothesis tests use p₀ (the null value) inside the standard error; confidence intervals use p̂ instead.
    testedIn:
      - FPSC
      - PPSC
  - id: 14
    question: Which property defines an 'unbiased' estimator θ̂ of a population parameter θ?
    options:
      - θ̂ always equals θ in every single sample
      - Var(θ̂) = 0
      - θ̂ converges to 0 as n increases
      - E[θ̂] = θ
    answer: 3
    explanation: An estimator is unbiased if its expected value across all possible random samples equals the true parameter θ. For example, sample variance divided by n − 1 is unbiased for σ², while dividing by n is slightly downward-biased.
    keyConcept: Unbiasedness of Estimators
    examTip: Consistency is a separate large-sample property meaning θ̂ converges in probability to θ as n → ∞.
    testedIn:
      - FPSC
      - KPPSC
      - PPSC
  - id: 15
    question: What does the Cramér-Rao lower bound (CRLB) establish in estimation theory?
    options:
      - Maximum bias allowed in any confidence interval
      - Exact critical value of the F-distribution
      - Minimum achievable variance for any unbiased estimator under regularity conditions
      - Upper limit on statistical power for a fixed sample size
    answer: 2
    explanation: CRLB states Var(θ̂) ≥ 1 / I(θ), the reciprocal of Fisher information. Any unbiased estimator attaining this bound is called Minimum Variance Unbiased (efficient).
    keyConcept: Cramér-Rao Lower Bound
    examTip: Higher Fisher information yields a tighter lower bound and more precise parameter estimates.
    testedIn:
      - FPSC
      - KPPSC
  - id: 16
    question: If a researcher runs 5 independent hypothesis tests and wants to control the familywise error rate at α = 0.05 using the Bonferroni correction, what per-test α should be used?
    options:
      - "0.025"
      - "0.005"
      - "0.05"
      - "0.01"
    answer: 3
    explanation: "Bonferroni divides the overall alpha by the number of comparisons m: α_adj = 0.05 / 5 = 0.01. Without adjustment, running 5 independent true-null tests raises false-positive risk to 1 − 0.95⁵ ≈ 22.6%."
    keyConcept: Multiple Testing and Bonferroni Correction
    examTip: Bonferroni is simple but conservative; Holm-Bonferroni offers slightly more power while controlling the same error rate.
    testedIn:
      - HEC-HAT
      - FPSC
  - id: 17
    question: Which non-parametric test serves as the distribution-free alternative to the independent two-sample t-test?
    options:
      - McNemar's test
      - Wilcoxon signed-rank test
      - Kruskal-Wallis test
      - Mann-Whitney U test (Wilcoxon rank-sum)
    answer: 3
    explanation: Mann-Whitney U compares rank sums between two independent groups without assuming normality. Wilcoxon signed-rank replaces the paired t-test, Kruskal-Wallis replaces one-way ANOVA, and McNemar handles paired binary proportions.
    keyConcept: Non-Parametric Equivalents
    examTip: "Memorize the pairing: 2 independent → Mann-Whitney; 2 paired → Wilcoxon signed-rank; 3+ independent → Kruskal-Wallis."
    testedIn:
      - FPSC
      - PPSC
      - HEC-HAT
  - id: 18
    question: In statistical inference, what does 'consistency' of an estimator θ̂ₙ guarantee as sample size n grows toward infinity?
    options:
      - Bias equals zero even at n = 2
      - The distribution becomes skewed
      - Standard error stays constant
      - The estimator converges in probability toward the true parameter θ
    answer: 3
    explanation: Consistency ensures that for any small ε > 0, P(|θ̂ₙ − θ| > ε) → 0 as n → ∞. Both bias (if any) and variance shrink to zero; the biased MLE variance (dividing by n) is still consistent.
    keyConcept: Consistency of Estimators
    examTip: Sufficient conditions for consistency are asymptotic unbiasedness plus Var(θ̂ₙ) → 0.
    testedIn:
      - FPSC
      - KPPSC
  - id: 19
    question: What happens to the width of a confidence interval when the confidence level is raised from 90% to 99%, holding n and s constant?
    options:
      - It stays unchanged
      - It narrows significantly
      - It widens
      - It becomes asymmetric
    answer: 2
    explanation: Greater certainty demands a larger critical multiplier (z rises from 1.645 to 2.576), widening the interval. To achieve both higher confidence and narrower precision simultaneously, the sample size n must increase.
    keyConcept: Precision vs. Confidence Trade-Off
    examTip: Higher confidence = wider net (more likely to catch μ, less precise).
    testedIn:
      - PPSC
      - NTS
      - HEC-HAT
  - id: 20
    question: "Which statistic is used in the Neyman-Pearson lemma to construct the most powerful test between two simple hypotheses H₀: θ = θ₀ and H₁: θ = θ₁?"
    options:
      - Interquartile range
      - Likelihood ratio L(θ₁) / L(θ₀)
      - Coefficient of variation
      - Sample median
    answer: 1
    explanation: The Neyman-Pearson lemma proves that rejecting H₀ when the likelihood ratio L(θ₁)/L(θ₀) exceeds a threshold k yields the uniformly most powerful test for a given significance level α.
    keyConcept: Neyman-Pearson Lemma
    examTip: For simple-vs-simple normal mean tests, the likelihood ratio reduces directly to the familiar z-statistic.
    testedIn:
      - FPSC
      - KPPSC
  - id: 21
    question: Why is Maximum Likelihood Estimation (MLE) widely favored in advanced statistical inference?
    options:
      - It chooses parameter values maximizing the probability/density of the observed data and is asymptotically efficient
      - It requires no distributional assumption
      - It eliminates Type II error
      - It is always unbiased in small samples
    answer: 0
    explanation: "MLE picks θ maximizing L(θ) and possesses strong large-sample traits: consistency, asymptotic normality, efficiency (reaches CRLB asymptotically), and invariance under reparameterization. However, finite-sample MLEs can be biased."
    keyConcept: Maximum Likelihood Estimation Properties
    examTip: Invariance means if θ̂ is the MLE of θ, then g(θ̂) is the MLE of g(θ).
    testedIn:
      - FPSC
      - KPPSC
  - id: 22
    question: "If a 99% confidence interval for the difference between two population means (μ₁ − μ₂) is [−1.4, +6.8], what decision follows for testing H₀: μ₁ = μ₂ at α = 0.01 (two-tailed)?"
    options:
      - Reject H₀ because the interval is mostly positive
      - Cannot decide without knowing the raw data
      - Fail to reject H₀ because 0 lies inside the interval
      - Reject H₀ because 6.8 > 1.4
    answer: 2
    explanation: A two-sided (1 − α) CI directly inverts a two-sided α-level hypothesis test. Because the null value (0 difference) lies inside [−1.4, +6.8], there is insufficient evidence at α = 0.01 to reject H₀.
    keyConcept: Duality of CIs and Hypothesis Tests
    examTip: Look immediately whether the hypothesized null value falls inside (fail to reject) or outside (reject) the CI.
    testedIn:
      - HEC-HAT
      - FPSC
      - PPSC
  - id: 23
    question: "In an F-test comparing two population variances σ₁² and σ₂², what is the test statistic under H₀: σ₁² = σ₂²?"
    options:
      - s₁ / s₂
      - s₁² − s₂²
      - s₁² / s₂²
      - (s₁² + s₂²) / 2
    answer: 2
    explanation: The variance-ratio statistic F = s₁² / s₂² follows an F(n₁ − 1, n₂ − 1) distribution when both samples come from normal populations with equal variances. Ratios far from 1 reject equality.
    keyConcept: Two-Sample F-Test for Variances
    examTip: The classical F-test for variances is very sensitive to departures from normality; Levene's test is more robust.
    testedIn:
      - FPSC
      - PPSC
      - KPPSC
  - id: 24
    question: "According to the Fisher-Neyman factorization theorem, a statistic T(X) is 'sufficient' for parameter θ if and only if:"
    options:
      - E[T(X)] = θ
      - The joint density factors as g(T(x), θ) · h(x), where h(x) does not depend on θ
      - Var(T(X)) is constant
      - T(X) follows a normal distribution
    answer: 1
    explanation: Factorizing the likelihood into a part depending on θ only through T(x) and a part free of θ guarantees T(X) captures all sample information about θ—no extra insight remains in the raw order.
    keyConcept: Sufficient Statistics
    examTip: For N(μ, σ² known), the sample mean x̄ is sufficient for μ; for Binomial, total successes Σx is sufficient for p.
    testedIn:
      - FPSC
      - KPPSC
  - id: 25
    question: When conducting a chi-square test on a 2 × 2 contingency table with small expected counts (under 5), which exact test is recommended instead of Pearson's approximation?
    options:
      - Bartlett's test
      - Shapiro-Wilk test
      - Fisher's exact test
      - Student's t-test
    answer: 2
    explanation: Fisher's exact test computes the exact hypergeometric probability of observing the table (or more extreme tables) conditional on fixed row and column margins, staying valid even for very small sample sizes.
    keyConcept: Fisher's Exact Test
    examTip: Shapiro-Wilk tests normality; Bartlett's tests homogeneity of variances across multiple normal groups.
    testedIn:
      - HEC-HAT
      - FPSC
      - PPSC
---
