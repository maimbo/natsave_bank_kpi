# Bank KPI Management System
## Product Requirements Document (PRD)

### Document Information
- **Project Name**: Key Performance Indicator Management System for NatSave Bank
- **Document Version**: 2.0
- **Date**: December 2025
- **Document Owner**: System Development Team

---

## 1. Executive Summary

### 1.1 Project Overview
The Bank KPI Management System is a comprehensive web-based platform designed to automate the tracking, calculation, and reporting of key performance indicators for NatSave Bank. The system will replace manual processes with automated workflows, enhancing accuracy, transparency, and decision-making capabilities across all organizational levels. ```

```### 1.2 Business Objectives
- Automate KPI tracking and assessment processes
- Reduce manual errors and processing time by 80%
- Provide real-time performance insights to management
- Enhance transparency and accountability across departments
- Ensure data security and regulatory compliance
- Enable data-driven strategic decision making

---

## 2. Product Vision & Goals

### 2.1 Vision Statement
To create a centralized, secure, and user-friendly platform that empowers NatSave Bank's leadership to monitor, analyze, and optimize performance through comprehensive KPI management. This platform will be built with a focus on clear and precise requirements.

### 2.2 Success Metrics
- **Efficiency**: 90% reduction in manual data processing time
- **Accuracy**: 99.5% data accuracy rate
- **User Adoption**: 95% of target users actively using the system within 3 months
- **Performance**: System response time under 2 seconds for all operations
- **Availability**: 99.9% system uptime

---

## 3. Target Users & Stakeholders

### 3.1 Primary Users

#### 3.1.1 Bank Management (Senior Leadership)
**Role**: Strategic decision makers
**Needs**:
- Overall performance dashboard with bank-wide KPIs
- Departmental performance comparison capabilities
- Real-time alerts for critical KPI changes
- Advanced data analysis and forecasting tools
- Customizable executive reports

**Key KPIs of Interest**:
- Return on Assets (ROA)
- Return on Equity (ROE)
- Net Interest Margin (NIM)
- Operating Profit margins
- Cost-to-Income Ratio

#### 3.1.2 Department Heads
**Role**: Departmental performance managers
**Needs**:
- Department-specific KPI dashboards
- Performance data submission capabilities
- Progress tracking and trend analysis
- Automated reporting tools
- Performance alerts and notifications

**Key KPIs of Interest**:
- Department-specific operational metrics
- Customer satisfaction scores
- Processing time metrics
- Error rates and quality metrics
- Employee productivity measures

#### 3.1.3 Data Analysts/Financial Analysts
**Role**: Data processing and analysis specialists
**Needs**:
- Data validation and quality assurance tools
- Advanced analytics and reporting capabilities
- Data export and integration features
- Historical trend analysis
- Custom report generation

#### 3.1.4 IT Administrators
**Role**: System maintenance and security
**Needs**:
- User access management
- System monitoring and maintenance tools
- Security configuration and audit trails
- Data backup and recovery management
- Integration management with other systems

### 3.2 Secondary Stakeholders
- Regulatory bodies requiring compliance reports
- External auditors needing performance data
- Board members requiring governance insights
- Customers (indirect benefit through improved service)

---

## 4. Core Banking KPIs to Track

### 4.1 Financial Performance KPIs
1. **Revenue Streams**
   - Total Revenue
   - Interest Income
   - Non-Interest Income
   - Fee Income

2. **Profitability Metrics**
   - Net Interest Margin (NIM)
   - Return on Assets (ROA)
   - Return on Equity (ROE)
   - Operating Profit Margin
   - Cost-to-Income Ratio

3. **Asset Management**
   - Assets Under Management (AUM)
   - AUM Per Employee
   - Asset Quality Ratios
   - Percentage of AUM Above Benchmark

### 4.2 Operational Efficiency KPIs
1. **Processing Metrics**
   - Average Transaction Processing Time
   - Loan Processing Time
   - Account Opening Time
   - Service Response Time

2. **Quality Metrics**
   - Error Rates (by department/process)
   - Customer Complaint Resolution Time
   - New Account Setup Error Rate
   - Documentation Completeness Rate

3. **Productivity Metrics**
   - Transactions Per Employee
   - Accounts Managed Per Employee
   - Sales Per Branch
   - Operational Efficiency Ratios

