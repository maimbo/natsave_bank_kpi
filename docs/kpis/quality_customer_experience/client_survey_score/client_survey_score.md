### Client Survey Score

#### About KPI
The Client Survey Score is a direct measure of customer sentiment and satisfaction, typically derived from structured feedback collected through surveys. This KPI provides valuable insights into how clients perceive the bank's services, products, and overall experience. It helps identify areas of strength and weakness, guiding improvements in service delivery, product development, and customer relationship management. A high Client Survey Score often correlates with customer loyalty and positive brand perception.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Survey Responses:**
        *   Database Source: `customer_feedback.survey_rating` (INTEGER), `customer_feedback.comments` (TEXT)
        *   Cross-Table Link: Linked to `customer_profiles.customer_id`
        *   ETL Dependency: Monthly/quarterly import from survey platform via API or CSV
        *   Schema Constraint: `survey_rating` is an integer between 1 and 5; `comments` can be NULL
    *   **Customer Demographics:**
        *   Database Source: `customer_profiles.age_group` (VARCHAR(20)), `customer_profiles.segment` (VARCHAR(50))
        *   Cross-Table Link: Used to segment survey scores for deeper analysis
        *   ETL Dependency: Daily sync from CRM system
        *   Schema Constraint: `age_group` and `segment` are categorical
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Customer Satisfaction (CSAT):**
        *   Database Link: `customer_experience.csat_score` (DECIMAL(5,2)) is often directly calculated from `quality_customer_experience.client_survey_score`
        *   Code Use Case: `customer_analytics.py` aggregates survey scores to derive overall CSAT
        *   Schema Constraint: `csat_score` is a percentage from 0-100
    *   **Net Promoter Score (NPS):**
        *   Database Link: `customer_experience.nps_score` (INTEGER) can be derived from specific questions within `quality_customer_experience.client_survey_score`
        *   Code Use Case: `customer_analytics.py` identifies promoters, passives, and detractors from survey responses
        *   Schema Constraint: `nps_score` is an integer between -100 and 100
    *   **Customer Churn Rate:**
        *   Database Link: `customer_retention.churn_rate` (DECIMAL(5,2)) is inversely correlated with `quality_customer_experience.client_survey_score`
        *   Code Use Case: `retention_models.py` uses low survey scores as a predictor for potential churn
        *   Schema Constraint: `churn_rate` is a percentage from 0-100
*   **Input Data:** Responses from client satisfaction surveys (e.g., 1-5 scale ratings, open-ended feedback).
*   **Input/Collection:** Data collected via third-party survey tools (e.g., SurveyMonkey, Qualtrics) integrated via API or manual export/import (monthly/quarterly).
*   **Processing/Calculation:** Average score across all survey respondents for specific questions or overall satisfaction. Qualitative feedback is categorized and analyzed for sentiment.
*   **Presentation:** Trend graphs of average scores, distribution of ratings, and key themes from qualitative feedback on customer experience dashboards.