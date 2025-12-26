### Customer Lifetime Value (CLTV)

#### About KPI
Customer Lifetime Value (CLTV) is a forward-looking metric that estimates the total revenue a bank can reasonably expect from a customer throughout their entire relationship. It is a crucial indicator for strategic planning, marketing investment, and customer segmentation. A higher CLTV signifies more valuable customers, enabling the bank to optimize acquisition and retention strategies, allocate resources effectively, and prioritize high-value segments. Understanding CLTV helps in making informed decisions about customer service levels, product development, and personalized offerings to maximize long-term profitability.

#### Relationships to Other KPIs
*Technical Design Notes: All links include column-level data points, foreign key constraints, and ETL job dependencies for back-end schema implementation*
*   **Inputs from other KPIs/data (column-specific & schema considerations):**
    *   **Average Revenue Per Customer:**
        *   Database Source: `financial_performance.avg_revenue_per_customer` (DECIMAL(18,2))
        *   Cross-Table Link: Aggregated from `customer_transactions.transaction_amount` and `customer_accounts.customer_id`
        *   ETL Dependency: Monthly aggregation from transaction systems
        *   Schema Constraint: Non-nullable; must be non-negative
    *   **Average Profit Margin Per Customer:**
        *   Database Source: `financial_performance.avg_profit_margin_per_customer` (DECIMAL(5,2))
        *   Cross-Table Link: Calculated from `product_profitability.profit_margin` and `customer_product_holdings.product_id`
        *   ETL Dependency: Monthly calculation from product profitability models
        *   Schema Constraint: Non-nullable; must be between 0 and 1
    *   **Customer Retention Rate:**
        *   Database Source: `customer_retention.retention_rate` (DECIMAL(5,2))
        *   Cross-Table Link: Derived from `customer_churn_rate.churn_rate` (1 - churn_rate)
        *   ETL Dependency: Monthly calculation from customer base data
        *   Schema Constraint: Non-nullable; must be between 0 and 1
    *   **Average Customer Lifespan:**
        *   Database Source: `customer_base.avg_customer_lifespan_years` (DECIMAL(5,2))
        *   Cross-Table Link: Calculated from `customer_profiles.acquisition_date` and `customer_profiles.churn_date`
        *   ETL Dependency: Annually updated from customer lifecycle analysis
        *   Schema Constraint: Non-nullable; must be positive
*   **Outputs to other KPIs/data (column-specific & schema considerations):**
    *   **Marketing ROI:**
        *   Database Link: `marketing.campaign_roi` (DECIMAL(5,2)) is positively influenced by `quality_customer_experience.customer_lifetime_value`
        *   Code Use Case: `marketing_analytics.py` uses CLTV to evaluate the effectiveness of customer acquisition campaigns
        *   Schema Constraint: `campaign_roi` is a percentage
    *   **Customer Segmentation:**
        *   Database Link: `customer_profiles.segment_id` (INTEGER) is often defined by `quality_customer_experience.customer_lifetime_value`
        *   Code Use Case: `customer_segmentation.py` categorizes customers into high, medium, and low value segments based on CLTV
        *   Schema Constraint: `segment_id` is a foreign key to `customer_segments.segment_id`
*   **Input Data:** Average revenue per customer, average profit margin per customer, customer retention rate, average customer lifespan.
*   **Input/Collection:** Data from CRM, Core Banking System, and Financial Management System via API integration (quarterly/annually).
*   **Processing/Calculation:** Various models exist, a common simplified formula: (Average Revenue Per Customer * Profit Margin) / Churn Rate. More complex models consider discount rates and customer segments.
*   **Presentation:** Displayed as a monetary value, segmented by customer type, and trended over time on strategic and marketing dashboards.