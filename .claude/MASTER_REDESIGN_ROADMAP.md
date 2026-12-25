# Portfolio Project --- Master Redesign Roadmap

**Document:** `.claude/MASTER_REDESIGN_ROADMAP.md`\
**Purpose:** Primary execution guide for the Portfolio website redesign\
**Repository:** `C:\QA-Workstation\projects\Portfolio`\
**Status:** Proposed master roadmap --- requires user authorization
before implementation\
**Supersedes:** The earlier assessment roadmap as the primary execution
guide; it does not replace or authorize changes to historical reports.

------------------------------------------------------------------------

## 1. Mission and Design Direction

Improve the Portfolio website into a polished, accessible, responsive,
maintainable professional portfolio while preserving its existing
identity and working functionality.

### Current baseline (reported; verify before acting)

-   React application using JavaScript/JSX.
-   Restrained dark visual theme.
-   Reported theme values include:
    -   Background: `#0f172a`
    -   Accent: `#5eead4`
-   Existing application structure includes `src/App.jsx`,
    `src/App.css`, and `src/components/`.
-   Existing project-level Claude Code skills:
    -   `code-review`
    -   `subagent-driven-development`
    -   `impeccable`
    -   `ui-ux-pro-max`
    -   `ponytail`
    -   `critique`
-   Previous assessment identified accessibility and responsive
    refinement as priorities.

These are starting assumptions, not permission to modify files.
Re-inspect the actual repository and report discrepancies before each
phase.

### Design principles

1.  Preserve the recognizable dark-theme identity unless a documented
    usability or accessibility issue requires a targeted adjustment.
2.  Prefer clarity, hierarchy, consistency, and purposeful whitespace
    over decoration.
3.  Use progressive enhancement and semantic HTML before adding ARIA.
4.  Make all essential interactions usable by keyboard and assistive
    technology.
5.  Design mobile and tablet layouts intentionally, not as compressed
    desktop layouts.
6.  Prefer small, reviewable changes over broad rewrites.
7.  Avoid unnecessary dependencies, abstractions, animations, and visual
    effects.
8.  Do not invent portfolio facts, employment history, project details,
    metrics, or credentials.

------------------------------------------------------------------------

## 2. Non-Negotiable Preservation Rules

The user's existing work takes precedence over convenience.

### Required before every phase

1.  Confirm repository identity and current branch.
2.  Capture `git status --short` and record the complete baseline.
3.  Inspect relevant files before editing.
4.  Identify tracked modifications and untracked files that must be
    preserved.
5.  Review the phase's proposed file scope and validation plan.

### Protected working-tree state

A previously reported baseline included:

``` text
 M eslint.config.js
 M src/App.css
 M src/App.jsx
?? .claude/
?? CLAUDE.md
?? public/images/
?? qa_test.py
?? src/components/
?? test-results/
?? tests/
```

This is historical evidence only. The current status must be freshly
captured. Do not assume this list is still current.

### Forbidden actions unless separately and explicitly authorized

-   Do not run `git reset`, `git clean`, destructive checkout/restore
    commands, or equivalent destructive operations.
-   Do not stash, discard, overwrite, or remove existing user changes.
-   Do not commit, push, deploy, publish, or change branches.
-   Do not install, remove, or upgrade dependencies.
-   Do not modify global Claude Code settings, OmniRoute configuration,
    credentials, environment variables, or model settings.
-   Do not create hooks, installers, background agents, or unreviewed
    automation.
-   Do not overwrite existing documentation or reports.
-   Do not make unrelated changes outside the approved phase scope.

If a task cannot be completed without a forbidden action, stop and
explain why.

------------------------------------------------------------------------

## 3. Skill Utilization Policy

Discover the project-level skills before substantive work. Use only
skills that materially help the current task.

  -----------------------------------------------------------------------
  Skill                               Intended use
  ----------------------------------- -----------------------------------
  `code-review`                       Review implementation risks,
                                      regressions, maintainability, and
                                      final diffs.

  `subagent-driven-development`       Structured implementation and
                                      independent review when appropriate
                                      and supported. Do not delegate work
                                      in a way that bypasses scope or
                                      approval gates.

  `impeccable`                        Visual design critique and focused
                                      interface refinement.

  `ui-ux-pro-max`                     UX patterns, responsive behavior,
                                      accessibility-informed interface
                                      decisions.

  `ponytail`                          Simplification of CSS and component
                                      implementation where relevant.

  `critique`                          Cognitive load, usability,
                                      hierarchy, and accessibility
                                      heuristics.
  -----------------------------------------------------------------------

