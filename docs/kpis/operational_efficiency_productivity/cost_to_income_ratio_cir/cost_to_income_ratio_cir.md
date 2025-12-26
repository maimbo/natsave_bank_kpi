### Cost-to-Income Ratio (CIR)

#### About This KPI
*Technical Design Notes: This section provides column-level technical details, including database sources, cross-table links, ETL dependencies, and schema constraints, to facilitate back-end code translation and data pipeline implementation.*

The Cost-to-Income Ratio (CIR) is a key financial metric that measures a bank's operational efficiency by comparing its operating expenses to its operating income. It indicates how much it costs the bank to generate each unit of income. A lower CIR generally signifies better efficiency and profitability, as it means the bank is spending less to earn more. This KPI is crucial for assessing cost management, identifying areas for operational improvements, and benchmarking against industry peers. It helps in strategic planning for cost reduction initiatives, technology investments, and overall business model optimization.

*   **Detailed Implementation:**
    *   **Fields/Columns:**
        *   `ReportingDate` (DATE, Primary Key): Date for which the CIR is calculated.
        *   `TotalOperatingExpenses` (DECIMAL(20,2)): Sum of all operating expenses.
        *   `TotalOperatingIncome` (DECIMAL(20,2)): Sum of all operating income.
        *   `CIR` (DECIMAL(5,2)): Calculated Cost-to-Income Ratio.
        *   `Currency` (VARCHAR(3)): Currency of the financial figures (e.g., 'USD', 'EUR').
    *   **Data Capture:**
        *   **Source System:** General Ledger System, Financial Reporting System.
        *   **Method:** Monthly batch extraction via secure file transfer (SFTP) or API integration.
        *   **API Endpoint Example:** `/api/v1/financials/expenses`, `/api/v1/financials/income`.
        *   **Validation:** `TotalOperatingExpenses` and `TotalOperatingIncome` must be non-negative. `TotalOperatingIncome` must not be zero to avoid division by zero.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Total Operating Expenses:**
        *   Database Source: `financial_performance.total_operating_expenses` (DECIMAL(20,2))
        *   Cross-Table Link: Aggregated from `general_ledger.expense_accounts`
        *   ETL Dependency: Monthly aggregation from general ledger system
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Total Operating Income:**
        *   Database Source: `financial_performance.total_operating_income` (DECIMAL(20,2))
        *   Cross-Table Link: Aggregated from `general_ledger.revenue_accounts`
        *   ETL Dependency: Monthly aggregation from general ledger system
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Automation Rate:**
        *   Database Source: `operational_efficiency_productivity.automation_rate` (DECIMAL(5,2))
        *   Cross-Table Link: Correlated with `financial_performance.total_operating_expenses` (lower automation rate can lead to higher expenses)
        *   ETL Dependency: Monthly snapshot from automation systems
        *   Schema Constraint: Non-nullable; range 0-100
    *   **Employee Productivity Index:**
        *   Database Source: `operational_efficiency_productivity.employee_productivity_index` (DECIMAL(5,2))
        *   Cross-Table Link: Correlated with `financial_performance.total_operating_expenses` (higher productivity can lead to lower expenses)
        *   ETL Dependency: Monthly calculation from HR and performance systems
        *   Schema Constraint: Non-nullable; must be positive
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Net Profit Margin:**
        *   Database Link: `financial_performance.net_profit_margin` (DECIMAL(5,2)) directly influences `financial_performance.net_profit_margin`
        *   Code Use Case: `profitability_model.py` uses CIR as a key input for profit projections
        *   Schema Constraint: `net_profit_margin` is calculated as `net_profit / total_revenue`
    *   **Return on Assets (ROA):**
        *   Database Link: `financial_performance.return_on_assets` (DECIMAL(5,2)) indirectly impacts `financial_performance.return_on_assets`
        *   Code Use Case: `asset_performance_dashboard.js` displays CIR alongside ROA for efficiency analysis
        *   Schema Constraint: `return_on_assets` is calculated as `net_income / total_assets`
    *   **Return on Equity (ROE):**
        *   Database Link: `financial_performance.return_on_equity` (DECIMAL(5,2)) indirectly impacts `financial_performance.return_on_equity`
        *   Code Use Case: `equity_valuation_report.py` considers CIR for assessing shareholder value
        *   Schema Constraint: `return_on_equity` is calculated as `net_income / shareholder_equity`
    *   **Shareholder Value Added (SVA):**
        *   Database Link: `financial_performance.shareholder_value_added` (DECIMAL(5,2)) is a critical factor in calculating `financial_performance.shareholder_value_added`
        *   Code Use Case: `sva_calculator.py` uses CIR to determine economic profit
        *   Schema Constraint: `shareholder_value_added` is calculated as `net_operating_profit_after_tax - (capital_employed * weighted_average_cost_of_capital)`