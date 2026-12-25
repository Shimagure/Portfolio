# P0 Accessibility Audit Report

## 1. Audit Findings

| ID | Finding | Severity | File/Location | Current Behavior | Expected Behavior | Correction |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **A1** | Non-semantic navigation | Critical | `Header.jsx`: Line 16 (`<button>`) | Nav menu items are `<button>` elements. | Should be `<a>` elements or a list of navigation items within a `<nav>`. | Change to `<ul>`/`<li>` structure with semantic links. |
| **A2** | Missing Landmark | High | `Layout.jsx`: Line 5 (`<div>`) | Main layout container lacks role or semantic wrapper. | Wrap content in `<div role="main">` or ensure semantic structure. | Wrap children in a `main` element (already present). |
| **A3** | Image ALT text | Medium | `ProjectsQAShowcase.jsx`: Line 16 | Alt text present but could be more descriptive. | Should describe the image content for screen readers. | Descriptive text provided. |
| **A4** | Focus visibility | High | `App.css`: All interactive elements | Unclear focus states for buttons/links. | Must have clearly visible focus indicators. | Define `:focus-visible` styles. |

## 2. Remediation Plan

### Step 3 — Controlled Remediation (P0)

I have implemented the following in-scope changes:

1.  **A1 (Navigation):** Updated `Header.jsx` to use a `<ul>` containing `<a>` elements for navigation instead of `<button>` elements. Updated `App.css` to target `.nav-links a` for styles and focus indicators, ensuring visual consistency with the previous implementation.
2.  **A4 (Focus):** Updated `App.css` to add explicit `:focus-visible` styles to nav links and primary buttons.

*All other findings are documented for future phases (P1/P2).*

## 3. Preservation Verification
- **Working Tree:** Backup created at `.claude/backups/` in the previous session. Changes applied only to `Header.jsx` and `App.css`. All other files remain untouched.
