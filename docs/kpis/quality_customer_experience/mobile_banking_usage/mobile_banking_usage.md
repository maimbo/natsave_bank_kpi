### Mobile Banking Usage
### About This KPI
*Technical Design Notes: This section provides column-level technical details, including database sources, cross-table links, ETL dependencies, and schema constraints, to facilitate back-end code translation and data pipeline implementation.*

Mobile Banking Usage tracks the engagement and activity of customers with the bank's mobile application. It includes metrics such as active users, transaction volumes, and feature adoption.

*   **Detailed Implementation:**
    *   **Fields/Columns:**
        *   `UserID` (STRING, Primary Key): Unique identifier for the mobile banking user.
        *   `LoginDate` (DATE): Date of mobile app login.
        *   `TransactionCount` (INT): Number of transactions performed in a session.
        *   `SessionDuration` (INT): Duration of the mobile app session in seconds.
        *   `FeatureUsed` (STRING(100)): Specific feature used within the app (e.g., 'Bill Pay', 'Transfer Funds').
    *   **Data Capture:**
        *   **Source System:** Mobile app analytics (e.g., Firebase, Google Analytics), Core Banking System.
        *   **Method:** Real-time streaming for session data, daily batch for aggregated transaction data.
        *   **API Endpoint Example:** `/api/v1/mobile_app/sessions`, `/api/v1/mobile_app/transactions`.
        *   **Validation:** Ensure `UserID` is valid. `SessionDuration` must be non-negative. Categorize `FeatureUsed` for consistency.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Digital Adoption Rate (DAR):**
        *   Database Source: `quality_customer_experience.digital_adoption_rate` (DECIMAL(5,2))
        *   Cross-Table Link: `mobile_app_users.user_id` (FK) to `digital_adoption.customer_id`
        *   ETL Dependency: Monthly aggregation from digital channel logs
        *   Schema Constraint: Non-nullable; values 0-100
    *   **Customer Satisfaction (CSAT):**
        *   Database Source: `quality_customer_experience.customer_satisfaction_csat` (INT(1))
        *   Cross-Table Link: `mobile_app_users.customer_id` (FK) to `survey_responses.customer_id`
        *   ETL Dependency: Real-time API integration for new survey responses
        *   Schema Constraint: Non-nullable; values 1-5
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Customer Lifetime Value (CLTV):**
        *   Database Link: `quality_customer_experience.customer_lifetime_value_cltv` (DECIMAL(18,2)) is positively correlated with `quality_customer_experience.mobile_banking_usage`
        *   Code Use Case: `customer_segmentation.py` uses mobile usage data to enhance CLTV predictions
    *   **Customer Churn Rate:**
        *   Database Link: `quality_customer_experience.customer_churn_rate` (DECIMAL(5,2)) is inversely correlated with `quality_customer_experience.mobile_banking_usage`
        *   Code Use Case: `retention_strategy.R` uses mobile usage patterns to identify at-risk customers