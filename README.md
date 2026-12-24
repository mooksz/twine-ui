# Twine UI

A component library for Next.js sites, built mainly on [Base UI](https://base-ui.com)'s headless primitives. What Base UI doesn't have comes from elsewhere: the DatePicker's calendar is [React DayPicker](https://daypicker.dev), and components such as the Table are our own, built on native HTML. Like threads twisted into one cord, Twine UI stitches it all together into components that work: the markup, the logic, the accessibility and the copy wired up and tested, so a project starts from working components instead of loose parts. Styling is kept light, in a CSS module per component, so it's yours to make your own.

It isn't a package and never will be: your project always owns the code.

## It isn't a styling library

Twine UI is about how the components work, not how they look. The components come with just enough styling to show and test them, so give them your project's look before you use them. Restyling was kept easy on purpose. Each component's styles sit in its own CSS module, built on shared design tokens, so a new look means changing a few tokens or one stylesheet, not fighting a theme.

## Table of contents

- [Why I made it](#why-i-made-it)
- [What it's written for](#what-its-written-for)
- [What's in the repo](#whats-in-the-repo)
- [Ways to use it](#ways-to-use-it)
    - [What to copy](#what-to-copy)
    - [Built with Next.js in mind, not tied to it](#built-with-nextjs-in-mind-not-tied-to-it)
- [Getting started](#getting-started)
    - [Prerequisites](#prerequisites)
    - [Why pnpm](#why-pnpm)
    - [Setup](#setup)
- [Scripts](#scripts)
- [Repo layout](#repo-layout)
- [Development workflow](#development-workflow)
    - [CI](#ci)
- [Troubleshooting](#troubleshooting)

## Why I made it

I built Twine UI for my own projects, so I don't have to rebuild the same components and logic on top of Base UI, React DayPicker and native HTML every time. Instead, I start from a versatile, ready-to-go set of components with the most common markup, patterns and logic, and the setup around them I'd otherwise copy from my last project. It's public so anyone can use it, for free, under the [MIT licence](LICENSE).

## What it's written for

Every choice in this repo puts these first:

- **Maintainability.** Every component is a small wrapper with its styles in a CSS module next to it (`Button.module.scss` beside `Button.tsx`), plus its specs and stories. Tests run at 100% coverage, and ESLint, stylelint and Knip enforce the conventions, so the code stays easy to change long after it's copied in.
- **Clear code.** One [style guide](STYLE_GUIDE.md) for naming, structure, styling and typing, applied everywhere. Descriptive names, no nested `else`, props spread last. Architecture decisions are written down in [`docs/adr/`](docs/adr/), so the _why_ doesn't get lost.
- **Consistency.** Small, reusable components that share styles and tokens where it makes sense, so the same thing looks and behaves the same everywhere. The copy works the same way: a message lives in one place, so changing it changes it everywhere it's used.
- **Accessibility.** Base UI's primitives are accessible, but many come as several parts that have to be put together right. Twine UI does that once: one component assembles the parts. React DayPicker brings an accessible calendar, and our own components, such as the Table, add the accessibility native HTML doesn't have by itself. Either way, a page gets the accessibility without wiring it up each time. Storybook's [Accessibility](docs/storybook/Accessibility.mdx) page lists what's covered and what's still up to the page.

## What's in the repo

More than components: everything they're built with comes along, and any part can be taken on its own.

| What                          | Where                                       | For                                                                                                                                                  |
| ----------------------------- | ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Components**                | `components/`                               | Atoms and Molecules, each with its CSS module, specs and stories                                                                                     |
| **Hooks**                     | `hooks/`                                    | Hooks the components need, and general ones worth reusing                                                                                            |
| **Utils**                     | `utils/`                                    | Small, typed helpers and formatters                                                                                                                  |
| **Dictionary**                | `dictionary/`                               | All copy in one place: change a message once and it changes everywhere                                                                               |
| **Styles**                    | `styles/`                                   | Cascade layers, a reset, design tokens, fonts and utilities                                                                                          |
| **Layout**                    | `app/`, `features/layout/`, `providers/`    | The wiring the mobile navigation needs: the state it shares with Main and the Footer, and a Header, Footer and navigation as placeholders to fill in |
| **Storybook**                 | `.storybook/`, `docs/storybook/`            | Every component's docs page, the design tokens, and guides on how the library fits together                                                          |
| **Tooling**                   | The root config files                       | Vitest or Jest + React Testing Library, ESLint, stylelint, Prettier and Knip, run on every commit                                                    |
| **CI**                        | `.github/workflows/`                        | The GitHub Actions pipeline this repo runs on every PR, a base for any TypeScript project (see [CI](#ci))                                            |
| **Conventions and decisions** | `STYLE_GUIDE.md`, `CONTEXT.md`, `docs/adr/` | The code conventions, the glossary and the architecture decisions                                                                                    |

**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Sass CSS Modules · [Base UI](https://base-ui.com) · [React DayPicker](https://daypicker.dev) · [Lucide](https://lucide.dev) icons · Vitest or Jest + React Testing Library · Storybook.

## Ways to use it

There's no sync between Twine UI and a project, and no version record. Once the code is in, it's yours: change it to fit. Components added to Twine UI later only reach your project if you copy them in.

1. **Copy** the components into an existing project that needs accessible components, or only the parts you want: a hook, a util, the dictionary, the CI workflow or the lint setup.
2. **Fork** this repository and grow a new project from just the library. It runs as a site: see [Getting started](#getting-started).

<!-- Until the project starter skill is published: 2. **Pull them in** when a new project is scaffolded, with [the project starter](TODO-link-to-skill), which offers the component library as an option. That's where new projects start; Twine UI is the library. -->

### What to copy

Take the components you want from `components/atoms/` and `components/molecules/`, each a directory with its component, CSS module, specs and stories (the stories also need `.storybook/`). Then the shared files they need, if your project doesn't have them yet.

Each component's docs page in Storybook (`pnpm storybook`) ends with a **Needs** list: the other components, hooks, utils, types, consts, dictionary files, Sass partials and providers it uses, directly or through another component. In `dictionary/messages.ts`, keep only the namespaces you copied. On top of that list, every component needs the base in `styles/` (`layers.css`, `reset.css`, `variables.css`, `theme.css`, `utilities.css` and `fonts.ts`), and its spec needs `utils/run-axe.ts` and the test setup files. The list covers the component itself: its spec and stories can use a few more components, like a Button to submit a form with.

This is what the shared folders hold, if you'd rather copy them whole:

| Copy                                       | Why                                                                                                                                                 |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `styles/`                                  | Cascade layers, reset, primitive and semantic tokens, fonts, utilities, and the shared Sass partials                                                |
| `dictionary/` and `features/*/dictionary/` | The `dictionary()` function, `messages.ts` and every namespace the components read their copy from                                                  |
| `hooks/`, `utils/`, `types/`               | Helpers and types the components import                                                                                                             |
| `consts/`                                  | The site name, locale, contact details and social accounts                                                                                          |
| `providers/`                               | The `LayoutProvider`, which the navigation, Main and the Footer read, and the `CSPProvider`, whose nonce `Style` reads                              |
| `features/layout/`                         | The main navigation's dictionary namespace always (`messages.ts` imports it); the Header, Footer and MainNavigation if you want the site layout too |

The components import each other and these files through the `@/` alias (`tsconfig.json`'s `paths`), and their stylesheets sit in the cascade layers declared in `styles/layers.css`, which the root layout imports first. Links read `NEXT_PUBLIC_SITE_URL` to tell internal links from external ones, so add it to your environment (see `.env.example`). The copy is English: translate the dictionary namespaces into your site's language, and set the locale in `consts/locales.ts`.

#### Vitest or Jest

The specs come for both Vitest and Jest. After you fork Twine UI, or before you copy from it, run the setup script once (see [Choose a test runner](#choose-a-test-runner)): it keeps the runner your project uses and removes the other, so what you copy is a plain Vitest or Jest setup.

### Built with Next.js in mind, not tied to it

Twine UI is built for Next.js, but made so you can swap the framework or take only the parts you need. The components use Next.js where it helps: its `Link` for links, `next/image` for images, `next/font` for fonts, and its navigation hooks (`usePathname`, `useSearchParams`). Each of these sits in a few components, so moving to another framework is a small change: swap them for React Router's or your framework's equivalents. Storybook runs through `@storybook/nextjs`; swap it for your framework's Storybook integration.

Most of the rest doesn't depend on Next.js at all: the hooks, the utils, the dictionary, the styles and the lint setup work in any React project.

## Getting started

### Prerequisites

- **Node.js** matching `package.json` `engines`: `^22.22.2 || ^24.15.0 || >=26.0.0`. Engine checks are strict (`engineStrict` in `pnpm-workspace.yaml`), so a wrong Node version makes `pnpm install` fail.
- **pnpm**, version pinned by `packageManager` in `package.json`. On Node 22/24, `corepack enable` sets it up. Corepack isn't bundled with Node 26, so there install pnpm yourself (e.g. `npm install -g pnpm`); pnpm then switches to the pinned version on its own.

### Why pnpm

The repo only installs with pnpm: a `preinstall` script (`scripts/only-pnpm.mjs`) stops npm or yarn. That's because `pnpm-workspace.yaml` covers part of the supply-chain risk. It skips package versions published less than 3 days ago, only lets packages on an allowlist run install scripts, and fails the install on a wrong Node version.

To use another package manager, delete the `preinstall` script and `scripts/only-pnpm.mjs`. I recommend setting up your package manager's equivalent of these settings, so you keep the same protection.

### Setup

```bash
cp .env.example .env.local   # local env vars for `pnpm dev`
pnpm install                 # also installs the git hooks (husky, via the `prepare` script)
pnpm storybook               # the component library
pnpm dev                     # the example site, http://localhost:3000
```

`.env.example` is the committed template; Next reads your git-ignored `.env.local` copy. Links read `NEXT_PUBLIC_SITE_URL` from it to tell internal links from external ones.

### Choose a test runner

Every spec comes for Vitest (`Button.spec.tsx`) and for Jest (`Button.jest.spec.tsx`, generated from the Vitest one). A project only needs one, so after you fork Twine UI, or in a clone of it before you copy from it, run this once:

```bash
pnpm setup:testing
```

It asks which runner to keep, Vitest or Jest, and whether specs end in `.spec` or `.test`. Then it removes the other runner (its specs, config, setup files, dependencies, scripts, CI check and docs), renames the specs to match, and deletes itself. Commit first, so you can see what it changed. To skip the questions: `pnpm setup:testing --runner jest --suffix test`.

## Scripts

| Script                 | What it does                                               |
| ---------------------- | ---------------------------------------------------------- |
| `pnpm storybook`       | Storybook, where the library is worked on                  |
| `pnpm build-storybook` | Static Storybook build in `storybook-static/`              |
| `pnpm dev`             | Local dev server (Turbopack) for the example site          |
| `pnpm build`           | `next build`                                               |
| `pnpm test`            | Vitest or Jest, one run (`pnpm test:watch` keeps watching) |
| `pnpm test:coverage`   | The tests with coverage; fails below 100%                  |
| `pnpm typecheck`       | `next typegen` + `tsc --noEmit`                            |
| `pnpm lint`            | ESLint + stylelint (`pnpm lint:fix` fixes what it can)     |
| `pnpm knip`            | Unused files, exports, types and dependencies              |
| `pnpm needs:sync`      | Updates the Needs lists after a component's imports change |
| `pnpm format`          | Prettier over the whole repo                               |

`typecheck` runs `next typegen` first because route types like `LayoutProps` don't exist until it has run. Bare `tsc` fails on a fresh clone.

## Repo layout

```
app/                    A minimal site: the root layout (Header, Main, Footer) and one example page
components/
  atoms/                Atoms, each in its own directory with its CSS module, specs and stories
  molecules/            Molecules, same setup
features/layout/        The site layout: Header, Footer and MainNavigation, as placeholders to fill in
providers/              LayoutProvider: state the layout shares, like whether the mobile navigation is open; CSPProvider: the page's CSP nonce
dictionary/             The dictionary() function and the shared copy, one namespace per file
consts/                 Site name, locale, contact details, social accounts
hooks/, utils/, types/  Shared helpers and types
styles/                 Global CSS: layers, reset, primitive tokens, semantic theme tokens, utilities; fonts (next/font); Sass partials
docs/
  adr/                  Architecture decision records
  storybook/            Storybook docs pages (MDX)
.storybook/             Storybook config and story-only components
.github/workflows/       The CI pipeline (GitHub Actions)
```

## Development workflow

How you work in your own project is your call. This is how Twine UI itself is worked on, a setup you can keep, change or drop.

Work on a feature branch off `main` and open a PR into `main`; it's merged once it's approved. A pre-commit hook (husky + lint-staged) lints and formats the staged files. Before a PR, run `pnpm typecheck`, `pnpm test:coverage`, `pnpm lint` and `pnpm knip`. See `STYLE_GUIDE.md` → [Git Branch Naming & Commit Rules](STYLE_GUIDE.md#-git-branch-naming--commit-rules).

### CI

The workflow in `.github/workflows/` runs the checks above, and the build, on every PR, each as its own status check so a PR shows which one failed. Actions are pinned to commit SHAs, so a moved or compromised tag can't change what runs, and the token is read-only.

It's what this repo runs, and it works as a base for any TypeScript project: it only runs the `package.json` scripts, so a project with the same scripts can use it as is. To use it in your own project:

- **Site URL:** the build reads `NEXT_PUBLIC_SITE_URL` from the repository variable of that name (Settings → Secrets and variables → Actions → Variables), and falls back to `http://localhost:3000`.
- **Required checks:** to block merging a PR whose checks fail, make them required in a branch protection rule or ruleset for `main`.

## Troubleshooting

- **`tsc` complains about missing route types** (e.g. `LayoutProps`): run `pnpm typecheck`, not bare `tsc`. It runs `next typegen` first.
- **`NEXT_PUBLIC_SITE_URL is not set`:** copy `.env.example` to `.env.local`.
- **`pnpm install` fails on engines:** your Node version doesn't match `engines`, see [Prerequisites](#prerequisites).
- **`pnpm install` can't resolve a brand-new package version:** on purpose. `minimumReleaseAge` in `pnpm-workspace.yaml` blocks versions published less than 3 days ago (supply-chain safety). Wait, or pin an older version.
- **A dependency's install script doesn't run:** install scripts only run for packages allowed in `allowBuilds` in `pnpm-workspace.yaml`.
