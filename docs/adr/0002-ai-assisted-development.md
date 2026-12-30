# ADR 0002: Design for AI-assisted development

- Status: Accepted (recorded retroactively)
- Date: 2026-12-30

## Context

AI has broad software engineering knowledge, but it needs order to apply it consistently.

## Decision

Make the rules explicit, and enforce what can be enforced through tooling, to reduce guessing and repetition in chats.

| Layer | Role |
|---|---|
| `AGENTS.md` | Guides the AI; may not be followed |
| Lint, tests, CI, CSP | Block violations, for AI and humans alike |

## Benefits

- Hand work to AI with more confidence: many mistakes are caught automatically.
- Rules live in the repo and apply across tools and conversations.

## Consequences

- Developing by hand, without AI, has a higher entry barrier.
- Rules need upkeep, and changes still need human review.