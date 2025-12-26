### Debt-to-Income (DTI) Ratio

#### About KPI
Debt-to-Income (DTI) Ratio is a key financial metric that compares a borrower's total monthly debt payments to their gross monthly income. This KPI is fundamental for assessing an individual's or household's capacity to manage debt and is widely used in credit underwriting for loans such as mortgages, auto loans, and personal loans. A lower DTI ratio indicates a healthier financial position and a lower risk of default, as it suggests the borrower has sufficient income to cover their debt obligations. Tracking this KPI helps banks evaluate credit risk, set appropriate lending limits, and ensure responsible lending practices. It also plays a crucial role in regulatory compliance and portfolio risk management.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Total Monthly Debt Payments:**
        *   Database Source: `credit_assessments.total_monthly_debt` (DECIMAL(18,2))
        *   Cross-Table Link: Aggregated from `credit_accounts.monthly_payment` for `customer_id`
        *   ETL Dependency: Real-time calculation from credit bureau data and internal loan systems
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Gross Monthly Income:**
        *   Database Source: `credit_assessments.gross_monthly_income` (DECIMAL(18,2))
        *   Cross-Table Link: Derived from `customer_income.annual_salary` and `other_income.monthly_amount`
        *   ETL Dependency: Per loan application from income verification documents
        *   Schema Constraint: Non-nullable; must be positive
    *   **Credit Score:**
        *   Database Source: `customer_credit.credit_score` (INTEGER)
        *   Cross-Table Link: Foreign key to `customer_data.customer_id`
        *   ETL Dependency: Real-time lookup from credit bureaus
        *   Schema Constraint: Non-nullable; range 300-850
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Loan Approval Rate:**
        *   Database Link: `credit_risk.dti_ratio` (DECIMAL(5,2)) directly influences `lending_performance.loan_approval_rate`
        *   Code Use Case: `loan_underwriting_engine.py` uses DTI as a primary factor for automated loan decisions
        *   Schema Constraint: `loan_approval_rate` is calculated as `approved_applications / total_applications`
    *   **Non-Performing Loan (NPL) Ratio:**
        *   Database Link: `credit_risk.dti_ratio` (DECIMAL(5,2)) is a strong predictor of `credit_risk.npl_ratio`
        *   Code Use Case: `credit_risk_model.py` incorporates DTI to forecast potential defaults
        *   Schema Constraint: `npl_ratio` is calculated as `non_performing_loans / total_loans`
    *   **Customer Lifetime Value (CLTV):**
        *   Database Link: `credit_risk.dti_ratio` (DECIMAL(5,2)) can influence `customer_analytics.customer_lifetime_value`
        *   Code Use Case: `cltv_prediction_model.js` uses DTI to segment customers by long-term profitability
        *   Schema Constraint: `customer_lifetime_value` is a projected monetary value
    *   **Provision for Loan Losses:**
        *   Database Link: `credit_risk.dti_ratio` (DECIMAL(5,2)) impacts `financial_performance.provision_for_loan_losses`
        *   Code Use Case: `financial_forecasting.py` adjusts loss provisions based on portfolio DTI distribution
        *   Schema Constraint: `provision_for_loan_losses` is an estimated expense for uncollectible loans
*   **Input Data:** Total Monthly Debt Payments, Gross Monthly Income.
*   **Input/Collection:** Data from loan applications, credit reports, and income verification documents (per loan application).
*   **Processing/Calculation:** Calculated as (Total Monthly Debt Payments / Gross Monthly Income) * 100. Used to assess a borrower's capacity to repay debt.
*   **Presentation:** Displayed as a percentage, used in credit scoring models, and segmented by loan type on credit risk dashboards.