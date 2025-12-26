### Operational Risk Events

#### About KPI
Operational Risk Events track the occurrence and impact of losses resulting from inadequate or failed internal processes, people, and systems, or from external events. This KPI is fundamental for understanding and managing the non-financial risks that can significantly affect a bank's stability, profitability, and reputation. It encompasses a wide range of incidents, including system failures, human errors, fraud, legal disputes, and regulatory breaches. By monitoring operational risk events, banks can identify weaknesses in their control environment, implement corrective actions, and allocate resources effectively to prevent future occurrences. This KPI is crucial for regulatory compliance (e.g., Basel II/III) and for fostering a robust risk culture within the organization.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Number of Operational Incidents:**
        *   Database Source: `operational_incidents.incident_count` (INTEGER)
        *   Cross-Table Link: Aggregated from `incident_logs.log_id`
        *   ETL Dependency: Real-time streaming from internal incident management systems
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Type of Operational Incident:**
        *   Database Source: `operational_incidents.incident_type` (VARCHAR(50))
        *   Cross-Table Link: Foreign key to `incident_types.type_id`
        *   ETL Dependency: Real-time classification from incident management systems
        *   Schema Constraint: Non-nullable; predefined values (e.g., 'system_failure', 'process_error', 'fraud', 'human_error')
    *   **Financial Impact of Incident:**
        *   Database Source: `operational_incidents.financial_loss_amount` (DECIMAL(18,2))
        *   Cross-Table Link: Aggregated from `loss_events.loss_amount`
        *   ETL Dependency: Daily aggregation from loss event databases
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Cybersecurity Incident Rate:**
        *   Database Source: `risk_management.cybersecurity_incident_rate` (DECIMAL(5,2))
        *   Cross-Table Link: Direct input, as cybersecurity incidents are a subset of operational risk events
        *   ETL Dependency: Real-time streaming from SIEM systems
        *   Schema Constraint: Non-nullable; range 0-100
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Operational Loss Rate:**
        *   Database Link: `risk_management.operational_risk_events_financial_impact` (DECIMAL(18,2)) directly contributes to `financial_performance.operational_loss_rate`
        *   Code Use Case: `financial_reporting.py` aggregates operational losses for P&L statements
        *   Schema Constraint: `operational_loss_rate` is calculated as `total_operational_losses / total_operating_income`
    *   **Regulatory Compliance Breaches:**
        *   Database Link: `risk_management.operational_risk_events_regulatory_impact` (BOOLEAN) can lead to `regulatory_compliance.regulatory_compliance_breaches`
        *   Code Use Case: `compliance_reporting.js` flags events that trigger regulatory reporting requirements
        *   Schema Constraint: `regulatory_compliance_breaches` is a count of non-compliance events
    *   **Employee Productivity Index:**
        *   Database Link: `risk_management.operational_risk_events_human_error_count` (INTEGER) inversely impacts `operational_efficiency.employee_productivity_index`
        *   Code Use Case: `hr_analytics.py` analyzes the impact of human errors on overall productivity
        *   Schema Constraint: `employee_productivity_index` is calculated based on output per employee
    *   **Customer Satisfaction Score (CSAT):**
        *   Database Link: `risk_management.operational_risk_events_customer_impact` (BOOLEAN) inversely impacts `customer_experience.customer_satisfaction_score`
        *   Code Use Case: `customer_feedback_analysis.py` correlates operational failures with negative customer sentiment
        *   Schema Constraint: `customer_satisfaction_score` is an average of survey responses (1-5)
*   **Input Data:** Number and type of operational incidents (e.g., system failures, process errors, fraud attempts, human errors), financial impact.
*   **Input/Collection:** Data from internal incident management systems, loss event databases, and operational logs (real-time/daily).
*   **Processing/Calculation:** Count of events, categorization by type and severity, and aggregation of financial losses. Analysis of root causes.
*   **Presentation:** Displayed as event counts, loss amounts, and trend analysis, segmented by operational area or event type on operational risk dashboards.