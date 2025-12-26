### Cost-to-Income Ratio

#### About KPI
The Cost-to-Income Ratio (CIR) is a key measure of a bank's operational efficiency, indicating how much it costs to generate one unit of income. A lower CIR generally signifies better efficiency and profitability. It is a critical metric for management to control expenses and optimize revenue streams, directly impacting the bank's bottom line and competitiveness.

#### Relationships to Other KPIs
*   **Inputs from other KPIs/data:**
    *   **Total Operating Expenses:** Directly sourced from the Expenses KPI.
    *   **Total Operating Income:** Directly sourced from the Revenue KPI.
    *   **Operating Profit:** CIR is inversely related to operating profit; lower CIR contributes to higher operating profit.
*   **Outputs to other KPIs/data:**
    *   **Operating Profit:** A lower CIR directly contributes to a higher operating profit.
    *   **Net Interest Margin (NIM):** Efficient operations (lower CIR) can free up resources, potentially improving NIM.
    *   **Return on Assets (ROA) / Return on Equity (ROE):** Improved operational efficiency (lower CIR) leads to higher net income, positively impacting ROA and ROE.
    *   **Shareholder Value:** Efficient operations and higher profitability (driven by a good CIR) enhance shareholder value.

*   **Input Data:** Total Operating Expenses (from Expenses KPI), Total Operating Income (from Revenue KPI).
*   **Input/Collection:** Total Operating Expenses derived from Expenses KPI. Total Operating Income derived from Revenue KPI.
*   **Processing/Calculation:** (Total Operating Expenses / Total Operating Income) * 100.
*   **Presentation:** Displayed on financial dashboards as a percentage, trend over time. Key indicator of operational efficiency.
#### Simulated Core Banking System Tables for Cost-to-Income Ratio

To support the calculation of the Cost-to-Income Ratio (CIR), the following simulated Core Banking System table would provide the necessary input data:

##### 1. `cost_to_income_ratio_summary` Table

This table provides a summary of the bank's operating expenses and income for CIR calculation.

| Column Name            | Data Type     | Description                                   | Example Value |
| :--------------------- | :------------ | :-------------------------------------------- | :------------ |
| `report_date`          | DATE          | Date for which the ratio is calculated        | `2023-12-31`  |
| `total_operating_expenses` | DECIMAL(18, 2)| Total operating expenses for the period       | `150000000.00` |
| `total_operating_income` | DECIMAL(18, 2)| Total operating income for the period         | `500000000.00` |

#### Calculations and Data Sources for KPI Inputs

The primary input data for the Cost-to-Income Ratio (CIR) is derived from the simulated Core Banking System table as follows:

*   **Total Operating Expenses:**
    *   **Calculation:** Value of `total_operating_expenses` from the `cost_to_income_ratio_summary` table for the relevant `report_date`.
    *   **Source:** `cost_to_income_ratio_summary.total_operating_expenses`

*   **Total Operating Income:**
    *   **Calculation:** Value of `total_operating_income` from the `cost_to_income_ratio_summary` table for the relevant `report_date`.
    *   **Source:** `cost_to_income_ratio_summary.total_operating_income`