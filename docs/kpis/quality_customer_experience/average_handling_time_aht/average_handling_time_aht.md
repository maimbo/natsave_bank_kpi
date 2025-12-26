### Average Handling Time (AHT)

#### About KPI
Average Handling Time (AHT) is a key contact center metric that measures the average duration of a single customer interaction, from the moment the customer initiates contact to the completion of all related tasks. This includes talk time, hold time, and after-call work. AHT is crucial for evaluating operational efficiency, staffing levels, and agent productivity. Lower AHT generally indicates more efficient service delivery, but it must be balanced with customer satisfaction and first contact resolution rates to ensure quality service.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Total Talk Time:**
        *   Database Source: `contact_center_logs.talk_duration_seconds` (INTEGER)
        *   Cross-Table Link: Aggregated from `call_records.talk_time` for each interaction
        *   ETL Dependency: Real-time streaming from contact center platform
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Total Hold Time:**
        *   Database Source: `contact_center_logs.hold_duration_seconds` (INTEGER)
        *   Cross-Table Link: Aggregated from `call_records.hold_time` for each interaction
        *   ETL Dependency: Real-time streaming from contact center platform
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Total After-Call Work (ACW):**
        *   Database Source: `contact_center_logs.acw_duration_seconds` (INTEGER)
        *   Cross-Table Link: Aggregated from `agent_activity.post_call_wrap_up_time`
        *   ETL Dependency: Real-time streaming from contact center platform
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Total Number of Handled Interactions:**
        *   Database Source: `contact_center_logs.interaction_count` (INTEGER)
        *   Cross-Table Link: Count of `call_records.interaction_id`
        *   ETL Dependency: Real-time streaming from contact center platform
        *   Schema Constraint: Non-nullable; must be positive
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Customer Satisfaction (CSAT):**
        *   Database Link: `customer_surveys.csat_score` (DECIMAL(5,2)) is inversely correlated with `quality_customer_experience.average_handling_time`
        *   Code Use Case: `customer_feedback_analysis.py` uses AHT as a factor in predicting customer satisfaction
        *   Schema Constraint: `csat_score` is a percentage from 0-100
    *   **First Contact Resolution (FCR):**
        *   Database Link: `contact_center_metrics.fcr_rate` (DECIMAL(5,2)) is often positively correlated with optimal `quality_customer_experience.average_handling_time`
        *   Code Use Case: `operational_efficiency_reporting.py` analyzes AHT in conjunction with FCR to identify process improvements
        *   Schema Constraint: `fcr_rate` is a percentage from 0-100
*   **Input Data:** Total time spent by agents on customer interactions (talk time, hold time, after-call work).
*   **Input/Collection:** Data from Contact Center software (e.g., Genesys, Cisco) via API integration (daily).
*   **Processing/Calculation:** Calculated as (Total Talk Time + Total Hold Time + Total After-Call Work) / Total Number of Handled Interactions.
*   **Presentation:** Displayed in minutes/seconds, trend over time, and segmented by agent, team, or inquiry type on contact center performance dashboards.