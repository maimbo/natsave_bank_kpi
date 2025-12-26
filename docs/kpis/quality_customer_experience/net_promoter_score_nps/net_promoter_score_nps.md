### Net Promoter Score (NPS)
### About This KPI
*Technical Design Notes: This section provides column-level technical details, including database sources, cross-table links, ETL dependencies, and schema constraints, to facilitate back-end code translation and data pipeline implementation.*

Net Promoter Score (NPS) measures customer loyalty and satisfaction by asking customers how likely they are to recommend a product or service to others. It categorizes customers into Promoters, Passives, and Detractors.

*   **Detailed Implementation:**
    *   **Fields/Columns:**
        *   `SurveyID` (STRING, Primary Key): Unique identifier for the survey response.
        *   `ReportDate` (DATE): Date of the survey response.
        *   `NPSRating` (INT(2)): Raw 0-10 likelihood to recommend rating.
        *   `CustomerType` (VARCHAR(20)): Categorization of customer (Promoter, Passive, Detractor).
        *   `NPSScore` (INT(3)): Calculated NPS score for the period.
        *   `OpenTextFeedback` (TEXT): Optional customer comments.
    *   **Data Capture:**
        *   **Source System:** Customer Survey Tool (e.g., Qualtrics, SurveyMonkey).
        *   **Method:** Real-time API integration for new responses, weekly batch for historical aggregation.
        *   **API Endpoint Example:** `/api/v1/surveys/nps_responses`, `/api/v1/surveys/aggregates/nps`.
        *   **Data Format:** JSON.
        *   **Validation:** Ensure `NPSRating` is between 0-10. Automatically categorize `CustomerType` based on rating.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Customer Satisfaction (CSAT):**
        *   Database Source: `quality_customer_experience.customer_satisfaction_csat` (INT(1))
        *   Cross-Table Link: `nps_survey_responses.customer_id` (FK) to `csat_survey_responses.customer_id`
        *   ETL Dependency: Real-time API integration for new survey responses
        *   Schema Constraint: Non-nullable; values 1-5
    *   **Customer Effort Score (CES):**
        *   Database Source: `quality_customer_experience.customer_effort_score_ces` (INT(1))
        *   Cross-Table Link: `nps_survey_responses.customer_id` (FK) to `ces_survey_responses.customer_id`
        *   ETL Dependency: Real-time API integration for new survey responses
        *   Schema Constraint: Non-nullable; values 1-7
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Customer Churn Rate:**
        *   Database Link: `quality_customer_experience.customer_churn_rate` (DECIMAL(5,2)) is inversely correlated with `quality_customer_experience.net_promoter_score_nps`
        *   Code Use Case: `retention_models.R` uses NPS as a strong predictor for customer churn
    *   **Customer Lifetime Value (CLTV):**
        *   Database Link: `quality_customer_experience.customer_lifetime_value_cltv` (DECIMAL(18,2)) is positively correlated with `quality_customer_experience.net_promoter_score_nps`
        *   Code Use Case: `marketing_analytics.py` uses NPS to segment high-value customers for targeted campaigns