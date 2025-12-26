### Customer Satisfaction (CSAT)
*   **Input Data:** Direct customer feedback on specific interactions or overall service, typically on a scale (e.g., 1-5 or 1-10).
*   **Input/Collection:** Post-interaction surveys (e.g., after a call, transaction, or service request) via email, SMS, or in-app prompts. Data collected via CRM or dedicated feedback tools (real-time/daily).
*   **Processing/Calculation:** Percentage of satisfied customers (e.g., those who rated 4 or 5 on a 5-point scale). Calculated as (Number of Satisfied Customers / Total Respondents) * 100.
*   **Presentation:** Displayed as a percentage, trend over time, and segmented by service channel or product on customer experience dashboards.
    ### About This KPI
*Technical Design Notes: This section provides column-level technical details, including database sources, cross-table links, ETL dependencies, and schema constraints, to facilitate back-end code translation and data pipeline implementation.*

Customer Satisfaction (CSAT) measures how satisfied customers are with a product, service, or overall experience. It is typically measured on a scale (e.g., 1-5) or as a percentage.

*   **Detailed Implementation:**
    *   **Fields/Columns:**
        *   `SurveyID` (STRING, Primary Key): Unique identifier for the survey response.
        *   `ReportDate` (DATE): Date of the survey response.
        *   `CSATScore` (INT(1)): Raw 1-5 customer rating.
        *   `CSATPercentage` (DECIMAL(5, 2)): Calculated CSAT percentage for the period.
        *   `SurveyChannel` (STRING(50)): Channel where the survey was completed (e.g., in-app, email, SMS).
        *   `OpenTextFeedback` (TEXT): Optional customer comments.
    *   **Data Capture:**
        *   **API Endpoint Example:** `/api/v1/surveys/responses`, `/api/v1/surveys/aggregates/csat`.
        *   **Validation:** Ensure `CSATScore` is between 1-5. Flag responses with missing `SurveyChannel` for review.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Customer Effort Score (CES):**
        *   Database Source: `quality_customer_experience.customer_effort_score_ces` (INT(1))
        *   Cross-Table Link: `survey_responses.survey_id` (FK) to `customer_effort_score.survey_id`
        *   ETL Dependency: Real-time API integration for new responses
        *   Schema Constraint: Non-nullable; values 1-7
    *   **First Contact Resolution (FCR):**
        *   Database Source: `quality_customer_experience.first_contact_resolution_fcr` (BOOLEAN)
        *   Cross-Table Link: `customer_interactions.interaction_id` (FK) to `first_contact_resolution.interaction_id`
        *   ETL Dependency: Daily batch sync from CRM
        *   Schema Constraint: Non-nullable
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Net Promoter Score (NPS):**
        *   Database Link: `quality_customer_experience.net_promoter_score_nps` (INT) is positively correlated with `quality_customer_experience.customer_satisfaction_csat`
        *   Code Use Case: `customer_analytics.py` uses CSAT to predict NPS trends
    *   **Customer Churn Rate:**
        *   Database Link: `quality_customer_experience.customer_churn_rate` (DECIMAL(5,2)) is inversely correlated with `quality_customer_experience.customer_satisfaction_csat`
        *   Code Use Case: `retention_models.R` uses CSAT as a key feature for churn prediction