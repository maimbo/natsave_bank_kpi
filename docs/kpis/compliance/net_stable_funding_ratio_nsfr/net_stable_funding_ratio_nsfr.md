### Net Stable Funding Ratio (NSFR)

#### About KPI
The Net Stable Funding Ratio (NSFR) is a key regulatory metric designed to promote long-term funding stability for banks. It requires banks to maintain a stable funding profile in relation to the liquidity risk of their assets and off-balance sheet activities over a one-year horizon. A higher NSFR indicates a bank's greater reliance on stable sources of funding, reducing its vulnerability to funding market disruptions.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Available Stable Funding (ASF):**
        *   Database Source: `funding_sources.available_stable_funding_amount` (DECIMAL(18,2))
        *   Cross-Table Link: Aggregated from `customer_deposits.stable_portion` and `long_term_debt.amount`
        *   ETL Dependency: Monthly updates from funding and liability management systems
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Required Stable Funding (RSF):**
        *   Database Source: `asset_liquidity.required_stable_funding_amount` (DECIMAL(18,2))
        *   Cross-Table Link: Calculated from `loans.rsf_factor` and `securities.rsf_factor`
        *   ETL Dependency: Monthly calculation from asset liquidity risk models
        *   Schema Constraint: Non-nullable; must be non-negative
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Funding Cost Index:**
        *   Database Link: `treasury.funding_cost_index` (DECIMAL(5,2)) is inversely correlated with `compliance.net_stable_funding_ratio`
        *   Code Use Case: `financial_planning.py` uses NSFR to optimize funding mix and minimize costs
        *   Schema Constraint: `funding_cost_index` is a percentage, lower is better
    *   **Long-Term Debt Issuance Strategy:**
        *   Database Link: `capital_markets.debt_issuance_volume` (DECIMAL(18,2)) is influenced by `compliance.net_stable_funding_ratio`
        *   Code Use Case: `investor_relations.py` uses NSFR to inform decisions on long-term debt capital raises
        *   Schema Constraint: `debt_issuance_volume` is the total amount of long-term debt issued in a period
*   **Input Data:** Available Stable Funding (ASF), Required Stable Funding (RSF).
*   **Input/Collection:** Automated extraction from treasury systems and funding management platforms via API integration (monthly/quarterly).
*   **Processing/Calculation:** Calculated as ASF / RSF. Promotes long-term funding stability by requiring banks to hold a minimum amount of stable funding to support their assets and activities.
*   **Presentation:** Displayed as a ratio, trend over time, and compared against regulatory minimums on treasury and compliance dashboards.