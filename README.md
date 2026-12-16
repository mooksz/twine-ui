# Twine UI

A component library for Next.js sites: Atoms and Molecules built on [Base UI](https://base-ui.com)'s headless primitives, styled with Sass CSS Modules, each with its specs and stories. Like threads twisted into one cord, Twine UI combines Base UI's primitives and a site's styling into finished components.

It isn't a package and never will be: your project always owns the code.

| Read                               | For                                                                                   |
| ---------------------------------- | ------------------------------------------------------------------------------------- |
| [`STYLE_GUIDE.md`](STYLE_GUIDE.md) | Code conventions, the source of truth: structure, naming, styling, testing, git rules |
| [`CONTEXT.md`](CONTEXT.md)         | Glossary: the component tiers (Atom, Molecule, Organism)                              |
| [`docs/adr/`](docs/adr/)           | Architecture decisions and why they were made                                         |

**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Sass CSS Modules · [Base UI](https://base-ui.com) · [Lucide](https://lucide.dev) icons · Vitest + React Testing Library · Storybook.

## Three ways to use it

There's no sync between Twine UI and a project, and no version record. Once the code is in, it's yours: change it to fit. Components added to Twine UI later only reach your project if you copy them in.

1. **Copy** the components into an existing project that needs better components.
2. **Pull them in** when a new project is scaffolded, from a setup that offers the component library as an option.
3. **Fork** this repository and grow a new project from just the library. It runs as a site: see [Getting started](#getting-started).

### What to copy

Take the components you want from `components/atoms/` and `components/molecules/`, each a directory with its component, CSS module, specs and stories (the stories also need `.storybook/`). Then the shared files they need, if your project doesn't have them yet:

| Copy                                       | Why                                                                                                                                                 |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `styles/`                                  | Cascade layers, reset, primitive and semantic tokens, fonts, utilities, and the shared Sass partials                                                |
| `dictionary/` and `features/*/dictionary/` | The `dictionary()` function, `messages.ts` and every namespace the components read their copy from                                                  |
| `hooks/`, `utils/`, `types/`               | Helpers and types the components import                                                                                                             |
| `consts/`                                  | The site name, locale, contact details and social accounts                                                                                          |
| `providers/`                               | The `LayoutProvider`, which the navigation, Main and the Footer read                                                                                |
| `features/layout/`                         | The main navigation's dictionary namespace always (`messages.ts` imports it); the Header, Footer and MainNavigation if you want the site layout too |

The components import each other and these files through the `@/` alias (`tsconfig.json`'s `paths`), and their stylesheets sit in the cascade layers declared in `styles/layers.css`, which the root layout imports first. Links read `NEXT_PUBLIC_SITE_URL` to tell internal links from external ones, so add it to your environment (see `.env.example`). The copy is English: translate the dictionary namespaces into your site's language, and set the locale in `consts/locales.ts`.

### Next.js only

The components use Next.js where it helps: its `Link` for links, `next/image` for images, `next/font` for fonts, and its navigation hooks (`usePathname`, `useSearchParams`). Each of these sits in a few components, so moving to another framework is a small change: swap them for React Router's or your framework's equivalents. Storybook runs through `@storybook/nextjs`; swap it for your framework's Storybook integration.

## Getting started

### Prerequisites

- **Node.js** matching `package.json` `engines`: `^22.22.2 || ^24.15.0 || >=26.0.0`. Engine checks are strict (`engineStrict` in `pnpm-workspace.yaml`), so a wrong Node version makes `pnpm install` fail.
- **pnpm**, version pinned by `packageManager` in `package.json`. On Node 22/24, `corepack enable` sets it up. Corepack isn't bundled with Node 26, so there install pnpm yourself (e.g. `npm install -g pnpm`); pnpm then switches to the pinned version on its own.

### Setup

```bash
cp .env.example .env.local   # local env vars for `pnpm dev`
pnpm install                 # also installs the git hooks (husky, via the `prepare` script)
pnpm storybook               # the component library
pnpm dev                     # the example site, http://localhost:3000
```

`.env.example` is the committed template; Next reads your git-ignored `.env.local` copy. Links read `NEXT_PUBLIC_SITE_URL` from it to tell internal links from external ones.

## Scripts

| Script               | What it does                                           |
| -------------------- | ------------------------------------------------------ |
| `pnpm storybook`     | Storybook, where the library is worked on              |
| `pnpm dev`           | Local dev server (Turbopack) for the example site      |
| `pnpm build`         | `next build`                                           |
| `pnpm test`          | Vitest, one run (`pnpm test:watch` keeps watching)     |
| `pnpm test:coverage` | Vitest with coverage; fails below 100%                 |
| `pnpm typecheck`     | `next typegen` + `tsc --noEmit`                        |
| `pnpm lint`          | ESLint + stylelint (`pnpm lint:fix` fixes what it can) |
| `pnpm knip`          | Unused files, exports, types and dependencies          |
| `pnpm format`        | Prettier over the whole repo                           |

`typecheck` runs `next typegen` first because route types like `LayoutProps` don't exist until it has run. Bare `tsc` fails on a fresh clone.

## Repo layout

```
app/                    A minimal site: the root layout (Header, Main, Footer) and one example page
components/
  atoms/                Atoms, each in its own directory with its CSS module, specs and stories
  molecules/            Molecules, same setup
features/layout/        The site layout: Header, Footer and MainNavigation, as placeholders to fill in
providers/              LayoutProvider: state the layout shares, like whether the mobile navigation is open
dictionary/             The dictionary() function and the shared copy, one namespace per file
consts/                 Site name, locale, contact details, social accounts
hooks/, utils/, types/  Shared helpers and types
styles/                 Global CSS: layers, reset, primitive tokens, semantic theme tokens, utilities; fonts (next/font); Sass partials
docs/
  adr/                  Architecture decision records
  storybook/            Storybook docs pages (MDX)
.storybook/             Storybook config and story-only components
```

## Development workflow

Work on a feature branch off `main` and open a PR into `main`; it's merged once it's approved. A pre-commit hook (husky + lint-staged) lints and formats the staged files. Before a PR, run `pnpm typecheck`, `pnpm test:coverage`, `pnpm lint` and `pnpm knip`. See `STYLE_GUIDE.md` → [Git Branch Naming & Commit Rules](STYLE_GUIDE.md#-git-branch-naming--commit-rules).

## Troubleshooting

- **`tsc` complains about missing route types** (e.g. `LayoutProps`): run `pnpm typecheck`, not bare `tsc`. It runs `next typegen` first.
- **`NEXT_PUBLIC_SITE_URL is not set`:** copy `.env.example` to `.env.local`.
- **`pnpm install` fails on engines:** your Node version doesn't match `engines`, see [Prerequisites](#prerequisites).
- **`pnpm install` can't resolve a brand-new package version:** on purpose. `minimumReleaseAge` in `pnpm-workspace.yaml` blocks versions published less than 3 days ago (supply-chain safety). Wait, or pin an older version.
- **A dependency's install script doesn't run:** install scripts only run for packages allowed in `allowBuilds` in `pnpm-workspace.yaml`.