### 4.3 Customer Experience KPIs
1. **Satisfaction Metrics**
   - Customer Satisfaction Score (CSAT)
   - Net Promoter Score (NPS)
   - Customer Retention Rate
   - Customer Acquisition Rate

2. **Service Quality**
   - Average Service Time
   - First Call Resolution Rate
   - Customer Complaint Volume
   - Service Availability Metrics

### 4.4 Risk Management KPIs
1. **Credit Risk**
   - Non-Performing Loan (NPL) Ratio
   - Loan Loss Provision Ratio
   - Credit Risk Rating Distribution
   - Default Rate Trends

2. **Operational Risk**
   - Fraud Detection Rate
   - Security Incident Frequency
   - Compliance Violation Count
   - System Downtime Events

### 4.5 Compliance KPIs
1. **Regulatory Metrics**
   - Capital Adequacy Ratio
   - Liquidity Coverage Ratio
   - Regulatory Reporting Timeliness
   - Audit Finding Resolution Rate

---

## 5. Functional Requirements

### 5.1 Core System Features

#### 5.1.1 KPI Configuration and Management
**Feature ID**: F001
**Priority**: High

**Requirements**:
- Define strategic focus areas and organizational objectives
- Create and categorize KPIs under defined objectives
- Configure KPI calculation formulas and methodologies
- Set target values and acceptable ranges for each KPI
- Define responsibility assignments (users/departments)
- Configure measurement timeframes (daily, weekly, monthly, quarterly, annually)
- Classify KPIs by type (strategic, operational, leading, lagging)

**Acceptance Criteria**:
- System administrators can create unlimited KPI definitions
- Each KPI must have defined calculation methodology
- KPIs can be linked to organizational objectives
- Multiple users can be assigned responsibility for single KPIs
- KPI categories can be customized and managed

#### 5.1.2 Data Collection and Integration
**Feature ID**: F002
**Priority**: High

**Requirements**:
- Support multiple data source types:
  - Automated system-generated data
  - Manual data entry interfaces
  - API integrations with external systems
  - File upload capabilities (CSV, Excel)
- Data validation and quality checks
- Historical data import capabilities
- Real-time data synchronization
- Data source mapping and configuration

**Acceptance Criteria**:
- System can connect to at least 5 different data sources simultaneously
- Data validation rules prevent invalid data entry
- Manual data entry forms are dynamically generated based on KPI requirements
- Failed data imports provide detailed error reporting
- Data lineage is tracked and auditable

#### 5.1.3 Dashboard and Visualization
**Feature ID**: F003
**Priority**: High

**Requirements**:
- Role-based dashboard customization
- Interactive charts and graphs (line, bar, pie, gauge, trend)
- Drill-down capabilities for detailed analysis
- Filter and date range selection
- Real-time data updates
- Mobile-responsive design
- Export capabilities (PDF, Excel, PNG)

**Acceptance Criteria**:
- Dashboards load within 3 seconds
- Users can create and save custom dashboard layouts
- Charts update automatically when underlying data changes
- Drill-down provides access to source data
- Mobile version maintains full functionality

#### 5.1.4 Automated Reporting
**Feature ID**: F004
**Priority**: High

**Requirements**:
- Scheduled report generation and distribution
- Customizable report templates
- Multi-format output (PDF, Excel, Word, HTML)
- Email distribution lists management
- Report versioning and history
- Executive summary generation
- Comparative analysis reports

**Acceptance Criteria**:
- Reports can be scheduled for any frequency
- Custom templates can be created without coding
- Email delivery success is tracked and logged
- Report history is maintained for audit purposes
- Reports include metadata (generation time, data sources, parameters)

#### 5.1.5 Alert and Notification System
**Feature ID**: F005
**Priority**: High

**Requirements**:
- Configurable alert thresholds and conditions
- Multi-channel notifications (email, SMS, in-app)
- Escalation workflows
- Alert acknowledgment and resolution tracking
- Priority levels and urgency indicators
- Alert suppression and filtering rules

**Acceptance Criteria**:
- Alerts are sent within 1 minute of threshold breach
- Users can customize notification preferences
- Escalation occurs automatically if alerts are not acknowledged
- Alert history is maintained for analysis
- False positive alerts can be suppressed

### 5.2 User Management Features

