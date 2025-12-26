# AI Agent Blueprint: Bank KPI Application

This document serves as a comprehensive blueprint for an AI agent to develop the Bank KPI Application. It outlines the core modules, technical architecture, and development guidelines to ensure an efficient, end-to-end implementation.

## 1. Application Overview

The Bank KPI Application is designed to provide a centralized platform for tracking, analyzing, and visualizing key performance indicators relevant to banking operations. The application aims to offer a user-friendly interface for various stakeholders to monitor financial health, operational efficiency, compliance, and customer experience.

## 2. Core Modules

The application will consist of the following primary modules:

### 2.1. Dashboard Module
- **Purpose**: Provide an at-a-glance overview of critical KPIs.
- **Features**:
  - Customizable widgets for different KPI categories.
  - Real-time data display (where applicable).
  - Summary charts and graphs.
  - Quick navigation to detailed KPI reports.
- **AI Guidance**: Focus on creating a highly modular and performant React component structure using Shadcn UI. Each dashboard widget should be a self-contained component capable of fetching its own data via simple PHP API endpoints.

### 2.2. KPI Calculation & Management Module
- **Purpose**: Define, calculate, and manage KPIs based on raw data.
- **Features**:
  - Interface for defining new KPIs (formulas, data sources).
  - Automated calculation engine.
  - Historical data tracking.
  - Data validation and error handling.
- **AI Guidance**: Implement PHP functions for KPI calculations. These functions should directly interact with the MySQL database using plain SQL queries. Avoid ORMs. Frontend components (Shadcn UI) will provide forms for KPI definition and trigger PHP API calls for management operations.

### 2.3. Reporting & Analytics Module
- **Purpose**: Generate detailed reports and provide analytical tools for in-depth KPI analysis.
- **Features**:
  - Customizable report generation (e.g., daily, weekly, monthly).
  - Trend analysis and forecasting tools.
  - Export options (CSV, PDF).
  - Drill-down capabilities for detailed data exploration.
- **AI Guidance**: Develop React components (Shadcn UI) for report configuration and display. PHP API endpoints will handle data retrieval and aggregation based on report parameters. Complex analytical queries should be optimized at the MySQL level.

### 2.4. User Management & Authentication Module
- **Purpose**: Secure access to the application and manage user roles/permissions.
- **Features**:
  - User registration and login.
  - Role-based access control (RBAC).
  - User profile management.
- **AI Guidance**: Implement session-based authentication using PHP. User data will be stored in MySQL. Frontend (React/Shadcn UI) will handle login/registration forms and session management via simple API calls.

### 2.5. Data Integration Module
- **Purpose**: Connect to various internal and external data sources.
- **Features**:
  - API integrations with banking systems.
  - Data import/export functionalities.
  - Data transformation and cleansing.
- **AI Guidance**: Focus on creating robust PHP scripts for data ingestion and transformation. These scripts will interact directly with MySQL. Frontend components will provide interfaces for configuring data sources and monitoring integration status.

## 3. Technical Architecture (AI Agent Mandates)

This section outlines the non-negotiable technical stack and architectural patterns for an AI agent to adhere to during development.

### 3.1. Frontend
- **Framework**: React (created with Vite for optimal performance and development experience).
- **Language**: TypeScript (mandatory for all frontend code).
- **UI Library**: Shadcn UI (mandatory for all UI components, ensuring a consistent and modern design).
- **Styling**: Tailwind CSS (integrated with Shadcn UI).
- **Routing**: Simple client-side routing using React Router (if necessary, keep it minimal).
- **State Management**: React Context API or simple `useState`/`useReducer` for local component state. Avoid complex state management libraries unless absolutely necessary and explicitly justified.

### 3.2. Backend
- **Language**: PHP (monolithic application structure).
- **Database Interaction**: Plain SQL queries (no ORMs). All database operations must be performed using native PHP MySQLi or PDO extensions with prepared statements to prevent SQL injection.
- **API Endpoints**: Simple, REST-like API endpoints. Avoid complex routing frameworks; use basic PHP routing for handling requests.
- **Authentication**: Session-based authentication (PHP sessions).
- **Error Handling**: Robust PHP error handling and logging.

### 3.3. Database
- **Type**: MySQL (relational database).
- **Schema**: Design a clear and normalized relational schema. All tables should have appropriate primary and foreign keys, and indexes for performance.
- **Data Access**: Direct PHP interaction via plain SQL.

### 3.4. Deployment Environment
- **Server**: WAMP (Windows Apache MySQL PHP) server. The application must be deployable and functional within a WAMP environment.
- **No Cloud Services**: The application is designed for self-hosted deployment; avoid any dependencies on cloud-specific services (AWS, Azure, GCP, etc.).

### 3.5. Development Guidelines for AI Agents

### 3.6. Design Inspiration
- **Reference Images**: The `images` folder in the project root contains inspiration designs for the bank KPI dashboard. AI agents should refer to these images to inform the visual design and layout of the application, customizing them for our specific use case while adhering to Shadcn UI principles.


