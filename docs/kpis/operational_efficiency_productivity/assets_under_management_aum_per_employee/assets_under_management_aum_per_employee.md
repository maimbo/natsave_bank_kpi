### Assets Under Management (AUM) Per Employee

#### About This KPI
*Technical Design Notes: This section provides column-level technical details, including database sources, cross-table links, ETL dependencies, and schema constraints, to facilitate back-end code translation and data pipeline implementation.*

Assets Under Management (AUM) Per Employee is a key operational efficiency and productivity metric that measures the total value of assets managed by a financial institution divided by its total number of employees. This KPI is particularly relevant for wealth management firms, asset managers, and banks with significant investment divisions. It indicates how effectively human capital is utilized in generating and managing client assets. A higher AUM per employee generally suggests greater operational efficiency, better leverage of technology, and a more productive workforce. It helps in benchmarking against competitors, identifying areas for process improvement, and optimizing staffing levels.

*   **Detailed Implementation:**
    *   **Fields/Columns:**
        *   `EmployeeID` (STRING, Primary Key): Unique identifier for each employee.
        *   `TotalAUM` (DECIMAL(20,2)): Total Assets Under Management attributed to the employee.
        *   `EmployeeCount` (INTEGER): Number of employees in the relevant department.
        *   `AUMPerEmployee` (DECIMAL(20,2)): Calculated AUM per employee.
        *   `Department` (VARCHAR(50)): Department of the employee (e.g., 'Wealth Management', 'Asset Management').
        *   `ReportingDate` (DATE): Date for which the AUM is reported.
    *   **Data Capture:**
        *   **Source System:** Investment Management System, HR System.
        *   **Method:** Daily API integration for AUM data, monthly batch for employee data.
        *   **API Endpoint Example:** `/api/v1/aum/daily`, `/api/v1/hr/employees`.
        *   **Validation:** `TotalAUM` must be non-negative. `EmployeeCount` must be positive.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Total Assets Under Management (AUM):**
        *   Database Source: `financial_performance.total_aum` (DECIMAL(20,2))
        *   Cross-Table Link: Aggregated from `portfolio_holdings.market_value` via daily batch ETL job
        *   ETL Dependency: Daily aggregation from investment management systems
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Total Number of Employees:**
        *   Database Source: `human_resources.total_employees` (INTEGER)
        *   Cross-Table Link: Count of active employees from `employee_master.employee_id` where `department` IN ('Wealth Management', 'Asset Management')
        *   ETL Dependency: Monthly snapshot from HR system
        *   Schema Constraint: Non-nullable; must be positive
    *   **Employee Productivity Index:**
        *   Database Source: `operational_efficiency_productivity.employee_productivity_index` (DECIMAL(5,2))
        *   Cross-Table Link: Foreign key to `employee_performance.employee_id` (VARCHAR(50)) via `aum_metrics.employee_id`
        *   ETL Dependency: Daily batch job from HR system
        *   Schema Constraint: `employee_id` is a foreign key; `productivity_score` non-nullable
    *   **Automation Rate:**
        *   Database Source: `operational_efficiency_productivity.automation_rate` (DECIMAL(5,2))
        *   Cross-Table Link: Derived from `workflow_automation_logs.automated_tasks` and `workflow_automation_logs.total_tasks`
        *   ETL Dependency: Hourly aggregation from workflow management system
        *   Schema Constraint: Non-nullable; range 0-100
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Revenue Per Employee:**
        *   Database Link: `financial_performance.revenue_per_employee` (DECIMAL(20,2)) directly influences `financial_performance.revenue_per_employee`
        *   Code Use Case: `revenue_calculator.py` uses `aum_per_employee` to estimate fee income contribution
        *   Schema Constraint: `revenue_per_employee` is calculated as `total_revenue / total_employees`
    *   **Profit Per Employee:**
        *   Database Link: `financial_performance.profit_per_employee` (DECIMAL(20,2)) indirectly impacts `financial_performance.profit_per_employee`
        *   Code Use Case: `profit_calculator.py` considers `revenue_per_employee` (derived from AUM per employee) and `cost_per_employee`
        *   Schema Constraint: `profit_per_employee` is calculated as `net_profit / total_employees`
    *   **Cost-to-Income Ratio (CIR):**
        *   Database Link: `financial_performance.cost_to_income_ratio` (DECIMAL(20,2)) contributes to the efficiency aspect of `financial_performance.cost_to_income_ratio`
        *   Code Use Case: `cir_calculator.py` uses `total_income` (influenced by AUM) and `total_costs`
        *   Schema Constraint: `cost_to_income_ratio` is calculated as `total_operating_expenses / total_operating_income`
    *   **Employee Engagement/Satisfaction:**
        *   Database Source: `human_resources.employee_satisfaction_score` (INTEGER)
        *   Cross-Table Link: Correlated with `operational_efficiency_productivity.aum_per_employee` via `hr_metrics.employee_id`
        *   ETL Dependency: Quarterly survey data from HR system
        *   Schema Constraint: Non-nullable; range 1-5
        *   Code Use Case: `hr_dashboard.js` displays correlations between productivity and satisfaction
    *   **Client Retention Rate:**
        *   Database Source: `quality_customer_experience.client_retention_rate` (DECIMAL(5,2))
        *   Cross-Table Link: Influenced by `operational_efficiency_productivity.aum_per_employee` (indirectly)
        *   ETL Dependency: Monthly calculation from `customer_accounts.account_open_date` and `customer_accounts.account_close_date`
        *   Schema Constraint: Non-nullable; range 0-100
        *   Code Use Case: `client_churn_model.py` uses AUM growth as a predictor