#### 5.2.1 Authentication and Authorization
**Feature ID**: F006
**Priority**: High

**Requirements**:
- Secure user login with multi-factor authentication
- Role-based access control (RBAC)
- Single sign-on (SSO) integration capability
- Password policy enforcement
- Session management and timeout
- Audit trail for all user activities

**Acceptance Criteria**:
- All users must authenticate before system access
- Permissions are enforced at all system levels
- Failed login attempts are logged and monitored
- Inactive sessions are automatically terminated
- All user actions are logged with timestamps and user identification

#### 5.2.2 User Profile Management
**Feature ID**: F007
**Priority**: Medium

**Requirements**:
- User registration and profile creation
- Department and role assignment
- Contact information management
- Preference settings (notifications, dashboard layout)
- User activity monitoring
- Account activation/deactivation

**Acceptance Criteria**:
- New users can be onboarded within 5 minutes
- Profile changes are immediately reflected in system permissions
- User preferences are persistent across sessions
- Inactive accounts are automatically flagged for review

### 5.3 Administration Features

#### 5.3.1 System Configuration
**Feature ID**: F008
**Priority**: Medium

**Requirements**:
- Global system settings management
- Integration configuration interfaces
- Data source management
- Backup and recovery procedures
- System monitoring and health checks
- Performance optimization tools

**Acceptance Criteria**:
- Configurations can be updated without system restart
- Integration settings include connection testing
- System health is continuously monitored
- Performance metrics are tracked and reported

#### 5.3.2 Audit and Compliance
**Feature ID**: F009
**Priority**: High

**Requirements**:
- Comprehensive audit logging
- Data change tracking and history
- Compliance report generation
- Data retention policy enforcement
- Access control auditing
- Regulatory reporting templates

**Acceptance Criteria**:
- All data changes are logged with before/after values
- Audit logs are tamper-proof and encrypted
- Compliance reports meet regulatory requirements
- Data retention policies are automatically enforced

---

## 6. Technical Requirements

### 6.1 System Architecture

#### 6.1.1 Technology Stack (Non-Negotiable)
- **Frontend**: React (with Shadcn UI components - mandatory for all UI elements)
- **Backend**: PHP (monolithic architecture for WAMP compatibility)
- **Database**: MySQL (relational schema only - no NoSQL allowed)
- **Authentication**: Session-based authentication (WAMP-native - no JWT/OAuth)
- **Deployment**: Self-hosted WAMP server (no cloud platforms)

#### 6.1.2 Architecture Pattern
- **Pattern**: Monolithic (for WAMP compatibility and simplified deployment)
- **Communication**: HTTP/HTTPS for frontend-backend interaction
- **Data Layer**: Standard PHP MySQLi or PDO for database interaction
- **Security**: Focus on OWASP Top 10 for web application security
- **Scalability**: Vertical scaling initially, horizontal scaling considerations for future WAMP cluster setups

### 6.2 Performance Requirements

#### 6.2.1 Response Time
- Page load times: < 3 seconds
- API response times: < 500ms for CRUD operations
- Dashboard refresh: < 2 seconds
- Report generation: < 30 seconds for standard reports
- Data export: < 60 seconds for large datasets

#### 6.2.2 Scalability
- Support for 500+ concurrent users
- Handle 100,000+ KPI data points
- Process 10,000+ transactions per hour
- Storage capacity for 5 years of historical data
- Vertical scaling initially, with clear path for horizontal scaling on WAMP

#### 6.2.3 Availability
- System uptime: 99.9% (less than 8.76 hours downtime per year)
- Planned maintenance windows: Monthly 2-hour windows
- Disaster recovery time: < 4 hours
- Data backup frequency: Every 6 hours
- Local redundancy for critical components within WAMP environment

### 6.3 Security Requirements

#### 6.3.1 Data Security
- Encryption at rest using file system encryption or database-level encryption (if supported by MySQL on WAMP)
- Encryption in transit using TLS 1.3 (configured at WAMP server level)
- Database encryption for sensitive fields (if supported by MySQL on WAMP)
- Secure key management practices for WAMP environment
- Data masking for non-production environments

#### 6.3.2 Access Security
- Multi-factor authentication (MFA) recommended (if WAMP-compatible solutions available)
- Role-based access control with principle of least privilege
- Session timeout after 30 minutes of inactivity
- IP address restriction capabilities (configured at WAMP server level)
- Failed login attempt monitoring and lockout

