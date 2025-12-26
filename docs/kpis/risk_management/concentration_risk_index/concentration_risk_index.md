### Concentration Risk Index

#### About KPI
Concentration Risk Index measures the extent to which a bank's assets, liabilities, or revenues are concentrated in specific areas, such as individual borrowers, industries, geographic regions, or asset classes. This KPI is vital for identifying potential vulnerabilities that could lead to significant losses if a particular segment experiences adverse conditions. High concentration risk can expose the bank to systemic shocks and reduce its resilience. By monitoring this index, banks can ensure diversification, manage portfolio risk effectively, and comply with regulatory requirements related to risk exposure limits. It helps in strategic decision-making regarding lending policies, investment strategies, and overall risk appetite.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Exposure to Individual Borrowers:**
        *   Database Source: `loan_portfolio.borrower_exposure_amount` (DECIMAL(18,2))
        *   Cross-Table Link: Foreign key to `customer_data.customer_id`
        *   ETL Dependency: Daily aggregation from Loan Management System
        *   Schema Constraint: Non-nullable; must be positive
    *   **Industry Sector Exposure:**
        *   Database Source: `loan_portfolio.industry_sector_exposure` (DECIMAL(18,2))
        *   Cross-Table Link: Aggregated from `loan_portfolio.loan_amount` grouped by `industry_classification.sector_id`
        *   ETL Dependency: Monthly aggregation from Loan Management System
        *   Schema Constraint: Non-nullable; must be positive
    *   **Geographic Region Exposure:**
        *   Database Source: `loan_portfolio.geographic_exposure` (DECIMAL(18,2))
        *   Cross-Table Link: Aggregated from `loan_portfolio.loan_amount` grouped by `branch_data.region_id`
        *   ETL Dependency: Monthly aggregation from Core Banking System
        *   Schema Constraint: Non-nullable; must be positive
    *   **Asset Class Exposure:**
        *   Database Source: `investment_portfolio.asset_class_exposure` (DECIMAL(18,2))
        *   Cross-Table Link: Aggregated from `investment_holdings.value` grouped by `asset_classes.class_id`
        *   ETL Dependency: Daily snapshot from Investment Management System
        *   Schema Constraint: Non-nullable; must be positive
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Non-Performing Loan (NPL) Ratio:**
        *   Database Link: `risk_management.concentration_risk_index` (DECIMAL(5,2)) directly influences `credit_risk.npl_ratio`
        *   Code Use Case: `credit_risk_model.py` uses concentration risk as a factor in predicting NPLs
        *   Schema Constraint: `npl_ratio` is calculated as `non_performing_loans / total_loans`
    *   **Capital Adequacy Ratio (CAR):**
        *   Database Link: `risk_management.concentration_risk_index` (DECIMAL(5,2)) impacts `financial_performance.capital_adequacy_ratio`
        *   Code Use Case: `regulatory_reporting.js` adjusts capital requirements based on concentration risk levels
        *   Schema Constraint: `capital_adequacy_ratio` is calculated as `eligible_capital / risk_weighted_assets`
    *   **Return on Equity (ROE):**
        *   Database Link: `risk_management.concentration_risk_index` (DECIMAL(5,2)) can inversely impact `financial_performance.return_on_equity`
        *   Code Use Case: `profitability_analysis.py` considers concentration risk in assessing sustainable ROE
        *   Schema Constraint: `return_on_equity` is calculated as `net_income / shareholder_equity`
    *   **Operational Risk Events:**
        *   Database Link: `risk_management.concentration_risk_index` (DECIMAL(5,2)) can be correlated with `operational_risk.operational_risk_events`
        *   Code Use Case: `risk_event_dashboard.py` monitors if high concentration leads to increased operational incidents
        *   Schema Constraint: `operational_risk_events` is a count of incidents categorized by type and severity
*   **Input Data:** Exposure to individual borrowers, industries, geographies, or asset classes.
*   **Input/Collection:** Data from Core Banking System, Loan Management System, and investment portfolios via API integration (monthly/quarterly).
*   **Processing/Calculation:** Various methodologies (e.g., Herfindahl-Hirschman Index) to quantify the degree of concentration in different portfolios. Higher index indicates higher risk.
*   **Presentation:** Displayed as an index score, heatmaps, and trend analysis, segmented by risk type (e.g., industry, geography) on risk management dashboards.