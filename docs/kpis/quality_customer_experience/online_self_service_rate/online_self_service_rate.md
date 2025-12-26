### Online Self-Service Rate
### About This KPI
*Technical Design Notes: This section provides column-level technical details, including database sources, cross-table links, ETL dependencies, and schema constraints, to facilitate back-end code translation and data pipeline implementation.*

Online Self-Service Rate measures the percentage of customer issues or inquiries successfully resolved through digital self-service channels without requiring agent intervention. It indicates the efficiency and effectiveness of self-service options.

*   **Detailed Implementation:**
    *   **Fields/Columns:**
        *   `InteractionID` (VARCHAR, Primary Key): Unique identifier for each customer interaction.
        *   `InteractionDate` (DATE): Date of the customer interaction.
        *   `CustomerID` (VARCHAR): Identifier for the customer.
        *   `SelfServiceChannel` (VARCHAR(50)): Channel used (e.g., 'FAQ', 'Chatbot', 'Online Form').
        *   `IsSelfServiceResolution` (BOOLEAN): Flag indicating if the issue was resolved via self-service.
        *   `AgentAssisted` (BOOLEAN): Flag indicating if an agent was eventually involved.
    *   **Data Capture:**
        *   **Source System:** Website analytics, chatbot logs, CRM (for deflected cases).
        *   **Method:** Real-time streaming for self-service interactions, daily batch for CRM deflection data.
        *   **API Endpoint Example:** `/api/v1/self_service/interactions`, `/api/v1/crm/deflections`.
        *   **Validation:** Ensure `InteractionID` is unique. `IsSelfServiceResolution` should be true only if `AgentAssisted` is false.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Digital Adoption Rate (DAR):**
        *   Database Source: `quality_customer_experience.digital_adoption_rate` (DECIMAL(5,2))
        *   Cross-Table Link: `self_service_users.customer_id` (FK) to `digital_adoption.customer_id`
        *   ETL Dependency: Monthly aggregation from digital channel logs
        *   Schema Constraint: Non-nullable; values 0-100
    *   **First Contact Resolution (FCR):**
        *   Database Source: `quality_customer_experience.first_contact_resolution_fcr` (BOOLEAN)
        *   Cross-Table Link: `self_service_interactions.interaction_id` (FK) to `fcr_records.interaction_id`
        *   ETL Dependency: Real-time API integration from help desk systems
        *   Schema Constraint: Non-nullable
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Customer Effort Score (CES):**
        *   Database Link: `quality_customer_experience.customer_effort_score_ces` (INT) is inversely correlated with `quality_customer_experience.online_self_service_rate`
        *   Code Use Case: `customer_journey_analytics.py` uses self-service success to predict CES
    *   **Average Handling Time (AHT):**
        *   Database Link: `quality_customer_experience.average_handling_time_aht` (DECIMAL(10,2)) is inversely correlated with `quality_customer_experience.online_self_service_rate`
        *   Code Use Case: `call_center_optimization.R` uses self-service rate to forecast agent workload