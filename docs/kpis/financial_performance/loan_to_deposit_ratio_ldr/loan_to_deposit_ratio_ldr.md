### Loan-to-Deposit Ratio (LDR)

#### About KPI
The Loan-to-Deposit Ratio (LDR) is a key liquidity and funding metric that compares a bank's total loans to its total deposits. It indicates how much of a bank's deposits are being used to fund its lending activities. A higher LDR suggests that a bank is lending out a larger proportion of its deposits, which can lead to higher interest income but also potentially higher liquidity risk if not managed carefully. Conversely, a lower LDR might indicate excess liquidity, which could mean lower profitability if funds are not deployed efficiently. This KPI is crucial for assessing a bank's funding structure, liquidity management, and overall risk profile.

#### Relationships to Other KPIs
*   **Inputs from other KPIs/data:**
    *   **Total Loans:** Directly sourced from the bank's balance sheet, representing the total value of outstanding loans.
    *   **Total Deposits:** Directly sourced from the bank's balance sheet, representing the total value of customer deposits.
    *   **Net Interest Margin (NIM):** While not a direct input, the LDR influences NIM by affecting the volume of interest-earning assets (loans) funded by lower-cost deposits.
*   **Outputs to other KPIs/data:**
    *   **Liquidity Coverage Ratio (LCR) / Net Stable Funding Ratio (NSFR):** LDR is a critical component in assessing a bank's compliance with these regulatory liquidity ratios.
    *   **Net Interest Margin (NIM):** A well-managed LDR can optimize the balance between lending and funding costs, positively impacting NIM.
    *   **Return on Assets (ROA) / Return on Equity (ROE):** By influencing profitability and risk, LDR indirectly affects ROA and ROE.
    *   **Risk-Weighted Assets (RWA):** The loan portfolio, which is a key component of LDR, contributes to RWA calculations.

*   **Input Data:** Total Loans (from Balance Sheet), Total Deposits (from Balance Sheet).

#### Calculations and Data Sources for KPI Inputs

The primary input data for Loan-to-Deposit Ratio (LDR) is derived from the simulated Core Banking System table as follows:

*   **Total Loans:**
    *   **Calculation:** Value of `total_loans` from the `ldr_summary` table for the relevant `report_date`.
    *   **Source:** `ldr_summary.total_loans`

*   **Total Deposits:**
    *   **Calculation:** Value of `total_deposits` from the `ldr_summary` table for the relevant `report_date`.
    *   **Source:** `ldr_summary.total_deposits`
*   **Input/Collection:** Automated extraction from the Core Banking System (API integration, daily batch).
*   **Processing/Calculation:** (Total Loans / Total Deposits) * 100.
*   **Presentation:** Displayed on financial dashboards as a percentage, trend over time, and comparison against regulatory limits. Included in liquidity management reports.
#### Simulated Core Banking System Tables for Loan-to-Deposit Ratio (LDR)

To support the calculation of Loan-to-Deposit Ratio (LDR), the following simulated Core Banking System table would provide the necessary input data:

##### 1. `ldr_summary` Table

This table provides a summary of the bank's loans and deposits.

| Column Name | Data Type     | Description                                   | Example Value |
| :---------- | :------------ | :-------------------------------------------- | :------------ |
| `report_date` | DATE          | Date for which LDR is calculated              | `2023-12-31`  |
| `ldr_percentage` | DECIMAL(5, 2)| Calculated LDR percentage                     | `85.00`       |
| `total_loans` | DECIMAL(18, 2)| Total value of outstanding loans              | `8500000000.00` |
| `total_deposits` | DECIMAL(18, 2)| Total value of customer deposits              | `10000000000.00` |