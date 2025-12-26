### Customer Effort Score (CES)

#### About KPI
The Customer Effort Score (CES) measures the ease of a customer's experience with a service or product. It typically asks customers to rate their agreement with a statement like "The bank made it easy for me to handle my issue." A lower score (on a 1-7 scale where 1 is very difficult and 7 is very easy) indicates higher effort, while a higher score indicates lower effort. CES is a strong predictor of customer loyalty and is often used to identify friction points in customer journeys, guiding process improvements and self-service optimization. Reducing customer effort can lead to increased satisfaction and reduced churn.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Survey Responses:**
        *   Database Source: `customer_feedback.ces_rating` (INTEGER), `customer_feedback.comments` (TEXT)
        *   Cross-Table Link: Linked to `customer_interactions.interaction_id`
        *   ETL Dependency: Real-time streaming from feedback platform
        *   Schema Constraint: `ces_rating` is an integer between 1 and 7; `comments` can be NULL
    *   **Interaction Type:**
        *   Database Source: `customer_interactions.interaction_type` (VARCHAR(50))
        *   Cross-Table Link: Used to segment CES by channel (e.g., call, chat, branch)
        *   ETL Dependency: Real-time streaming from contact center/CRM
        *   Schema Constraint: Predefined list of interaction types
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Customer Satisfaction (CSAT):**
        *   Database Link: `customer_surveys.csat_score` (DECIMAL(5,2)) is often positively correlated with `quality_customer_experience.customer_effort_score`
        *   Code Use Case: `customer_feedback_analysis.py` uses CES as a predictor for overall customer satisfaction
        *   Schema Constraint: `csat_score` is a percentage from 0-100
    *   **First Contact Resolution (FCR):**
        *   Database Link: `contact_center_metrics.fcr_rate` (DECIMAL(5,2)) is often positively correlated with `quality_customer_experience.customer_effort_score`
        *   Code Use Case: `operational_efficiency_reporting.py` analyzes CES in conjunction with FCR to identify process bottlenecks
        *   Schema Constraint: `fcr_rate` is a percentage from 0-100
    *   **Customer Churn Rate:**
        *   Database Link: `customer_retention.churn_rate` (DECIMAL(5,2)) is inversely correlated with `quality_customer_experience.customer_effort_score`
        *   Code Use Case: `retention_models.py` uses high customer effort as a predictor for potential churn
        *   Schema Constraint: `churn_rate` is a percentage from 0-100
*   **Input Data:** Responses to the question: "How easy was it to handle your request with [Bank Name]?" on a scale (e.g., 1-7).
*   **Input/Collection:** Post-interaction surveys (similar to CSAT) focusing on ease of experience. Data collected via CRM or dedicated feedback tools (real-time/daily).
*   **Processing/Calculation:** Average score across all respondents. Lower scores indicate higher effort, higher scores indicate lower effort (depending on scale direction).
*   **Presentation:** Trend graphs of average scores, distribution of ratings, and qualitative feedback on customer experience dashboards, often alongside FCR and CSAT.