#### 6.3.3 Compliance
- SOX compliance for financial data
- GDPR compliance for personal data
- Bank regulatory compliance (Basel III, etc.)
- ISO 27001 security standards
- Regular security audits and penetration testing

---

## 7. Integration Requirements

### 7.1 Internal System Integrations

#### 7.1.1 Core Banking System
- **Purpose**: Real-time transaction data, account balances, loan data
- **Method**: Direct database access (read-only) or file-based exchange (CSV/XML)
- **Frequency**: Real-time for critical metrics, batch for historical data
- **Data Points**: Transaction volumes, account numbers, balances, loan status

#### 7.1.2 Financial Management System
- **Purpose**: Budget data, expense tracking, financial reporting
- **Method**: Direct database access (read-only) or file-based exchange (CSV/XML)
- **Frequency**: Daily batch updates
- **Data Points**: Budget allocations, actual expenses, variance analysis

#### 7.1.3 Customer Relationship Management (CRM)
- **Purpose**: Customer satisfaction data, service metrics
- **Method**: File-based exchange (CSV/XML)
- **Frequency**: Daily for reporting
- **Data Points**: Customer feedback, complaint resolution times, satisfaction scores

#### 7.1.4 Human Resources System
- **Purpose**: Employee data for productivity metrics
- **Method**: File-based exchange (CSV/XML)
- **Frequency**: Weekly updates
- **Data Points**: Employee counts, department assignments, productivity metrics

### 7.2 External System Integrations

#### 7.2.1 Regulatory Reporting Systems
- **Purpose**: Automated compliance reporting
- **Method**: Secure file transfer (SFTP)
- **Frequency**: As required by regulations (daily/monthly/quarterly)
- **Data Points**: Required regulatory metrics and reports

#### 7.2.2 Market Data Providers
- **Purpose**: Benchmark data for performance comparison
- **Method**: File-based exchange (CSV/XML) or direct API calls (if PHP client libraries available)
- **Frequency**: Daily updates
- **Data Points**: Industry benchmarks, market rates, competitor analysis

### 7.3 Integration Specifications

#### 7.3.1 Data Exchange Formats
- **Structured Data**: CSV, XML (for file-based exchange)
- **File Formats**: CSV, Excel, PDF
- **Real-time**: Direct database queries (read-only) or file monitoring
- **Batch**: Scheduled file transfers via SFTP

---

## 8. User Interface Requirements

### 8.1 Design Principles

#### 8.1.1 Usability
- Intuitive navigation with maximum 3 clicks to any function
- Consistent UI patterns and components (Shadcn UI mandatory)
- Responsive design for desktop, tablet, and mobile devices
- Accessibility compliance (WCAG 2.1 AA)
- Progressive disclosure of complex features

#### 8.1.2 Visual Design
- Modern, professional appearance suitable for banking environment
- Brand-consistent color scheme and typography
- Clear hierarchy and information organization
- Appropriate use of white space and visual elements
- Data visualization best practices

### 8.2 Key User Interfaces

#### 8.2.1 Executive Dashboard
**Purpose**: High-level overview for senior management
**Components**:
- Key financial metrics summary
- Performance trend visualizations
- Alert notifications panel
- Quick access to detailed reports
- Comparative analysis widgets

**Layout**: Grid-based with customizable widgets (built with Shadcn UI)
**Update Frequency**: Real-time for critical metrics
**Export Options**: PDF executive summary, PowerPoint presentation

#### 8.2.2 Department Dashboard
**Purpose**: Department-specific performance monitoring
**Components**:
- Department KPI overview
- Team performance metrics
- Goal progress indicators
- Recent activity feed
- Action items and alerts

**Layout**: Customizable layout with drag-and-drop widgets (built with Shadcn UI)
**Update Frequency**: Near real-time (5-minute refresh)
**Interaction**: Drill-down capabilities to detailed views

#### 8.2.3 KPI Configuration Interface
**Purpose**: System administration and KPI management
**Components**:
- KPI definition forms (built with Shadcn UI)
- Formula builder with validation
- Data source mapping interface
- Target setting and threshold configuration
- Preview and testing capabilities

