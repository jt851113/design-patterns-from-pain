# Architecture

## Baseline

This repository is a static-exported Next.js App Router application. It supports exactly `zh-TW` and `en`, compiles local MDX at build time, and requires no persistent server, secrets, database, or external content service.

## Directory responsibilities

- `app/`: routes, root layouts, and global CSS. Route files are Server Components unless an isolated browser-side requirement appears later.
- `app/(entry)/`: static `/` language-entry page and its root document layout.
- `app/[locale]/`: localized root document layout, locale validation, static locale enumeration, localized landing page, and future pattern URL shape.
- `content/`: local MDX compiled by `@next/mdx`. Current file is only a build smoke fixture, not a chapter contract.
- `i18n/config.ts`: single typed source for supported locales, default locale, and locale validation.
- `i18n/routing.ts`: `next-intl` locale-aware navigation helpers.
- `i18n/request.ts`: build-time/server message loading for the route locale.
- `messages/`: localized UI strings. These stay separate from textbook MDX content.

## Locale routing flow

`/` is a static language-entry page with direct links to `/zh-TW` and `/en`. Multiple root layouts keep its document separate from localized documents. Locale routes use the required URL segment, and their root layout renders `<html lang={locale}>`. `generateStaticParams` enumerates both supported locales, and `dynamicParams = false` prevents unknown locale params from becoming generated pages. The locale layout also validates the segment and calls `notFound()` when unsupported.

`next-intl` runs without middleware/Proxy, runtime locale negotiation, cookies, or redirects. Navigation uses helpers from `i18n/routing.ts`; messages load from local JSON files through `i18n/request.ts`.

Static-host caveat: unknown paths return the static host's 404 response. Hosts should serve `out/404.html` for missing files; no request-time Next.js fallback exists.

## MDX compilation

`@next/mdx` wraps the Next.js configuration and includes `.mdx` in page extensions. `content/smoke.mdx` is imported by `/[locale]/patterns/[slug]`, so production build verifies MDX compilation. Static params currently enumerate only the `smoke` slug for each locale. This proves future URL shape without defining chapter schema, manifest, or bilingual parity rules.

## Server and Client boundaries

Layouts, pages, message loading, and MDX loading remain Server Components. Future content loaders must read local content at build time or on the server side. Future interactive learning widgets should be small Client Components embedded inside server-rendered content; they must not turn the app shell into a Client Component.

Server Components must not access `window`, `localStorage`, or other browser-only APIs.

## Static export assumptions

`next.config.mjs` sets `output: "export"` and `trailingSlash: true`; `pnpm build` writes directory-style routes with `index.html` files to `out/`. Every dynamic route must provide build-time params. Generic static HTTP servers can serve the artifact without extension-rewrite rules or `next start`.

Excluded runtime features: middleware/Proxy, redirects, rewrites, request-time cookies or headers, Server Actions, runtime API routes, backend services, database, authentication, CMS, cloud progress sync, and runtime external chapter fetches.

## Configuration choices

- Next.js App Router and React: route and rendering baseline.
- Strict TypeScript: catches invalid route and locale assumptions during `pnpm typecheck`.
- Tailwind CSS through `@tailwindcss/postcss`: minimal styling baseline with no UI library.
- `next-intl`: localized UI messages and locale-aware navigation without runtime negotiation.
- `@next/mdx`: local build-time MDX compilation.
- ESLint flat config with `eslint-config-next`: framework linting through `pnpm lint`.

No dependency is present without direct use in this baseline.

## Deferred decisions

Later foundation issues own chapter schema and manifests, translation parity validation, reader shell, sidebar, table of contents, locale-switching UI, interactive learning components, progress persistence, narrative documents, full validation pipeline, CI, hosting configuration, and deployment workflow.
