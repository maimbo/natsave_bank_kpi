### Regulatory Compliance Breaches

#### About KPI
Regulatory Compliance Breaches track instances where a bank fails to adhere to applicable laws, regulations, internal policies, or ethical standards. This KPI is critically important for assessing a bank's adherence to its legal and ethical obligations, which directly impacts its reputation, financial stability, and license to operate. Breaches can result in significant fines, legal penalties, reputational damage, and loss of customer trust. By monitoring this KPI, banks can identify areas of non-compliance, implement corrective actions, strengthen internal controls, and ensure a robust compliance framework. It is essential for maintaining stakeholder confidence and avoiding severe regulatory sanctions.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Number of Identified Breaches:**
        *   Database Source: `compliance_incidents.breach_count` (INTEGER)
        *   Cross-Table Link: Aggregated from `compliance_logs.log_id` where `status` = 'confirmed_breach'
        *   ETL Dependency: Real-time streaming from compliance monitoring systems
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Type of Regulation Breached:**
        *   Database Source: `compliance_incidents.regulation_type` (VARCHAR(100))
        *   Cross-Table Link: Foreign key to `regulatory_frameworks.regulation_id`
        *   ETL Dependency: Monthly updates from regulatory intelligence platforms
        *   Schema Constraint: Non-nullable; predefined list of regulations (e.g., 'AML', 'GDPR', 'Basel III')
    *   **Severity of Breach:**
        *   Database Source: `compliance_incidents.severity_level` (VARCHAR(20))
        *   Cross-Table Link: Foreign key to `severity_definitions.severity_id`
        *   ETL Dependency: Real-time classification from compliance officers
        *   Schema Constraint: Non-nullable; predefined values ('minor', 'moderate', 'major', 'critical')
    *   **Financial Penalties Incurred:**
        *   Database Source: `compliance_incidents.financial_penalty_amount` (DECIMAL(18,2))
        *   Cross-Table Link: Aggregated from `regulatory_fines.fine_amount`
        *   ETL Dependency: Monthly aggregation from legal and finance departments
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Operational Risk Events:**
        *   Database Source: `risk_management.operational_risk_events_regulatory_impact` (BOOLEAN)
        *   Cross-Table Link: Direct input, as some operational risk events can lead to compliance breaches
        *   ETL Dependency: Real-time streaming from operational risk systems
        *   Schema Constraint: Non-nullable; boolean flag
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Operational Loss Rate:**
        *   Database Link: `risk_management.regulatory_compliance_breaches_financial_impact` (DECIMAL(18,2)) directly contributes to `financial_performance.operational_loss_rate`
        *   Code Use Case: `financial_reporting.py` aggregates regulatory fines into operational losses
        *   Schema Constraint: `operational_loss_rate` is calculated as `total_operational_losses / total_operating_income`
    *   **Reputational Risk Index:**
        *   Database Link: `risk_management.regulatory_compliance_breaches_severity` (VARCHAR(20)) directly influences `reputational_risk.reputational_risk_index`
        *   Code Use Case: `public_relations_dashboard.js` monitors media sentiment and public perception post-breach
        *   Schema Constraint: `reputational_risk_index` is a composite score based on media mentions and public sentiment
    *   **Capital Adequacy Ratio (CAR):**
        *   Database Link: `risk_management.regulatory_compliance_breaches_capital_impact` (DECIMAL(18,2)) can impact `financial_performance.capital_adequacy_ratio`
        *   Code Use Case: `regulatory_reporting.js` adjusts capital requirements based on the severity and frequency of breaches
        *   Schema Constraint: `capital_adequacy_ratio` is calculated as `eligible_capital / risk_weighted_assets`
    *   **Customer Churn Rate:**
        *   Database Link: `risk_management.regulatory_compliance_breaches_customer_impact` (BOOLEAN) can increase `customer_analytics.customer_churn_rate`
        *   Code Use Case: `customer_retention_model.py` analyzes customer departures following significant compliance failures
        *   Schema Constraint: `customer_churn_rate` is calculated as `customers_lost / total_customers`
*   **Input Data:** Number of identified breaches of regulatory requirements, type of regulation, severity of breach, financial penalties.
*   **Input/Collection:** Data from compliance monitoring systems, internal audit reports, and regulatory examination findings (monthly/quarterly).
*   **Processing/Calculation:** Count of breaches, categorization by regulation and severity, and aggregation of associated penalties or remediation costs. Analysis of root causes.
*   **Presentation:** Displayed as breach counts, financial impact, and trend analysis, segmented by regulation or business unit on compliance and risk dashboards.