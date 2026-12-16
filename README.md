# Twine UI

A component library and project starter for Next.js sites: Atoms and Molecules built on [Base UI](https://base-ui.com)'s headless primitives, styled with Sass CSS Modules, each with its specs and stories. Like threads twisted into one cord, Twine UI combines Base UI's primitives and a site's styling into finished components.

It isn't a package and never will be: your project always owns the code.

## Why I made it

I, [mooksz](https://github.com/mooksz), built Twine UI for my own projects, so I don't have to rebuild the same components and logic on top of Base UI every time. Instead, I start from a versatile, ready-to-go set of components with the most common markup, patterns and logic, and the setup around them I'd otherwise copy from my last project. It's public so anyone can use it, for free.

## What it's written for

Every choice in this repo puts these three first:

- **Maintainability.** Every component is a small wrapper with its styles in a CSS module next to it (`Button.module.scss` beside `Button.tsx`), plus its specs and stories. Tests run at 100% coverage, and ESLint, stylelint and Knip enforce the conventions, so the code stays easy to change long after it's copied in.
- **Clear code.** One [style guide](STYLE_GUIDE.md) for naming, structure, styling and typing, applied everywhere. Descriptive names, no nested `else`, props spread last. Architecture decisions are written down in [`docs/adr/`](docs/adr/), so the _why_ doesn't get lost.
- **Accessibility.** Base UI handles focus, keyboard and ARIA behaviour; the components add linked labels and errors, visible focus, reduced motion and WCAG AA status colours on top. `eslint-plugin-jsx-a11y` checks the markup. Storybook's [Accessibility](docs/storybook/Accessibility.mdx) page lists what the components guarantee and what the page using them still owes.

## What's in the repo

More than components: it's the setup I start a project from.

| What                          | Where                                        | For                                                                                                                                                                               |
| ----------------------------- | -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Components**                | `components/atoms/`, `components/molecules/` | Buttons, form fields, dialogs, drawers, toasts, a date picker, navigation and more, each with its CSS module, specs and stories                                                   |
| **Hooks**                     | `hooks/`                                     | Ones I use in most projects: `useToast`, `useScrollLock`, `useHideOnScroll`, `useLocale`, `useContextOrDie`, `useStopOwnPress`                                                    |
| **Utils**                     | `utils/`                                     | Typed helpers: `renderElement` (a `render` prop to swap a component's element), `parseUrl`, `isCurrentPage`, `splitAriaProps`, and `Intl` formatters for lists, numbers and dates |
| **Dictionary**                | `dictionary/`, `features/*/dictionary/`      | All copy in one place, one namespace per file. `dictionary('errors.tooShort', { minLength })` is fully typed: keys and `{placeholders}` are checked                               |
| **Styles**                    | `styles/`                                    | Cascade layers, a reset, primitive and semantic tokens, fonts, utilities and shared Sass partials                                                                                 |
| **Layout**                    | `features/layout/`, `providers/`, `app/`     | A minimal site: a Header, Footer and MainNavigation as placeholders to fill in, and the `LayoutProvider` they share state through                                                 |
| **Storybook**                 | `.storybook/`, `docs/storybook/`             | Every component's docs page, the design tokens, and pages on accessibility, forms and writing stories                                                                             |
| **Tests**                     | `*.spec.ts(x)`                               | Vitest + React Testing Library, at 100% coverage                                                                                                                                  |
| **Linting and formatting**    | `eslint.config.mjs`, `stylelint.config.mjs`  | ESLint (with `jsx-a11y` and rules for the style guide), stylelint, Prettier and Knip, run on every commit by husky + lint-staged                                                  |
| **CI**                        | `.github/workflows/ci.yml`                   | An example GitHub Actions pipeline: typecheck, tests, lint, Knip and build on every PR, each its own status check (see [CI](#ci))                                                 |
| **Conventions and decisions** | `STYLE_GUIDE.md`, `CONTEXT.md`, `docs/adr/`  | The code conventions, the glossary of the component tiers, and the architecture decisions with why they were made                                                                 |

**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Sass CSS Modules · [Base UI](https://base-ui.com) · [Lucide](https://lucide.dev) icons · Vitest + React Testing Library · Storybook.

## Three ways to use it

There's no sync between Twine UI and a project, and no version record. Once the code is in, it's yours: change it to fit. Components added to Twine UI later only reach your project if you copy them in.

1. **Copy** the components into an existing project that needs better components, or only the parts you want: a hook, a util, the dictionary, the CI workflow or the lint setup.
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

### Built with Next.js in mind, not tied to it

Twine UI is built for Next.js, but made so you can swap the framework or take only the parts you need. The components use Next.js where it helps: its `Link` for links, `next/image` for images, `next/font` for fonts, and its navigation hooks (`usePathname`, `useSearchParams`). Each of these sits in a few components, so moving to another framework is a small change: swap them for React Router's or your framework's equivalents. Storybook runs through `@storybook/nextjs`; swap it for your framework's Storybook integration.

Most of the rest doesn't depend on Next.js at all: the hooks, the utils, the dictionary, the styles and the lint setup work in any React project.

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
.github/workflows/       An example CI pipeline (GitHub Actions)
```

## Development workflow

How you work in your own project is your call. This is how Twine UI itself is worked on, a setup you can keep, change or drop.

Work on a feature branch off `main` and open a PR into `main`; it's merged once it's approved. A pre-commit hook (husky + lint-staged) lints and formats the staged files. Before a PR, run `pnpm typecheck`, `pnpm test:coverage`, `pnpm lint` and `pnpm knip`. See `STYLE_GUIDE.md` → [Git Branch Naming & Commit Rules](STYLE_GUIDE.md#-git-branch-naming--commit-rules).

### CI

`.github/workflows/ci.yml` runs the same checks on every PR: `typecheck`, `test:coverage`, `lint`, `knip` and `build`, each as its own status check so a PR shows which one failed. Actions are pinned to commit SHAs, so a moved or compromised tag can't change what runs, and the token is read-only.

It's an example to copy and adapt, as GitHub Actions or as the list of checks for another CI:

- **Site URL:** the build reads `NEXT_PUBLIC_SITE_URL` from the repository variable of that name (Settings → Secrets and variables → Actions → Variables), and falls back to `http://localhost:3000`.
- **Required checks:** to block merging a PR whose checks fail, make them required in a branch protection rule or ruleset for `main`.
- **Deploying:** there's no deploy workflow, since that depends on your host. Call `ci.yml` from it (`uses: ./.github/workflows/ci.yml`, which `workflow_call` allows) so a deploy runs the same checks as a PR before it ships.

## Troubleshooting

- **`tsc` complains about missing route types** (e.g. `LayoutProps`): run `pnpm typecheck`, not bare `tsc`. It runs `next typegen` first.
- **`NEXT_PUBLIC_SITE_URL is not set`:** copy `.env.example` to `.env.local`.
- **`pnpm install` fails on engines:** your Node version doesn't match `engines`, see [Prerequisites](#prerequisites).
- **`pnpm install` can't resolve a brand-new package version:** on purpose. `minimumReleaseAge` in `pnpm-workspace.yaml` blocks versions published less than 3 days ago (supply-chain safety). Wait, or pin an older version.
- **A dependency's install script doesn't run:** install scripts only run for packages allowed in `allowBuilds` in `pnpm-workspace.yaml`.
