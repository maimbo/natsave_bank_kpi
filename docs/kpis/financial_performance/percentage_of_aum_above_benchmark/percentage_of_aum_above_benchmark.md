### Percentage Of AUM Above Benchmark

#### About KPI
Percentage of AUM Above Benchmark is a performance metric that measures the proportion of a bank's Assets Under Management (AUM) that outperforms a specified industry benchmark. This KPI is crucial for assessing the effectiveness of the bank's investment strategies, fund management capabilities, and its ability to generate superior returns for clients. A higher percentage indicates strong investment performance and can attract more clients and assets, contributing to revenue growth and market reputation. It reflects the bank's competitive edge in wealth management and investment services.

#### Relationships to Other KPIs
*   **Inputs from other KPIs/data:**
    *   **Assets Under Management (AUM):** Directly sourced from the AUM KPI, representing the total market value of assets managed by the bank.
    *   **Industry Benchmark Data:** External data representing the performance of a relevant market index or peer group.
    *   **Investment Performance Metrics:** Underlying performance of individual funds or portfolios managed by the bank.
*   **Outputs to other KPIs/data:**
    *   **Fee Income:** Higher AUM above benchmark can lead to increased performance-based fees and management fees.
    *   **Client Acquisition and Retention:** Strong performance relative to benchmarks can attract new clients and improve retention rates.
    *   **Brand Reputation:** Positive performance enhances the bank's reputation in wealth management.
    *   **Revenue:** Increased AUM and associated fees contribute to overall revenue.
    *   **Assets Under Management (AUM):** Positive performance can lead to organic growth in AUM.

*   **Input Data:** AUM (calculated KPI), Industry Benchmark AUM data.

#### Calculations and Data Sources for KPI Inputs

The primary input data for Percentage Of AUM Above Benchmark is derived from the simulated Core Banking System table as follows:

*   **AUM Above Benchmark Percentage:**
    *   **Calculation:** Value of `aum_above_benchmark_percentage` from the `aum_benchmark_summary` table for the relevant `report_date`.
    *   **Source:** `aum_benchmark_summary.aum_above_benchmark_percentage`

*   **Bank AUM:**
    *   **Calculation:** Value of `bank_aum` from the `aum_benchmark_summary` table for the relevant `report_date`.
    *   **Source:** `aum_benchmark_summary.bank_aum`

*   **Benchmark AUM:**
    *   **Calculation:** Value of `benchmark_aum` from the `aum_benchmark_summary` table for the relevant `report_date`.
    *   **Source:** `aum_benchmark_summary.benchmark_aum`
*   **Input/Collection:** AUM derived from calculated KPI. Industry Benchmark AUM data from external market data providers (API integration, daily updates).
*   **Processing/Calculation:** ((Bank AUM - Benchmark AUM) / Benchmark AUM) * 100.
*   **Presentation:** Displayed on financial dashboards as a percentage, comparing bank performance to industry standards. Included in competitive analysis reports.
#### Simulated Core Banking System Tables for Percentage Of AUM Above Benchmark

To support the calculation of Percentage Of AUM Above Benchmark, the following simulated Core Banking System table would provide the necessary input data:

##### 1. `aum_benchmark_summary` Table

This table provides a summary of the bank's AUM performance against a benchmark.

| Column Name | Data Type     | Description                                   | Example Value |
| :---------- | :------------ | :-------------------------------------------- | :------------ |
| `report_date` | DATE          | Date for which the percentage is calculated   | `2023-12-31`  |
| `aum_above_benchmark_percentage` | DECIMAL(5, 2)| Calculated percentage of AUM above benchmark | `5.25`        |
| `bank_aum`    | DECIMAL(18, 2)| Bank's AUM for the period (derived from AUM KPI) | `5000000000.00` |
| `benchmark_aum` | DECIMAL(18, 2)| Industry Benchmark AUM data for the period    | `4800000000.00` |