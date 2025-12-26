### Fraud Detection Rate

#### About KPI
Fraud Detection Rate measures the effectiveness of a bank's systems and processes in identifying and preventing fraudulent activities. This KPI is crucial for mitigating financial losses, protecting customer assets, and maintaining trust and regulatory compliance. A high fraud detection rate indicates robust fraud prevention mechanisms, advanced analytics capabilities, and efficient response protocols. It is particularly important across various banking operations, including digital transactions, card payments, and loan applications. Tracking this KPI helps banks assess the performance of their fraud detection technologies, optimize rules and models, and adapt to evolving fraud patterns, thereby safeguarding both the institution and its customers.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Number of Detected Fraudulent Transactions:**
        *   Database Source: `fraud_incidents.detected_fraud_count` (INTEGER)
        *   Cross-Table Link: Aggregated from `transaction_monitoring.alert_id` where `status` = 'confirmed_fraud'
        *   ETL Dependency: Real-time streaming from fraud detection systems
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Total Fraudulent Transactions (Detected + Undetected):**
        *   Database Source: `fraud_incidents.total_fraud_count` (INTEGER)
        *   Cross-Table Link: Aggregated from `transaction_monitoring.alert_id` and `post_mortem_analysis.fraud_case_id`
        *   ETL Dependency: Daily aggregation from fraud detection systems and internal investigations
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **False Positive Rate:**
        *   Database Source: `fraud_systems.false_positive_rate` (DECIMAL(5,2))
        *   Cross-Table Link: Calculated from `transaction_monitoring.alert_id` where `status` = 'false_positive'
        *   ETL Dependency: Daily calculation from fraud detection system logs
        *   Schema Constraint: Non-nullable; range 0-100
    *   **Transaction Processing Time:**
        *   Database Source: `operational_efficiency.transaction_processing_time_avg` (DECIMAL(10,2))
        *   Cross-Table Link: Correlated with `fraud_detection_rate` (overly aggressive fraud rules can increase processing time)
        *   ETL Dependency: Real-time streaming from core banking system
        *   Schema Constraint: Non-nullable; must be positive
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Operational Loss Rate:**
        *   Database Link: `risk_management.fraud_detection_rate` (DECIMAL(5,2)) inversely impacts `financial_performance.operational_loss_rate`
        *   Code Use Case: `financial_forecasting.py` estimates reduced losses due to effective fraud detection
        *   Schema Constraint: `operational_loss_rate` is calculated as `total_operational_losses / total_operating_income`
    *   **Customer Satisfaction Score (CSAT):**
        *   Database Link: `risk_management.fraud_detection_rate` (DECIMAL(5,2)) directly influences `customer_experience.customer_satisfaction_score`
        *   Code Use Case: `customer_feedback_analysis.py` correlates effective fraud protection with higher CSAT
        *   Schema Constraint: `customer_satisfaction_score` is an average of survey responses (1-5)
    *   **Cybersecurity Incident Rate:**
        *   Database Link: `risk_management.fraud_detection_rate` (DECIMAL(5,2)) is closely related to `risk_management.cybersecurity_incident_rate`
        *   Code Use Case: `security_dashboard.js` shows how fraud detection systems contribute to overall cybersecurity posture
        *   Schema Constraint: `cybersecurity_incident_rate` is calculated as `number_of_incidents / total_systems_monitored`
    *   **Regulatory Compliance Breaches:**
        *   Database Link: `risk_management.fraud_detection_rate` (DECIMAL(5,2)) impacts `regulatory_compliance.regulatory_compliance_breaches`
        *   Code Use Case: `compliance_reporting.py` flags instances where fraud incidents lead to reporting failures
        *   Schema Constraint: `regulatory_compliance_breaches` is a count of non-compliance events
*   **Input Data:** Number of fraudulent transactions detected, total number of fraudulent transactions (detected + undetected).
*   **Input/Collection:** Data from fraud detection systems, transaction monitoring systems, and internal investigations (real-time/daily).
*   **Processing/Calculation:** Calculated as (Number of Detected Fraudulent Transactions / Total Fraudulent Transactions) * 100. Also tracks false positive rates.
*   **Presentation:** Presented as a percentage, trend over time, and segmented by fraud type or channel on fraud management dashboards.