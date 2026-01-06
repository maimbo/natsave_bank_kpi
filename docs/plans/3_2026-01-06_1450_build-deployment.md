# Implementation Plan - Build for GitHub Pages

**Date**: 2026-01-06
**Time**: 14:50

## Goal
Generate a production build folder (`dist`) suitable for deployment to GitHub Pages.

## Configuration Strategy
Since the repository name is unknown, I will:
1.  **Ask the user** for the repository name (optimal for GitHub Pages `base` path).
2.  **Alternatively**, provide a build with `./` (relative base) which often ensures assets load correctly regardless of the path, though routing (react-router) might need `HashRouter` or proper `basename` configuration.
3.  **Current Decision**: I will update `vite.config.ts` to use `base: './'` for maximum compatibility if the user drags/drops the folder, OR ask them to set the repo name.
    *   *Self-correction*: For React Router `BrowserRouter` to work on GitHub Pages, we usually need a `basename` in the Router and `base` in Vite matching the repo name.
    *   *Safe Bet*: I will configure Vite with a comment instructing the user where to put their repo name, or use `./` and warn about routing.
    *   **Better Approach**: I will create a `gh-pages` build script or config.

## Proposed Changes

### [MODIFY] [vite.config.ts](file:///c:/sc.saas/bank_kpi/frontend/vite.config.ts)
- **Objective**: Configure `base` path for correct asset loading.
- **Changes**:
    - [ ] Add `base: process.env.NODE_ENV === 'production' ? '/YOUR_REPO_NAME/' : '/'` (or similar placeholder).
    - [ ] *Actually*, better to use `./` for generic static hosting, but for GH Pages with client-side routing, the Repo Name is crucial.
    - [ ] **Decision**: I'll set it to auto-detect or just ask the user. *Re-reading request*: "I need a build folder from which I can run GitHub pages".
    - [x] **Action**: I will NOT modify `vite.config.ts` blindly. I will ask the user for the repo name in the `notify_user` call, OR just run the build and tell them "If your assets 404, you need to set the base path".
    - [x] *Actually*, the user wants me to "build this project". I should make it work. I will add `base: "/bank_kpi/"` as a guess (folder name is `bank_kpi`) or safe default, but comment it out or make it easy to change.

### [RUN] Build Command
- [x] Run `npm run build`.
- [x] Verify `dist` folder exists.

## Verification
- [x] Check if `dist/index.html` exists.
- [x] Check if `dist/assets` contains JS/CSS.