### Skill evidence requirements

For every phase, report each skill as one of:

-   **DISCOVERED:** Available in the project environment.
-   **INVOKED:** Actually used during the phase, with a brief
    description of what it contributed.
-   **NOT USED:** Available but not relevant, with a short reason.
-   **BLOCKED:** Could not be accessed or invoked, with the reason.

Do not claim a skill was invoked merely because it was discovered or
read. Do not force all six skills into every phase.

------------------------------------------------------------------------

## 4. Phase-Gated Execution Model

The roadmap is comprehensive, but it does not grant blanket
implementation authorization.

For every phase:

1.  **Read-only discovery:** inspect current implementation and relevant
    project guidance.
2.  **Plan:** identify findings, proposed changes, exact file
    boundaries, risks, and acceptance criteria.
3.  **Approval gate:** present the plan and wait for explicit user
    authorization to implement that phase.
4.  **Implementation:** make only the approved changes.
5.  **Validation:** execute available checks and record evidence.
6.  **Review:** inspect the diff and compare the final Git status with
    the initial baseline.
7.  **Closeout:** create or update a phase report without overwriting
    historical evidence.
8.  **Next gate:** stop. Do not start the next phase until the user
    explicitly authorizes it.

A user authorizing one phase does not authorize later phases.

------------------------------------------------------------------------

# 5. Redesign Phases

## P0 --- Accessibility and Semantic Foundations

**Goal:** Make the existing experience meaningfully accessible without
redesigning its visual identity.

### Audit scope

-   Document language, landmarks, and semantic page structure.
-   Heading hierarchy and page title.
-   Native buttons, links, inputs, and other interactive semantics.
-   Accessible names and descriptions for controls.
-   Keyboard access, logical tab order, and visible focus indicators.
-   Focus behavior for menus, dialogs, and navigation, if present.
-   Screen-reader announcements and state exposure.
-   Color contrast for text, controls, borders, and focus states.
-   Alternative text and decorative image handling.
-   Form labels, instructions, and error feedback, if applicable.
-   Zoom/reflow and content clipping.
-   Reduced-motion preferences.
-   ARIA usage: prefer native HTML; use ARIA only when necessary and
    correctly.

### Implementation boundaries

Start with the smallest set of files required. Likely candidates include
`src/App.jsx`, `src/App.css`, and directly relevant files under
`src/components/`. Confirm exact boundaries after inspection.

Do not perform broad component restructuring or a visual redesign in
this phase.

### Acceptance criteria

-   All essential navigation and interactive controls are operable using
    a keyboard.
-   Focus is visible and not obscured for keyboard users.
-   Interactive elements expose meaningful accessible names and roles.
-   Page landmarks and heading hierarchy are coherent.
-   Images have appropriate alternative text or are correctly marked
    decorative.
-   Text contrast meets WCAG 2.2 AA where applicable: 4.5:1 for normal
    text and 3:1 for large text; applicable non-text UI contrast is
    evaluated separately.
-   No known critical or serious automated accessibility violations
    remain in the tested scope.
-   Reduced-motion preferences are respected for non-essential motion.
-   No existing essential functionality is knowingly broken.

### Validation evidence

-   Manual keyboard walkthrough.
-   Semantic DOM inspection.
-   Automated accessibility scan only if a suitable tool is already
    available or separately authorized.
-   Contrast measurements for identified combinations.
-   Existing lint/build/test checks where available.
-   Explicit list of checks not performed.

**Exit gate:** P0 report reviewed; user authorizes P1 separately.

------------------------------------------------------------------------

## P1 --- Responsive Layout and Mobile UX

**Goal:** Ensure the portfolio works as an intentional experience across
mobile, tablet, laptop, and desktop viewports.

### Audit and implementation scope

-   Sidebar and primary-content behavior at narrow and intermediate
    widths.
-   Navigation collapse, menu behavior, and close/escape behavior if
    applicable.
-   Prevent horizontal overflow, clipping, and sidebar/content overlap.
-   Responsive typography and readable line lengths.
-   Consistent spacing and section rhythm.
-   Touch target sizing and separation.
-   Image and media scaling.
-   Long text, project cards, and navigation labels.
-   Orientation changes and browser zoom.
-   Safe-area spacing where relevant.

