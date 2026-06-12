# gut.sh — Product Requirements Document

## Problem
Visionary founders make bold decisions on instinct every day, but have no system to track whether their gut is actually right over time. They either over-analyze and move too slow, or leap blindly without ever refining their intuition. Existing dashboards tell them what happened yesterday — nothing validates the decisions they're making right now.

## Target Users
Solo founders and small-team CEOs (1–10 people) who make high-stakes decisions weekly — hiring calls, pivots, pricing changes, market bets — and want to sharpen their intuition through deliberate practice rather than guesswork.

## Core Feature (Must Have)
- **Decision Commit Log**: Founder logs a gut decision in under 5 seconds — what they decided, what they predict will happen, and their confidence level (1–5). The system commits it like a git commit with a timestamp and unique hash. Weeks later, they resolve the prediction as correct, incorrect, or partial. An accuracy score (weighted by confidence) compounds over time, giving founders a personal track record of their intuition. — Acceptance Criteria: A user can open the app, fill in a decision with prediction and confidence in under 5 seconds, see it committed with a hash in the feed, later resolve it, and view a calculated accuracy score that updates in real-time.

## Should Have
- **Global Hotkey (Ctrl+G)**: Anywhere on the page, pressing Ctrl+G instantly focuses the decision input, so logging is frictionless and never breaks flow state. — Acceptance Criteria: Pressing Ctrl+G from any scroll position or modal state places cursor in the decision input field within 100ms.

## Out of Scope (v1)
- **Social/shareable accuracy profiles** — founders comparing scores introduces gamification that distracts from the self-reflection purpose. Reject for v1.
- **Team decision journals** — multi-user collaboration is tempting but gut.sh is fundamentally a personal intuition-training tool. Adding teams changes the entire product's soul.
- **Integration with project management tools (Jira, Linear, Notion)** — pulling in external decision context would be useful but creates a dependency maze and breaks the "5-second commit" promise.

## Success Metrics
- Primary: User logs their first decision within 30 seconds of first visit (zero-friction entry, no onboarding walls)
- Secondary: User resolves ≥3 predictions within their first 14 days (indicating they return to close the loop)

## Design Principles
- **The hero IS the commit form** — no "Get Started" button, no onboarding carousel. The input field is the first thing you see and it's ready to type.
- **Git commit metaphor throughout** — decisions are "commits" with hashes, the feed reads like a log, resolution is "closing" a commit. The language makes the abstract concept of "intuition tracking" feel concrete and familiar to technical founders.
- **Zero-chrome density** — every pixel earns its place. No decorative illustrations, no inspirational quotes. Just the form, the feed, and the score.
