---
title: Capital Markets & Risk Management — 25 Exam-Level MCQs
description: 25 unique exam-level MCQs covering portfolio theory, Sharpe/Treynor/Jensen metrics, duration, derivatives, put-call parity, EMH, VaR, and PSX capital markets.
subject: finance
subjectName: Finance
topic: capital-markets-and-risk-management
topicName: Capital Markets & Risk Management
author: ExamHub.pk
updatedDate: "2026-12-26"
difficulty: Exam-Level
targetExams:
  - FPSC
  - PPSC
  - NTS
  - CSS
questions:
  - id: 1
    question: A portfolio invests 60% in Stock A (expected return 10%) and 40% in Stock B (expected return 15%). What is the portfolio's expected return?
    options:
      - 12.0%
      - 12.5%
      - 13.0%
      - 11.5%
    answer: 0
    explanation: "Portfolio expected return is a simple weighted average: E(Rp) = 0.60(10%) + 0.40(15%) = 6.0% + 6.0% = 12.0%. Unlike variance, expected return does not depend on correlation."
    keyConcept: Portfolio Expected Return
    examTip: Check weights sum to 1.0 (0.60 + 0.40 = 1.00) and verify result lies between 10% and 15%.
    testedIn:
      - NTS
      - PPSC
      - FPSC
  - id: 2
    question: Two stocks each have a standard deviation of 20%, equal 50/50 weights, and zero correlation (ρ = 0). What is the approximate portfolio standard deviation?
    options:
      - 20.0%
      - 14.1%
      - 10.0%
      - 28.3%
    answer: 1
    explanation: Var(p) = (0.5)²(20)² + (0.5)²(20)² + 0 = 100 + 100 = 200. Taking the square root yields σp = √200 ≈ 14.14%, illustrating diversification cutting risk nearly 30%.
    keyConcept: Portfolio Variance and Diversification
    examTip: Only when ρ = +1.0 does portfolio SD equal the weighted average of individual SDs (no benefit).
    testedIn:
      - FPSC
      - CSS
      - PPSC
  - id: 3
    question: A mutual fund earned 14% with standard deviation 16% when the risk-free rate was 6%. What is its Sharpe Ratio?
    options:
      - "0.88"
      - "0.38"
      - "0.50"
      - "1.25"
    answer: 2
    explanation: Sharpe Ratio = (Rₚ − R_f) / σₚ = (14% − 6%) / 16% = 8% / 16% = 0.50. It measures excess return earned per unit of TOTAL risk (suitable for undiversified portfolios).
    keyConcept: Sharpe Ratio
    examTip: Sharpe uses TOTAL risk (σ); Treynor uses SYSTEMATIC risk (β).
    testedIn:
      - FPSC
      - CSS
      - PPSC
  - id: 4
    question: If that same fund (return 14%, R_f = 6%) has a portfolio beta of 0.8, what is its Treynor Ratio?
    options:
      - 6.4%
      - 17.5%
      - 10.0%
      - 8.0%
    answer: 2
    explanation: Treynor Ratio = (Rₚ − R_f) / βₚ = (14% − 6%) / 0.8 = 10.0%. Treynor is best when evaluating a single sub-portfolio held inside a larger, well-diversified overall portfolio.
    keyConcept: Treynor Ratio
    examTip: Never divide by β for an undiversified single-stock gamble because Treynor ignores idiosyncratic risk.
    testedIn:
      - FPSC
      - CSS
  - id: 5
    question: A portfolio achieved 15% return with β = 1.2 when R_f = 5% and market return Rₘ = 11%. What is Jensen's Alpha (α)?
    options:
      - +2.8%
      - −1.2%
      - +4.0%
      - +1.8%
    answer: 0
    explanation: CAPM benchmark return = 5% + 1.2(11% − 5%) = 5% + 7.2% = 12.2%. Alpha = Actual − Expected = 15.0% − 12.2% = +2.8%, indicating manager outperformance above risk-adjusted expectations.
    keyConcept: Jensen's Alpha
    examTip: Positive alpha plots strictly ABOVE the Security Market Line (SML).
    testedIn:
      - FPSC
      - CSS
      - PPSC
  - id: 6
    question: A bond has a Macaulay Duration of 5.0 years and trades at an annual-compounded YTM of 10%. What is its Modified Duration?
    options:
      - "4.55"
      - "5.00"
      - "5.50"
      - "4.00"
    answer: 0
    explanation: Modified Duration = Macaulay Duration / (1 + YTM/m) = 5.0 / 1.10 = 4.55. A 1% (100 bps) rise in yield lowers the bond's price by roughly 4.55% (first-order linear approximation).
    keyConcept: Bond Modified Duration
    examTip: Convexity accounts for the curvature error so actual bond price falls slightly less than duration predicts when rates rise.
    testedIn:
      - FPSC
      - CSS
  - id: 7
    question: By Put-Call Parity for European options on a non-dividend stock (C + PV(K) = P + S), if S = 100, PV(K) = 95, and Call price C = 10, what must the Put price P be?
    options:
      - "5"
      - "20"
      - "10"
      - "15"
    answer: 0
    explanation: Rearranging Put-Call Parity gives P = C + PV(K) − S = 10 + 95 − 100 = 5. Any violation creates a riskless arbitrage opportunity.
    keyConcept: Put-Call Parity
    examTip: "Mnemonic: 'Cows + Cash (PV of strike) = Puts + Stock'."
    testedIn:
      - FPSC
      - CSS
  - id: 8
    question: An investor buys a call option with strike price K = Rs. 50 for a premium of Rs. 4. If the stock closes at Rs. 62 at expiration, what is the NET profit per share?
    options:
      - Rs. 12
      - Rs. 4
      - Rs. 8
      - Rs. −4
    answer: 2
    explanation: Intrinsic payoff at expiry = max(62 − 50, 0) = Rs. 12. Subtracting the Rs. 4 premium paid initially yields a net profit of Rs. 8 per share.
    keyConcept: Call Option Payoff vs. Profit
    examTip: Breakeven stock price for a call buyer is K + Premium (Rs. 54 here).
    testedIn:
      - FPSC
      - PPSC
      - NTS
  - id: 9
    question: Which feature sharply distinguishes exchange-traded FUTURES contracts from over-the-counter (OTC) FORWARD contracts?
    options:
      - Forwards trade exclusively on stock exchanges
      - Futures carry higher counterparty default risk
      - Only forwards lock in a future price
      - Futures are standardized, cleared through a clearinghouse, and marked to market daily to minimize default risk
    answer: 3
    explanation: Daily mark-to-market settlement plus initial/maintenance margin requirements through an exchange clearinghouse virtually eliminate counterparty credit risk, unlike customized private forwards settled only at maturity.
    keyConcept: Futures vs. Forwards
    examTip: Remember forwards suit bespoke corporate hedging needs; futures suit liquid, standardized trading.
    testedIn:
      - FPSC
      - PPSC
      - CSS
  - id: 10
    question: According to the SEMI-STRONG form of the Efficient Market Hypothesis (EMH), which information is ALREADY fully reflected in stock prices?
    options:
      - All publicly available information (earnings, news, financial statements)
      - Zero information at all
      - Non-public corporate insider information too
      - Only historical stock prices and volume
    answer: 0
    explanation: Under semi-strong efficiency, neither technical analysis nor fundamental analysis of public filings consistently beats the market. Only private insider trading could generate abnormal returns (ruled out only under strong-form EMH).
    keyConcept: Efficient Market Hypothesis Forms
    examTip: Weak = past prices; Semi-strong = all public info; Strong = public + private insider info.
    testedIn:
      - FPSC
      - CSS
      - PPSC
  - id: 11
    question: Which market trades short-term debt instruments maturing in ONE year or less, such as Treasury Bills, Commercial Paper, and Repos?
    options:
      - Primary equity market
      - Money market
      - Derivatives exchange
      - Capital market
    answer: 1
    explanation: Money markets supply short-term liquidity and low-risk cash management (maturities ≤ 1 year). Capital markets trade long-term debt (bonds/PIBs) and equities exceeding one year.
    keyConcept: Money Market vs. Capital Market
    examTip: High liquidity and low price volatility make money-market funds ideal parking vehicles for corporate cash.
    testedIn:
      - PPSC
      - NTS
      - FPSC
  - id: 12
    question: What is the key difference between a 'Primary Market' and a 'Secondary Market'?
    options:
      - Only banks can trade in secondary markets
      - Secondary markets create new corporate capital directly every trade
      - Primary deals only in foreign currencies
      - Primary markets issue brand-new securities where proceeds go to the issuing firm (e.g., IPO); secondary markets trade existing securities among investors
    answer: 3
    explanation: Companies receive fresh cash only in primary offerings (IPOs, rights issues, bond flotations). Exchanges like PSX mostly operate as secondary markets providing liquidity and continuous price discovery.
    keyConcept: Primary vs. Secondary Markets
    examTip: Vibrant secondary markets lower the cost of capital in primary markets because investors value easy exit.
    testedIn:
      - PPSC
      - NTS
      - FPSC
  - id: 13
    question: Which weighting methodology is used to construct Pakistan Stock Exchange's flagship KSE-100 Index?
    options:
      - Dividend-yield weighted
      - Free-float market capitalization weighted
      - Price-weighted (like Dow Jones)
      - Equal-weighted across all stocks
    answer: 1
    explanation: Since 2012, the KSE-100 index uses free-float market cap—counting only shares readily tradable by the public rather than locked sponsor holdings—to mirror investable market performance accurately.
    keyConcept: KSE-100 Index Construction
    examTip: Launched in 1991, the KSE-100 selects top-ranked companies by market cap plus the largest firm from each sector.
    testedIn:
      - FPSC
      - PPSC
      - NTS
  - id: 14
    question: What does a '1-day 95% Value at Risk (VaR) of Rs. 5 million' communicate to a bank's risk committee?
    options:
      - Average loss during crashes is capped at Rs. 5 million
      - Expected daily profit is Rs. 5 million
      - Under normal market conditions, there is a 5% probability that daily portfolio losses will EXCEED Rs. 5 million
      - The absolute worst loss possible is Rs. 5 million
    answer: 2
    explanation: VaR states a threshold loss at a given confidence level and horizon, NOT a ceiling on worst-case tail loss. Expected Shortfall (CVaR) measures the average loss when VaR is breached.
    keyConcept: Value at Risk (VaR) Meaning
    examTip: One classic criticism of VaR is ignoring tail severity beyond the 95% or 99% cutoff.
    testedIn:
      - FPSC
      - CSS
  - id: 15
    question: What is the beta (β) of a well-diversified market portfolio and of a truly risk-free asset, respectively?
    options:
      - 1 and −1
      - 1 and 0
      - 0 and 1
      - 2 and 0.5
    answer: 1
    explanation: Beta measures sensitivity relative to the overall market, so the market's beta against itself equals 1.0 by definition. A risk-free asset has zero covariance with the market, giving β = 0.
    keyConcept: Beta Benchmarks
    examTip: Defensive stocks (utilities, staples) usually carry β < 1; cyclical tech/luxury stocks carry β > 1.
    testedIn:
      - NTS
      - PPSC
      - FPSC
  - id: 16
    question: In a plain-vanilla Interest Rate Swap, what do the two counterparties normally exchange?
    options:
      - Domestic currency cash notes
      - A fixed interest-rate payment stream for a floating interest-rate payment stream on the same notional principal
      - Physical gold for crude oil
      - Common stock for preferred stock
    answer: 1
    explanation: Notional principal itself does NOT change hands—only net periodic interest differences are settled. Firms swap floating debt into fixed payments (or vice versa) to hedge rate exposure.
    keyConcept: Interest Rate Swaps
    examTip: Currency swaps differ from interest-rate swaps because notional principals in two currencies ARE exchanged.
    testedIn:
      - FPSC
      - CSS
  - id: 17
    question: Which financial derivative acts like an insurance contract protecting a bondholder against default by a specific corporate or sovereign issuer?
    options:
      - Equity warrant
      - Treasury strip
      - Credit Default Swap (CDS)
      - Index future
    answer: 2
    explanation: In a CDS, the protection buyer pays periodic premiums to the seller; if a specified credit event (default/restructuring) occurs, the seller compensates the loss on the referenced bond.
    keyConcept: Credit Default Swaps (CDS)
    examTip: CDS spreads widen sharply when investors fear sovereign or corporate insolvency.
    testedIn:
      - FPSC
      - CSS
  - id: 18
    question: What does 'short selling' a stock allow a bearish investor to do?
    options:
      - Earn risk-free bank interest with zero loss risk
      - Borrow shares, sell them today at a higher price, and aim to buy them back cheaper later to close the position
      - Avoid margin requirements completely
      - Profit only if the share price rises
    answer: 1
    explanation: Short sellers have capped maximum profit (if stock drops to Rs. 0) but theoretically UNLIMITED loss risk because stock prices can climb indefinitely, triggering margin calls and short squeezes.
    keyConcept: Short Selling Mechanics and Risk
    examTip: Short sellers must also reimburse any dividends declared while the borrowed shares remain open.
    testedIn:
      - FPSC
      - PPSC
  - id: 19
    question: Which term describes a futures market where longer-dated futures prices trade ABOVE the current spot price (upward-sloping forward curve)?
    options:
      - Arbitrage parity
      - Contango
      - Default inversion
      - Backwardation
    answer: 1
    explanation: Contango occurs naturally when storage, insurance, and financing carry costs push deferred futures prices above spot. Backwardation occurs when immediate scarcity or high convenience yield flips futures below spot.
    keyConcept: Contango vs. Backwardation
    examTip: As expiration approaches, both contango and backwardation futures prices converge onto the spot price.
    testedIn:
      - FPSC
      - CSS
  - id: 20
    question: What distinguishes a 'Eurobond' from a 'Foreign Bond'?
    options:
      - A Eurobond is denominated in a currency DIFFERENT from the country where it is issued; a Foreign Bond is issued by a foreign borrower in the local market's currency
      - Foreign bonds have no maturity date
      - Eurobonds can only be issued in Euros
      - Eurobonds are strictly tax-exempt equities
    answer: 0
    explanation: A USD bond sold by Pakistan in London is a Eurodollar bond (Eurobond), whereas a USD bond sold by a Japanese firm inside the US is a Foreign Bond ('Yankee bond').
    keyConcept: Eurobond vs. Foreign Bond
    examTip: "Famous foreign bond nicknames: Yankee (US), Samurai (Japan), Bulldog (UK), Panda (China)."
    testedIn:
      - FPSC
      - CSS
  - id: 21
    question: On the Capital Market Line (CML) vs. the Security Market Line (SML), which risk metric appears on each horizontal axis?
    options:
      - Both plot duration
      - Both plot beta (β)
      - CML plots variance; SML plots dividend yield
      - CML plots total standard deviation (σ); SML plots systematic risk beta (β)
    answer: 3
    explanation: CML applies strictly to efficient diversified portfolios (priced by σ), whereas SML graphs the CAPM relation for ANY individual asset or portfolio (priced strictly by β).
    keyConcept: CML vs. SML
    examTip: An individual stock can sit far right of the CML (uncompensated unique risk) yet sit cleanly on the SML.
    testedIn:
      - FPSC
      - CSS
  - id: 22
    question: In bond markets, what causes 'reinvestment risk'?
    options:
      - The issuer defaulting on principal
      - Stock markets closing early
      - Currency appreciation only
      - Future coupons having to be reinvested at LOWER interest rates than the bond's original yield
    answer: 3
    explanation: When market rates fall, bond prices jump (good), but incoming coupons earn less upon reinvestment (bad). Zero-coupon bonds eliminate coupon reinvestment risk entirely.
    keyConcept: Reinvestment Risk vs. Price Risk
    examTip: Price risk and reinvestment risk move in opposite directions; duration matching balances them (immunization).
    testedIn:
      - FPSC
      - PPSC
  - id: 23
    question: What does a 'normal' upward-sloping sovereign yield curve usually imply about maturities?
    options:
      - Recession is guaranteed within 30 days
      - All bonds share identical yields
      - Longer-maturity bonds carry higher yields than short-term bills due to term/inflation premiums
      - Short-term yields are higher than long-term yields
    answer: 2
    explanation: Investors typically demand extra compensation for locking capital longer and bearing greater inflation/duration risk. Conversely, an inverted yield curve (short > long) often precedes economic slowdowns.
    keyConcept: Yield Curve Shapes
    examTip: "Three major theories explain curve shapes: Expectations, Liquidity Preference, and Market Segmentation."
    testedIn:
      - FPSC
      - CSS
      - PPSC
  - id: 24
    question: What is 'loss aversion' in behavioral finance (Kahneman & Tversky's Prospect Theory)?
    options:
      - People always sell losing stocks immediately
      - Investors care strictly about variance
      - Investors ignore taxes
      - The psychological pain of a loss feels roughly twice as intense as the pleasure of an equal-sized gain
    answer: 3
    explanation: Prospect Theory shows an S-shaped value function steeper for losses than gains, explaining the disposition effect—where investors hold falling stocks too long hoping to break even while selling winners too early.
    keyConcept: Behavioral Finance — Prospect Theory
    examTip: Overconfidence, herding, anchoring, and confirmation bias also cause real markets to deviate from pure EMH.
    testedIn:
      - CSS
      - FPSC
  - id: 25
    question: In risk management, what does 'pure risk' differ from 'speculative risk'?
    options:
      - Both guarantee positive expected return
      - Speculative risk is covered by standard fire insurance
      - Pure risk creates stock market profits
      - Pure risk offers only the possibility of loss or no loss (insurable); speculative risk includes chance of loss, no loss, OR gain
    answer: 3
    explanation: Fire, theft, and premature death are pure risks suitable for insurance pooling. Buying equities, opening a business, or trading FX are speculative risks that cannot be insured conventionally.
    keyConcept: Pure vs. Speculative Risk
    examTip: Only pure risks satisfy commercial insurability; speculative risks are managed via hedging or diversification.
    testedIn:
      - PPSC
      - FPSC
      - NTS
---
