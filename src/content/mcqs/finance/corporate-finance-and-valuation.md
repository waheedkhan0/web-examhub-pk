---
title: Corporate Finance & Valuation — 25 Exam-Level MCQs
description: 25 unique exam-level MCQs covering time value of money, CAPM, WACC, capital budgeting, DuPont analysis, working capital, dividends, and capital structure theories.
subject: finance
subjectName: Finance
topic: corporate-finance-and-valuation
topicName: Corporate Finance & Valuation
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
    question: If Rs. 10,000 is invested at 10% interest compounded annually for 2 years, what is its future value?
    options:
      - Rs. 12,100
      - Rs. 12,000
      - Rs. 11,000
      - Rs. 12,200
    answer: 0
    explanation: FV = PV(1 + r)ⁿ = 10,000 × (1.10)² = 10,000 × 1.21 = Rs. 12,100. The extra Rs. 100 over simple interest (Rs. 12,000) is interest earned on Year 1's Rs. 1,000 interest.
    keyConcept: Compound Future Value
    examTip: Always compare simple vs. compound growth to spot the 'interest-on-interest' component quickly.
    testedIn:
      - NTS
      - PPSC
      - FPSC
  - id: 2
    question: Using the Rule of 72, approximately how many years will it take an investment to double at a 9% annual compound return?
    options:
      - 6 years
      - 8 years
      - 9 years
      - 7 years
    answer: 1
    explanation: Rule of 72 estimates doubling time as 72 / r (in %) = 72 / 9 = 8 years. Exact compounding confirms (1.09)⁸ ≈ 1.993, virtually doubling the principal.
    keyConcept: Rule of 72 Approximation
    examTip: The Rule of 72 works best for annual rates between 4% and 15%.
    testedIn:
      - NTS
      - PPSC
  - id: 3
    question: What is the Effective Annual Rate (EAR) of a 12% nominal annual interest rate compounded semi-annually?
    options:
      - 12.68%
      - 12.00%
      - 12.36%
      - 12.55%
    answer: 2
    explanation: EAR = (1 + i/m)ᵐ − 1 = (1 + 0.12/2)² − 1 = (1.06)² − 1 = 1.1236 − 1 = 12.36%. More frequent compounding raises EAR above the quoted APR.
    keyConcept: Effective Annual Rate (EAR)
    examTip: Always convert nominal rates with different compounding frequencies into EAR before comparing loan offers.
    testedIn:
      - FPSC
      - PPSC
      - CSS
  - id: 4
    question: What is the present value of a level perpetuity paying Rs. 500 every year forever at a discount rate of 10%?
    options:
      - Rs. 500
      - Rs. 5,000
      - Rs. 2,500
      - Rs. 50,000
    answer: 1
    explanation: PV of a perpetuity = Cash Flow / r = 500 / 0.10 = Rs. 5,000. Receiving Rs. 500 annually equals the 10% perpetual return on a Rs. 5,000 principal.
    keyConcept: Perpetuity Valuation
    examTip: "If the first payment arrives immediately (perpetuity due), add one extra payment: C + C/r."
    testedIn:
      - FPSC
      - PPSC
      - NTS
  - id: 5
    question: A stock will pay a dividend of D₁ = Rs. 4 next year, expected to grow constantly at g = 4%. If the required return is r = 12%, what is its intrinsic value under the Gordon Growth Model?
    options:
      - Rs. 100.00
      - Rs. 52.00
      - Rs. 33.33
      - Rs. 50.00
    answer: 3
    explanation: P₀ = D₁ / (r − g) = 4 / (0.12 − 0.04) = 4 / 0.08 = Rs. 50.00. Notice the model requires r > g strictly and uses next year's dividend D₁, not D₀.
    keyConcept: Gordon Growth Dividend Discount Model
    examTip: If a question gives the JUST-paid dividend D₀, multiply by (1 + g) first to get D₁.
    testedIn:
      - FPSC
      - CSS
      - PPSC
  - id: 6
    question: If the risk-free rate is 6%, market risk premium (Rₘ − R_f) is 8%, and a stock's beta is 1.5, what is its required return under CAPM?
    options:
      - 16.0%
      - 14.0%
      - 18.0%
      - 20.0%
    answer: 2
    explanation: CAPM gives E(R) = R_f + β(Rₘ − R_f) = 6% + 1.5(8%) = 6% + 12% = 18.0%. Notice the problem gave the market risk premium (8%) directly, not raw Rₘ.
    keyConcept: CAPM Expected Return Calculation
    examTip: Read carefully whether 'market return Rₘ' or 'market risk premium (Rₘ − R_f)' is given!
    testedIn:
      - FPSC
      - CSS
      - PPSC
  - id: 7
    question: A firm is financed 60% with equity (cost 15%) and 40% with debt (pre-tax cost 10%). At a 30% corporate tax rate, what is its WACC?
    options:
      - 13.0%
      - 12.2%
      - 11.8%
      - 10.5%
    answer: 2
    explanation: After-tax cost of debt is 10%(1 − 0.30) = 7.0%. Thus WACC = 0.60(15%) + 0.40(7.0%) = 9.0% + 2.8% = 11.8%. Use market-value weights whenever available.
    keyConcept: Weighted Average Cost of Capital (WACC)
    examTip: Equity returns receive NO tax shield, so never multiply cost of equity by (1 − T).
    testedIn:
      - FPSC
      - CSS
      - PPSC
  - id: 8
    question: A project costs Rs. 100,000 today and returns a single cash inflow of Rs. 121,000 in 2 years. At a 10% discount rate, what are its NPV and IRR?
    options:
      - NPV = Rs. 0; IRR = 10%
      - NPV = Rs. −10,000; IRR = 8%
      - NPV = Rs. 21,000; IRR = 10%
      - NPV = Rs. 10,000; IRR = 12%
    answer: 0
    explanation: PV = 121,000 / (1.10)² = 121,000 / 1.21 = Rs. 100,000. Thus NPV = 100,000 − 100,000 = Rs. 0, which by definition means the discount rate (10%) equals the IRR.
    keyConcept: Relationship Between NPV and IRR
    examTip: Accept a project when NPV > 0, which corresponds to IRR > WACC for conventional cash flows.
    testedIn:
      - FPSC
      - PPSC
      - NTS
  - id: 9
    question: A project requires an initial Rs. 80,000 outlay and generates Rs. 20,000 annually for 6 years. What is its simple Payback Period?
    options:
      - 3.5 years
      - 4.0 years
      - 3.0 years
      - 6.0 years
    answer: 1
    explanation: With level cash inflows, Payback = Initial Investment / Annual Cash Inflow = 80,000 / 20,000 = 4.0 years. Payback ignores both the time value of money and cash flows earned after year 4.
    keyConcept: Payback Period Criterion
    examTip: Discounted payback fixes the TVM flaw but still ignores post-payback cash flows.
    testedIn:
      - NTS
      - PPSC
      - FPSC
  - id: 10
    question: If a capital project requires Rs. 120,000 initially and the present value of future cash inflows is Rs. 132,000, what is its Profitability Index (PI)?
    options:
      - "0.10"
      - "1.10"
      - "0.91"
      - "1.20"
    answer: 1
    explanation: PI = PV of Future Inflows / Initial Investment = 132,000 / 120,000 = 1.10. A PI above 1.0 mirrors positive NPV and is especially helpful for ranking projects under capital rationing.
    keyConcept: Profitability Index (PI)
    examTip: PI measures present value created per rupee invested; NPV measures total rupee wealth added.
    testedIn:
      - FPSC
      - PPSC
      - CSS
  - id: 11
    question: Under DuPont analysis, if Net Profit Margin = 5%, Total Asset Turnover = 2.0, and Equity Multiplier = 1.5, what is Return on Equity (ROE)?
    options:
      - 15.0%
      - 10.0%
      - 12.5%
      - 17.5%
    answer: 0
    explanation: ROE = Margin × Asset Turnover × Equity Multiplier = 5% × 2.0 × 1.5 = 15.0%. Decomposing ROE exposes whether returns come from profitability, efficiency, or financial leverage.
    keyConcept: Three-Step DuPont ROE Model
    examTip: Higher Equity Multiplier (Assets / Equity) lifts ROE during good times but amplifies losses during downturns.
    testedIn:
      - FPSC
      - CSS
      - PPSC
  - id: 12
    question: A company earns ROE of 15% and pays out 40% of its earnings as dividends. What is its Sustainable Growth Rate (SGR) without issuing new external equity?
    options:
      - 9.0%
      - 21.0%
      - 15.0%
      - 6.0%
    answer: 0
    explanation: Retention ratio b = 1 − payout = 1 − 0.40 = 0.60. Thus SGR = ROE × b = 15% × 0.60 = 9.0%. Retaining earnings lets assets and equity grow steadily at 9% while keeping leverage constant.
    keyConcept: Sustainable Growth Rate (SGR)
    examTip: Memorize SGR = ROE × (1 − Dividend Payout Ratio).
    testedIn:
      - FPSC
      - CSS
  - id: 13
    question: A firm has EBIT = Rs. 200,000 and annual interest expense = Rs. 50,000. What is its Degree of Financial Leverage (DFL)?
    options:
      - "1.33"
      - "4.00"
      - "1.25"
      - "1.50"
    answer: 0
    explanation: DFL = EBIT / (EBIT − Interest) = 200,000 / 150,000 = 1.33. Thus a 10% jump in EBIT translates into roughly a 13.3% gain in Earnings Per Share (assuming no preferred dividends).
    keyConcept: Degree of Financial Leverage (DFL)
    examTip: Notice that 4.00 is the Interest Coverage Ratio (Times Interest Earned), NOT DFL!
    testedIn:
      - FPSC
      - PPSC
      - CSS
  - id: 14
    question: Given Days Inventory Outstanding (DIO) = 40, Days Sales Outstanding (DSO) = 30, and Days Payable Outstanding (DPO) = 25, what is the Cash Conversion Cycle (CCC)?
    options:
      - 95 days
      - 70 days
      - 45 days
      - 35 days
    answer: 2
    explanation: CCC = DIO + DSO − DPO = 40 + 30 − 25 = 45 days. This represents the net days cash remains tied up in working capital between paying suppliers and collecting from customers.
    keyConcept: Cash Conversion Cycle (CCC)
    examTip: A negative CCC (like major supermarkets or Amazon) means customers pay before suppliers must be paid.
    testedIn:
      - FPSC
      - PPSC
      - NTS
  - id: 15
    question: According to the Pecking Order Theory of capital structure (Myers & Majluf), in what sequence do managers prefer to raise capital?
    options:
      - New equity → Debt → Retained earnings
      - Retained earnings (internal) → Debt → New external equity
      - Debt → New equity → Retained earnings
      - Preferred stock → Common stock → Cash reserves
    answer: 1
    explanation: Because of asymmetric information, issuing new shares signals possible overvaluation and faces adverse selection. Managers therefore tap internal funds first, then debt, and issue new equity only as a last resort.
    keyConcept: Pecking Order Theory
    examTip: Contrast Pecking Order with Trade-Off Theory, which balances debt's tax shield against bankruptcy costs.
    testedIn:
      - FPSC
      - CSS
  - id: 16
    question: Under Modigliani-Miller (MM) Proposition I WITH corporate taxes (ignoring financial distress), how does adding debt affect firm value?
    options:
      - Leaves firm value completely unchanged
      - Eliminates equity cost entirely
      - Decreases firm value by the tax rate
      - Increases firm value by the present value of the interest tax shield (V_L = V_U + T × D)
    answer: 3
    explanation: Because interest payments are tax-deductible while dividends are not, government effectively subsidizes debt financing. With perpetual riskless debt, levered firm value exceeds unlevered value by T × D.
    keyConcept: Modigliani-Miller with Taxes
    examTip: Real-world firms stop short of 100% debt due to bankruptcy costs and agency conflicts (Trade-Off Theory).
    testedIn:
      - FPSC
      - CSS
  - id: 17
    question: When comparing mutually exclusive projects with DIFFERENT lifespans (e.g., 3 years vs. 6 years) that will be continually replaced, which metric resolves the comparison properly?
    options:
      - Raw unadjusted NPV
      - Accounting rate of return
      - Simple payback period
      - Equivalent Annual Annuity (EAA) or Replacement Chain NPV
    answer: 3
    explanation: Comparing raw NPV across unequal lives unfairly favors the longer project unless replacement cycles are aligned. EAA converts each project's NPV into an equivalent annual cash flow for apples-to-apples ranking.
    keyConcept: Unequal-Life Capital Budgeting
    examTip: Choose the project with the highest positive EAA (or lowest equivalent annual cost for machines).
    testedIn:
      - FPSC
      - CSS
  - id: 18
    question: What fundamental flaw does the Internal Rate of Return (IRR) method suffer when evaluating non-conventional projects with multiple sign changes in cash flows?
    options:
      - It requires no cash flow forecast
      - It always yields zero
      - It ignores the initial outlay
      - It can produce multiple distinct IRRs (or no real IRR)
    answer: 3
    explanation: By Descartes' rule of signs, each sign reversal in a project's cash flow stream (e.g., −, +, −) can generate another real root, leaving multiple IRRs. NPV avoids this ambiguity completely.
    keyConcept: Multiple IRR Pitfall
    examTip: Also remember IRR assumes interim inflows reinvest at the IRR itself, whereas NPV assumes reinvestment at WACC.
    testedIn:
      - FPSC
      - CSS
      - PPSC
  - id: 19
    question: A fixed-coupon bond with an 8% coupon rate is currently trading BELOW its Rs. 1,000 face value (at a discount). Which statement is true?
    options:
      - Current yield is below 8%
      - Yield to Maturity (YTM) < 8%
      - Yield to Maturity (YTM) > 8%
      - Yield to Maturity (YTM) = 8%
    answer: 2
    explanation: A bond trades below par when prevailing market yields exceed its coupon rate. For a discount bond, Current Yield exceeds the Coupon Rate, and YTM exceeds both.
    keyConcept: Bond Price–Yield Relationship
    examTip: "Discount bond: Coupon < Current Yield < YTM. Premium bond: Coupon > Current Yield > YTM."
    testedIn:
      - FPSC
      - PPSC
      - CSS
  - id: 20
    question: In Free Cash Flow to the Firm (FCFF) valuation, which discount rate should be applied to compute total Enterprise Value?
    options:
      - Weighted Average Cost of Capital (WACC)
      - Risk-free treasury rate
      - After-tax cost of debt only
      - Cost of equity (Kₑ) only
    answer: 0
    explanation: FCFF belongs to ALL capital providers (both debt holders and shareholders), so it must be discounted at WACC. In contrast, Free Cash Flow to Equity (FCFE) is discounted at cost of equity Kₑ.
    keyConcept: FCFF vs. FCFE Valuation Matching
    examTip: Always match numerator cash flows with the denominator investors who hold claim to them.
    testedIn:
      - FPSC
      - CSS
  - id: 21
    question: What does the 'signaling hypothesis' suggest when a mature corporation unexpectedly raises its regular cash dividend?
    options:
      - Investors will definitely sell the stock
      - Management expects imminent bankruptcy
      - The company is liquidating its assets
      - Management is signaling confidence in stronger, sustainable future earnings
    answer: 3
    explanation: Because cutting dividends later triggers severe stock drops, managers commit to higher payouts only when confident cash flows can sustain them—typically sending a positive signal to the market.
    keyConcept: Dividend Signaling Theory
    examTip: Compare signaling against the Clientele Effect (tax-bracket preferences) and MM Dividend Irrelevance.
    testedIn:
      - FPSC
      - CSS
  - id: 22
    question: Which working capital financing policy uses short-term debt to finance NOT ONLY temporary seasonal assets but also part of permanent current assets?
    options:
      - Conservative approach
      - Maturity matching (hedging) approach
      - Aggressive approach
      - Zero-debt approach
    answer: 2
    explanation: An aggressive policy relies heavily on cheaper short-term financing, boosting expected profitability when the yield curve is upward-sloping, yet exposing the firm to sharp refinancing and interest-rate risk.
    keyConcept: Working Capital Financing Policies
    examTip: Conservative = long-term funds cover seasonal peaks (safest, costliest); Matching = match asset life to debt maturity.
    testedIn:
      - FPSC
      - PPSC
      - CSS
  - id: 23
    question: What is the primary financial goal of a publicly traded corporation in modern corporate finance?
    options:
      - Maximizing total market share regardless of margin
      - Minimizing total tax expense to zero
      - Maximizing current-year accounting net income
      - Maximizing shareholder wealth (long-term intrinsic market value of the firm's equity)
    answer: 3
    explanation: Unlike short-term profit maximization, which ignores risk, cash timing, and sustainable investment, wealth maximization focuses on discounted long-term cash flows adjusted for risk and stakeholder sustainability.
    keyConcept: Objective of Corporate Finance
    examTip: Accounting profits can be boosted artificially via accruals or ignoring risk; share price reflects risk-adjusted cash flows.
    testedIn:
      - PPSC
      - NTS
      - FPSC
  - id: 24
    question: What is a 'sunk cost' vs. 'side-effect (erosion/cannibalization)' when estimating incremental project cash flows in capital budgeting?
    options:
      - Both must be ignored
      - Sunk costs are ignored, while erosion of existing product sales caused by the new project MUST be included
      - Sunk costs are included, while erosion is ignored
      - Both are added to revenue
    answer: 1
    explanation: Past market-research fees (sunk costs) cannot be recovered and are irrelevant. However, if a new phone cannibalizes Rs. 10M of existing-model sales, that lost cash flow is an incremental cost of launching it.
    keyConcept: Incremental Cash Flow Principles
    examTip: Always include opportunity costs, working-capital needs, and cannibalization; exclude sunk costs and financing interest.
    testedIn:
      - FPSC
      - CSS
      - PPSC
  - id: 25
    question: A company faces a takeover bid and issues new shares to existing shareholders at a deep discount if any acquirer exceeds 15% ownership. What defense tactic is this?
    options:
      - Leverage buyout
      - White knight
      - Golden parachute
      - Poison pill (shareholder rights plan)
    answer: 3
    explanation: A poison pill massively dilutes a hostile bidder's stake and raises acquisition cost unless the board approves the deal. A white knight is a friendly competing bidder; a golden parachute pays exiting executives.
    keyConcept: Corporate Takeover Defenses
    examTip: Poison pills make hostile takeovers prohibitively expensive without directly destroying ongoing operating assets.
    testedIn:
      - CSS
      - FPSC
---
