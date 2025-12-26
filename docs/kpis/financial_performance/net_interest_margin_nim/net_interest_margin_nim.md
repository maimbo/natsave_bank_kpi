### Net Interest Margin (NIM)

#### About KPI
Net Interest Margin (NIM) is a crucial profitability metric for banks, measuring the difference between the interest income generated from interest-earning assets (like loans and investments) and the interest paid on interest-bearing liabilities (like deposits and borrowings), relative to the average earning assets. A higher NIM indicates a more efficient and profitable core lending and investment operation. It reflects the bank's ability to effectively manage its asset and liability pricing, funding costs, and investment strategies. NIM is a primary driver of a bank's overall profitability and financial health.

#### Relationships to Other KPIs
*   **Inputs from other KPIs/data:**
    *   **Interest Income:** Directly contributes to the numerator of NIM.
    *   **Interest Expense:** Directly subtracted in the numerator of NIM.
    *   **Average Earning Assets:** The denominator for NIM, representing the base on which interest is earned.
    *   **Loan-to-Deposit Ratio (LDR):** Influences the volume of interest-earning assets (loans) and the cost of funding (deposits), thereby impacting NIM.
    *   **Cost of Funds:** Directly impacts Interest Expense.
*   **Outputs to other KPIs/data:**
    *   **Return on Assets (ROA) / Return on Equity (ROE):** NIM is a significant component of a bank's overall profitability, directly affecting ROA and ROE.
    *   **Operating Profit:** A higher NIM contributes to a stronger operating profit.
    *   **Earnings Per Share (EPS):** Improved NIM can lead to higher EPS.
    *   **Revenue:** NIM is a key driver of a bank's interest-based revenue.

*   **Input Data:** Interest Income (from Core Banking System), Interest Expense (from Financial Management System), Average Earning Assets (from Core Banking System).

#### Calculations and Data Sources for KPI Inputs

The primary input data for Net Interest Margin (NIM) is derived from the simulated Core Banking System table as follows:

*   **Interest Income:**
    *   **Calculation:** Value of `interest_income` from the `nim_summary` table for the relevant `report_date`.
    *   **Source:** `nim_summary.interest_income`

*   **Interest Expense:**
    *   **Calculation:** Value of `interest_expense` from the `nim_summary` table for the relevant `report_date`.
    *   **Source:** `nim_summary.interest_expense`

*   **Average Earning Assets:**
    *   **Calculation:** Value of `average_earning_assets` from the `nim_summary` table for the relevant `report_date`.
    *   **Source:** `nim_summary.average_earning_assets`
*   **Input/Collection:** Interest Income and Average Earning Assets from Core Banking System via API integration (real-time/daily batch). Interest Expense from Financial Management System via database integration or API (daily batch updates).
*   **Processing/Calculation:** ((Interest Income - Interest Expense) / Average Earning Assets) * 100.
*   **Presentation:** Displayed on financial dashboards as a percentage, trend over time. Crucial for assessing profitability from lending activities.
#### Simulated Core Banking System Tables for Net Interest Margin (NIM)

To support the calculation of Net Interest Margin (NIM), the following simulated Core Banking System table would provide the necessary input data:

##### 1. `nim_summary` Table

This table provides a summary of the bank's net interest margin components.

| Column Name | Data Type     | Description                                   | Example Value |
| :---------- | :------------ | :-------------------------------------------- | :------------ |
| `report_date` | DATE          | Date for which NIM is calculated              | `2023-12-31`  |
| `nim_percentage` | DECIMAL(5, 2)| Calculated NIM percentage                     | `3.50`        |
| `interest_income` | DECIMAL(18, 2)| Total interest income for the period          | `300000000.00` |
| `interest_expense` | DECIMAL(18, 2)| Total interest expense for the period         | `100000000.00` |
| `average_earning_assets` | DECIMAL(18, 2)| Average earning assets for the period         | `5000000000.00` |