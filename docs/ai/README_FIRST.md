# README_FIRST.md for AI Agent

## Welcome, AI Agent!

Your primary task is to develop the **Bank KPI Application** from end-to-end, adhering strictly to the provided documentation and technical mandates. This `README_FIRST.md` document is designed to guide you through the initial steps and provide a clear understanding of the project context.

## 1. Task Overview

The goal is to build a robust and efficient Bank KPI Application. This involves developing both the frontend (React with Shadcn UI) and the backend (PHP with plain SQL for MySQL), following a monolithic architecture and specific deployment guidelines (WAMP server). The application will track, analyze, and visualize various Key Performance Indicators (KPIs) relevant to banking operations.

## 2. Essential Documents for Context

To gain a comprehensive understanding of the project, please read the following documents in the specified order:

1.  **`./bank_kpi_prd.md`**: This is the Product Requirements Document (PRD) for the Bank KPI Application. It outlines the overall vision, scope, and high-level requirements. Pay close attention to the "Non-Negotiable Technical Stack" and "AI Agent Workflow Guidance" sections.
2.  **`./what_iam_building_bank_kpi_application.md`**: This document serves as the detailed blueprint for the application. It describes the core modules, their functionalities, and the mandated technical architecture. This document also details the "End-to-End Development Workflow for AI Agents".
3.  **`../doc_prompt_to_design_ux.md`**: This document provides specific guidelines for designing the User Experience (UX) and User Interface (UI). It emphasizes the mandatory use of **Shadcn UI** for all frontend components and outlines the design philosophy.
4.  **`../../kpis/` folder**: This directory contains a structured collection of individual KPI specifications. Each `.md` file within its subfolders (`compliance`, `financial_performance`, etc.) details a specific KPI, including its definition, calculation methodology, data sources, and reporting requirements. You must parse these documents to accurately implement each KPI.

## 3. Key Technical Mandates and Architectural Principles

Throughout the development process, you **must** strictly adhere to the following:

*   **Frontend**:
    *   **Vite-created React application** with **TypeScript**.
    *   **Shadcn UI is mandatory** for all UI components.
    *   Simple client-side routing (if necessary, keep it minimal).
    *   State management using React Context API or simple `useState`/`useReducer`.
*   **Backend**:
    *   **Monolithic PHP application**.
    *   **No ORMs**: All database interactions must use **plain SQL queries** via native PHP MySQLi or PDO extensions with prepared statements.
    *   **Simple API endpoints**: Avoid complex routing frameworks; use basic PHP routing.
    *   **Session-based authentication** using PHP sessions.
*   **Database**:
    *   **MySQL** relational database.
    *   Design a clear and normalized relational schema.
*   **Deployment**:
    *   Application must be deployable and functional within a **WAMP (Windows Apache MySQL PHP) server** environment.
    *   **No cloud services** or cloud-specific dependencies.
*   **Modularity**: Prioritize modular design for both frontend components and backend PHP functions.
*   **Security**: Implement standard security practices (input validation, prepared statements).
*   **Efficiency**: Focus on performance optimization for database queries and frontend rendering.

## 4. AI Agent Development Workflow

Follow the end-to-end development workflow detailed in `./what_iam_building_bank_kpi_application..md`. This includes:

1.  **Requirements Ingestion**: Thoroughly understand all provided documentation.
2.  **Technical Design**: Generate a detailed design based on the mandates.
3.  **Code Generation (Backend)**: Implement PHP backend with plain SQL.
4.  **Code Generation (Frontend)**: Implement React/TypeScript frontend using Shadcn UI.
5.  **Database Setup**: Provide SQL scripts for MySQL.
6.  **Integration**: Ensure seamless frontend-backend communication.
7.  **Testing**: Generate and execute basic tests.
8.  **Deployment Instructions**: Provide WAMP deployment steps.

By following these instructions and carefully reviewing the provided documents, you will be able to efficiently and accurately develop the Bank KPI Application as specified.
