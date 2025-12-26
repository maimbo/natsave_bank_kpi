### Assets Under Management (AUM)

#### About KPI
Assets Under Management (AUM) represents the total market value of all financial assets that a bank or financial institution manages on behalf of its clients. This KPI is a key indicator of the institution's size, growth, and market presence in the asset management industry. A higher AUM generally signifies greater client trust, broader service offerings, and potential for increased fee income. It is crucial for assessing the institution's competitive standing and its ability to generate revenue from asset management services.

#### Relationships to Other KPIs
*   **Inputs from other KPIs/data:**
    *   **Client Deposits/Investments:** Growth in client deposits and investment inflows directly contributes to AUM.
    *   **Market Performance:** Positive market movements increase the value of managed assets, thereby increasing AUM.
    *   **Fee Income:** AUM is a primary driver of fee income, as management fees are often calculated as a percentage of AUM.
    *   **Percentage of AUM Above Benchmark:** This KPI directly uses AUM as its base.
*   **Outputs to other KPIs/data:**
    *   **Fee Income:** AUM directly influences the bank's fee income from asset management.
    *   **Total Revenue:** Increased fee income from AUM contributes to the bank's total revenue.
    *   **Operating Profit:** Higher revenue from AUM can lead to improved operating profit.
    *   **Return on Assets (ROA) / Return on Equity (ROE):** Increased profitability driven by AUM can positively impact ROA and ROE.
    *   **Market Share:** AUM is a direct measure of market share in the asset management sector.

*   **Input Data:** Total value of customer assets managed by the bank (e.g., investment portfolios, trust accounts).
*   **Input/Collection:** Automated system-generated data from investment management systems and core banking systems (API integration, quarterly batch updates).
*   **Processing/Calculation:** Sum of the market value of all assets managed by the bank over a defined period.
*   **Presentation:** Displayed on financial dashboards as a total dollar value, trend over time. Included in asset management reports.
#### Simulated Core Banking System Tables for Assets Under Management

To support the calculation of Assets Under Management (AUM), the following simulated Core Banking System table would provide the necessary input data:

##### 1. `aum_summary` Table

This table provides a summary of the bank's assets under management.

| Column Name | Data Type     | Description                                   | Example Value |
| :---------- | :------------ | :-------------------------------------------- | :------------ |
| `report_date` | DATE          | Date for which AUM is reported                | `2023-12-31`  |
| `total_aum`   | DECIMAL(18, 2)| Total value of assets under management        | `5000000000.00` |
| `asset_type`  | VARCHAR       | Category of assets (e.g., 'Investment Portfolio', 'Trust Account') | `Investment Portfolio` |

#### Calculations and Data Sources for KPI Inputs

The primary input data for Assets Under Management (AUM) is derived from the simulated Core Banking System table as follows:

*   **Total Assets Under Management (AUM):**
    *   **Calculation:** Value of `total_aum` from the `aum_summary` table for the relevant `report_date`.
    *   **Source:** `aum_summary.total_aum`