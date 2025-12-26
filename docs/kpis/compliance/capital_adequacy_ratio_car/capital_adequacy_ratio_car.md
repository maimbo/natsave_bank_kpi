### Capital Adequacy Ratio (CAR)

#### About KPI
The Capital Adequacy Ratio (CAR) is a critical financial metric that measures a bank's capital in relation to its risk-weighted assets. It is a key indicator of a bank's financial strength and its ability to absorb potential losses. Regulators use CAR to protect depositors and promote the stability and efficiency of financial systems. A higher CAR indicates a stronger financial position and a greater capacity to withstand adverse economic conditions.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Tier 1 Capital:**
        *   Database Source: `financial_statements.tier1_capital_amount` (DECIMAL(18,2))
        *   Cross-Table Link: Aggregated from `equity.common_stock` and `retained_earnings.amount`
        *   ETL Dependency: Monthly aggregation from general ledger system
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Tier 2 Capital:**
        *   Database Source: `financial_statements.tier2_capital_amount` (DECIMAL(18,2))
        *   Cross-Table Link: Aggregated from `subordinated_debt.amount` and `loan_loss_reserves.amount`
        *   ETL Dependency: Quarterly aggregation from financial reporting system
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Risk-Weighted Assets (RWA):**
        *   Database Source: `risk_management.risk_weighted_assets_total` (DECIMAL(18,2))
        *   Cross-Table Link: Calculated from `loan_portfolio.loan_amount` and `asset_risk_weights.weight`
        *   ETL Dependency: Quarterly calculation from risk management system
        *   Schema Constraint: Non-nullable; must be non-negative
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Regulatory Compliance Status:**
        *   Database Link: `compliance.car_status` (VARCHAR(50)) directly influences `regulatory_compliance.overall_status`
        *   Code Use Case: `compliance_reporting.py` uses CAR to determine adherence to Basel III requirements
        *   Schema Constraint: `car_status` is 'Compliant' if CAR > regulatory minimum, 'Non-Compliant' otherwise
    *   **Credit Rating:**
        *   Database Link: `bank_ratings.credit_score` (INTEGER) is positively correlated with `compliance.capital_adequacy_ratio`
        *   Code Use Case: `investor_relations.py` uses CAR as a factor in external credit rating models
        *   Schema Constraint: `credit_score` is an integer between 300 and 850
*   **Input Data:** Tier 1 Capital, Tier 2 Capital, Risk-Weighted Assets (RWA).
*   **Input/Collection:** Automated extraction from the Financial Management System and Core Banking System, with RWA calculations from risk management systems via API integration (quarterly).
*   **Processing/Calculation:** Calculated as (Tier 1 Capital + Tier 2 Capital) / Risk-Weighted Assets. Measures the bank's capital strength against its risk exposures.
*   **Presentation:** Displayed as a percentage, trend over time, and compared against regulatory minimums and internal targets on compliance and risk dashboards.