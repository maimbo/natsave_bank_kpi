### Asset Quality Ratios

#### About KPI
Asset Quality Ratios are crucial indicators of a bank's financial health, specifically assessing the credit risk embedded within its loan portfolio. These ratios help evaluate the likelihood of loan defaults and the adequacy of provisions made to cover potential losses. They are vital for risk management, regulatory compliance, and investor confidence, as a deteriorating asset quality can significantly impact profitability and capital adequacy.

#### Relationships to Other KPIs
*   **Inputs from other KPIs/data:**
    *   **Non-Performing Loans (NPLs):** Directly influences the NPL Ratio, a key component of asset quality.
    *   **Total Loans:** Used as the denominator in NPL Ratio and Loan Loss Provision Ratio.
    *   **Loan Loss Provisions:** Directly impacts the Loan Loss Provision Ratio.
    *   **Total Assets:** Used in various asset-based ratios, potentially influencing overall asset quality assessments.
    *   **Net Interest Margin (NIM):** Poor asset quality can lead to higher loan loss provisions, which can reduce net interest income and thus NIM.
    *   **Return on Assets (ROA) / Return on Equity (ROE):** High NPLs and provisions negatively impact net income, thereby reducing ROA and ROE.
*   **Outputs to other KPIs/data:**
    *   **Capital Adequacy Ratios:** Deteriorating asset quality can necessitate higher capital reserves, impacting capital adequacy.
    *   **Profitability Ratios (e.g., ROA, ROE):** Directly affects net income through loan loss provisions, influencing overall profitability.
    *   **Liquidity Ratios (e.g., Loan-to-Deposit Ratio):** While not a direct input, severe asset quality issues can lead to liquidity concerns if the bank needs to write off significant loans.
    *   **Risk Management Framework:** Provides critical data for the bank's overall credit risk assessment and stress testing.

*   **Input Data:** Non-Performing Loans (NPLs), Total Loans, Loan Loss Provisions, Total Assets.
*   **Input/Collection:** Automated extraction from the Loan Management System and Financial Management System via API integration (monthly batch).

#### Simulated Core Banking System Tables for Asset Quality Ratios

To support the calculation of Asset Quality Ratios, the following simulated Core Banking System tables would provide the necessary input data:

##### 1. `loan_portfolio_summary` Table

This table provides a summary of the bank's loan portfolio and total assets.

| Column Name         | Data Type | Description                                   | Example Value   |
| :------------------ | :-------- | :-------------------------------------------- | :-------------- |
| `report_date`       | DATE      | Date of the report                            | `2023-12-31`    |
| `total_loans_amount`| DECIMAL   | Sum of all outstanding loan balances          | `1500000000.00` |
| `total_assets_amount`| DECIMAL   | Sum of all bank assets                        | `2000000000.00` |

##### 2. `non_performing_loans` Table

This table details individual non-performing loans.

| Column Name         | Data Type | Description                                   | Example Value |
| :------------------ | :-------- | :-------------------------------------------- | :------------ |
| `npl_id`            | INT       | Unique identifier for the NPL                 | `101`         |
| `loan_id`           | INT       | Foreign key referencing the loan              | `5001`        |
| `npl_amount`        | DECIMAL   | Outstanding amount of the non-performing loan | `500000.00`   |
| `npl_date`          | DATE      | Date the loan was classified as NPL           | `2023-09-30`  |
| `npl_status`        | VARCHAR   | Status of the NPL (e.g., "Substandard", "Doubtful") | `Doubtful`    |

##### 3. `provisioning_details` Table

This table records the provisions made for potential loan losses.

| Column Name         | Data Type | Description                                   | Example Value |
| :------------------ | :-------- | :-------------------------------------------- | :-------------- |
| `provision_id`      | INT       | Unique identifier for the provision           | `201`           |
| `loan_id`           | INT       | Foreign key referencing the loan              | `5001`          |
| `provision_amount`  | DECIMAL   | Amount provisioned for potential loss         | `100000.00`     |
| `provision_date`    | DATE      | Date the provision was made                   | `2023-10-15`    |
| `provision_type`    | VARCHAR   | Type of provision (e.g., "Specific", "General") | `Specific`      |

#### Calculations and Data Sources for KPI Inputs

The primary input data for Asset Quality Ratios are derived from the simulated Core Banking System tables as follows:

*   **Non-Performing Loans (NPLs):**
    *   **Calculation:** Sum of `npl_amount` from the `non_performing_loans` table.
    *   **Source:** `non_performing_loans.npl_amount`

*   **Total Loans:**
    *   **Calculation:** Value of `total_loans_amount` from the `loan_portfolio_summary` table for the relevant `report_date`.
    *   **Source:** `loan_portfolio_summary.total_loans_amount`

*   **Loan Loss Provisions:**
    *   **Calculation:** Sum of `provision_amount` from the `provisioning_details` table.
    *   **Source:** `provisioning_details.provision_amount`

*   **Total Assets:**
    *   **Calculation:** Value of `total_assets_amount` from the `loan_portfolio_summary` table for the relevant `report_date`.
    *   **Source:** `loan_portfolio_summary.total_assets_amount`

*   **Processing/Calculation:** A suite of ratios including NPL Ratio (Non-Performing Loans / Total Loans), Loan Loss Provision Ratio (Loan Loss Provisions / Total Loans), and Classified Loans to Capital Ratio. These ratios assess the health and risk of the bank\'s loan portfolio.
*   **Presentation:** Displayed on risk management and financial dashboards as percentages, trend over time, and comparison against regulatory benchmarks. Included in credit risk reports.