---
title: Sampling, Regression & ANOVA — 25 Exam-Level MCQs
description: 25 unique exam-level MCQs covering sampling designs, finite population correction, correlation, OLS regression, diagnostics, and ANOVA for FPSC, PPSC, KPPSC, and NTS.
subject: statistics
subjectName: Statistics
topic: sampling-regression-and-anova
topicName: Sampling, Regression & ANOVA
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
    question: Which probability sampling design divides a heterogeneous population into homogeneous subgroups and draws random samples from every subgroup?
    options:
      - Stratified random sampling
      - Convenience sampling
      - Cluster sampling
      - Snowball sampling
    answer: 0
    explanation: Stratified sampling forms internally homogeneous strata (e.g., age groups or provinces) and samples from ALL strata, increasing precision. Cluster sampling picks a subset of heterogeneous clusters (e.g., schools) randomly and surveys within chosen clusters.
    keyConcept: Stratified vs. Cluster Sampling
    examTip: Stratify for precision (low within-group variance); cluster for cost reduction (lower travel across sites).
    testedIn:
      - FPSC
      - PPSC
      - KPPSC
  - id: 2
    question: To select a systematic sample of n = 50 households from a numbered list of N = 1,000 households, what is the sampling interval k?
    options:
      - "25"
      - "20"
      - "50"
      - "10"
    answer: 1
    explanation: The skip interval is k = N / n = 1,000 / 50 = 20. Choose a random starting household between 1 and 20, then select every 20th household thereafter.
    keyConcept: Systematic Random Sampling
    examTip: Beware hidden periodicity in the frame list that matches the interval k, as it can introduce bias.
    testedIn:
      - NTS
      - PPSC
      - FPSC
  - id: 3
    question: Which of the following is a NON-probability sampling technique often used to locate hard-to-reach populations?
    options:
      - Snowball sampling
      - Simple random sampling
      - Systematic sampling
      - Multistage cluster sampling
    answer: 0
    explanation: In snowball sampling, initial respondents refer additional participants with similar traits (e.g., rare patient groups). Selection probabilities are unknown, so formal margin-of-error inference cannot be validly applied.
    keyConcept: Probability vs. Non-Probability Sampling
    examTip: Non-probability methods include convenience, judgment/purposive, quota, and snowball sampling.
    testedIn:
      - PPSC
      - KPPSC
  - id: 4
    question: What is the Finite Population Correction (FPC) factor applied to the standard error when sampling without replacement from a finite population N?
    options:
      - √(n / N)
      - √((N − n) / (N − 1))
      - (N − n) / n
      - 1 / √(N − n)
    answer: 1
    explanation: FPC = √((N − n) / (N − 1)) scales down variance because exhausting a larger share of a finite population reduces remaining uncertainty. When n/N ≤ 0.05, FPC is close to 1 and usually omitted.
    keyConcept: Finite Population Correction
    examTip: When n = N (a complete census), FPC becomes zero—there is zero sampling error.
    testedIn:
      - FPSC
      - KPPSC
  - id: 5
    question: Increasing the sample size n reduces which type of error?
    options:
      - Questionnaire wording bias
      - Non-response bias
      - Measurement instrument bias
      - Sampling error
    answer: 3
    explanation: Larger random samples shrink random sampling error (via 1/√n), yet they do nothing to remove systematic non-sampling errors such as biased wording, voluntary response bias, or faulty scales.
    keyConcept: Sampling vs. Non-Sampling Error
    examTip: A massive biased poll still produces a precisely wrong estimate.
    testedIn:
      - FPSC
      - PPSC
      - NTS
  - id: 6
    question: If correlation r = 0.80, sample SD of Y is sᵧ = 10, and sample SD of X is sₓ = 4, what is the OLS regression slope b₁ for predicting Y from X?
    options:
      - "3.20"
      - "0.32"
      - "2.00"
      - "2.50"
    answer: 2
    explanation: In simple linear regression, b₁ = r × (sᵧ / sₓ) = 0.80 × (10 / 4) = 0.80 × 2.5 = 2.00. Each 1-unit increase in X corresponds on average to a 2-unit rise in Y.
    keyConcept: OLS Slope Formula
    examTip: Note that the slope carries the exact same sign (+ or −) as the correlation coefficient r.
    testedIn:
      - FPSC
      - PPSC
      - KPPSC
  - id: 7
    question: Continuing with slope b₁ = 2.0, if x̄ = 5 and ȳ = 20, what is the y-intercept b₀ of the fitted OLS regression line?
    options:
      - "30"
      - "10"
      - "15"
      - "5"
    answer: 1
    explanation: Every OLS regression line with an intercept passes directly through the centroid (x̄, ȳ). Thus b₀ = ȳ − b₁x̄ = 20 − 2(5) = 10, giving the equation ŷ = 10 + 2x.
    keyConcept: OLS Intercept and Centroid Property
    examTip: Plugging x = x̄ into your fitted equation must always recover ȳ exactly.
    testedIn:
      - FPSC
      - NTS
      - PPSC
  - id: 8
    question: Using ŷ = 10 + 2x, if an observation has x = 8 and actual value y = 24, what is its residual e = y − ŷ?
    options:
      - −2
      - "+2"
      - "+4"
      - −4
    answer: 0
    explanation: "The predicted value is ŷ = 10 + 2(8) = 26. Residual equals actual minus predicted: e = 24 − 26 = −2. A negative residual shows the model overestimated the actual outcome."
    keyConcept: Residual Definition
    examTip: "Mnemonic: 'Actual minus Predicted' (A before P in alphabetical order). In OLS with intercept, Σe = 0."
    testedIn:
      - FPSC
      - PPSC
  - id: 9
    question: If Pearson's correlation coefficient between two variables is r = −0.70, what is the coefficient of determination R²?
    options:
      - "0.70"
      - −0.49
      - "0.30"
      - "0.49"
    answer: 3
    explanation: In simple linear regression, R² = r² = (−0.70)² = 0.49. This means 49% of the variation in Y is linearly explained by X, while the remaining 51% is unexplained residual variation.
    keyConcept: Coefficient of Determination (R²)
    examTip: R² is always non-negative (0 to 1) and never tells you whether the relationship is positive or negative.
    testedIn:
      - NTS
      - FPSC
      - PPSC
  - id: 10
    question: In a regression output where Total Sum of Squares SST = 200 and Error Sum of Squares SSE = 50, what are SSR and R²?
    options:
      - SSR = 50, R² = 0.75
      - SSR = 150, R² = 0.25
      - SSR = 150, R² = 0.75
      - SSR = 250, R² = 0.80
    answer: 2
    explanation: The variance decomposition identity states SST = SSR + SSE. Hence SSR = 200 − 50 = 150, and R² = SSR / SST = 150 / 200 = 0.75 (75% explained variance).
    keyConcept: Decomposition of Sums of Squares
    examTip: Equivalently, R² = 1 − (SSE / SST).
    testedIn:
      - FPSC
      - KPPSC
  - id: 11
    question: If the two regression coefficients are b_yx = 0.80 and b_xy = 0.45, what is the correlation coefficient r?
    options:
      - "0.36"
      - "0.625"
      - −0.60
      - "0.60"
    answer: 3
    explanation: "The product of the two regression slopes equals r²: r² = b_yx × b_xy = 0.80 × 0.45 = 0.36. Taking the square root and keeping the positive sign of the slopes yields r = +0.60."
    keyConcept: Product of Regression Coefficients
    examTip: Both b_yx and b_xy must always share the same sign, and their geometric mean equals |r|.
    testedIn:
      - FPSC
      - PPSC
      - KPPSC
  - id: 12
    question: Calculate Spearman's rank correlation coefficient for n = 5 pairs when the sum of squared rank differences is Σd² = 10.
    options:
      - "0.75"
      - "0.60"
      - "0.25"
      - "0.50"
    answer: 3
    explanation: With no ties, Spearman's ρ = 1 − [6Σd² / (n(n² − 1))] = 1 − [6(10) / (5 × 24)] = 1 − 60/120 = 0.50. Spearman captures any monotonic association, not strictly linear ones.
    keyConcept: Spearman's Rank Correlation
    examTip: When identical values create ties, assign average ranks and use Pearson's formula on the ranked scores.
    testedIn:
      - FPSC
      - PPSC
      - KPPSC
  - id: 13
    question: Why do analysts examine Adjusted R² instead of ordinary R² when comparing multiple regression models with different numbers of predictors?
    options:
      - Ordinary R² can drop when adding useful predictors
      - Adjusted R² is always larger than R²
      - Adjusted R² penalizes adding irrelevant predictors that fail to improve fit enough
      - Ordinary R² cannot exceed 0.50
    answer: 2
    explanation: Ordinary R² never decreases when variables are added—even pure noise raises it slightly. Adjusted R² accounts for degrees of freedom and drops when a new predictor adds less explanatory power than expected by chance.
    keyConcept: R² vs. Adjusted R²
    examTip: Adjusted R² can even be negative when a model fits worse than a horizontal mean line.
    testedIn:
      - FPSC
      - KPPSC
  - id: 14
    question: What does the Gauss-Markov theorem prove about Ordinary Least Squares (OLS) estimators under the classical linear model assumptions?
    options:
      - They have zero variance
      - They require no assumption on error correlation
      - They are always normally distributed
      - They are BLUE — Best Linear Unbiased Estimators
    answer: 3
    explanation: Under linearity, strict exogeneity, homoscedasticity, no autocorrelation, and no perfect multicollinearity, OLS achieves minimum variance among all linear unbiased estimators. Normality is NOT required for Gauss-Markov, only for exact finite-sample t/F tests.
    keyConcept: Gauss-Markov Theorem
    examTip: Best = minimum variance within the class of linear unbiased estimators.
    testedIn:
      - FPSC
      - KPPSC
      - PPSC
  - id: 15
    question: In regression diagnostics, what does a Variance Inflation Factor (VIF) of 5 correspond to in terms of predictor R_j²?
    options:
      - "0.95"
      - "0.80"
      - "0.20"
      - "0.50"
    answer: 1
    explanation: VIF_j = 1 / (1 − R_j²). Setting VIF = 5 gives 1 − R_j² = 0.20, so R_j² = 0.80. Eighty percent of that predictor's variance is explained by the other independent variables, signaling notable multicollinearity.
    keyConcept: Multicollinearity and VIF
    examTip: VIF = 1 means zero collinearity; rules of thumb flag VIF > 5 or > 10 as problematic.
    testedIn:
      - FPSC
      - KPPSC
  - id: 16
    question: What is the main statistical consequence of heteroscedasticity (non-constant error variance) on OLS regression estimates?
    options:
      - R² becomes negative automatically
      - Residuals stop summing to zero
      - OLS slope coefficients become severely biased
      - OLS remains unbiased, but standard errors are biased and estimates lose efficiency
    answer: 3
    explanation: Heteroscedasticity does not bias coefficient estimates, but OLS is no longer BLUE and conventional t- and F-tests become unreliable. Analysts typically apply White's robust standard errors or weighted least squares (WLS).
    keyConcept: Heteroscedasticity Consequences
    examTip: Look for a funnel/fan shape in the residual-versus-fitted-values scatter plot to detect heteroscedasticity visually.
    testedIn:
      - FPSC
      - KPPSC
  - id: 17
    question: "In time-series regression, a Durbin-Watson statistic close to 2.0 generally indicates:"
    options:
      - Strong negative first-order autocorrelation
      - Strong positive first-order autocorrelation
      - No significant first-order autocorrelation in residuals
      - Severe multicollinearity
    answer: 2
    explanation: Durbin-Watson ranges from 0 to 4 and approximates 2(1 − ρ). Values near 2 signal zero autocorrelation (ρ ≈ 0), values near 0 show positive autocorrelation, and values near 4 show negative autocorrelation.
    keyConcept: Durbin-Watson Test
    examTip: The DW test loses validity when lagged dependent variables appear among the regressors.
    testedIn:
      - FPSC
      - KPPSC
      - PPSC
  - id: 18
    question: A one-way ANOVA compares k = 4 treatment groups across N = 24 total observations. What are the degrees of freedom for Between-groups, Within-groups, and Total?
    options:
      - 4, 20, and 24
      - 4, 19, and 23
      - 3, 21, and 24
      - 3, 20, and 23
    answer: 3
    explanation: "df_between = k − 1 = 3, df_within = N − k = 24 − 4 = 20, and df_total = N − 1 = 23. Note they always add up: 3 + 20 = 23."
    keyConcept: One-Way ANOVA Degrees of Freedom
    examTip: Always verify df_between + df_within = df_total to catch arithmetic slips immediately.
    testedIn:
      - FPSC
      - PPSC
      - KPPSC
  - id: 19
    question: Using that ANOVA table (df_between = 3, df_within = 20), if SSB = 60 and SSW = 80, what is the F-statistic?
    options:
      - "20.00"
      - "5.00"
      - "0.75"
      - "3.00"
    answer: 1
    explanation: "Mean squares divide sums of squares by their df: MSB = 60/3 = 20, and MSW = 80/20 = 4. The F-ratio equals MSB / MSW = 20 / 4 = 5.00."
    keyConcept: ANOVA F-Statistic Calculation
    examTip: Never divide SSB by SSW directly—always convert to Mean Squares first.
    testedIn:
      - FPSC
      - PPSC
  - id: 20
    question: Which post-hoc procedure is commonly used after a significant one-way ANOVA to determine WHICH specific pairs of group means differ while controlling familywise error?
    options:
      - Tukey's HSD (Honestly Significant Difference)
      - Spearman's rank test
      - Shapiro-Wilk test
      - Durbin-Watson test
    answer: 0
    explanation: An overall significant F-test only states that at least one group mean differs. Tukey's HSD tests all pairwise comparisons while keeping the experiment-wide Type I error capped at α.
    keyConcept: ANOVA Post-Hoc Testing
    examTip: Running repeated unadjusted t-tests inflates the false-positive rate rapidly as k increases.
    testedIn:
      - FPSC
      - PPSC
      - KPPSC
  - id: 21
    question: Which experimental design principle removes systematic nuisance variation (such as plot fertility or patient age bracket) by grouping similar units together before assigning treatments?
    options:
      - Convenience assignment
      - Extrapolation
      - Blocking
      - Stepwise selection
    answer: 2
    explanation: In a Randomized Complete Block Design (RCBD), units are grouped into homogeneous blocks, and every treatment appears within each block. Blocking isolates nuisance variance, lowering residual error and raising F-test sensitivity.
    keyConcept: Randomized Complete Block Design
    examTip: Blocking is the experimental analog of stratified sampling and paired t-tests.
    testedIn:
      - FPSC
      - KPPSC
  - id: 22
    question: If correlation r between X and Y is 0.00, what must be concluded about their relationship?
    options:
      - X and Y are definitely independent
      - There is no LINEAR relationship, though a strong nonlinear pattern may still exist
      - Var(X) equals Var(Y)
      - Regression slope is infinite
    answer: 1
    explanation: Pearson's r detects linear association only. For example, Y = X² over symmetric values [−3, +3] yields r = 0 despite exact deterministic dependence; always inspect a scatter plot first.
    keyConcept: Linear Correlation Limitation
    examTip: Independence guarantees r = 0, but r = 0 does NOT guarantee independence (except for jointly normal variables).
    testedIn:
      - FPSC
      - PPSC
      - NTS
  - id: 23
    question: In regression analysis, what is the statistical danger of 'extrapolation'?
    options:
      - Applying the fitted line far outside the observed range of X assumes the linear relationship continues without evidence
      - Predictions inside the observed X range become biased
      - The correlation coefficient turns negative
      - R² drops to zero
    answer: 0
    explanation: Relationships that look linear over a limited domain frequently curve, saturate, or reverse beyond it. Predicting far outside the data range risks severe errors and hides structural changes.
    keyConcept: Interpolation vs. Extrapolation
    examTip: Predictions within observed data bounds (interpolation) are far safer than extrapolation.
    testedIn:
      - NTS
      - PPSC
  - id: 24
    question: What is the key statistical advantage of including an interaction term (X₁ × X₂) in a multiple regression model?
    options:
      - It allows the effect of X₁ on Y to depend on the level of X₂
      - It prevents overfitting
      - It guarantees homoscedasticity
      - It removes all outliers automatically
    answer: 0
    explanation: Without interaction, slopes are forced parallel (additive effects). An interaction term lets one predictor's marginal effect vary with the other—for instance, drug efficacy varying across age groups.
    keyConcept: Interaction Effects in Regression
    examTip: Always retain main effects X₁ and X₂ in the model whenever including their product X₁ × X₂ (hierarchy principle).
    testedIn:
      - FPSC
      - KPPSC
  - id: 25
    question: In a classical two-way ANOVA with replication, which three null hypotheses are simultaneously tested?
    options:
      - Mean, median, and mode equality
      - Slope, intercept, and residual mean
      - Main effect of Factor A, main effect of Factor B, and the A × B interaction effect
      - Normality, linearity, and homoscedasticity
    answer: 2
    explanation: Replication (multiple observations per cell) supplies within-cell error degrees of freedom, allowing separate F-tests for Factor A, Factor B, and whether the two factors interact jointly on the response.
    keyConcept: Two-Way ANOVA Structure
    examTip: Without replication (1 observation per cell), you cannot separate interaction from random error.
    testedIn:
      - FPSC
      - PPSC
      - KPPSC
---
