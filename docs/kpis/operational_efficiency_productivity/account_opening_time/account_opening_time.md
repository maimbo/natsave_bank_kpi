### Account Opening Time

### About This KPI
*Technical Design Notes: This section provides column-level technical details, including database sources, cross-table links, ETL dependencies, and schema constraints, to facilitate back-end code translation and data pipeline implementation.*

Account Opening Time measures the average duration it takes for a new customer account to be fully set up and operational, from the initial application submission to final activation. This KPI is crucial for assessing operational efficiency, customer experience, and the effectiveness of digital onboarding processes. A shorter account opening time generally correlates with higher customer satisfaction, reduced operational costs, and a competitive advantage in attracting new clients. It highlights bottlenecks in workflows, technology, or compliance procedures that can be optimized.

*   **Detailed Implementation:**
    *   **Fields/Columns:**
        *   `ApplicationID` (STRING, Primary Key): Unique identifier for each account application.
        *   `CustomerID` (STRING): Identifier for the customer.
        *   `ApplicationSubmissionDate` (DATETIME): Timestamp when the application was submitted.
        *   `AccountActivationDate` (DATETIME): Timestamp when the account was fully activated.
        *   `AccountType` (VARCHAR(50)): Type of account (e.g., 'Savings', 'Checking', 'Loan').
        *   `Channel` (VARCHAR(50)): Channel of application (e.g., 'Digital', 'Branch').
        *   `DurationMinutes` (INT): Calculated duration in minutes from submission to activation.
    *   **Data Capture:**
        *   **Source System:** Core Banking System, Digital Onboarding Platform.
        *   **Method:** Real-time API integration for application status updates, daily batch for historical data.
        *   **API Endpoint Example:** `/api/v1/accounts/applications`, `/api/v1/onboarding/status`.
        *   **Validation:** Ensure `ApplicationSubmissionDate` < `AccountActivationDate`. `DurationMinutes` must be non-negative.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Digital Adoption Rate:**
        *   Database Source: `operational_efficiency_productivity.digital_adoption_rate` (DECIMAL(5,2))
        *   Cross-Table Link: Derived from `customer_onboarding_channels.is_digital` via ETL process
        *   ETL Dependency: Daily batch job from `customer_onboarding_channels`
        *   Schema Constraint: Non-nullable, default FALSE
    *   **Automation Rate:**
        *   Database Source: `operational_efficiency_productivity.automation_rate` (DECIMAL(5,2))
        *   Cross-Table Link: Derived from `workflow_automation_logs.automated_step_count` and `workflow_automation_logs.total_step_count`
        *   ETL Dependency: Hourly aggregation from `workflow_automation_logs`
        *   Schema Constraint: Non-nullable, default FALSE
    *   **Error Rate in Transactions/Applications:**
        *   Database Source: `operational_efficiency_productivity.error_rate_in_transactions` (DECIMAL(5,2))
        *   Cross-Table Link: Foreign key to `application_errors.error_id` (VARCHAR(50))
        *   ETL Dependency: Real-time API sync from `application_errors` table
        *   Schema Constraint: Non-nullable, default FALSE; indexed for quick error identification
    *   **Employee Productivity Index:**
        *   Database Source: `operational_efficiency_productivity.employee_productivity_index` (DECIMAL(5,2))
        *   Cross-Table Link: Linked via `account_opening_metrics.employee_id` (VARCHAR(50)) to `employee_performance.employee_id`
        *   ETL Dependency: Daily batch job from HR system
        *   Schema Constraint: `employee_id` is a foreign key; `productivity_score` non-nullable
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Customer Satisfaction Score (CSAT):**
        *   Database Link: `quality_customer_experience.customer_satisfaction_csat` (INT) is inversely correlated with `operational_efficiency_productivity.account_opening_time`
        *   Code Use Case: `csat_calculator.py` uses `account_opening_duration_minutes` as a factor in CSAT calculation
        *   Schema Constraint: `account_opening_duration_minutes` must be non-negative
    *   **Customer Churn Rate:**
        *   Database Link: `quality_customer_experience.customer_churn_rate` (DECIMAL(5,2)) is positively correlated with `operational_efficiency_productivity.account_opening_time`
        *   Code Use Case: `churn_prediction_model.py` uses `account_opening_duration_minutes` as a feature
        *   Schema Constraint: `account_id` is a foreign key in `customer_churn`
    *   **Cost Per Acquisition (CPA):**
        *   Database Link: `financial_performance.cost_per_acquisition` (DECIMAL(18,2)) is influenced by `operational_efficiency_productivity.account_opening_time`
        *   Code Use Case: `cpa_calculator.py` uses `new_accounts_count` as a denominator
        *   Schema Constraint: `new_accounts_count` must be greater than zero
    *   **Revenue Growth:**
        *   Database Link: `financial_performance.revenue_growth` (DECIMAL(5,2)) is positively influenced by efficient `operational_efficiency_productivity.account_opening_time`
        *   Code Use Case: `revenue_forecasting_model.py` considers `new_accounts_count`
        *   Schema Constraint: `new_customer_revenue` is aggregated from `customer_transactions`
    *   **Loan Processing Time / Transaction Processing Time:**
        *   Database Link: `operational_efficiency_productivity.loan_processing_time` (DECIMAL(10,2)) and `operational_efficiency_productivity.transaction_processing_time` (DECIMAL(10,2)) can be correlated with `operational_efficiency_productivity.account_opening_time`
        *   Code Use Case: `operational_efficiency_dashboard.js` displays these correlations
        *   Schema Constraint: Requires consistent `account_id` linking across tables