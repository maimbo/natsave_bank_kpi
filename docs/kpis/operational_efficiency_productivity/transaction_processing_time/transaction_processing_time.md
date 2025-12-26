### Transaction Processing Time

#### About This KPI
*Technical Design Notes: This section provides column-level technical details, including database sources, cross-table links, ETL dependencies, and schema constraints, to facilitate back-end code translation and data pipeline implementation.*

Transaction Processing Time measures the duration required to complete a financial transaction, from its initiation to final confirmation. This KPI is critical for assessing the efficiency, speed, and reliability of a bank's core operational systems and processes. A shorter processing time enhances customer experience, reduces operational bottlenecks, and supports high-volume transaction environments. It is particularly relevant for real-time payment systems, fund transfers, deposits, and withdrawals. Tracking this KPI helps identify system performance issues, optimize processing workflows, evaluate the impact of new technologies, and ensure compliance with service level agreements for transaction speed and availability.

*   **Detailed Implementation:**
    *   **Fields/Columns:**
        *   `ReportingDate` (DATE, Primary Key): Date for which the processing time is calculated.
        *   `TransactionID` (VARCHAR(50), Primary Key): Unique identifier for the transaction.
        *   `InitiationTimestamp` (DATETIME): Timestamp when the transaction was initiated.
        *   `CompletionTimestamp` (DATETIME): Timestamp when the transaction was completed.
        *   `ProcessingDurationSeconds` (DECIMAL(10,2)): Calculated duration in seconds from initiation to completion.
    *   **Data Capture:**
        *   **Source System:** Core Banking System, Payment Gateway, Fraud Detection System.
        *   **Method:** Real-time API integration for transaction events.
        *   **API Endpoint Example:** `/api/v1/transactions/initiation`, `/api/v1/transactions/completion`.
        *   **Validation:** `CompletionTimestamp` must be greater than `InitiationTimestamp`. Both timestamps must be valid and non-null.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Transaction Initiation Timestamp:**
        *   Database Source: `operational_efficiency_productivity.initiation_timestamp` (DATETIME)
        *   Cross-Table Link: Primary key for tracking the start of a transaction from `core_banking.transactions.initiation_time`
        *   ETL Dependency: Real-time capture from Core Banking System and payment gateways
        *   Schema Constraint: Non-nullable; indexed for time-series analysis
    *   **Transaction Completion Timestamp:**
        *   Database Source: `operational_efficiency_productivity.completion_timestamp` (DATETIME)
        *   Cross-Table Link: Foreign key to `operational_efficiency_productivity.transaction_id` from `core_banking.transactions.completion_time`
        *   ETL Dependency: Real-time capture from Core Banking System and payment gateways
        *   Schema Constraint: Non-nullable; must be greater than `initiation_timestamp`
    *   **Transaction Type:**
        *   Database Source: `operational_efficiency_productivity.transaction_type` (VARCHAR(50))
        *   Cross-Table Link: Foreign key to `operational_efficiency_productivity.transaction_types.type_id` (VARCHAR(50))
        *   ETL Dependency: Real-time classification from transaction processing systems
        *   Schema Constraint: Non-nullable; predefined list of types (e.g., 'transfer', 'payment', 'deposit')
    *   **IT System Uptime:**
        *   Database Source: `operational_efficiency_productivity.it_system_uptime` (DECIMAL(5,2))
        *   Cross-Table Link: Correlated with `operational_efficiency_productivity.transaction_processing_time` (lower uptime can increase processing time)
        *   ETL Dependency: Real-time streaming from IT monitoring tools
        *   Schema Constraint: Non-nullable; range 0-100
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Customer Satisfaction Score (CSAT):**
        *   Database Link: `operational_efficiency_productivity.transaction_processing_time_avg` (DECIMAL(10,2)) directly influences `quality_customer_experience.customer_satisfaction_score`
        *   Code Use Case: `customer_feedback_analysis.py` correlates faster processing with higher CSAT
        *   Schema Constraint: `quality_customer_experience.customer_satisfaction_score` is an average of survey responses (1-5)
    *   **Error Rate in Transactions:**
        *   Database Link: `operational_efficiency_productivity.transaction_processing_time_avg` (DECIMAL(10,2)) can be correlated with `operational_efficiency_productivity.error_rate_in_transactions`
        *   Code Use Case: `transaction_quality_report.js` highlights increased error rates with longer processing times
        *   Schema Constraint: `operational_efficiency_productivity.error_rate_in_transactions` is calculated as `total_errors / total_transactions`
    *   **Digital Transaction Ratio:**
        *   Database Link: `operational_efficiency_productivity.transaction_processing_time_avg` (DECIMAL(10,2)) is crucial for maintaining a high `operational_efficiency_productivity.digital_transaction_ratio`
        *   Code Use Case: `digital_channel_dashboard.py` monitors processing time impact on digital transaction volumes
        *   Schema Constraint: `operational_efficiency_productivity.digital_transaction_ratio` is calculated as `digital_transactions / total_transactions`
    *   **Operational Cost Per Transaction:**
        *   Database Link: `operational_efficiency_productivity.transaction_processing_time_avg` (DECIMAL(10,2)) can be correlated with `financial_performance.operational_cost_per_transaction`
        *   Code Use Case: `cost_analysis_model.py` estimates cost savings from reduced processing time
        *   Schema Constraint: `financial_performance.operational_cost_per_transaction` is calculated as `total_operating_expenses / total_transactions`