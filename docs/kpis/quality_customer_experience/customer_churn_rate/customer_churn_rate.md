### Customer Churn Rate

#### About KPI
Customer Churn Rate is a critical metric that measures the percentage of customers who cease their relationship with the bank over a given period. It is a direct indicator of customer loyalty and satisfaction, reflecting the bank's ability to retain its client base. A high churn rate can signal underlying issues with product offerings, service quality, or competitive pressures, leading to significant revenue loss and increased customer acquisition costs. Monitoring and reducing churn is essential for sustainable growth and profitability.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Customers at Start of Period:**
        *   Database Source: `customer_base.active_customers_start_period` (INTEGER)
        *   Cross-Table Link: Aggregated from `customer_accounts.status` where `status` = 'active' at `ReportDate`
        *   ETL Dependency: Monthly snapshot from Core Banking System (CBS)
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Customers at End of Period:**
        *   Database Source: `customer_base.active_customers_end_period` (INTEGER)
        *   Cross-Table Link: Aggregated from `customer_accounts.status` where `status` = 'active' at `ReportDate` + 1 month
        *   ETL Dependency: Monthly snapshot from Core Banking System (CBS)
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **New Customers Acquired:**
        *   Database Source: `customer_acquisition.new_customers_count` (INTEGER)
        *   Cross-Table Link: Count of `customer_profiles.customer_id` where `acquisition_date` is within the period
        *   ETL Dependency: Daily sync from CRM system
        *   Schema Constraint: Non-nullable; must be non-negative
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Customer Lifetime Value (CLTV):**
        *   Database Link: `customer_value.cltv_estimate` (DECIMAL(18,2)) is inversely correlated with `quality_customer_experience.customer_churn_rate`
        *   Code Use Case: `customer_segmentation.py` uses churn rate as a key input for CLTV prediction models
        *   Schema Constraint: `cltv_estimate` is a positive monetary value
    *   **Customer Satisfaction (CSAT):**
        *   Database Link: `customer_surveys.csat_score` (DECIMAL(5,2)) is inversely correlated with `quality_customer_experience.customer_churn_rate`
        *   Code Use Case: `customer_feedback_analysis.py` identifies low CSAT scores as a leading indicator of churn
        *   Schema Constraint: `csat_score` is a percentage from 0-100
    *   **Product Adoption Rate:**
        *   Database Link: `product_usage.adoption_rate` (DECIMAL(5,2)) is often positively correlated with lower `quality_customer_experience.customer_churn_rate`
        *   Code Use Case: `product_analytics.py` analyzes product usage patterns to identify features that reduce churn
        *   Schema Constraint: `adoption_rate` is a percentage from 0-100
*   **Input Data:** Number of customers at the beginning of the period, Number of customers at the end of the period, Number of new customers acquired during the period.
*   **Input/Collection:** Automated extraction from the Core Banking System and CRM (API integration, monthly batch).
*   **Processing/Calculation:** ((Customers at Start - Customers at End + New Customers) / Customers at Start) * 100.
*   **Presentation:** Displayed on customer retention dashboards as a percentage, trend over time, and segmented by product or customer segment. Included in customer lifecycle reports.
    *   **Detailed Implementation:**
        *   **Fields/Columns:**
            *   `ReportDate` (DATE, Primary Key): Date for which churn is calculated.
            *   `ChurnRatePercentage` (DECIMAL(5, 2)): Calculated churn rate percentage.
            *   `CustomersAtStart` (INT): Number of active customers at the beginning of the period.
            *   `CustomersAtEnd` (INT): Number of active customers at the end of the period.
            *   `NewCustomers` (INT): Number of new customers acquired during the period.
        *   **Data Capture:**
            *   **Source System:** Core Banking System (CBS), Customer Relationship Management (CRM).
            *   **Method:** Monthly batch API integration from CBS for active customer counts, and CRM for new customer acquisitions.
            *   **API Endpoint Example (CBS):** `/api/v1/cbs/customers/active`
            *   **API Endpoint Example (CRM):** `/api/v1/crm/customers/new`
            *   **Data Format:** JSON.
            *   **Validation:** Ensure `CustomersAtStart` is not zero. Define clear criteria for 'active' and 'new' customers.