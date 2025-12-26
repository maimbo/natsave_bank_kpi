### Branch Transaction Volume

#### About This KPI
*Technical Design Notes: This section provides column-level technical details, including database sources, cross-table links, ETL dependencies, and schema constraints, to facilitate back-end code translation and data pipeline implementation.*

Branch Transaction Volume measures the total number of transactions processed at a bank's physical branches over a specific period. This KPI is essential for understanding the operational activity and workload distribution across the branch network. It helps in assessing branch efficiency, staffing requirements, and the impact of digital channels on in-branch traffic. Analyzing transaction volume by type (e.g., deposits, withdrawals, loan applications, bill payments) provides insights into customer behavior and service demand. A declining branch transaction volume might indicate a successful shift to digital banking, while a stable or increasing volume in specific branches could highlight areas of high customer interaction or specialized service needs. This KPI supports strategic decisions related to branch optimization, resource allocation, and digital transformation initiatives.

*   **Detailed Implementation:**
    *   **Fields/Columns:**
        *   `TransactionID` (STRING, Primary Key): Unique identifier for each transaction.
        *   `BranchID` (STRING): Identifier for the branch where the transaction occurred.
        *   `TransactionType` (VARCHAR(50)): Type of transaction (e.g., 'Deposit', 'Withdrawal', 'Loan Application').
        *   `TransactionDate` (DATETIME): Timestamp of the transaction.
        *   `Amount` (DECIMAL(18,2)): Amount of the transaction.
        *   `TellerID` (STRING): Identifier for the teller who processed the transaction.
    *   **Data Capture:**
        *   **Source System:** Core Banking System, Branch Teller Systems.
        *   **Method:** Real-time API integration for transaction logging, daily batch for end-of-day reconciliation.
        *   **API Endpoint Example:** `/api/v1/transactions/branch`, `/api/v1/teller/logs`.
        *   **Validation:** `Amount` must be non-negative. `TransactionType` must be from a predefined list.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Number of Transactions Processed at Each Branch:**
        *   Database Source: `operational_efficiency_productivity.branch_transaction_count` (INTEGER)
        *   Cross-Table Link: Aggregated from `core_banking_transactions.transaction_id` where `channel` = 'branch'
        *   ETL Dependency: Daily aggregation from Core Banking System and branch teller systems
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Transaction Type:**
        *   Database Source: `operational_efficiency_productivity.transaction_type` (VARCHAR(50))
        *   Cross-Table Link: Foreign key to `transaction_types.type_id` (VARCHAR(50))
        *   ETL Dependency: Real-time classification from transaction processing systems
        *   Schema Constraint: Non-nullable; predefined list of types (e.g., 'deposit', 'withdrawal', 'loan_application')
    *   **Number of Active Tellers/Staff:**
        *   Database Source: `human_resources.active_tellers` (INTEGER)
        *   Cross-Table Link: Count of `employee_master.employee_id` where `department` = 'branch_operations' AND `status` = 'active'
        *   ETL Dependency: Daily snapshot from HR system
        *   Schema Constraint: Non-nullable; must be positive
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Branch Efficiency Ratio:**
        *   Database Link: `operational_efficiency_productivity.branch_transaction_count` (INTEGER) is a key component for calculating `operational_efficiency_productivity.branch_efficiency_ratio`
        *   Code Use Case: `branch_performance_calculator.py` uses transaction volume and operating costs
        *   Schema Constraint: `branch_efficiency_ratio` is calculated as `total_operating_expenses / total_transactions`
    *   **Customer Wait Time:**
        *   Database Link: `quality_customer_experience.customer_wait_time_avg` (INTEGER) directly influences `quality_customer_experience.customer_wait_time_avg`
        *   Code Use Case: `queue_management_system.js` uses real-time transaction volume to predict wait times
        *   Schema Constraint: `customer_wait_time_avg` is calculated from `customer_queue_logs.wait_duration`
    *   **Digital Adoption Rate:**
        *   Database Link: `digital_transformation.digital_adoption_rate` (DECIMAL(5,2)) can be inversely correlated with `digital_transformation.digital_adoption_rate`
        *   Code Use Case: `digital_strategy_dashboard.py` analyzes the shift from branch to digital channels
        *   Schema Constraint: `digital_adoption_rate` is calculated as `digital_transactions / total_transactions`
    *   **Revenue Per Branch:**
        *   Database Link: `financial_performance.revenue_per_branch` (DECIMAL(18,2)) contributes to `financial_performance.revenue_per_branch`
        *   Code Use Case: `branch_revenue_model.py` estimates revenue based on transaction types and volumes
        *   Schema Constraint: `revenue_per_branch` is aggregated from `transaction_fees.fee_amount` and `product_sales.revenue` per branch