### Employee Productivity Index

#### About This KPI
*Technical Design Notes: This section provides column-level technical details, including database sources, cross-table links, ETL dependencies, and schema constraints, to facilitate back-end code translation and data pipeline implementation.*

The Employee Productivity Index is a composite metric designed to quantify the efficiency and output of a bank's workforce. It integrates various employee output metrics (e.g., number of loans processed, accounts opened, customer queries resolved) relative to input factors such as total employee hours or full-time equivalents (FTEs). This KPI is crucial for evaluating human capital effectiveness, identifying high-performing teams, and pinpointing areas where training or process improvements are needed. A higher index generally indicates better utilization of human resources, contributing to overall operational efficiency and profitability. It supports strategic HR planning, resource allocation, and performance management initiatives.

*   **Detailed Implementation:**
    *   **Fields/Columns:**
        *   `ReportingDate` (DATE, Primary Key): Date for which the index is calculated.
        *   `EmployeeID` (VARCHAR(50), Foreign Key): Unique identifier for the employee.
        *   `LoansProcessedCount` (INTEGER): Number of loans processed by the employee.
        *   `AccountsOpenedCount` (INTEGER): Number of accounts opened by the employee.
        *   `QueriesResolvedCount` (INTEGER): Number of customer queries resolved by the employee.
        *   `TotalEmployeeHours` (DECIMAL(10,2)): Total hours worked by the employee.
        *   `ProductivityScore` (DECIMAL(5,2)): Calculated Employee Productivity Index score.
    *   **Data Capture:**
        *   **Source System:** Loan Origination System (LOS), Core Banking System, CRM, HR System.
        *   **Method:** Real-time API integration for operational metrics; bi-weekly batch for HR data.
        *   **API Endpoint Example:** `/api/v1/employee/performance`, `/api/v1/hr/timesheets`.
        *   **Validation:** All counts must be non-negative. `TotalEmployeeHours` must be positive to avoid division by zero.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Loans Processed:**
        *   Database Source: `operational_efficiency_productivity.loans_processed_count` (INTEGER)
        *   Cross-Table Link: Aggregated from `loan_origination.applications.application_id` where `status` = 'approved' AND `processed_by_employee_id` IS NOT NULL
        *   ETL Dependency: Daily aggregation from Loan Origination System (LOS)
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Accounts Opened:**
        *   Database Source: `operational_efficiency_productivity.accounts_opened_count` (INTEGER)
        *   Cross-Table Link: Aggregated from `customer_onboarding.accounts.account_id` where `open_date` = CURRENT_DATE AND `opened_by_employee_id` IS NOT NULL
        *   ETL Dependency: Daily aggregation from Core Banking System
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Customer Queries Resolved:**
        *   Database Source: `quality_customer_experience.queries_resolved_count` (INTEGER)
        *   Cross-Table Link: Aggregated from `customer_service.interactions.interaction_id` where `interaction_type` = 'query' AND `status` = 'resolved' AND `resolved_by_employee_id` IS NOT NULL
        *   ETL Dependency: Real-time sync from CRM and Contact Center systems
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Total Employee Hours:**
        *   Database Source: `human_resources.total_employee_hours` (DECIMAL(10,2))
        *   Cross-Table Link: Aggregated from `human_resources.time_tracking.hours_worked` per `employee_id`
        *   ETL Dependency: Bi-weekly aggregation from HR and time tracking systems
        *   Schema Constraint: Non-nullable; must be non-negative
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Cost-to-Income Ratio (CIR):**
        *   Database Link: `operational_efficiency_productivity.employee_productivity_index` (DECIMAL(5,2)) inversely impacts `financial_performance.cost_to_income_ratio`
        *   Code Use Case: `cost_efficiency_model.py` uses productivity index to forecast operational expenses
        *   Schema Constraint: `financial_performance.cost_to_income_ratio` is calculated as `total_operating_expenses / total_operating_income`
    *   **Assets Under Management (AUM) Per Employee:**
        *   Database Link: `operational_efficiency_productivity.employee_productivity_index` (DECIMAL(5,2)) positively influences `operational_efficiency_productivity.aum_per_employee`
        *   Code Use Case: `wealth_management_dashboard.js` correlates employee productivity with AUM growth
        *   Schema Constraint: `operational_efficiency_productivity.aum_per_employee` is calculated as `total_aum / total_employees`
    *   **Customer Satisfaction Score (CSAT):**
        *   Database Link: `operational_efficiency_productivity.employee_productivity_index` (DECIMAL(5,2)) can positively influence `quality_customer_experience.customer_satisfaction_score`
        *   Code Use Case: `customer_feedback_analysis.py` analyzes the impact of employee efficiency on CSAT
        *   Schema Constraint: `quality_customer_experience.customer_satisfaction_score` is an average of survey responses (1-5)
    *   **Employee Engagement/Retention:**
        *   Database Link: `operational_efficiency_productivity.employee_productivity_index` (DECIMAL(5,2)) can be correlated with `human_resources.employee_engagement_score` and `human_resources.employee_retention_rate`
        *   Code Use Case: `hr_analytics_report.py` identifies links between productivity, engagement, and retention
        *   Schema Constraint: `human_resources.employee_engagement_score` range 1-5; `human_resources.employee_retention_rate` range 0-100