### Acceptance criteria

-   No unintended horizontal page overflow at agreed test viewports.
-   No sidebar/content overlap or clipped essential content.
-   All navigation remains discoverable and usable on touch and
    keyboard.
-   Text remains readable without requiring horizontal scrolling.
-   Interactive targets meet WCAG 2.2 AA target-size requirements or
    documented exceptions.
-   Layout remains usable at 320 CSS pixels wide and at representative
    tablet and desktop widths.
-   Responsive behavior does not introduce regressions in P0
    accessibility.

### Validation evidence

Test at minimum: - 320 × 568 - 375 × 667 - 390 × 844 - 768 × 1024 - 1024
× 768 - 1366 × 768 - 1440 × 900

Use browser/device emulation if available. Record actual viewport
dimensions, browser/tool, and results. Do not claim physical-device
testing unless performed.

**Exit gate:** P1 responsive report reviewed; user authorizes P2
separately.

------------------------------------------------------------------------

## P2 --- Design System and CSS Consistency

**Goal:** Establish a small, coherent design system that makes future
changes predictable.

### Audit and implementation scope

-   Inventory existing colors, typography, spacing, radii, shadows,
    borders, and breakpoints.
-   Identify repeated values and inconsistent patterns.
-   Define or consolidate CSS custom properties where useful.
-   Establish consistent typography hierarchy and spacing rules.
-   Identify reusable visual patterns for buttons, links, cards,
    sections, and navigation.
-   Review naming conventions and stylesheet ownership.
-   Avoid abstraction where a one-off style is clearer.

### Acceptance criteria

-   Shared design tokens have clear names and documented intent.
-   Repeated visual patterns use consistent values.
-   Existing page appearance remains materially consistent unless a
    documented improvement is approved.
-   No unnecessary global selectors or specificity escalation is
    introduced.
-   CSS ownership is understandable and duplication is reduced where
    practical.
-   All existing responsive and accessibility acceptance criteria
    continue to pass.

### Constraints

Do not split CSS into many files merely to satisfy a structural
preference. Choose organization based on actual component boundaries and
project scale.

**Exit gate:** Design-system proposal and diffs reviewed; user
authorizes P3 separately.

------------------------------------------------------------------------

## P3 --- Component Architecture and Maintainability

**Goal:** Improve component clarity and maintainability without
unnecessary rewrites.

### Audit and implementation scope

-   Review component responsibilities and boundaries.
-   Identify genuine prop-drilling problems; do not treat every
    multi-level prop as a defect.
-   Identify repeated UI and behavior suitable for reuse.
-   Review state ownership and data flow.
-   Review naming, file organization, and component complexity.
-   Check for duplicated logic and avoid premature abstractions.
-   Preserve the current JavaScript/JSX stack unless separately
    approved.

### Acceptance criteria

-   Each changed component has a clear responsibility.
-   Shared components are introduced only where reuse or consistency
    justifies them.
-   Data flow remains understandable and predictable.
-   No unnecessary state-management library or dependency is introduced.
-   Existing behavior, accessibility, and responsive behavior remain
    intact.
-   Changes are supported by lint/build/tests or clearly documented
    manual checks.

### Constraints

Do not migrate JavaScript to TypeScript, replace the framework,
introduce a state-management library, or restructure the entire
application without separate approval.

**Exit gate:** Architecture review and regression evidence reviewed;
user authorizes P4 separately.

------------------------------------------------------------------------

## P4 --- Visual Polish and Interaction Quality

**Goal:** Refine visual details and interactions after accessibility,
responsive behavior, and design consistency are stable.

### Audit and implementation scope

-   Hover, active, selected, and disabled states.
-   Link and button feedback.
-   Subtle transitions and purposeful motion.
-   Scroll and navigation behavior.
-   Loading, empty, and error states where applicable.
-   Visual hierarchy, alignment, and consistency.
-   Motion reduction and performance implications.

### Acceptance criteria

-   Every interactive control provides clear state feedback.
-   Motion supports comprehension rather than distracting from content.
-   Reduced-motion preferences are respected.
-   No essential information is conveyed only through color, hover, or
    animation.
-   Animations do not cause layout shifts or impair
    keyboard/screen-reader use.
-   Existing accessibility and responsive checks continue to pass.

### Constraints

Avoid gratuitous animation, parallax, cursor effects, excessive
gradients, and decorative motion that reduces readability or
performance.

