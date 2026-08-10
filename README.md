# Design Patterns from Pain

A bilingual, story-driven, interactive textbook intended to cover all 23 Gang of Four (GoF) Design Patterns.

Instead of starting with pattern definitions, each chapter begins with initially reasonable code that becomes painful as requirements grow. The learning sequence follows:

**Pain → Prediction → Reasoning → Pattern → Refactor → Trade-off → Boundary → Recall**

The project is currently in its **Foundation** stage. The technical architecture exists, while content contracts and validation are being built next. The final 23-pattern textbook content and interactive learning experience are not complete.

## Supported locales

- `zh-TW`
- `en`

Both locales are intended to be first-class editions.

## Current stack

- Next.js App Router
- React
- strict TypeScript
- MDX
- next-intl
- Tailwind CSS
- pnpm
- static export

## Development

```bash
pnpm install
pnpm dev
```

Current validation commands:

```bash
pnpm lint
pnpm typecheck
pnpm build
```

Production static output is generated in `out/`.

## Routes

```text
/
/zh-TW
/en
/zh-TW/patterns/[slug]
/en/patterns/[slug]
```

The current pattern route contains only an MDX smoke fixture. Formal Design Pattern chapters are not implemented yet.

## Development workflow

Each GitHub Issue serves as the implementation contract for Claude Code. Changes stay within the active issue's requirements and scope.

## Documentation

- [`CLAUDE.md`](./CLAUDE.md)
- [`docs/architecture.md`](./docs/architecture.md)
