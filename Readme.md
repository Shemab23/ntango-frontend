<img
        src="./public/favicon.svg"
        alt=""
        width="32"
        height="32"
        class="h-30 w-30"
        aria-hidden="true"
      />

# ntango-frontend

The Ntango website - a fast, static-first Astro site with small React islands.

## Stack

Astro 7, React islands, Tailwind CSS v4, TypeScript (strict), Vitest + Testing
Library.

## Requirements

Node.js >= 22 and npm.

## Commands

| Command | Action |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at `http://localhost:4321` |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the build locally |
| `npm run typecheck` | `astro check` + `tsc --noEmit` |
| `npm test` | Vitest suite |

## Environment

Copy `.env.example` to `.env`:

| Variable | Purpose |
| --- | --- |
| `PUBLIC_BACKEND_URL` | API base URL for local development |
| `PUBLIC_BACKEND_URL_LIVE` | API base URL for production |
| `PUBLIC_ENV` | `develop` or `production` |

Everything prefixed with `PUBLIC_` is exposed to the browser. Never put a secret
behind it.

## Structure

```text
src/
  components/   Astro components and React islands (*.tsx)
  context/      SiteProvider - the global context, read with useSite()
  data/         typed content: types.ts, context.ts, one file per surface, routes.ts
  layouts/      BaseLayout (bare) and SiteLayout (navbar + footer)
  pages/        one file per route
  styles/       global.css - Tailwind entry and design tokens
  test/         Vitest tests, one file per feature
```

## Conventions

- Copy lives in `src/data`, never hard-coded inside components.
- Every data structure is typed in `src/data/types.ts`.
- A value used by three or more components joins the global context in
  `src/data/context.ts`. React islands read it with `useSite()` from
  `src/context/SiteProvider.tsx`; Astro components import it directly.
- Routes are registered in `src/data/routes.ts`, and tests check that every link
  points at a registered route.
- Use `SiteLayout` for normal pages and `BaseLayout` when a page must not render
  the navbar and footer.
- Prefer Astro for static markup; reach for a React island only when the
  interaction needs it, and hydrate with the narrowest client directive.
- Design tokens live in `src/styles/global.css`.

## Tests

Vitest with jsdom and Testing Library. One test file per feature, in `src/test`.
Run with `npm test`.

## Deploy

Cloudflare Pages: build command `npm run build`, output directory `dist`.
