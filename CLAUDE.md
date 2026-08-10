# Design Patterns from Pain

## Product

Bilingual, static-first textbook that teaches design patterns by starting with concrete design pain, then showing why a pattern becomes useful. Initial locales: `zh-TW` and `en`.

## Working agreement

- Follow the active GitHub Issue as the implementation contract. Do not pull later roadmap work into the current issue.
- Do not invent chapter structure, story facts, or bilingual content contracts before their foundation documents exist.
- Use `pnpm` only. Commit `pnpm-lock.yaml` with dependency changes.
- Use Next.js App Router and strict TypeScript.
- Default to Server Components. Add `"use client"` only for isolated browser API or interaction needs.
- Keep content loading server-side. Server Components must not access `window`, `localStorage`, or other browser-only APIs.
- Preserve `output: "export"`. Routes must be enumerable at build time and hostable from `out/` by a generic static HTTP server.
- Do not add middleware/Proxy, runtime redirects or rewrites, request-time cookies or headers, Server Actions, runtime API routes, or secrets required by the build.
- MVP has no backend API, database, authentication, CMS, cloud progress sync, or runtime external chapter-content fetch.

## Commands

```bash
pnpm dev
pnpm lint
pnpm typecheck
pnpm build
```

Production output: `out/`.
