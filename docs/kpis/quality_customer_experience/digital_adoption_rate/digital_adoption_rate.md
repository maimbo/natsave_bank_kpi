### Digital Adoption Rate
### About This KPI
*Technical Design Notes: This section provides column-level technical details, including database sources, cross-table links, ETL dependencies, and schema constraints, to facilitate back-end code translation and data pipeline implementation.*

Digital Adoption Rate (DAR) measures the percentage of customers actively using digital channels for their banking needs. It reflects the success of digital transformation initiatives and customer engagement with online platforms.

*   **Detailed Implementation:**
    *   **Fields/Columns:**
        *   `CustomerID` (STRING, Primary Key): Unique identifier for the customer.
        *   `IsDigitalUser` (BOOLEAN): Flag indicating if the customer has used digital channels in the last 30 days.
        *   `LastDigitalLoginDate` (DATE): Date of the customer's last digital login.
        *   `DigitalChannelType` (STRING(50)): Type of digital channel used (e.g., 'Mobile App', 'Online Banking').
        *   `TotalCustomers` (INT): Total number of active customers.
    *   **Data Capture:**
        *   **Source System:** Online banking logs, mobile app analytics, CRM.
        *   **Method:** Monthly aggregation from various digital interaction logs.
        *   **API Endpoint Example:** `/api/v1/digital_adoption/users`, `/api/v1/customer_segments/digital`.
        *   **Validation:** Ensure `CustomerID` is valid. Handle cases where `LastDigitalLoginDate` is null for non-digital users.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Mobile Banking Usage:**
        *   Database Source: `quality_customer_experience.mobile_banking_usage` (DECIMAL(5,2))
        *   Cross-Table Link: `customer_digital_activity.customer_id` (FK) to `mobile_app_logs.customer_id`
        *   ETL Dependency: Daily sync from mobile app analytics
        *   Schema Constraint: Non-nullable; values 0-100
    *   **Online Self-Service Rate:**
        *   Database Source: `quality_customer_experience.online_self_service_rate` (DECIMAL(5,2))
        *   Cross-Table Link: `customer_digital_activity.customer_id` (FK) to `web_portal_logs.customer_id`
        *   ETL Dependency: Daily sync from web portal analytics
        *   Schema Constraint: Non-nullable; values 0-100
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Customer Lifetime Value (CLTV):**
        *   Database Link: `quality_customer_experience.customer_lifetime_value_cltv` (DECIMAL(18,2)) is positively correlated with `quality_customer_experience.digital_adoption_rate`
        *   Code Use Case: `marketing_analytics.py` uses DAR to segment customers for targeted campaigns
    *   **Customer Churn Rate:**
        *   Database Link: `quality_customer_experience.customer_churn_rate` (DECIMAL(5,2)) is inversely correlated with `quality_customer_experience.digital_adoption_rate`
        *   Code Use Case: `retention_models.R` uses DAR as a predictor for customer churn