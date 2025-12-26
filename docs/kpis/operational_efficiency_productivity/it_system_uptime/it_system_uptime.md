### IT System Uptime

#### About This KPI
*Technical Design Notes: This section provides column-level technical details, including database sources, cross-table links, ETL dependencies, and schema constraints, to facilitate back-end code translation and data pipeline implementation.*

IT System Uptime measures the percentage of time that critical information technology systems are operational and available for use. This KPI is fundamental for assessing the reliability and performance of a bank's technology infrastructure, which directly impacts service delivery, customer experience, and operational continuity. High system uptime ensures uninterrupted access to banking services, minimizes disruptions, and supports efficient transaction processing. It is particularly crucial for core banking systems, online and mobile banking platforms, ATM networks, and payment gateways. Tracking this KPI helps IT departments identify potential vulnerabilities, prioritize maintenance, and invest in resilient infrastructure to prevent service outages and maintain customer trust.

*   **Detailed Implementation:**
    *   **Fields/Columns:**
        *   `ReportingDate` (DATE, Primary Key): Date for which the uptime is calculated.
        *   `SystemName` (VARCHAR(100), Primary Key): Name of the IT system (e.g., 'Core Banking', 'Online Banking').
        *   `TotalAvailableTime` (DECIMAL(20,2)): Total scheduled operational time in hours/minutes.
        *   `DowntimeDuration` (DECIMAL(20,2)): Total unplanned downtime in hours/minutes.
        *   `UptimePercentage` (DECIMAL(5,2)): Calculated IT System Uptime percentage.
    *   **Data Capture:**
        *   **Source System:** IT Monitoring Tools (e.g., Nagios, SolarWinds), Incident Management System.
        *   **Method:** Real-time streaming from monitoring tools; daily aggregation from incident logs.
        *   **API Endpoint Example:** `/api/v1/it_monitoring/system_status`, `/api/v1/it_monitoring/downtime_events`.
        *   **Validation:** `TotalAvailableTime` must be positive. `DowntimeDuration` must be non-negative and less than or equal to `TotalAvailableTime`.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **System Availability Records:**
        *   Database Source: `operational_efficiency_productivity.system_status` (VARCHAR(20))
        *   Cross-Table Link: Aggregated from `it_monitoring.system_logs.event_type` where `event_type` IN ('startup', 'shutdown', 'error')
        *   ETL Dependency: Real-time streaming from IT monitoring tools
        *   Schema Constraint: Non-nullable; predefined values ('operational', 'degraded', 'down')
    *   **Downtime Duration:**
        *   Database Source: `operational_efficiency_productivity.downtime_minutes` (INTEGER)
        *   Cross-Table Link: Calculated from `it_monitoring.system_logs.downtime_start` and `it_monitoring.system_logs.downtime_end`
        *   ETL Dependency: Daily aggregation from IT monitoring tools
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Mean Time To Recover (MTTR):**
        *   Database Source: `operational_efficiency_productivity.mttr_minutes` (INTEGER)
        *   Cross-Table Link: Calculated from `it_monitoring.system_incidents.recovery_time`
        *   ETL Dependency: Real-time calculation from incident management system
        *   Schema Constraint: Non-nullable; must be non-negative
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Customer Satisfaction Score (CSAT):**
        *   Database Link: `operational_efficiency_productivity.it_system_uptime` (DECIMAL(5,2)) directly influences `quality_customer_experience.customer_satisfaction_score`
        *   Code Use Case: `customer_feedback_analysis.py` correlates system outages with drops in CSAT
        *   Schema Constraint: `quality_customer_experience.customer_satisfaction_score` is an average of survey responses (1-5)
    *   **Error Rate in Transactions:**
        *   Database Link: `operational_efficiency_productivity.it_system_uptime` (DECIMAL(5,2)) inversely impacts `operational_efficiency_productivity.error_rate_in_transactions`
        *   Code Use Case: `transaction_quality_report.js` highlights increased error rates during periods of low uptime
        *   Schema Constraint: `operational_efficiency_productivity.error_rate_in_transactions` is calculated as `total_errors / total_transactions`
    *   **Digital Transaction Ratio:**
        *   Database Link: `operational_efficiency_productivity.it_system_uptime` (DECIMAL(5,2)) is critical for maintaining a high `operational_efficiency_productivity.digital_transaction_ratio`
        *   Code Use Case: `digital_channel_dashboard.py` monitors uptime impact on digital transaction volumes
        *   Schema Constraint: `operational_efficiency_productivity.digital_transaction_ratio` is calculated as `digital_transactions / total_transactions`
    *   **Operational Loss Rate:**
        *   Database Link: `operational_efficiency_productivity.it_system_uptime` (DECIMAL(5,2)) inversely impacts `financial_performance.operational_loss_rate`
        *   Code Use Case: `risk_assessment_model.py` quantifies financial losses due to system downtime
        *   Schema Constraint: `financial_performance.operational_loss_rate` is calculated as `total_operational_losses / total_operating_income`