**Exit gate:** Visual polish review approved; user authorizes P5
separately.

------------------------------------------------------------------------

## P5 --- Final Quality Assurance and Release Readiness

**Goal:** Validate the integrated result and produce an evidence-based
final handoff.

### QA scope

-   Confirm all approved phase reports and acceptance criteria.
-   Run available lint, build, and automated tests.
-   Run accessibility scans if available and authorized.
-   Perform keyboard navigation checks.
-   Perform responsive viewport checks.
-   Verify primary navigation and interactive behavior.
-   Inspect browser console and runtime errors where browser tooling is
    available.
-   Review image loading, broken links, and obvious content overflow.
-   Review performance concerns using available tools.
-   Inspect the complete final diff and Git status.

### Acceptance criteria

-   No known critical functional or accessibility regression in the
    tested scope.
-   All available required project checks pass, or failures are
    explicitly documented.
-   All agreed viewport checks have recorded outcomes.
-   Unresolved defects are listed with severity and rationale.
-   No unsupported claims of testing or release readiness.
-   No commit, push, deployment, or publication unless separately
    authorized.

### Final deliverables

Create a final QA report that includes: - Repository and branch
identity. - Initial and final Git status. - Files changed by the
redesign. - Phase-by-phase acceptance results. - Commands and tools
actually executed. - Test results and limitations. - Remaining defects
and recommended follow-up. - Explicit release-readiness verdict: PASS,
CONDITIONAL, or NOT READY.

------------------------------------------------------------------------

## 6. Cross-Phase Quality Rules

Apply these rules in every phase:

1.  **Evidence before edits:** identify the problem in the current
    implementation before proposing a fix.
2.  **Minimal scope:** change only files required for the approved
    objective.
3.  **No speculative redesign:** do not change working UI merely because
    a different style is possible.
4.  **No fabricated content:** preserve factual portfolio information;
    flag missing content instead of inventing it.
5.  **Accessibility is continuous:** later phases must not regress P0.
6.  **Responsive behavior is continuous:** later phases must not regress
    P1.
7.  **No hidden scope expansion:** report any newly discovered issue
    outside the current phase and request approval.
8.  **Honest validation:** distinguish executed checks from
    recommendations and untested areas.
9.  **Diff review:** inspect every changed file and explain why it
    changed.
10. **Preservation check:** compare final Git status with the captured
    baseline and explain every difference.

### Required phase report format

Each phase report must contain:

-   Phase name and objective.
-   Initial Git status and branch.
-   Skills discovered and skills actually invoked.
-   Findings with severity and file/line evidence.
-   Approved scope and actual files changed.
-   Implementation summary.
-   Validation commands and actual results.
-   PASS / FAIL / NOT TESTED / BLOCKED matrix.
-   Final Git status and preservation comparison.
-   Known limitations and follow-up items.
-   Recommendation for the next phase.
-   Explicit statement that the next phase has not started.

------------------------------------------------------------------------

## 7. Immediate Instruction to Claude Code

When this roadmap is provided:

1.  Read this document, `CLAUDE.md`, `.claude/INSTALLATION_MANIFEST.md`,
    `.claude/VALIDATION_REPORT.md`, `.claude/ASSESSMENT_AND_ROADMAP.md`,
    and relevant application files.
2.  Verify the current repository and working-tree state.
3.  Discover the six project-level skills and report which are actually
    invoked.
4.  Reconcile this master roadmap with the existing assessment. Preserve
    historical documents.
5.  Begin with a **read-only P0 discovery and audit plan only**.
6.  Report exact findings, proposed file boundaries, risks, acceptance
    criteria, and validation steps.
7.  **Do not implement any changes until the user explicitly authorizes
    P0 implementation.**
8.  Do not begin P1--P5 without separate explicit authorization after
    each phase.

If any referenced report is missing or inaccessible, say so. Do not
invent its contents.

------------------------------------------------------------------------

## 8. Overall Definition of Done

The redesign is complete only when:

-   All individually authorized phases have been implemented and
    reviewed.
-   Each phase has evidence-based acceptance results.
-   Accessibility and responsive criteria remain satisfied after later
    changes.
-   No known critical regression remains in the tested scope.
-   The final diff and Git status have been reviewed.
-   Remaining limitations are disclosed.
-   The user explicitly approves any commit, deployment, or publication
    as a separate action.

**This roadmap defines the intended sequence and quality bar. It is not
blanket authorization to implement all phases.**
