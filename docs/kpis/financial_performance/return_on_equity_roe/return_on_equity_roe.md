### Return On Equity (ROE)

#### About KPI
Return on Equity (ROE) is a crucial financial performance measure that indicates how much profit a bank generates for each unit of shareholder equity. It reflects the efficiency with which the bank is using shareholders' investments to generate income. A higher ROE suggests that the bank's management is effectively deploying equity capital to create profits, making it a key indicator for investors and stakeholders to assess the bank's profitability and value creation.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Net Income:**
        *   Database Source: `roe_summary.net_income` (DECIMAL(18,2))
        *   Cross-Table Link: Foreign key to `income_statement.net_income` (same data type) via daily batch ETL job
        *   Schema Constraint: Non-nullable; validated against `expenses.total_expenses` to ensure net income accuracy
    *   **Shareholder Equity:**
        *   Database Source: `roe_summary.shareholder_equity` (DECIMAL(18,2))
        *   Cross-Table Link: Foreign key to `balance_sheet.shareholder_equity` (same data type) via real-time API sync
        *   Schema Constraint: Indexed for fast aggregation in ROE calculations
    *   **Return on Assets (ROA):**
        *   Database Source: `roa_summary.roa_percentage` (DECIMAL(5,2))
        *   ETL Dependency: Feeds into `roe_summary.ro-input` via post-calculation job (runs hourly)
        *   Schema Consideration: Denormalized in `roe_summary` for performance optimization
    *   **Leverage Ratio (Equity Multiplier):**
        *   Database Source: `financial_ratios.equity_multiplier` (DECIMAL(5,2))
        *   ETL Dependency: Aggregated into `roe_summary.leverage_ratio` after `total_assets` and `shareholder_equity` are available (daily batch)
        *   Schema Constraint: Must be greater than 1.0
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Earnings Per Share (EPS):**
        *   Database Link: `roe_summary.net_income` (DECIMAL(18,2)) as input to `eps_calculations.net_income_input`
        *   Code Use Case: Used in `eps_calculator.py` line 23 to compute `eps_calculations.eps_value`
        *   Schema Constraint: Must be linked to `shareholder_equity.outstanding_shares` for accurate EPS
    *   **Dividend Payout Ratio:**
        *   Database Link: `roe_summary.net_income` (DECIMAL(18,2)) as input to `dividend_policy.net_income_for_payout`
        *   Code Use Case: Used in `dividend_calculator.py` line 15 to compute `dividend_policy.payout_ratio`
        *   Schema Consideration: Indexed for fast join with `dividends_paid.total_dividends`
    *   **Stock Valuation:**
        *   Database Link: `roe_summary.roe_percentage` (DECIMAL(5,2)) as input to `valuation_models.roe_input`
        *   Code Use Case: Used in `valuation_model.py` line 30 for discounted cash flow (DCF) or dividend discount model (DDM)
        *   Schema Consideration: Real-time sync to `valuation_models` for up-to-date market analysis

#### Calculations and Data Sources for KPI Inputs

The primary input data for Return On Equity (ROE) is derived from the simulated Core Banking System table as follows:

*   **Net Income:**
    *   **Calculation:** Value of `net_income` from the `roe_summary` table for the relevant `report_date`.
    *   **Source:** `roe_summary.net_income`

*   **Shareholder Equity:**
    *   **Calculation:** Value of `shareholder_equity` from the `roe_summary` table for the relevant `report_date`.
    *   **Source:** `roe_summary.shareholder_equity`
*   **Input/Collection:** Automated extraction from the Financial Management System (API integration, monthly batch).
*   **Processing/Calculation:** (Net Income / Shareholder Equity) * 100.
*   **Presentation:** Displayed on financial dashboards as a percentage, trend over time, and comparison against industry benchmarks. Included in investor relations reports.
#### Simulated Core Banking System Tables for Return On Equity (ROE)

To support the calculation of Return On Equity (ROE), the following simulated Core Banking System table would provide the necessary input data:

##### 1. `roe_summary` Table

This table provides a summary of the bank's net income and shareholder equity.

| Column Name | Data Type     | Description                                   | Example Value |
| :---------- | :------------ | :-------------------------------------------- | :------------ |
| `report_date` | DATE          | Date for which ROE is calculated              | `2023-12-31`  |
| `roe_percentage` | DECIMAL(5, 2)| Calculated ROE percentage                     | `15.00`       |
| `net_income`  | DECIMAL(18, 2)| Net income for the period                     | `150000000.00` |
| `shareholder_equity` | DECIMAL(18, 2)| Total shareholder equity                      | `1000000000.00` |