### Operating Profit

#### About KPI
Operating Profit is a crucial financial metric that measures a bank's profitability from its core operations before accounting for non-operating income, non-recurring items, interest expenses, and taxes. It is calculated by subtracting total operating expenses from total revenue. This KPI provides a clear view of how efficiently a bank is managing its primary business activities, such as lending, deposit-taking, and fee-based services. A strong operating profit indicates effective cost control and robust revenue generation from core banking functions, making it a key indicator for assessing operational efficiency and sustainable profitability.

#### Relationships to Other KPIs
*   **Inputs from other KPIs/data:**
    *   **Revenue:** Directly sourced from the Revenue KPI, representing the total income generated from all banking activities.
    *   **Expenses:** Directly sourced from the Expenses KPI, representing all operating costs incurred by the bank.
    *   **Net Interest Margin (NIM):** A higher NIM contributes to higher interest income, which in turn boosts total revenue and operating profit.
    *   **Non-Interest Income:** Strong non-interest income streams directly increase total revenue and thus operating profit.
    *   **Cost-to-Income Ratio:** Efficient cost management (lower cost-to-income ratio) leads to higher operating profit.
*   **Outputs to other KPIs/data:**
    *   **Operating Profit Margin:** Operating Profit is the numerator for calculating the Operating Profit Margin.
    *   **Return on Assets (ROA) / Return on Equity (ROE):** Operating Profit is a direct input into the calculation of net income, which is used for ROA and ROE.
    *   **Earnings Per Share (EPS):** Higher operating profit generally leads to higher net income and, consequently, higher EPS.
    *   **Taxable Income:** Operating Profit is a key component in determining a bank's taxable income.

*   **Input Data:** Revenue (calculated KPI), Expenses (calculated KPI).

#### Calculations and Data Sources for KPI Inputs

The primary input data for Operating Profit is derived from the simulated Core Banking System table as follows:

*   **Operating Profit Amount:**
    *   **Calculation:** Value of `operating_profit_amount` from the `operating_profit_summary` table for the relevant `report_date`.
    *   **Source:** `operating_profit_summary.operating_profit_amount`

*   **Total Revenue:**
    *   **Calculation:** Value of `total_revenue` from the `operating_profit_summary` table for the relevant `report_date`.
    *   **Source:** `operating_profit_summary.total_revenue`

*   **Total Expenses:**
    *   **Calculation:** Value of `total_expenses` from the `operating_profit_summary` table for the relevant `report_date`.
    *   **Source:** `operating_profit_summary.total_expenses`
*   **Input/Collection:** Derived from calculated Revenue and Expenses KPIs.
*   **Processing/Calculation:** Revenue - Expenses.
*   **Presentation:** Displayed on dashboards (Executive, Departmental) as a total figure, trend line. Included in automated financial reports and executive summaries.
#### Simulated Core Banking System Tables for Operating Profit

To support the calculation of Operating Profit, the following simulated Core Banking System table would provide the necessary input data:

##### 1. `operating_profit_summary` Table

This table provides a summary of the bank's operating profit.

| Column Name | Data Type     | Description                                   | Example Value |
| :---------- | :------------ | :-------------------------------------------- | :------------ |
| `report_date` | DATE          | Date for which the operating profit is calculated | `2023-12-31`  |
| `operating_profit_amount` | DECIMAL(18, 2)| Calculated operating profit for the period | `150000000.00` |
| `total_revenue` | DECIMAL(18, 2)| Total revenue for the period (derived from Revenue KPI) | `500000000.00` |
| `total_expenses` | DECIMAL(18, 2)| Total expenses for the period (derived from Expenses KPI) | `350000000.00` |