### Cybersecurity Incident Rate

#### About KPI
Cybersecurity Incident Rate measures the frequency of security breaches, attacks, or events that compromise the confidentiality, integrity, or availability of a bank's information systems and data. This KPI is paramount for assessing the effectiveness of a bank's cybersecurity defenses and its overall risk posture in an increasingly digital threat landscape. A lower incident rate indicates robust security controls, proactive threat detection, and effective incident response capabilities. It is critical for protecting sensitive customer data, maintaining regulatory compliance, and preserving customer trust. Tracking this KPI helps identify vulnerabilities, evaluate the performance of security technologies, and inform strategic investments in cybersecurity infrastructure and training.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Number of Cybersecurity Incidents:**
        *   Database Source: `security_incidents.incident_count` (INTEGER)
        *   Cross-Table Link: Aggregated from `incident_logs.incident_id`
        *   ETL Dependency: Real-time streaming from SIEM systems and incident response platforms
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Incident Severity Level:**
        *   Database Source: `security_incidents.severity_level` (VARCHAR(20))
        *   Cross-Table Link: Foreign key to `severity_definitions.severity_id`
        *   ETL Dependency: Real-time classification from incident response tools
        *   Schema Constraint: Non-nullable; predefined values ('low', 'medium', 'high', 'critical')
    *   **Mean Time To Detect (MTTD):**
        *   Database Source: `security_operations.mttd_hours` (DECIMAL(10,2))
        *   Cross-Table Link: Calculated from `incident_logs.detection_time`
        *   ETL Dependency: Real-time calculation from SIEM and threat intelligence platforms
        *   Schema Constraint: Non-nullable; must be positive
    *   **Mean Time To Resolve (MTTR):**
        *   Database Source: `security_operations.mttr_hours` (DECIMAL(10,2))
        *   Cross-Table Link: Calculated from `incident_logs.resolution_time`
        *   ETL Dependency: Real-time calculation from incident management systems
        *   Schema Constraint: Non-nullable; must be positive
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Operational Risk Events:**
        *   Database Link: `risk_management.cybersecurity_incident_rate` (DECIMAL(5,2)) directly contributes to `operational_risk.operational_risk_events`
        *   Code Use Case: `risk_event_aggregator.py` includes cybersecurity incidents in overall operational risk reporting
        *   Schema Constraint: `operational_risk_events` is a count of incidents categorized by type and severity
    *   **Regulatory Compliance Breaches:**
        *   Database Link: `risk_management.cybersecurity_incident_rate` (DECIMAL(5,2)) can lead to `regulatory_compliance.regulatory_compliance_breaches`
        *   Code Use Case: `compliance_reporting.js` flags incidents that trigger regulatory disclosure requirements
        *   Schema Constraint: `regulatory_compliance_breaches` is a count of non-compliance events
    *   **Customer Satisfaction Score (CSAT):**
        *   Database Link: `risk_management.cybersecurity_incident_rate` (DECIMAL(5,2)) inversely impacts `customer_experience.customer_satisfaction_score`
        *   Code Use Case: `customer_feedback_analysis.py` correlates data breaches with negative customer sentiment
        *   Schema Constraint: `customer_satisfaction_score` is an average of survey responses (1-5)
    *   **IT System Uptime:**
        *   Database Link: `risk_management.cybersecurity_incident_rate` (DECIMAL(5,2)) can impact `operational_efficiency.it_system_uptime`
        *   Code Use Case: `system_availability_dashboard.py` monitors how cyber incidents affect system availability
        *   Schema Constraint: `it_system_uptime` is a percentage of time critical systems are operational
*   **Input Data:** Number of cybersecurity incidents (e.g., data breaches, malware infections, phishing attacks), severity of incidents.
*   **Input/Collection:** Data from Security Information and Event Management (SIEM) systems, intrusion detection systems, and incident response logs (real-time/daily).
*   **Processing/Calculation:** Count of incidents, categorization by type and severity, and analysis of impact and recovery time. Calculated as (Number of Incidents / Total Systems Monitored) * 1000 for normalization.
*   **Presentation:** Displayed as incident counts, severity levels, and trend analysis on cybersecurity dashboards.