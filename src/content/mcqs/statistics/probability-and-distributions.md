---
title: Probability & Distributions — 25 Exam-Level MCQs
description: 25 unique exam-level MCQs covering probability axioms, Bayes' theorem, combinatorics, expected value, binomial, Poisson, normal, exponential, chi-square, and t distributions.
subject: statistics
subjectName: Statistics
topic: probability-and-distributions
topicName: Probability & Distributions
author: ExamHub.pk
updatedDate: "2026-12-26"
difficulty: Exam-Level
targetExams:
  - FPSC
  - PPSC
  - KPPSC
  - NTS
  - CSS
questions:
  - id: 1
    question: If P(A) = 0.40, P(B) = 0.50, and P(A ∩ B) = 0.15, what is P(A ∪ B)?
    options:
      - "0.65"
      - "0.75"
      - "0.85"
      - "0.90"
    answer: 1
    explanation: By the general addition rule, P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 0.40 + 0.50 − 0.15 = 0.75. Subtracting the intersection prevents double-counting outcomes shared by both events.
    keyConcept: General Addition Rule
    examTip: Only drop −P(A ∩ B) when the problem states events A and B are mutually exclusive.
    testedIn:
      - FPSC
      - NTS
      - PPSC
  - id: 2
    question: Using P(B) = 0.50 and P(A ∩ B) = 0.15, what is the conditional probability P(A | B)?
    options:
      - "0.25"
      - "0.30"
      - "0.375"
      - "0.65"
    answer: 1
    explanation: "Conditional probability restricts the sample space to event B: P(A | B) = P(A ∩ B) / P(B) = 0.15 / 0.50 = 0.30. Dividing by P(A) instead would wrongly compute P(B | A)."
    keyConcept: Conditional Probability
    examTip: The conditioning event (after the vertical bar) always goes in the denominator.
    testedIn:
      - FPSC
      - PPSC
      - KPPSC
  - id: 3
    question: If two events A and B both have strictly positive probabilities and are mutually exclusive, which statement is true?
    options:
      - P(A | B) = P(A)
      - P(A ∩ B) = P(A)P(B)
      - They cannot be independent
      - They must be independent
    answer: 2
    explanation: Mutually exclusive events have P(A ∩ B) = 0, whereas independence requires P(A ∩ B) = P(A)P(B) > 0. Knowing one occurred guarantees the other did not, proving strong dependence.
    keyConcept: Mutually Exclusive vs. Independent Events
    examTip: This is one of the most frequently tested conceptual traps in FPSC and CSS probability sections.
    testedIn:
      - FPSC
      - CSS
      - KPPSC
  - id: 4
    question: What is the probability of drawing a King OR a Heart from a standard 52-card deck in a single draw?
    options:
      - 1/4
      - 17/52
      - 4/13
      - 5/13
    answer: 2
    explanation: There are 4 Kings and 13 Hearts, with 1 card (King of Hearts) in both sets. Thus P = (4 + 13 − 1) / 52 = 16 / 52 = 4/13.
    keyConcept: Inclusion-Exclusion with Cards
    examTip: Always check whether overlapping cards exist before summing counts.
    testedIn:
      - NTS
      - PPSC
  - id: 5
    question: When two fair six-sided dice are rolled simultaneously, what is the probability that the sum of the faces equals 7?
    options:
      - 1/12
      - 7/36
      - 5/36
      - 1/6
    answer: 3
    explanation: "Out of 6 × 6 = 36 equally likely outcomes, six pairs sum to 7: (1,6), (2,5), (3,4), (4,3), (5,2), and (6,1). Hence P(sum = 7) = 6/36 = 1/6, the single most likely sum."
    keyConcept: Discrete Sample Space Counting
    examTip: Sums 2 and 12 each occur in 1 way; frequencies rise linearly up to 6 ways at sum 7.
    testedIn:
      - NTS
      - FPSC
      - PPSC
  - id: 6
    question: In how many distinct ways can a committee of 2 members be chosen from 6 candidates?
    options:
      - "36"
      - "15"
      - "12"
      - "30"
    answer: 1
    explanation: "Because committee roles are unordered, we use combinations: C(6,2) = 6! / (2! × 4!) = (6 × 5) / 2 = 15. Using permutations P(6,2) = 30 mistakenly counts (A,B) and (B,A) separately."
    keyConcept: Combinations vs. Permutations
    examTip: Order matters (roles, rankings, arrangements) → Permutation; Order does not matter (committees, hands) → Combination.
    testedIn:
      - NTS
      - PPSC
  - id: 7
    question: A disease affects 1% of a population. A test has 90% sensitivity (true positive) and 10% false positive rate. If a person tests positive, what is the posterior probability they actually have the disease?
    options:
      - 8.33%
      - 50.0%
      - 90.0%
      - 1.0%
    answer: 0
    explanation: By Bayes' theorem, P(D | +) = (0.01 × 0.90) / (0.01 × 0.90 + 0.99 × 0.10) = 0.009 / 0.108 = 1/12 ≈ 8.33%. Low base rate causes false positives from the healthy majority to outnumber true positives.
    keyConcept: Bayes' Theorem and Base-Rate Fallacy
    examTip: Build a quick 1,000-person tree (10 sick → 9+; 990 healthy → 99+) so P = 9/108 = 1/12 instantly.
    testedIn:
      - FPSC
      - CSS
      - KPPSC
  - id: 8
    question: A fair coin is tossed 4 times. What is the probability of obtaining exactly 2 heads?
    options:
      - "0.375"
      - "0.3125"
      - "0.250"
      - "0.500"
    answer: 0
    explanation: Under Binomial(n = 4, p = 0.5), P(X = 2) = C(4,2)(0.5)²(0.5)² = 6 × (1/16) = 6/16 = 3/8 = 0.375. Sixteen total sequences exist, six of which contain exactly two heads.
    keyConcept: Binomial Probability Mass Function
    examTip: Note that the peak of a symmetric binomial (p = 0.5) is always less than 0.5 once n ≥ 4.
    testedIn:
      - FPSC
      - NTS
      - PPSC
  - id: 9
    question: For a Binomial random variable with n = 100 trials and success probability p = 0.20, what are the mean and standard deviation?
    options:
      - Mean = 20, SD = 16
      - Mean = 20, SD = 2
      - Mean = 16, SD = 4
      - Mean = 20, SD = 4
    answer: 3
    explanation: For Binomial(n, p), E[X] = np = 100(0.20) = 20, and Var(X) = np(1 − p) = 100(0.20)(0.80) = 16. Taking the square root gives SD = √16 = 4.
    keyConcept: Binomial Mean and Variance
    examTip: Always check whether the option asks for variance (16) or standard deviation (4).
    testedIn:
      - FPSC
      - PPSC
      - KPPSC
  - id: 10
    question: Which discrete probability distribution satisfies the equality Mean = Variance = λ?
    options:
      - Geometric distribution
      - Binomial distribution
      - Hypergeometric distribution
      - Poisson distribution
    answer: 3
    explanation: The Poisson(λ) distribution models rare independent events occurring in a fixed interval of time or space, uniquely having E[X] = Var(X) = λ. In contrast, Binomial variance npq is always strictly smaller than its mean np.
    keyConcept: Poisson Distribution Property
    examTip: Overdispersion (Variance > Mean) in count data indicates Poisson may not fit; consider negative binomial.
    testedIn:
      - FPSC
      - PPSC
      - CSS
  - id: 11
    question: If customer arrivals follow a Poisson process with mean λ = 4 per hour, what is the probability of zero arrivals in a given hour?
    options:
      - e⁻²
      - 4e⁻⁴
      - 1 − e⁻⁴
      - e⁻⁴
    answer: 3
    explanation: The Poisson PMF is P(X = k) = (λᵏ e⁻λ) / k!. Setting k = 0 yields (4⁰ e⁻⁴) / 0! = e⁻⁴ ≈ 0.0183. Note that 1 − e⁻⁴ is the probability of at least one arrival.
    keyConcept: Poisson Zero-Event Probability
    examTip: Remember 0! = 1 and any positive number raised to the 0th power equals 1.
    testedIn:
      - FPSC
      - KPPSC
  - id: 12
    question: Which distribution models the number of successes obtained when drawing a sample WITHOUT replacement from a finite population?
    options:
      - Exponential distribution
      - Poisson distribution
      - Hypergeometric distribution
      - Binomial distribution
    answer: 2
    explanation: Sampling without replacement alters success probability on each draw, violating binomial independence. The hypergeometric distribution accounts for exact finite population counts (N items, K successes, n draws).
    keyConcept: Hypergeometric Distribution
    examTip: When sample size n is under 5% of population N, binomial approximates hypergeometric closely.
    testedIn:
      - FPSC
      - PPSC
  - id: 13
    question: Suppose a continuous random variable X follows a Uniform distribution on [2, 10]. What are its mean and variance?
    options:
      - Mean = 6, Variance = 8/12
      - Mean = 6, Variance = 64/12
      - Mean = 4, Variance = 64/12
      - Mean = 5, Variance = 16/12
    answer: 1
    explanation: For Uniform(a, b), E[X] = (a + b)/2 = (2 + 10)/2 = 6, and Var(X) = (b − a)² / 12 = (10 − 2)² / 12 = 64/12 = 16/3 ≈ 5.33.
    keyConcept: Continuous Uniform Distribution
    examTip: Don't confuse the denominator 12 in Uniform variance with 2 or 4.
    testedIn:
      - FPSC
      - KPPSC
  - id: 14
    question: Which continuous probability distribution possesses the memoryless property P(T > s + t | T > s) = P(T > t)?
    options:
      - Normal distribution
      - Student's t-distribution
      - Chi-square distribution
      - Exponential distribution
    answer: 3
    explanation: "The exponential distribution models waiting times between Poisson events and is the sole memoryless continuous distribution: remaining wait time does not depend on how long you have already waited. Its discrete counterpart is the geometric distribution."
    keyConcept: Memoryless Property
    examTip: Mean of Exponential(rate λ) equals 1/λ, and its standard deviation also equals 1/λ.
    testedIn:
      - FPSC
      - CSS
  - id: 15
    question: If X ~ Geometric(p = 0.25) counts trials until the first success, what is the expected number of trials E[X]?
    options:
      - "2"
      - "5"
      - "3"
      - "4"
    answer: 3
    explanation: When counting total trials including the first success, E[X] = 1/p = 1/0.25 = 4 trials. Rolling a fair die (p = 1/6) similarly averages 6 rolls until the first six appears.
    keyConcept: Geometric Distribution Expectation
    examTip: If counting failures BEFORE the first success, the mean drops by 1 to (1 − p)/p.
    testedIn:
      - FPSC
      - PPSC
  - id: 16
    question: A game pays Rs. 100 with probability 0.2, Rs. 20 with probability 0.5, and loses Rs. 50 with probability 0.3. What is its expected value?
    options:
      - Rs. 15
      - Rs. 30
      - Rs. 45
      - Rs. 25
    answer: 0
    explanation: Expected value equals Σ x·P(x) = 100(0.2) + 20(0.5) + (−50)(0.3) = 20 + 10 − 15 = Rs. 15. Verify probabilities sum to 1 (0.2 + 0.5 + 0.3 = 1.0).
    keyConcept: Expected Value of Discrete Variable
    examTip: Losses enter the formula with a negative sign; double-check probabilities sum to 1.0.
    testedIn:
      - NTS
      - PPSC
      - FPSC
  - id: 17
    question: If X and Y are independent random variables with Var(X) = 9 and Var(Y) = 16, what is the standard deviation of (X − Y)?
    options:
      - "5"
      - "1"
      - "25"
      - "7"
    answer: 0
    explanation: "For independent variables, variances ADD even when subtracting: Var(X − Y) = Var(X) + Var(Y) = 9 + 16 = 25. Taking the square root gives SD(X − Y) = √25 = 5, not 1."
    keyConcept: Variance of Sums and Differences
    examTip: Never subtract variances—uncertainty accumulates whether combining X + Y or X − Y.
    testedIn:
      - FPSC
      - KPPSC
      - CSS
  - id: 18
    question: For the standard normal variable Z ~ N(0, 1), what is the approximate probability P(Z > 1.96)?
    options:
      - "0.050"
      - "0.025"
      - "0.975"
      - "0.010"
    answer: 1
    explanation: The central 95% of the standard normal curve lies between −1.96 and +1.96, leaving 5% split equally across both tails. Thus the upper tail P(Z > 1.96) equals 0.025, while P(Z < 1.96) = 0.975.
    keyConcept: Standard Normal Tail Probabilities
    examTip: Memorize 1.645 (5% one-tail / 90% CI), 1.96 (2.5% one-tail / 95% CI), and 2.576 (0.5% one-tail / 99% CI).
    testedIn:
      - FPSC
      - PPSC
      - NTS
  - id: 19
    question: What are the mean and variance of a chi-square distribution χ²(k) with k degrees of freedom?
    options:
      - Mean = k − 1, Variance = 2(k − 1)
      - Mean = 2k, Variance = k
      - Mean = k, Variance = 2k
      - Mean = k, Variance = k
    answer: 2
    explanation: A χ²(k) variable equals the sum of k independent squared standard normal variables. Each Z² has mean 1 and variance 2, so summing k independent copies yields mean k and variance 2k.
    keyConcept: Chi-Square Distribution Moments
    examTip: As degrees of freedom k grow large, χ²(k) becomes more symmetric and approximates N(k, 2k).
    testedIn:
      - FPSC
      - CSS
      - KPPSC
  - id: 20
    question: Compared with the standard normal curve N(0, 1), how does Student's t-distribution with small degrees of freedom appear?
    options:
      - Symmetric around 0 with heavier (fatter) tails
      - Restricted to non-negative values
      - Identical in peak height and tail thickness
      - Skewed right with mean > 0
    answer: 0
    explanation: Student's t is bell-shaped and symmetric about zero, but estimating σ with sample s introduces extra uncertainty, creating heavier tails and a slightly lower peak. For ν > 2, its variance is ν / (ν − 2) > 1.
    keyConcept: Student's t vs. Normal Distribution
    examTip: As degrees of freedom approach infinity (practically > 30–100), t converges to the standard normal Z.
    testedIn:
      - FPSC
      - PPSC
      - CSS
  - id: 21
    question: What does the Central Limit Theorem (CLT) assert about the sampling distribution of the sample mean x̄ for sufficiently large n?
    options:
      - Sample variance converges to zero
      - The sample mean approximates a normal distribution with mean μ and SD σ/√n
      - The raw data automatically become normal
      - Only symmetric populations yield normal sample means
    answer: 1
    explanation: Regardless of the parent population's shape (provided finite variance exists), the distribution of x̄ across repeated large random samples approaches N(μ, σ²/n). Typically n ≥ 30 suffices unless skewness is extreme.
    keyConcept: Central Limit Theorem
    examTip: CLT governs the distribution of the sample mean (or sum), NOT the individual observations in the sample.
    testedIn:
      - FPSC
      - CSS
      - PPSC
  - id: 22
    question: What is the moment generating function (MGF) of a standard normal random variable Z ~ N(0, 1)?
    options:
      - e^(t²/2)
      - e^(λ(eᵗ − 1))
      - eᵗ
      - (1 − p + peᵗ)ⁿ
    answer: 0
    explanation: Computing E[e^(tZ)] by completing the square in the standard normal density yields M_Z(t) = e^(t²/2). Notice e^(λ(eᵗ−1)) belongs to Poisson(λ), and (q + peᵗ)ⁿ belongs to Binomial(n, p).
    keyConcept: Moment Generating Functions
    examTip: Derivatives of M(t) evaluated at t = 0 yield raw moments E[Xᵏ].
    testedIn:
      - FPSC
      - KPPSC
  - id: 23
    question: Under what condition can the Binomial(n, p) distribution be reasonably approximated by a Poisson(λ = np) distribution?
    options:
      - Small n, p ≈ 0.5
      - Large n, small p (rare events)
      - Any n provided p > 0.8
      - Only when variance exceeds mean
    answer: 1
    explanation: When trials n are large (typically n ≥ 20–50) and success probability p is very small (p ≤ 0.05) such that λ = np stays moderate, the binomial PMF converges closely to the Poisson(λ) PMF.
    keyConcept: Poisson Approximation to Binomial
    examTip: Conversely, when both np ≥ 5 and n(1 − p) ≥ 5, use the Normal approximation to Binomial.
    testedIn:
      - FPSC
      - PPSC
      - KPPSC
  - id: 24
    question: For any continuous random variable X, what is the exact probability that X equals a single specified value c, i.e., P(X = c)?
    options:
      - 1/n
      - "0.5"
      - "0"
      - Equal to f(c)
    answer: 2
    explanation: For continuous variables, probability equals area under the density curve over an interval. A single point has zero width, so ∫ from c to c of f(x)dx = 0; therefore P(a ≤ X ≤ b) = P(a < X < b).
    keyConcept: Continuous Probability Density vs. Mass
    examTip: The density f(x) can exceed 1 on narrow intervals (e.g., Uniform[0, 0.5] has f(x) = 2), as long as total area = 1.
    testedIn:
      - PPSC
      - KPPSC
      - FPSC
  - id: 25
    question: Which distribution is specifically defined as the ratio of two independent chi-square random variables divided by their respective degrees of freedom?
    options:
      - Exponential distribution
      - Gamma distribution
      - F-distribution
      - Student's t-distribution
    answer: 2
    explanation: F(ν₁, ν₂) = (χ₁² / ν₁) / (χ₂² / ν₂). It takes only non-negative values, is right-skewed, and underpins ANOVA variance-ratio tests and joint significance tests in multiple regression.
    keyConcept: Construction of the F-Distribution
    examTip: Remember the squared relation F(1, ν) = t²(ν) connecting one-df F tests to t-tests.
    testedIn:
      - FPSC
      - CSS
      - KPPSC
---
