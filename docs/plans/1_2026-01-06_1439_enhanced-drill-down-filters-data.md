# Implementation Plan: Enhanced Drill-down, Filters & Realistic Data
**Date:** 2026-01-06
**Scope:** Revenue Chart Drill-down, Dashboard Filter Controls, and Realistic JSON Data Generation.

## Goal Description
Complete the "Phase 1.5" dashboard enhancements by bringing the Revenue Chart to parity with other widgets (adding full drill-down), improving the Filter UX with an explicit "Apply" action, and replacing all mock data with highly realistic, industry-standard banking figures for a client demo.

## User Review Required
> [!IMPORTANT]
> **Data Realism**: The JSON data will be updated to reflect realistic Zambian banking figures (ZMW). I will use standard banking terminology (Basel III ratios, specific customer segments). Please review these figures to ensure they align with your specific client's expectations if they differ from general industry standards.

## Proposed Changes

### Component Enhancements (Completed)

#### [MODIFY] [MetricWidget.tsx](file:///c:/sc.saas/bank_kpi/frontend/src/components/kpis/MetricWidget.tsx)
- [x] Implement "Maximised" Side Sheet.
- [x] Implement Level 3 Drill-down (Split Pane).
- [x] Integrate Filter Context Badges.

#### [MODIFY] [ROAWidget.tsx](file:///c:/sc.saas/bank_kpi/frontend/src/components/kpis/ROAWidget.tsx)
- [x] Implement "Maximised" Side Sheet.
- [x] Implement Level 3 Drill-down (Split Pane).
- [x] Integrate Filter Context Badges.

#### [MODIFY] [Dashboard.tsx](file:///c:/sc.saas/bank_kpi/frontend/src/pages/Dashboard.tsx)
- [x] specific Filter Sheet UI (Year/Period Selectors).
- [x] Pass Filter Context to widgets.

### Component Enhancements (Pending)

#### [MODIFY] [RevenueChart.tsx](file:///c:/sc.saas/bank_kpi/frontend/src/components/kpis/RevenueChart.tsx)
- **Objective**: specific Interactive Drill-down (Click Bar -> View Details).
- **Changes**:
    - [x] Add `onClick` handler to `Bar` component.
    - [x] Auto-trigger `isMaximized(true)` when a bar is clicked.
    - [x] Implement `selectedMonth` state.
    - [x] Simulate monthly data variance (programmatic modification of `details` based on month) to show realistic "composition for that month".

#### [MODIFY] [Dashboard.tsx](file:///c:/sc.saas/bank_kpi/frontend/src/pages/Dashboard.tsx)
- **Objective**: Add "Apply Filters" control.
- **Changes**:
    - [x] Add a `Button` inside the Filter Sheet (footer area).
    - [x] Implement a `loading` state simulation when "Apply" is clicked (approx 500ms-1s delay) to give feedback.
    - [x] Ensure filter values only propagate to widgets *after* "Apply" is clicked (or keep immediate for now but add the loading effect as requested). *Decision: I will make it trigger a refresh simulation to meet the user request.*

### Data Generation (Realistic Mocking)

#### [MODIFY] [dashboard_metrics.json](file:///c:/sc.saas/bank_kpi/frontend/public/data/dashboard_metrics.json)
- **NIM (Net Interest Margin)**:
    - [x] Update to realistic figures (e.g., 5-8% range for Zambia).
    - [x] Drill-down: Yield on Assets (Govt Securities vs Loans), Cost of Funds (Deposits vs Interbank).
- **Active Customers**:
    - [x] Segmentation: Retail, SME, Corporate, HNW.
    - [x] Metrics: Churn rate, Acquisition, Product holding per customer.
- **Compliance Score**:
    - [x] Metrics: Liquidity Ratios (LCR, NSFR), Capital Adequacy (CAR), AML Alerts.
- **Revenue Trend**:
    - [x] Monthly figures reflecting seasonality and growth.

#### [MODIFY] [roa_summary.json](file:///c:/sc.saas/bank_kpi/frontend/public/data/roa_summary.json)
- **ROA Breakdown**:
    - [x] Net Income (Interest Income, Non-Interest Income).
    - [x] Total Assets (Loans, Securities, Cash, Fixed Assets).
    - [x] Detailed sub-items for the "Level 3" view (e.g., Breakdown of "Interest Income" into "Overdrafts", "Term Loans", "Mortgages").

## Verification Plan

### Manual Verification
1.  **Revenue Drill-down**:
    - Click `RevenueChart`.
    - Verify Sheet opens.
    - Click "Maximise".
    - Verify Split Pane (Summary Left, Detail Right).
    - Verify Clicking Summary items updates Detail view.

2.  **Filters**:
    - Open Filter Sheet.
    - Change Year/Period.
    - Click "Apply".
    - Verify "Loading" skeleton appears briefly on widgets.
    - Verify Badges update on widgets.

3.  **Data Quality**:
    - Visually inspect all widgets.
    - Confirm values look "Corporate" and "Realistic" (not generic "Item 1", "Item 2").
