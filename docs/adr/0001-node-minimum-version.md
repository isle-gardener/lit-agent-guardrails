# ADR 0001: Minimum Node.js version is 22.18

- Status: Accepted
- Date: 2026-12-30

## Context

| Node.js | Reason |
|---|---|
| 22.17 and earlier | Cannot run `.ts` files directly |
| 22.18~22.x | Tests pass, but long-term support ends in April 2027 |
| 24+ | Tests pass, long-term support until April 2028 |

## Decision

Declare `^22.18.0 || >=24`, to stay compatible with older environments. The dev container stays on Node.js 26.

## Benefits

- Start without upgrading Node.js first, if you are on 22.18 or later.
- The minimum version is tested on every pull request, not just declared.

## Consequences

- CI also tests 22.18.0.
- Node.js 23 is not supported (ESLint 10 excludes it).
- Revisit by April 2027, when Node.js 22 support ends.