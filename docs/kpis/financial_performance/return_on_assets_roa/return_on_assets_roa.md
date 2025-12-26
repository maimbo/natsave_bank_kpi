### Return On Assets (ROA)

#### About KPI
Return on Assets (ROA) is a key financial ratio that indicates how profitably a bank is using its assets to generate earnings. It measures the net income produced per dollar of assets, providing insight into management's efficiency in utilizing the bank's economic resources. A higher ROA generally signifies better asset management and stronger profitability, making it a critical metric for assessing a bank's overall financial performance and operational effectiveness.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Net Income:**
        *   Database Source: `roa_summary.net_income` (DECIMAL(18,2))
        *   Cross-Table Link: Foreign key to `income_statement.net_income` (same data type) via daily batch ETL job
        *   Schema Constraint: Non-nullable; validated against `expenses.total_expenses` to ensure net income accuracy
    *   **Total Assets:**
        *   Database Source: `roa_summary.total_assets` (DECIMAL(18,2))
        *   Cross-Table Link: Foreign key to `balance_sheet.total_assets` (same data type) via real-time API sync
        *   Schema Constraint: Indexed for fast aggregation in ROA calculations
    *   **Operating Profit:**
        *   Database Source: `operating_profit.operating_profit_amount` (DECIMAL(18,2))
        *   ETL Dependency: Feeds into `roa_summary.net_income` via post-expense deduction job (runs hourly)
        *   Schema Consideration: Denormalized in `roa_summary` for performance optimization
    *   **Revenue:**
        *   Database Source: `revenue_summary.total_revenue` (DECIMAL(18,2))
        *   ETL Dependency: Aggregated into `roa_summary.net_income` after `expenses.total_expenses` deduction (daily batch)
        *   Schema Constraint: Must be greater than or equal to `interest_income.total_interest`
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Return on Equity (ROE):**
        *   Database Link: `roa_summary.roa_percentage` (DECIMAL(5,2)) as foreign key in `roe_summary.roa_input`
        *   Code Use Case: Used in DuPont analysis logic (`roe_calculator.py` line 47) to compute `roe_summary.roe_percentage`
        *   Schema Consideration: Synced to `roe_summary` via real-time trigger on `roa_summary` update
    *   **Earnings Per Share (EPS):**
        *   Database Link: `roa_summary.net_income` (DECIMAL(18,2)) as input to `eps_calculations.net_income_input`
        *   Code Use Case: Used in `eps_calculator.py` line 23 to compute `eps_calculations.eps_value`
        *   Schema Constraint: Must be linked to `shareholder_equity.outstanding_shares` for accurate EPS
    *   **Asset Turnover Ratio:**
        *   Database Link: `roa_summary.total_assets` (DECIMAL(18,2)) as input to `asset_turnover.total_assets_input`
        *   Code Use Case: Used in `asset_turnover_calculator.py` line 19 to compute `asset_turnover.turnover_ratio`
        *   Schema Consideration: Indexed for fast join with `revenue_summary.total_revenue`

#### Calculations and Data Sources for KPI Inputs

The primary input data for Return On Assets (ROA) is derived from the simulated Core Banking System table as follows:

*   **Net Income:**
    *   **Calculation:** Value of `net_income` from the `roa_summary` table for the relevant `report_date`.
    *   **Source:** `roa_summary.net_income`

*   **Total Assets:**
    *   **Calculation:** Value of `total_assets` from the `roa_summary` table for the relevant `report_date`.
    *   **Source:** `roa_summary.total_assets`
*   **Input/Collection:** Automated extraction from the Financial Management System (API integration, monthly batch).
*   **Processing/Calculation:** (Net Income / Total Assets) * 100.
*   **Presentation:** Displayed on financial dashboards as a percentage, trend over time, and comparison against industry benchmarks. Included in profitability reports.
#### Simulated Core Banking System Tables for Return On Assets (ROA)

To support the calculation of Return On Assets (ROA), the following simulated Core Banking System table would provide the necessary input data:

##### 1. `roa_summary` Table

This table provides a summary of the bank's return on assets components.

| Column Name | Data Type     | Description                                   | Example Value |
| :---------- | :------------ | :-------------------------------------------- | :------------ |
| `report_date` | DATE          | Date for which ROA is calculated              | `2023-12-31`  |
| `roa_percentage` | DECIMAL(5, 2)| Calculated ROA percentage                     | `1.20`        |
| `net_income`  | DECIMAL(18, 2)| Net income for the period                     | `120000000.00` |
| `total_assets` | DECIMAL(18, 2)| Total assets for the period                   | `10000000000.00` |