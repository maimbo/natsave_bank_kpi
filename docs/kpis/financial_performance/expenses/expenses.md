### Expenses

#### About KPI
Expenses represent the total costs incurred by the bank in its operations, including both interest and non-interest expenses. This KPI is fundamental for understanding the bank's cost structure, operational efficiency, and overall profitability. Effective management of expenses is crucial for maintaining a healthy bottom line and ensuring sustainable growth. Analyzing expenses helps identify areas for cost reduction, process optimization, and resource allocation.

#### Relationships to Other KPIs
*   **Inputs from other KPIs/data:**
    *   **Operational Activities:** Various operational activities across departments generate expenses.
    *   **Interest Rates:** Changes in interest rates directly impact interest expenses on borrowed funds.
    *   **Employee Count/Salaries:** Directly influences personnel expenses.
*   **Outputs to other KPIs/data:**
    *   **Cost-to-Income Ratio:** Total Operating Expenses are a direct input to the Cost-to-Income Ratio.
    *   **Operating Profit:** Expenses are deducted from revenue to calculate operating profit; higher expenses lead to lower operating profit.
    *   **Net Income:** Ultimately, expenses reduce net income.
    *   **Return on Assets (ROA) / Return on Equity (ROE):** Lower net income due to high expenses negatively impacts ROA and ROE.
    *   **Operating Expenses as a Percentage of Assets:** Directly uses total operating expenses.

*   **Input Data:** Expense records (interest expenses, non-interest expenses, operational costs, salaries, administrative costs).
*   **Input/Collection:** Automated system-generated data from the Financial Management System (database integration or API, daily batch updates) and manual data entry for certain operational costs.
*   **Processing/Calculation:** Sum of all costs incurred during bank operations, typically categorized into interest and non-interest expenses, over a defined period.
*   **Presentation:** Displayed on dashboards (Executive, Departmental) as a total figure, trend line, and breakdown by expense category. Included in automated financial reports.
#### Simulated Core Banking System Tables for Expenses

To support the tracking and categorization of expenses, the following simulated Core Banking System table would provide the necessary input data:

##### 1. `expenses_records` Table

This table stores individual expense records.

| Column Name        | Data Type     | Description                                   | Example Value      |
| :----------------- | :------------ | :-------------------------------------------- | :----------------- |
| `expense_id`       | VARCHAR       | Unique identifier for each expense record     | `EXP001`           |
| `expense_date`     | DATE          | Date when the expense was incurred            | `2023-12-20`       |
| `expense_type`     | VARCHAR       | Category of the expense (e.g., 'Interest Expense', 'Salary', 'Rent') | `Salary`           |
| `amount`           | DECIMAL(18, 2)| Amount of the expense                         | `15000.00`         |
| `department_id`    | VARCHAR       | Department incurring the expense              | `HR`               |
| `vendor_id`        | VARCHAR       | Identifier for the vendor, if applicable      | `VEN005`           |
| `is_operating_expense` | BOOLEAN       | Flag indicating if it's an operating expense  | `TRUE`             |
        *   **Data Capture:**
            *   **Source System:** Financial Management System (FMS) (e.g., SAP, Oracle Financials).
            *   **Method:** Daily batch API integration or direct database connection for automated expenses. Web form for manual entry of specific operational costs (e.g., petty cash, ad-hoc expenses).
            *   **API Endpoint Example:** `/api/v1/expenses`
            *   **Data Format:** XML/JSON for API, direct SQL inserts for manual entry.
            *   **Validation:** Ensure `Amount` is positive, `ExpenseType` is from a predefined list, `ExpenseDate` is valid.

#### Calculations and Data Sources for KPI Inputs

The primary input data for Expenses is derived from the simulated Core Banking System table as follows:

*   **Total Expenses:**
    *   **Calculation:** Sum of `amount` from the `expenses_records` table.
    *   **Source:** `expenses_records.amount`

*   **Interest Expenses:**
    *   **Calculation:** Sum of `amount` from the `expenses_records` table where `expense_type` is 'Interest Expense'.
    *   **Source:** `expenses_records.amount` and `expenses_records.expense_type`

*   **Non-Interest Expenses:**
    *   **Calculation:** Sum of `amount` from the `expenses_records` table where `expense_type` is not 'Interest Expense'.
    *   **Source:** `expenses_records.amount` and `expenses_records.expense_type`

*   **Operating Expenses:**
    *   **Calculation:** Sum of `amount` from the `expenses_records` table where `is_operating_expense` is TRUE.
    *   **Source:** `expenses_records.amount` and `expenses_records.is_operating_expense`