**Layout**: Step-by-step wizard interface (built with Shadcn UI)
**Validation**: Real-time validation with error highlighting
**Help System**: Contextual help and documentation links

#### 8.2.4 Reporting Interface
**Purpose**: Report creation and management
**Components**:
- Report template library
- Custom report builder (built with Shadcn UI)
- Scheduling and distribution settings
- Report history and versions
- Export format options

**Layout**: Split-screen with preview pane (built with Shadcn UI)
**Features**: Drag-and-drop report building, live preview
**Templates**: Pre-built templates for common reports

### 8.3 Mobile Considerations

#### 8.3.1 Mobile-First Design
- Touch-friendly interface elements (Shadcn UI components are mobile-friendly)
- Optimized for portrait and landscape orientations
- Reduced data usage for mobile connections
- Offline capability for critical functions (if feasible with WAMP setup)
- Push notifications for important alerts (if WAMP-compatible solutions available)

#### 8.3.2 Mobile-Specific Features
- Quick KPI snapshot view
- Voice-enabled search and navigation (if feasible with WAMP setup)
- Biometric authentication support (if WAMP-compatible solutions available)
- Location-aware features for branch-specific data (if feasible with WAMP setup)
- Mobile-optimized data entry forms (built with Shadcn UI)

---

## 9. Data Requirements

### 9.1 Data Model

#### 9.1.1 Core Entities

**KPI Definition**
```
- KPI_ID (Primary Key)
- Name
- Description
- Category
- Calculation_Formula
- Target_Value
- Threshold_Warning
- Threshold_Critical
- Unit_of_Measure
- Frequency
- Owner_ID
- Department_ID
- Created_Date
- Modified_Date
- Status
```

**KPI Data Points**
```
- Data_Point_ID (Primary Key)
- KPI_ID (Foreign Key)
- Value
- Date_Time
- Source_System
- Data_Quality_Score
- Created_Date
- Created_By
- Validation_Status
```

**User Management**
```
- User_ID (Primary Key)
- Username
- Email
- Full_Name
- Department_ID
- Role_ID
- Last_Login
- Status
- Created_Date
- Password_Hash
- MFA_Settings
```

**Departments**
```
- Department_ID (Primary Key)
- Department_Name
- Department_Code
- Manager_ID
- Parent_Department_ID
- Budget_Allocation
- Employee_Count
- Created_Date
```

**Alerts**
```
- Alert_ID (Primary Key)
- KPI_ID (Foreign Key)
- Alert_Type
- Threshold_Value
- Current_Value
- Recipients
- Status
- Created_Date
- Acknowledged_Date
- Resolved_Date
```

#### 9.1.2 Data Relationships
- One-to-Many: Department → Users
- One-to-Many: KPI → KPI Data Points
- Many-to-Many: Users → KPIs (ownership/responsibility)
- One-to-Many: Users → Alerts (acknowledgment)
- Hierarchical: Department → Sub-departments

### 9.2 Data Quality Requirements

#### 9.2.1 Data Validation Rules
- Numeric KPIs: Range validation and outlier detection
- Date fields: Future date validation where appropriate
- Required fields: Null value prevention
- Format validation: Email, phone numbers, percentages
- Business rule validation: Cross-field dependencies

#### 9.2.2 Data Integrity
- Referential integrity enforcement
- Audit trail for all data changes
- Data versioning for historical accuracy
- Backup and recovery procedures
- Data archiving and retention policies

### 9.3 Data Storage Requirements

#### 9.3.1 Storage Capacity
- Initial capacity: 1TB with auto-scaling
- Growth projection: 50% annual increase
- Historical data retention: 7 years minimum
- Backup storage: 3x primary storage capacity
- Archive storage: Long-term cold storage for compliance

---

## 10. KPI Standardization Guidelines for AI Agents

To ensure high accuracy and minimal intervention during AI-driven development, all KPI documentation must adhere to the following structure and content guidelines:

### 10.1 Standard KPI Document Structure
Each KPI document (`.md` file) must contain the following top-level sections in the specified order:

1.  **About This KPI**:
    *   **Purpose**: A concise description of what the KPI measures and its business relevance.
    *   **Calculation Formula**: The precise mathematical formula for calculating the KPI.
    *   **Data Sources**: A list of all primary data sources (e.g., database tables, external APIs, manual inputs) required for calculation.
    *   **Reporting Frequency**: How often the KPI is reported (e.g., daily, weekly, monthly).
    *   **Owner**: The department or role responsible for the KPI.

