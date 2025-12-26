### First Contact Resolution (FCR)
### About This KPI
*Technical Design Notes: This section provides column-level technical details, including database sources, cross-table links, ETL dependencies, and schema constraints, to facilitate back-end code translation and data pipeline implementation.*

First Contact Resolution (FCR) measures the percentage of customer issues that are resolved during the first interaction. It is a key indicator of customer service efficiency and customer satisfaction.

*   **Detailed Implementation:**
    *   **Fields/Columns:**
        *   `InteractionID` (VARCHAR, Primary Key): Unique identifier for each customer interaction.
        *   `InteractionDate` (DATE): Date of the customer interaction.
        *   `CustomerID` (VARCHAR): Identifier for the customer.
        *   `IssueType` (VARCHAR): Categorization of the customer's issue.
        *   `IsFirstContactResolution` (BOOLEAN): Flag indicating if the issue was resolved on the first contact.
        *   `ResolutionDate` (DATE): Date when the issue was resolved.
        *   `Channel` (VARCHAR): Channel of interaction (e.g., 'Phone', 'Chat', 'Email', 'In-person').
    *   **Data Capture:**
        *   **Source System:** CRM (Customer Relationship Management) system, Help Desk system (e.g., Zendesk, Salesforce Service Cloud).
        *   **Method:** Real-time API integration for new interaction records and resolution status updates. Daily batch for historical data synchronization.
        *   **API Endpoint Example:** `/api/v1/crm/interactions`, `/api/v1/helpdesk/tickets`.
        *   **Data Format:** JSON/XML.
        *   **Validation:** Ensure `InteractionDate` is valid. `IsFirstContactResolution` should be true only if `InteractionDate` and `ResolutionDate` are the same or within a defined short window.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Average Handling Time (AHT):**
        *   Database Source: `quality_customer_experience.average_handling_time_aht` (DECIMAL(10,2))
        *   Cross-Table Link: `customer_interactions.interaction_id` (FK) to `call_center_logs.interaction_id`
        *   ETL Dependency: Real-time streaming from call center systems
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Customer Satisfaction (CSAT):**
        *   Database Source: `quality_customer_experience.customer_satisfaction_csat` (INT(1))
        *   Cross-Table Link: `customer_interactions.customer_id` (FK) to `survey_responses.customer_id`
        *   ETL Dependency: Real-time API integration for new survey responses
        *   Schema Constraint: Non-nullable; values 1-5
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Customer Effort Score (CES):**
        *   Database Link: `quality_customer_experience.customer_effort_score_ces` (INT) is inversely correlated with `quality_customer_experience.first_contact_resolution_fcr`
        *   Code Use Case: `customer_service_analytics.py` uses FCR to predict CES
    *   **Net Promoter Score (NPS):**
        *   Database Link: `quality_customer_experience.net_promoter_score_nps` (INT) is positively correlated with `quality_customer_experience.first_contact_resolution_fcr`
        *   Code Use Case: `customer_loyalty_models.R` uses FCR as a key feature for NPS prediction