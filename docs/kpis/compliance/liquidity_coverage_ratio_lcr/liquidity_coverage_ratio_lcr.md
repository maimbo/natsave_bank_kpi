### Liquidity Coverage Ratio (LCR)

#### About KPI
The Liquidity Coverage Ratio (LCR) is a key regulatory metric that ensures banks maintain a sufficient stock of high-quality liquid assets (HQLA) to cover their net cash outflows over a 30-day stress period. It is designed to promote the short-term resilience of the liquidity risk profile of banks. A higher LCR indicates a bank's stronger ability to withstand short-term liquidity shocks without external support.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **High-Quality Liquid Assets (HQLA):**
        *   Database Source: `treasury.hqla_total_amount` (DECIMAL(18,2))
        *   Cross-Table Link: Aggregated from `securities_portfolio.government_bonds` and `cash_reserves.amount`
        *   ETL Dependency: Daily updates from treasury and investment systems
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Total Net Cash Outflows:**
        *   Database Source: `liquidity_management.net_cash_outflows_30day` (DECIMAL(18,2))
        *   Cross-Table Link: Calculated from `deposits.expected_outflows` and `loans.expected_inflows`
        *   ETL Dependency: Daily calculation from liquidity risk models
        *   Schema Constraint: Non-nullable; must be non-negative
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Funding Stability Index:**
        *   Database Link: `treasury.funding_stability_score` (INTEGER) is positively influenced by `compliance.liquidity_coverage_ratio`
        *   Code Use Case: `asset_liability_management.py` uses LCR to assess overall funding risk
        *   Schema Constraint: `funding_stability_score` is an integer between 1 and 10, higher is better
    *   **Market Confidence Indicator:**
        *   Database Link: `market_sentiment.bank_confidence_score` (INTEGER) is positively correlated with `compliance.liquidity_coverage_ratio`
        *   Code Use Case: `investor_relations.py` uses LCR as a factor in public perception and investor trust models
        *   Schema Constraint: `bank_confidence_score` is an integer between 1 and 100, higher is better
*   **Input Data:** High-Quality Liquid Assets (HQLA), Total Net Cash Outflows over a 30-day stress period.
*   **Input/Collection:** Automated extraction from treasury systems and liquidity management platforms via API integration (daily/weekly).
*   **Processing/Calculation:** Calculated as HQLA / Total Net Cash Outflows. Ensures the bank has sufficient HQLA to cover net cash outflows during a short-term liquidity stress scenario.
*   **Presentation:** Displayed as a ratio, trend over time, and compared against regulatory minimums on treasury and compliance dashboards.