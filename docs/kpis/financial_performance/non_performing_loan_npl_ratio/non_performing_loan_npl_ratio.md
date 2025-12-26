### Non-Performing Loan (NPL) Ratio

#### About KPI
The Non-Performing Loan (NPL) Ratio is a critical indicator of a bank's asset quality and credit risk management effectiveness. It measures the proportion of a bank's loan portfolio that is non-performing, meaning borrowers have failed to make scheduled payments for a specified period (e.g., 90 days). A high NPL ratio signals potential issues with loan underwriting, economic downturns, or specific sector vulnerabilities, leading to reduced interest income, increased provisioning, and potential capital erosion. This KPI is essential for assessing the health of a bank's loan book, its risk exposure, and its overall financial stability.

#### Relationships to Other KPIs
*   **Inputs from other KPIs/data:**
    *   **Total Non-Performing Loans:** Directly sourced from the Loan Management System, representing the aggregate value of all non-performing loans.
    *   **Total Loan Portfolio:** Directly sourced from the Loan Management System, representing the total value of all outstanding loans.
    *   **Credit Risk Ratings:** Internal credit ratings and external credit scores influence the likelihood of loans becoming non-performing.
    *   **Economic Indicators:** Macroeconomic factors such as GDP growth, unemployment rates, and interest rates can impact borrowers' ability to repay loans.
*   **Outputs to other KPIs/data:**
    *   **Provisioning for Loan Losses:** A higher NPL ratio necessitates increased provisions, impacting profitability.
    *   **Net Interest Margin (NIM):** NPLs reduce interest income, negatively affecting NIM.
    *   **Return on Assets (ROA) / Return on Equity (ROE):** Increased loan losses and provisioning reduce profitability, thereby impacting ROA and ROE.
    *   **Capital Adequacy Ratio (CAR):** High NPLs can erode capital, potentially impacting CAR.
    *   **Asset Quality Ratios:** NPL ratio is a primary component of overall asset quality assessment.

*   **Input Data:** Total Non-Performing Loans (from Loan Management System), Total Loan Portfolio (from Loan Management System).

#### Calculations and Data Sources for KPI Inputs

The primary input data for Non-Performing Loan (NPL) Ratio is derived from the simulated Core Banking System table as follows:

*   **Total Non-Performing Loans:**
    *   **Calculation:** Value of `total_npl` from the `npl_summary` table for the relevant `report_date`.
    *   **Source:** `npl_summary.total_npl`

*   **Total Loan Portfolio:**
    *   **Calculation:** Value of `total_loan_portfolio` from the `npl_summary` table for the relevant `report_date`.
    *   **Source:** `npl_summary.total_loan_portfolio`
*   **Input/Collection:** Automated extraction from the Loan Management System (API integration, monthly batch).
*   **Processing/Calculation:** (Total Non-Performing Loans / Total Loan Portfolio) * 100.
*   **Presentation:** Displayed on risk management dashboards as a percentage, trend over time, and comparison against risk appetite limits. Included in credit risk reports.
    #### Simulated Core Banking System Tables for Non-Performing Loan (NPL) Ratio

To support the calculation of Non-Performing Loan (NPL) Ratio, the following simulated Core Banking System table would provide the necessary input data:

##### 1. `npl_summary` Table

This table provides a summary of the bank's non-performing loans and total loan portfolio.

| Column Name | Data Type     | Description                                   | Example Value |
| :---------- | :------------ | :-------------------------------------------- | :------------ |
| `report_date` | DATE          | Date for which NPL Ratio is calculated        | `2023-12-31`  |
| `npl_ratio_percentage` | DECIMAL(5, 2)| Calculated NPL Ratio percentage               | `2.50`        |
| `total_npl`   | DECIMAL(18, 2)| Total value of non-performing loans           | `250000000.00` |
| `total_loan_portfolio` | DECIMAL(18, 2)| Total loan portfolio                          | `10000000000.00` |