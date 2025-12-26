### Loan Processing Time

#### About This KPI
*Technical Design Notes: This section provides column-level technical details, including database sources, cross-table links, ETL dependencies, and schema constraints, to facilitate back-end code translation and data pipeline implementation.*

Loan Processing Time measures the duration from the moment a loan application is submitted until the loan is fully disbursed. This KPI is crucial for assessing the efficiency of a bank's lending operations, customer experience, and competitive positioning. A shorter processing time generally leads to higher customer satisfaction, increased loan conversion rates, and a stronger market reputation. It is particularly relevant for all types of loans, including personal, mortgage, and business loans. Tracking this KPI helps identify bottlenecks in the lending workflow, optimize processes, leverage automation, and ensure compliance with service level agreements. It supports strategic decisions aimed at improving operational speed and customer responsiveness.

*   **Detailed Implementation:**
    *   **Fields/Columns:**
        *   `ReportingDate` (DATE, Primary Key): Date for which the processing time is calculated.
        *   `LoanApplicationID` (VARCHAR(50), Primary Key): Unique identifier for the loan application.
        *   `SubmissionTimestamp` (DATETIME): Timestamp when the loan application was submitted.
        *   `DisbursementTimestamp` (DATETIME): Timestamp when the loan was fully disbursed.
        *   `ProcessingDurationMinutes` (DECIMAL(10,2)): Calculated duration in minutes from submission to disbursement.
    *   **Data Capture:**
        *   **Source System:** Loan Origination System (LOS), Core Banking System.
        *   **Method:** Real-time API integration for application and disbursement events.
        *   **API Endpoint Example:** `/api/v1/loans/applications`, `/api/v1/loans/disbursements`.
        *   **Validation:** `DisbursementTimestamp` must be greater than `SubmissionTimestamp`. Both timestamps must be valid and non-null.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Application Submission Timestamp:**
        *   Database Source: `operational_efficiency_productivity.submission_timestamp` (DATETIME)
        *   Cross-Table Link: Primary key for tracking the start of the loan process from `loan_origination.applications.submission_time`
        *   ETL Dependency: Real-time capture from Loan Origination System (LOS)
        *   Schema Constraint: Non-nullable; indexed for time-series analysis
    *   **Disbursement Timestamp:**
        *   Database Source: `operational_efficiency_productivity.disbursement_timestamp` (DATETIME)
        *   Cross-Table Link: Foreign key to `operational_efficiency_productivity.loan_applications.application_id` from `core_banking.loan_disbursements.disbursement_time`
        *   ETL Dependency: Real-time capture from Core Banking System
        *   Schema Constraint: Non-nullable; must be greater than `submission_timestamp`
    *   **Number of Manual Review Stages:**
        *   Database Source: `operational_efficiency_productivity.manual_review_stages` (INTEGER)
        *   Cross-Table Link: Derived from `loan_workflow.workflow_steps.is_manual` flag for each `loan_type`
        *   ETL Dependency: Monthly configuration update from workflow management system
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Automation Rate (Loan Origination):**
        *   Database Source: `operational_efficiency_productivity.automation_rate_loan_origination` (DECIMAL(5,2))
        *   Cross-Table Link: Correlated with `operational_efficiency_productivity.loan_processing_time` (higher automation reduces time)
        *   ETL Dependency: Monthly snapshot from RPA tools in LOS
        *   Schema Constraint: Non-nullable; range 0-100
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Customer Satisfaction Score (CSAT):**
        *   Database Link: `operational_efficiency_productivity.loan_processing_time_avg` (DECIMAL(10,2)) directly influences `quality_customer_experience.customer_satisfaction_score`
        *   Code Use Case: `customer_feedback_analysis.py` correlates faster processing with higher CSAT
        *   Schema Constraint: `quality_customer_experience.customer_satisfaction_score` is an average of survey responses (1-5)
    *   **Loan Conversion Rate:**
        *   Database Link: `operational_efficiency_productivity.loan_processing_time_avg` (DECIMAL(10,2)) inversely impacts `financial_performance.loan_conversion_rate`
        *   Code Use Case: `sales_effectiveness_dashboard.js` highlights how processing time affects conversion
        *   Schema Constraint: `financial_performance.loan_conversion_rate` is calculated as `approved_loans / submitted_applications`
    *   **Employee Productivity Index (Lending):**
        *   Database Link: `operational_efficiency_productivity.loan_processing_time_avg` (DECIMAL(10,2)) is a key component for `human_resources.employee_productivity_index_lending`
        *   Code Use Case: `lending_productivity_report.py` uses processing time to assess employee efficiency
        *   Schema Constraint: `human_resources.employee_productivity_index_lending` is calculated based on loans processed per employee per unit of time
    *   **Operational Cost Per Loan:**
        *   Database Link: `operational_efficiency_productivity.loan_processing_time_avg` (DECIMAL(10,2)) can be correlated with `financial_performance.operational_cost_per_loan`
        *   Code Use Case: `cost_analysis_model.py` estimates cost savings from reduced processing time
        *   Schema Constraint: `financial_performance.operational_cost_per_loan` is calculated as `total_lending_costs / total_loans_disbursed`