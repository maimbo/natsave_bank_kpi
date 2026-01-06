# Deployment Guide - GitHub Pages

**Date**: 2026-01-06

This guide explains how to deploy the **Bank KPI Dashboard** to GitHub Pages using the build artifacts generated in the `dist` folder.

## 1. Prerequisites
- A GitHub repository.
- Node.js and npm installed (already configured in dev environment).

## 2. Configuration (Essential)
Before pushing your code, you MUST tell Vite where your site will be hosted. This prevents "404 Not Found" errors for your assets (CSS/JS).

1.  Open `frontend/vite.config.ts`.
2.  Add the `base` property with your repository name.

**Example `vite.config.ts` modification:**

```typescript
import path from "path"
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // REPLACE 'YOUR_REPO_NAME' with your actual repository name (e.g., '/bank-kpi-dashboard/')
  base: '/YOUR_REPO_NAME/', 
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
```

> **Note**: If you are using a custom domain (e.g., `dashboard.bank.com`) at the root, you can skip this or use `base: '/'`.

## 3. Deployment Steps

### Method A: Manual Upload (Easiest)
1.  Locate the `frontend/dist` folder (created by the build process).
2.  Initialise a git repo inside `dist` if specific deployment is needed, OR simply push the contents of `dist` to a `gh-pages` branch.
3.  **Pro Tip**: The easiest way is to use the `gh-pages` package.

### Method B: Automated Deploy (Recommended)
1.  Install `gh-pages`:
    ```bash
    npm install gh-pages --save-dev
    ```
2.  Add a deploy script to `frontend/package.json`:
    ```json
    "scripts": {
      "predeploy": "npm run build",
      "deploy": "gh-pages -d dist"
    }
    ```
3.  Run the deploy command:
    ```bash
    npm run deploy
    ```

## 4. Verification
- Visit `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`.
- Ensure the Dashboard loads and navigation works.
- If you see a blank screen, check the browser console. It usually means the `base` path in `vite.config.ts` is incorrect.