2.  **Detailed Implementation Notes**:
    *   **Technical Design Notes**: Column-level technical details, including database sources, cross-table links, ETL dependencies, and schema constraints. This section is crucial for back-end code translation and data pipeline implementation.
    *   **Frontend Display Notes**: Specific requirements for how the KPI should be visualized on the dashboard (e.g., chart type, drill-down capabilities, color coding for thresholds).
    *   **Backend Logic Notes**: Any specific business logic or data transformation rules that need to be applied on the backend.

3.  **Relationships to Other KPIs**:
    *   **Dependencies**: Other KPIs that this KPI relies on for its calculation or context.
    *   **Impacts**: Other KPIs that are directly influenced by this KPI.
    *   **Cross-Schema Mapping**: Explicit mapping of data elements to different schema domains (e.g., `human_resources.active_tellers` instead of `hr_metrics.active_tellers`). This ensures consistent data interpretation across the entire system.

### 10.2 Content Specificity for AI Agents
-   **Unambiguous Language**: Avoid jargon, colloquialisms, or vague terms. Every statement should have a single, clear interpretation.
-   **Explicit Data Mapping**: For every data point mentioned, explicitly state its source and any necessary transformations.
-   **Code-Ready Formulas**: Calculation formulas should be precise enough to be directly translated into code.
-   **Visual Examples (Optional but Recommended)**: Where applicable, provide markdown-formatted examples of desired visualizations or UI elements.

---

## 11. AI Agent Workflow Guidance

This section outlines the expected workflow for AI agents to build the application based on this PRD and the standardized KPI documentation.

### 11.1 Phase 1: Requirements Ingestion and Validation
1.  **Read PRD**: AI agent will first ingest this entire PRD to understand the overall project scope, technical stack, and high-level requirements.
2.  **Read KPI Documentation**: Subsequently, the agent will read all individual KPI markdown files (`docs/kpis/**/*.md`) to gather detailed specifications for each KPI.
3.  **Cross-Reference Validation**: The agent will cross-reference the KPI documentation with the PRD to ensure consistency and identify any ambiguities or conflicts. If conflicts are found, the agent should flag them for human review.

### 11.2 Phase 2: Technical Design and Planning
1.  **Database Schema Generation**: Based on the "Data Requirements" section (Section 9) and the "Detailed Implementation Notes" in each KPI document, the AI agent will generate the complete MySQL database schema, including tables, columns, relationships, and indexes.
2.  **API Endpoint Definition**: The agent will define all necessary PHP backend API endpoints, adhering to the "Functional Requirements" (Section 5) and "Backend Logic Notes" from KPI documents. Each endpoint should correspond to a specific functional requirement (e.g., `GET /kpis`, `POST /kpis/{id}/data`).
3.  **Frontend Component Breakdown**: The agent will break down the UI into React components, strictly using Shadcn UI components as mandated in "User Interface Requirements" (Section 8) and "Frontend Display Notes" from KPI documents. This includes dashboards, forms, tables, and visualizations.
4.  **WAMP Environment Configuration**: The agent will outline the necessary WAMP server configurations (Apache, MySQL, PHP settings) to support the application.

### 11.3 Phase 3: Code Generation and Implementation
1.  **Backend Development (PHP)**:
    *   Generate PHP classes for database interaction (models/repositories).
    *   Implement API endpoints with business logic, data validation, and integration with MySQL.
    *   Ensure session-based authentication is correctly implemented.
    *   Adhere to monolithic architecture principles.
2.  **Frontend Development (React with Shadcn UI)**:
    *   Generate React components for all UI elements, utilizing Shadcn UI components exclusively.
    *   Implement data fetching from PHP backend APIs.
    *   Develop interactive dashboards and visualizations based on KPI data.
    *   Ensure responsive design and accessibility.
3.  **Database Script Generation**: Generate SQL scripts for database creation, table definitions, and initial data seeding.

### 11.4 Phase 4: Testing and Deployment
1.  **Unit and Integration Tests**: Generate and execute unit tests for backend logic and frontend components. Implement integration tests to verify API interactions and data flow.
2.  **Deployment Script Generation**: Generate scripts or instructions for deploying the application on a WAMP server, including database setup, code placement, and server configuration.
3.  **Validation against PRD**: The AI agent will perform automated checks to validate the implemented solution against all requirements specified in this PRD and the KPI documentation.

