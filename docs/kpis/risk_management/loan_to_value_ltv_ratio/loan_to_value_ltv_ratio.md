### Loan-to-Value (LTV) Ratio

#### About KPI
Loan-to-Value (LTV) Ratio is a financial metric that compares the amount of a loan to the appraised value of the asset purchased with the loan, typically real estate. This KPI is a critical indicator of lending risk, particularly for secured loans like mortgages. A higher LTV ratio signifies a greater risk for the lender, as it means the borrower has less equity in the asset, increasing the potential for loss if the asset's value declines or the borrower defaults. Banks use LTV to determine loan eligibility, set interest rates, and assess the need for private mortgage insurance. Tracking this KPI helps manage credit risk exposure, ensure compliance with lending policies, and maintain portfolio quality. It is a fundamental tool in real estate lending and risk management.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Loan Amount:**
        *   Database Source: `loan_details.loan_principal_amount` (DECIMAL(18,2))
        *   Cross-Table Link: Primary key for the loan record
        *   ETL Dependency: Real-time capture from Loan Origination System
        *   Schema Constraint: Non-nullable; must be positive
    *   **Appraised Value of Collateral:**
        *   Database Source: `property_valuations.appraised_value` (DECIMAL(18,2))
        *   Cross-Table Link: Foreign key to `loan_details.collateral_id`
        *   ETL Dependency: Per loan application from property valuation reports
        *   Schema Constraint: Non-nullable; must be positive
    *   **Credit Score:**
        *   Database Source: `customer_credit.credit_score` (INTEGER)
        *   Cross-Table Link: Foreign key to `customer_data.customer_id`
        *   ETL Dependency: Real-time lookup from credit bureaus
        *   Schema Constraint: Non-nullable; range 300-850
    *   **Debt-to-Income (DTI) Ratio:**
        *   Database Source: `credit_risk.dti_ratio` (DECIMAL(5,2))
        *   Cross-Table Link: Foreign key to `customer_data.customer_id`
        *   ETL Dependency: Per loan application from credit assessment
        *   Schema Constraint: Non-nullable; must be positive
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Non-Performing Loan (NPL) Ratio:**
        *   Database Link: `risk_management.ltv_ratio` (DECIMAL(5,2)) is a strong predictor of `credit_risk.npl_ratio`
        *   Code Use Case: `credit_risk_model.py` uses LTV as a primary factor in forecasting loan defaults
        *   Schema Constraint: `npl_ratio` is calculated as `non_performing_loans / total_loans`
    *   **Provision for Loan Losses:**
        *   Database Link: `risk_management.ltv_ratio` (DECIMAL(5,2)) impacts `financial_performance.provision_for_loan_losses`
        *   Code Use Case: `financial_forecasting.py` adjusts loss provisions based on the LTV distribution of the loan portfolio
        *   Schema Constraint: `provision_for_loan_losses` is an estimated expense for uncollectible loans
    *   **Capital Adequacy Ratio (CAR):**
        *   Database Link: `risk_management.ltv_ratio` (DECIMAL(5,2)) influences `financial_performance.capital_adequacy_ratio`
        *   Code Use Case: `regulatory_reporting.js` adjusts risk-weighted assets based on LTV levels
        *   Schema Constraint: `capital_adequacy_ratio` is calculated as `eligible_capital / risk_weighted_assets`
    *   **Loan Approval Rate:**
        *   Database Link: `risk_management.ltv_ratio` (DECIMAL(5,2)) directly influences `lending_performance.loan_approval_rate`
        *   Code Use Case: `loan_underwriting_engine.py` uses LTV as a key criterion for automated loan decisions
        *   Schema Constraint: `loan_approval_rate` is calculated as `approved_applications / total_applications`
*   **Input Data:** Loan Amount, Appraised Value of Collateral.
*   **Input/Collection:** Data from Loan Origination Systems and property valuation databases via API integration (per loan application).
*   **Processing/Calculation:** Calculated as (Loan Amount / Appraised Value of Collateral) * 100. Used to assess the risk of a secured loan.
*   **Presentation:** Displayed as a percentage, often segmented by loan type or customer risk profile on credit risk dashboards.