### Digital Transaction Ratio

#### About This KPI
*Technical Design Notes: This section provides column-level technical details, including database sources, cross-table links, ETL dependencies, and schema constraints, to facilitate back-end code translation and data pipeline implementation.*

The Digital Transaction Ratio measures the proportion of customer transactions conducted through digital channels (e.g., online banking, mobile apps) compared to the total number of transactions. This KPI is vital for assessing a bank's digital transformation progress, customer adoption of digital services, and the efficiency gains derived from reduced reliance on traditional, often more costly, physical channels. A higher ratio indicates successful digital engagement strategies, improved customer convenience, and potential for operational cost savings. It helps in understanding shifts in customer behavior, optimizing digital platform investments, and aligning service delivery with evolving market demands.

*   **Detailed Implementation:**
    *   **Fields/Columns:**
        *   `ReportingDate` (DATE, Primary Key): Date for which the ratio is calculated.
        *   `DigitalTransactionCount` (INTEGER): Number of transactions completed via digital channels.
        *   `TotalTransactionCount` (INTEGER): Total number of transactions across all channels.
        *   `DigitalTransactionRatio` (DECIMAL(5,2)): Calculated Digital Transaction Ratio.
        *   `ChannelType` (VARCHAR(50)): Type of digital channel (e.g., 'Online Banking', 'Mobile App').
    *   **Data Capture:**
        *   **Source System:** Online Banking Platform, Mobile Banking Application, Core Banking System.
        *   **Method:** Real-time API integration for digital transactions; daily batch extraction for total transactions.
        *   **API Endpoint Example:** `/api/v1/transactions/digital`, `/api/v1/transactions/all`.
        *   **Validation:** `DigitalTransactionCount` and `TotalTransactionCount` must be non-negative. `TotalTransactionCount` must not be zero to avoid division by zero.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Number of Digital Transactions:**
        *   Database Source: `operational_efficiency_productivity.digital_transaction_count` (INTEGER)
        *   Cross-Table Link: Aggregated from `digital_channels.online_banking_logs.transaction_id` and `digital_channels.mobile_app_logs.transaction_id`
        *   ETL Dependency: Daily aggregation from online banking and mobile app platforms
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Total Number of Transactions:**
        *   Database Source: `operational_efficiency_productivity.total_transaction_count` (INTEGER)
        *   Cross-Table Link: Aggregated from `core_banking.transactions.transaction_id` (all channels)
        *   ETL Dependency: Daily aggregation from Core Banking System
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Digital Adoption Rate:**
        *   Database Source: `quality_customer_experience.digital_adoption_rate` (DECIMAL(5,2))
        *   Cross-Table Link: Correlated with `operational_efficiency_productivity.digital_transaction_count` (higher adoption leads to more digital transactions)
        *   ETL Dependency: Monthly calculation from customer login and activity data
        *   Schema Constraint: Non-nullable; range 0-100
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Cost-to-Serve:**
        *   Database Link: `operational_efficiency_productivity.digital_transaction_ratio` (DECIMAL(5,2)) directly impacts `operational_efficiency_productivity.cost_to_serve` (lower cost for digital transactions)
        *   Code Use Case: `cost_optimization_model.py` uses digital transaction ratio to project cost savings
        *   Schema Constraint: `cost_to_serve` is calculated based on channel-specific transaction costs
    *   **Branch Transaction Volume:**
        *   Database Link: `operational_efficiency_productivity.digital_transaction_ratio` (DECIMAL(5,2)) inversely impacts `operational_efficiency_productivity.branch_transaction_volume`
        *   Code Use Case: `branch_strategy_dashboard.js` visualizes the shift from branch to digital transactions
        *   Schema Constraint: `operational_efficiency_productivity.branch_transaction_volume` is aggregated from `core_banking.transactions.transaction_id` where `channel` = 'branch'
    *   **Customer Satisfaction Score (CSAT):**
        *   Database Link: `operational_efficiency_productivity.digital_transaction_ratio` (DECIMAL(5,2)) can positively influence `quality_customer_experience.customer_satisfaction_score` due to convenience
        *   Code Use Case: `customer_feedback_analysis.py` correlates digital usage with satisfaction levels
        *   Schema Constraint: `quality_customer_experience.customer_satisfaction_score` is an average of survey responses (1-5)
    *   **IT System Uptime:**
        *   Database Link: `operational_efficiency_productivity.digital_transaction_ratio` (DECIMAL(5,2)) increases the criticality of `operational_efficiency_productivity.it_system_uptime` for digital channels
        *   Code Use Case: `system_monitoring_dashboard.js` highlights the impact of uptime on digital service availability
        *   Schema Constraint: `operational_efficiency_productivity.it_system_uptime` is calculated as `(total_available_time - downtime) / total_available_time`