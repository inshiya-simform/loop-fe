# CLAUDE.md

Loop is a short-video "reels" web app (feed, friends, blends, profile, upload). It's a React 19 + TypeScript + Vite single-page app. The UI matches a fixed design, with separate mobile and desktop layouts.

## Commands

```bash
npm run dev          # Vite dev server
npm run build        # tsc -b && vite build
npm run typecheck    # tsc -b
npm run lint         # eslint .   (lint:fix to autofix)
npm run format       # prettier --write .   (format:check to verify)
```

There is no test runner. Before finishing a change, run `npm run typecheck && npm run lint`. A Husky pre-commit hook runs lint-staged (eslint --fix + prettier).

## Stack

- **Routing:** `react-router` v8 (`createBrowserRouter`)
- **Server state:** TanStack Query v5. The client is in `src/lib/query-client.ts`; devtools load only in dev.
- **HTTP:** axios instance `http` in `src/lib/http.ts`. A response interceptor shows errors with `react-toastify`.
- **Validation:** zod v4, for env vars, forms and API responses
- **Styling:** Tailwind CSS v4 (CSS-first config in `src/index.css`, no `tailwind.config`), shadcn (`components.json`), `radix-ui`, `class-variance-authority`
- **Class merging:** `cn` from the `cn` package (also re-exported from `@/lib/utils`)
- **Video:** `hls.js`

## Project structure

```
src/
  main.tsx, App.tsx        entry; App = <Providers><RouterProvider/></Providers>
  index.css                Tailwind v4 theme tokens (brand colours, themed CSS vars)
  app/
    providers.tsx          Theme → QueryClient → Auth → Upload providers + toasts
    router.tsx             all routes; PublicOnly (auth pages) / AppShell (signed-in)
    theme.tsx              light/dark ThemeProvider (data-theme on <html>)
  config/
    env.ts                 zod-validated import.meta.env (VITE_API_URL)
    paths.ts               ALL route paths + builders (e.g. blendDetailPath)
  components/
    icons/                 one file per icon + index.ts barrel; svg.tsx, stroke.ts helpers
    layout/                app-shell (auth guard, MobileScreen), mobile-nav, web-sidebar
    ui/                    shared primitives: button, field, avatar, sheet, toast, logo…
  features/<name>/         feature modules: auth, blend, friends, profile, reels, upload
    api.ts or api/         data access + TanStack Query hooks (mocked when no API)
    components/            feature-specific components
    hooks/, *-context.tsx, *-store.ts
  hooks/                   generic hooks (use-media-query, use-online)
  lib/                     http, query-client, mock helpers (delay, initialsOf, formatCount), utils
  pages/                   one route component per file (*-page.tsx), default export
```

## Conventions

- **File names:** kebab-case (`upload-details-page.tsx`, `chevron-down-icon.tsx`). Pages are default exports. Everything else uses named exports.
- **Imports:** use the `@/` alias for `src`, and relative paths inside a feature (`../api/schema`). There is no import sorter, so order them by hand:
  1. external packages
  2. a blank line, then `@/…` imports in alphabetical order
  3. a blank line, then relative imports
- **Routes:** never hardcode a route string. Use `paths.*` from `@/config/paths` in `<Link to>`, `<Navigate>`, `navigate()` and active-route checks. To add a route, add it to `paths.ts` first, then to `router.tsx`. API endpoints like `http.get('/reels')` are not routes and stay as literals.
- **Icons:** add each new icon as its own file in `src/components/icons/` and export it from `index.ts`. Import icons from `@/components/icons`. Icons use `currentColor` and take a `size` prop. Build them with `Svg` from `./svg` and `stroke()` from `./stroke`.
- **Fast refresh lint:** `react-refresh/only-export-components` is on. Keep helper functions out of component files. Context hooks (`useUpload`, `useAuth`) disable it inline.
- **Responsive:** `useIsDesktop()` (≥1024px) picks between web and mobile versions, e.g. `WebFeed` / `MobileFeed`, `WebSidebar` / `MobileNav`. Pages usually branch on it instead of using CSS-only responsiveness.
- **Theming:** use the semantic Tailwind tokens (`bg-surface`, `text-fg`, `text-muted`, `border-border`, `bg-lime`, …) defined in `src/index.css`, not raw hex values. Dark mode is `data-theme="dark"`. `index.html` applies the saved theme before first paint.
- **External stores:** browser and global client state use `useSyncExternalStore` (see `reactions-store.ts`, `use-media-query.ts`). Define the subscribe and snapshot functions at module level, not inline.
- **Formatting:** Prettier with no semicolons, single quotes, trailing commas, width 100, and the Tailwind class-sorting plugin. TypeScript is strict about unused code (`noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, so write `import type` for type-only imports).

## Data and the mock backend

The app runs fully without a backend. When `VITE_API_URL` is empty (see `.env.example`):

- Reels come from `features/reels/api/mock.ts`.
- Auth is simulated and kept in local/session storage (`features/auth/auth-context.tsx`).
- Friends, blend and profile data are in-memory mocks behind TanStack Query hooks, with `delay()` for fake latency.

When `VITE_API_URL` is set, reels, auth and upload calls go through `http`, and reel responses are parsed with zod schemas (`features/reels/api/schema.ts`). Keep both paths working when you change data code.

## Routes

The auth pages (`/signup`, `/verify`, `/login`) are wrapped in `PublicOnly`. The signed-in pages are wrapped in `AppShell`, which redirects to `/login` when there's no session:

- `/`: the reels feed. `/reels` redirects to it.
- `/upload`, `/upload/details`, `/upload/posting`
- `/profile`, `/friends`
- `/blend` and `/blend/:id`

Every other URL shows `NotFoundPage`.
