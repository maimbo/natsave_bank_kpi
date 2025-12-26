### Frontend Layout and Visualization Strategy for Financial Performance KPIs

The primary goal is to create an intuitive, visually appealing, and informative dashboard that presents key financial performance indicators at a glance, with options for deeper analysis. We will focus on a modular design using Shadcn UI components, drawing inspiration from the provided `images` folder.

#### 1. General Dashboard Layout
The dashboard will follow a responsive grid-based layout, adapting well to different screen sizes.
- **Header**: A clean header with the bank's logo, application title ("Bank KPI Dashboard"), and potentially a date selector or reporting period filter.
- **Main Content Area**: This will house the KPI cards, arranged in a logical flow. We can consider a 2-column or 3-column layout for the KPI cards, similar to the inspiration images, to maximize information density without overwhelming the user.

#### 2. Individual KPI Card Design
Each of the five selected KPIs will be presented within its own dedicated card. These cards will be designed for quick comprehension and will serve as entry points for more detailed views.
- **Card Structure**: Each card will feature:
  - **KPI Title**: Clearly stating the KPI (e.g., "Return On Assets (ROA)").
  - **Current Value**: The most recent value of the KPI, prominently displayed (e.g., "1.25%").
  - **Trend Indicator**: A small arrow or icon indicating if the KPI is trending up or down compared to the previous period, possibly with a percentage change.
  - **Mini-Chart/Sparkline**: A small, inline chart showing the trend of the KPI over the last few periods (e.g., 3-6 months).
  - **Contextual Information**: A brief, one-line description of what the KPI represents or its significance.

#### 3. Visualization Types for Each KPI
- **Return On Assets (ROA)**: Line chart showing ROA percentage over time.
- **Return On Equity (ROE)**: Line chart showing ROE percentage over time.
- **Net Interest Margin (NIM)**: Line chart showing NIM percentage over time.
- **Non-Performing Loan (NPL) Ratio**: Line chart showing NPL ratio percentage over time.
- **Cost-to-Income Ratio**: Line chart showing CIR percentage over time.

#### 5. Shadcn UI Components Mapping
- **Layout**: `Grid` for overall dashboard structure, `Card` for individual KPI displays.
- **KPI Cards**: `Card` component for the container, `CardHeader`, `CardTitle`, `CardDescription` for KPI name and contextual info.
- **Icons**: Lucide React icons (often used with Shadcn) for trend indicators.

#### 6. Reference to Inspiration Images
The `inspiration_bank_kpi_dashboard_1.png` and `inspiration_bank_kpi_dashboard_2.webp` images in the `images` folder will serve as visual guides for overall dashboard aesthetic, card layout, and chart styles.