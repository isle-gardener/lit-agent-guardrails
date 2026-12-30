# ADR 0003: Use Lit, alongside mainstream frameworks if needed

- Status: Accepted (recorded retroactively)
- Date: 2026-12-30

## Context

| Concern | Why Lit |
|---|---|
| Supply-chain attacks | Small dependency tree, fewer packages to trust |
| "Black magic" | Close to Web Components standards, less hidden behavior |

Mainstream frameworks provide order and guard against human limits. AI can write code closer to native web standards, but it also forgets conventions and makes mistakes. Here, order comes from `AGENTS.md`, lint, tests and CI instead of a large framework.

## Benefits

| Benefit | What you get |
|---|---|
| Keep your framework | Use Lit components inside React, Vue or Angular pages |
| Lower XSS risk by default | Values in `${}` in element content render as text; `unsafeHTML()` and unchecked URLs still need care |
| Works with strict security | Supports Trusted Types; this template's CSP allows only the `lit-html` policy |
| Drop into existing pages | Standard Web Components, adopt one piece at a time |
| Lightweight | About 5 KB (minified and compressed) |
| Fast updates | Updates only the changing parts, no virtual DOM diffing |
| Low lock-in | Upgrade or replace one component at a time |
| Isolated styles | Shadow DOM keeps component CSS from leaking |
| Solid backing | Started at Google, under neutral OpenJS Foundation governance since 2025 |

## Decision

Use Lit.

## Consequences

- Smaller ecosystem and talent pool.
- Fewer ready-made components.
- Supply-chain risk is reduced, not removed.