---

## 12. Development Rules and Constraints for AI Agents

To maintain consistency, quality, and adherence to the specified architecture, AI agents must strictly follow these rules:

1.  **Technology Stack Adherence**: Absolutely no deviation from the specified technology stack (React, PHP, MySQL, WAMP, Shadcn UI). No other frameworks, libraries (unless explicitly approved and WAMP-compatible), or database types are allowed.
2.  **Shadcn UI Mandate**: All user interface components MUST be built using Shadcn UI. Custom CSS or other UI libraries are forbidden unless absolutely necessary for a unique, non-Shadcn component, and only with explicit human approval.
3.  **Monolithic PHP Architecture**: The backend MUST be developed as a monolithic PHP application. Microservices, separate API gateways, or other distributed patterns are not permitted.
4.  **Session-Based Authentication**: Authentication MUST be session-based, compatible with a standard WAMP setup. JWT, OAuth, or other token-based authentication mechanisms are not allowed.
5.  **MySQL Relational Database**: Only MySQL relational database schema is permitted. No NoSQL databases, graph databases, or other non-relational data stores.
6.  **WAMP Compatibility**: All generated code and configurations MUST be compatible with a self-hosted WAMP server environment. This includes file paths, server configurations, and dependency management.
7.  **No Cloud-Specific Services**: Avoid any dependencies on cloud-specific services (e.g., AWS Lambda, Azure Functions, Google Cloud Storage). The application must be entirely self-hostable on WAMP.
8.  **Security Best Practices**: Implement OWASP Top 10 security best practices for web applications.
9.  **Code Readability and Maintainability**: Generate clean, well-structured, and commented code that is easily understandable and maintainable by human developers.
10. **Error Handling**: Implement robust error handling and logging mechanisms across both frontend and backend.
11. **Idempotency**: Ensure that deployment and setup scripts are idempotent, meaning they can be run multiple times without causing unintended side effects.

---

## 13. KPI Folder Structure and Content for AI Agents

AI agents must understand and utilize the `kpis` folder for detailed KPI specifications. The structure is as follows:

```
docs/kpis/
├── compliance/
│   ├── kpi_name_1/
│   │   └── kpi_name_1.md
│   ├── kpi_name_2/
│   │   └── kpi_name_2.md
│   └── ...
├── financial_performance/
│   ├── kpi_name_a/
│   │   └── kpi_name_a.md
│   ├── kpi_name_b/
│   │   └── kpi_name_b.md
│   └── ...
├── human_resources/
│   ├── kpi_name_x/
│   │   └── kpi_name_x.md
│   ├── kpi_name_y/
│   │   └── kpi_name_y.md
│   └── ...
├── operational_efficiency_productivity/
│   ├── kpi_name_p/
│   │   └── kpi_name_p.md
│   ├── kpi_name_q/
│   │   └── kpi_name_q.md
│   └── ...
└── quality_customer_experience/
    ├── kpi_name_i/
    │   └── kpi_name_i.md
    ├── kpi_name_j/
    │   └── kpi_name_j.md
    └── ...
```

Each `kpi_name.md` file within these subfolders contains the detailed specifications for a single KPI, following the "KPI Standardization Guidelines for AI Agents" outlined in Section 10. AI agents are expected to parse these files to extract:

-   **Purpose**: The business objective of the KPI.
-   **Calculation Formula**: The exact formula for computation.
-   **Data Sources**: Specific database tables, columns, or external APIs required.
-   **Technical Design Notes**: Crucial for database schema mapping, backend logic, and ETL processes.
-   **Frontend Display Notes**: Guidance for UI component selection and data visualization using Shadcn UI.
-   **Relationships to Other KPIs**: For understanding dependencies and cross-impacts.
-   **Cross-Schema Mapping**: Essential for accurate data integration and avoiding data silos.

AI agents should treat these KPI markdown files as the single source of truth for individual KPI implementations. Any discrepancies with the PRD should be flagged for human review, but the KPI markdown files provide the most granular detail for implementation.

---

*This document is confidential and proprietary to NatSave Bank. Distribution is restricted to authorized personnel only.*