- **Modularity**: Prioritize modular design for both frontend components and backend PHP functions. Each component/function should have a single responsibility.
- **Security**: Implement all standard security practices, including input validation, output encoding, and prepared statements for database interactions.
- **Performance**: Optimize database queries and frontend rendering for speed and efficiency.
- **Readability**: Write clean, well-structured, and self-documenting code. Avoid excessive comments by making the code clear.
- **Testing**: Implement basic unit tests for critical PHP functions and React components.
- **No External Libraries (unless specified)**: Only use libraries explicitly mentioned (React, Vite, TypeScript, Shadcn UI, PHP native extensions). If an additional library is deemed necessary, it must be justified and approved.

## 4. KPI Folder Structure Reference

For detailed KPI specifications, refer to the `docs/kpis/` directory. The structure is as follows:

```
docs/kpis/
├── compliance/
│   ├── kpi_name_1/
│   │   └── kpi_name_1.md
│   └── ...
├── financial_performance/
│   ├── kpi_name_a/
│   │   └── kpi_name_a.md
│   └── ...
├── human_resources/
│   ├── kpi_name_x/
│   │   └── kpi_name_x.md
│   └── ...
├── operational_efficiency_productivity/
│   ├── kpi_name_p/
│   │   └── kpi_name_p.md
│   └── ...
└── quality_customer_experience/
    ├── kpi_name_i/
    │   └── kpi_name_i.md
    └── ...
```

Each `.md` file within these subdirectories contains the specific details for a given KPI, including its definition, calculation methodology, data sources, and reporting requirements. The AI agent should parse these documents to understand and implement each KPI accurately.

## 5. End-to-End Development Workflow for AI Agents

1.  **Requirements Ingestion**: The agent will first process this blueprint, `bank_kpi_prd.md`, and all `.md` files within `docs/kpis/` to fully understand the application requirements and KPI specifications.
2.  **Technical Design**: Based on the ingested requirements and the mandated tech stack, the agent will generate a detailed technical design, including database schema, API specifications, and frontend component architecture.
3.  **Code Generation (Backend)**: The agent will generate PHP code for the backend, including database interaction (plain SQL), API endpoints, and business logic for KPI calculations and management. Adherence to the "no ORMs" and "simple APIs" rule is critical.
4.  **Code Generation (Frontend)**: The agent will generate React/TypeScript code for the frontend, utilizing Shadcn UI components exclusively. This includes dashboard widgets, forms for KPI management, and reporting interfaces.
5.  **Database Setup**: The agent will provide SQL scripts for creating the MySQL database and tables based on the designed schema.
6.  **Integration**: The agent will ensure seamless integration between the frontend and backend via the defined PHP API endpoints.
7.  **Testing**: The agent will generate and execute basic tests to verify the functionality of both frontend and backend components.
8.  **Deployment Instructions**: The agent will provide clear instructions for deploying the application on a WAMP server.

This structured approach ensures that an AI agent can efficiently and accurately develop the Bank KPI Application from conception to deployment, strictly adhering to the specified technical constraints and design philosophies.

## 6. Enhancements for AI-Driven Development

To further empower the AI agent and ensure a successful build, consider the following enhancements and guiding principles:

### 6.1. Unique Value Proposition (UVP)

The Bank KPI Application's UVP lies in its ability to provide **real-time, actionable insights into banking performance through a highly customizable and user-friendly platform, built with a focus on simplicity, maintainability, and direct data interaction.** This means:
- **Prioritize Clarity**: Every feature and UI element should contribute to clear understanding of KPI data.
- **Focus on Actionability**: Design should enable users to quickly identify trends, anomalies, and areas requiring attention.
- **Emphasize Customization**: Ensure the platform is flexible enough to adapt to evolving business needs and reporting requirements.

### 6.2. Guiding Principles for AI Agents

Beyond technical mandates, these principles should inform the AI's decision-making process:
- **User-Centric Design**: Always consider the end-user's perspective. How will this feature improve their workflow or understanding?
- **Simplicity and Maintainability**: Opt for the simplest, most readable solution that meets requirements. Avoid over-engineering.
- **Performance First**: Optimize code and database queries from the outset to ensure a fast and responsive application.
- **Security by Design**: Integrate security considerations into every layer of development, not as an afterthought.
- **Consistency**: Maintain a consistent design language (Shadcn UI) and coding style across the entire application.

### 6.3. Proactive Problem Solving

AI agents should be proactive in identifying and mitigating potential issues:
- **Anticipate Edge Cases**: Consider how the application will behave with unusual data inputs, empty datasets, or high load.
- **Robust Error Handling**: Implement comprehensive error handling and logging for both frontend and backend.
- **Input Validation**: Strictly validate all user inputs and data integrations to prevent errors and security vulnerabilities.
- **Scalability Awareness**: While initially deployed on WAMP, consider how design choices might impact future scalability, even if not immediately implemented.

### 6.4. Iterative Development Mindset

Encourage an iterative approach to development:
- **Modular Development**: Build features in small, testable, and independent modules.
- **Early Feedback Integration**: If possible, design for easy integration of feedback and changes.
- **Documentation as a Living Asset**: Keep documentation updated with any design decisions or changes made during development.

By integrating these principles, the AI agent can move beyond merely fulfilling technical specifications to truly understanding the project's goals, leading to a more successful, robust, and user-friendly Bank KPI Application.