# Code conventions

This guide provides guidelines to ensure a consistent and readable codebase. By following this guide, we aim for efficient collaboration, easy maintainability, and a uniform look and feel for the project.

## Table of contents

- [🌏 Language Guidelines](#-language-guidelines)
- [🧭 Project Conventions](#-project-conventions)
- [🧪 Testing](#-testing)
    - [If you chose Vitest](#if-you-chose-vitest)
    - [If you chose Jest](#if-you-chose-jest)
- [📖 Storybook](#-storybook)
- [🛠 Linting \& Formatting](#-linting--formatting)
- [📋 Forms](#-forms)
- [📦 Exporting](#-exporting)
    - [Exception](#exception)
- [🧠 Naming: Components, Functions \& Types](#-naming-components-functions--types)
- [🧩 Props \& Component Typing](#-props--component-typing)
- [🌿 Git Branch Naming \& Commit Rules](#-git-branch-naming--commit-rules)
    - [Branch Naming](#branch-naming)
    - [Commit Message Rules](#commit-message-rules)
- [🧱 Styling Foundation](#-styling-foundation)
- [🎨 CSS Class Naming \& Utility Function](#-css-class-naming--utility-function)
- [🎯 Avoid CSS Element Selectors](#-avoid-css-element-selectors)
- [🪆 CSS Selector Nesting Depth](#-css-selector-nesting-depth)
- [🥞 CSS Cascade Layers](#-css-cascade-layers)
- [🔗 Use `type` Instead of `interface` in TypeScript](#-use-type-instead-of-interface-in-typescript)
- [📦 Minimize Function Arguments](#-minimize-function-arguments)
- [🎛 Naming Event Callbacks vs Behavioral Functions and Side Effects](#-naming-event-callbacks-vs-behavioral-functions-and-side-effects)
    - [Event Callback Naming](#event-callback-naming)
    - [Differentiating Behavioral Functions and Side Effects](#differentiating-behavioral-functions-and-side-effects)
- [✏️ Descriptive Names for Variables and Functions](#️-descriptive-names-for-variables-and-functions)
- [🏹 Arrow Functions vs function Keyword](#-arrow-functions-vs-function-keyword)
- [📉 Avoid Using nested `if` and `else` or `else if`](#-avoid-using-nested-if-and-else-or-else-if)
- [🔐 Self-Closing Elements](#-self-closing-elements)
- [✅ Boolean Props](#-boolean-props)
- [💬 Multi-line Comments](#-multi-line-comments)

## 🌏 Language Guidelines

Code, comments and documentation are in **English**. **User-facing** text (UI labels, error messages) is in the site's language.

## 🧭 Project Conventions

- **Package manager**: `pnpm`. A `preinstall` check (`scripts/only-pnpm.mjs`) stops an install with npm or yarn.
- We use these casing conventions:
    - **Directories**: _kebab-case_
    - **Next.js framework files (e.g., page.tsx, error.tsx, loading.tsx)**: _kebab-case_
    - **Component files and their CSS modules**: _PascalCase_, matching the component's exported name (e.g., `MyComponent.tsx`, `MyComponent.module.scss`)
    - **All other TS/JS files (hooks, utils, types, consts)**: _kebab-case_
    - **Test files**: Match the casing of their associated file (`MyComponent.spec.tsx`, `my-service-fn-1.spec.ts`)
    - Enforced by ESLint (`check-file`) for directories and TS/JS files. A CSS module's name isn't checked: ESLint doesn't read `.scss` files.
- Every **component** lives in its **own directory** with its **own CSS module and tests**.
- **One component per file** (ESLint's `react/no-multi-comp`; specs and stories may keep the helper components they render with). A part only one component uses gets its own directory inside that component's, e.g. `my-atom/my-atom-part/`, and the types its parts share go in a `types/` file there.
- We **do not** use barrel files. ESLint (`check-file/filename-blocklist`) rejects an `index` file.
- Shared consts, components, hooks etc live in the root dir following the same conventions as the feature scoped directories. See below.
- **Shared types** (used by more than one component or feature) live in the root **`types/`** directory and are imported as `@/types/...`. Never give it an `@types/...` alias: that would collide with npm's `@types` packages.
- Group constants, types and utils into subdirectories once a directory gets crowded.
- **Shared components** (root `components/`) are organized by component-library tier — `atoms/`, `molecules/` (see `CONTEXT.md`'s Design System vocabulary for what qualifies as each). **Feature-scoped components** (`features/*/components`) stay flat — a feature component isn't part of the shared library, so the tier split doesn't apply to it.
- **Providers** (a component that holds shared state and the React context it fills) live in the root **`providers/`**, one directory per provider with its context next to it: `providers/my-provider/MyProvider.tsx` and `my-context.ts`. They're outside the component library's tiers, so an Atom may read a provider's context. Named in _PascalCase_, like components. A provider has no UI, so it gets a docs page instead of stories.
- **Build an Atom on [Base UI](https://base-ui.com)** (headless, unstyled primitives) when it has a primitive for it, styled with our CSS Modules: the Atom gets its accessibility from Base UI. When Base UI has no primitive for it, use a headless library if one fits (`DatePicker`'s calendar is [React DayPicker](https://daypicker.dev)); otherwise build it on native HTML (`Table` is a `<table>`), and the Atom adds the accessibility the HTML doesn't have by itself.
- Base UI's compound components (e.g. `Select.Root` / `Select.Trigger` / `Select.Value` / ...) are **wrapped and flattened** into a single Atom exporting one component with one `{ComponentName}Props` type (e.g. `<Select options={...} value={...} onValueChange={...} />`), rather than re-exporting the compound parts. Keeps every Atom a single importable component regardless of what it's built on underneath, and isolates a future swap of the underlying primitive library to the Atom's internals.
- **Icons** come from **[Lucide](https://lucide.dev)** (`lucide-react`), imported per icon (`import { ExternalLink } from 'lucide-react'`). They draw in `currentColor`, so a component colors an icon through `color`, never a literal `fill` or `stroke` color, and they're `aria-hidden` unless given an `aria-label`. No hand-drawn SVGs or second icon set: if Lucide lacks a shape, adapt the nearest icon. The one exception is a **brand logo** (a social network, a messaging app), which Lucide doesn't carry: it's an inline SVG of the brand's outline on Lucide's 24px grid, drawn in `currentColor` and `aria-hidden` like a Lucide icon.
- **Copy lives in a `dictionary/`**, not in components: the shared copy in the root `dictionary/`, a feature's in `features/*/dictionary/`. Each file is one namespace, a typed `as const` object of strings (`ERRORS` in `errors.ts`). Values go in `{placeholders}`, not functions: `'Use at least {minLength} characters.'`. A message is only the text to translate: what frames it in the UI (parentheses, a separator, a colon after a label) goes in the component, so `'optional'`, not `'(optional)'`. Every namespace is registered in `dictionary/messages.ts`, the only root file that imports from features. Read a message with the one `dictionary()` function, by its dot-notation key: `dictionary('errors.tooShort', { minLength: 10 })`. TypeScript rejects a key without a message and a missing or extra placeholder value. It works anywhere: Server and Client Components and specs.
- **Copy used once is written where it's used**, not in a const that's mapped into elements: a story with five paragraphs has five `<Text>`s. A const of plain text used once gives no context and nothing to extend, so it's only an abstraction. A const earns its place when it's reused, or when its name says what's looped over and makes the list easy to extend, like a story's `LEVELS = [1, 2, 3, 4, 5, 6]`.
- **Typed routes** (`typedRoutes` in `next.config.ts`): internal links (`<Link href>`, `router.push()`, `redirect()`) take a literal path that exists in `app/`, so `pnpm typecheck` catches a typo or a deleted page. Build a dynamic href with a template literal that matches a route (`` `/products/${slug}` ``), and type a href passed around as a prop or variable as `Route` from `next` rather than `string`. External URLs need no changes.
- **Environment variables**: every non-secret value gets a line in `.env.example`; locally, copy it to `.env.local`. `NEXT_PUBLIC_*` values are read at build time. Secrets are never committed.

The project has a feature-based structure, aligned with the Next.js App Router:

```bash
my-project/
└── app/
    ├── layout.tsx
    ├── layout.spec.tsx
    ├── page.tsx
    └── page.spec.tsx
└── components/
    ├── atoms/
    │   └── my-atom/
    │       ├── MyAtom.tsx
    │       ├── MyAtom.spec.tsx
    │       ├── MyAtom.stories.tsx
    │       └── MyAtom.module.scss
    └── molecules/
        └── my-molecule/
            ├── MyMolecule.tsx
            ├── MyMolecule.spec.tsx
            ├── MyMolecule.stories.tsx
            └── MyMolecule.module.scss
└── consts/
    └── my-relevantly-grouped-consts.ts
└── dictionary/
    ├── dictionary.ts
    ├── dictionary.spec.ts
    ├── messages.ts
    └── errors.ts
└── features/
    └── my-feature/
        └── components/
            └── my-organism/
                ├── MyOrganism.tsx
                ├── MyOrganism.spec.tsx
                ├── MyOrganism.stories.tsx
                └── MyOrganism.module.scss
        └── dictionary/
            └── my-feature.ts
└── hooks/
    └── use-my-hook/
        ├── use-my-hook.ts
        └── use-my-hook.spec.ts
└── providers/
    └── my-provider/
        ├── MyProvider.tsx
        ├── MyProvider.spec.tsx
        └── my-context.ts
└── styles/
└── types/
    └── my-shared-types.ts
└── utils/
    ├── my-util.ts
    └── my-util.spec.ts
```

## 🧪 Testing

- **Vitest** or **Jest** is the test runner, whichever your project kept (see the README), with **React Testing Library** for component tests. Where the two differ, see [If you chose Vitest](#if-you-chose-vitest) and [If you chose Jest](#if-you-chose-jest).
- **Interact through `userEvent`, never `fireEvent`.** `@testing-library/user-event` acts like a person: a click focuses, presses and releases; typing fires every key and input event. `fireEvent` dispatches one synthetic event, so it skips what a real interaction triggers and can pass where a user would fail. Create the user with `const user = userEvent.setup()` at the start of the test and `await` every interaction. ESLint rejects a `fireEvent` import in spec files.
- **Coverage stays at 100%** (statements, branches, functions, lines): `pnpm test:coverage` fails below it. Cover a gap with a spec at the public interface, remove code that can't be reached, or, for a file that isn't meant to be tested (config, story-only data), add it to the runner's coverage excludes.
- Tests are colocated with the file they cover (`MyComponent.spec.tsx` next to `MyComponent.tsx`), per the casing rules above.
- **Query into a variable, never inline.** Store every queried element in a `const` named after what it is, and pass that const to `expect`, `toBe` and `user.*`. Don't put a `screen.getBy…`/`findBy…` inside an assertion or interaction, not even once (ESLint flags it in spec files):

```tsx
// ❌ Avoid
expect(screen.getByLabelText('Email')).toBeDisabled();
expect(screen.getByLabelText('Email')).toHaveAttribute('data-disabled');

// ✅ Allowed
const emailInput = screen.getByLabelText('Email');

expect(emailInput).toBeDisabled();
expect(emailInput).toHaveAttribute('data-disabled');
```

### If you chose Vitest

- Config and setup: `vitest.config.ts` and `vitest.setup.ts`. The setup cleans up the rendered components after each test and mocks `next/font`, which Vitest can't run.
- A spec imports its test functions from `vitest` (`import { describe, expect, it, vi } from 'vitest'`).
- A file that isn't meant to be tested goes in `coverage.exclude` in `vitest.config.ts`.

### If you chose Jest

- Config and setup: `jest.config.ts` (built with `next/jest`, which compiles with Next's SWC, maps CSS Modules and mocks `next/font`), `jest.setup.ts` (jest-dom's matchers) and `jest.environment.ts`.
- `jest.environment.ts` runs Jest on the project's own jsdom: `jest-environment-jsdom` still bundles jsdom 26, which has no `PointerEvent` (Base UI 1.7+ clicks a Checkbox's or Radio's input with one) and adds stray spaces to accessible names. Delete it and set `testEnvironment: 'jsdom'` once `jest-environment-jsdom` ships a jsdom with both fixed.
- A spec uses Jest's globals (`describe`, `it`, `expect`, `jest`), typed by `@types/jest`, without importing them.
- A file that isn't meant to be tested goes in `collectCoverageFrom` in `jest.config.ts`, as a `!` pattern.

## 📖 Storybook

- **Atoms and Molecules** get stories — they're the shared, reusable design-system pieces Storybook exists to document. Feature-scoped components are one-off, not in scope.
    - **Exception: an Organism every page renders** (a site header or footer) gets stories too, titled `Organisms/<Name>`, so its layout at each viewport is checked like an Atom's.
    - **Exception: an Atom or Molecule with nothing to see** (a `<main>` landmark) gets a docs page instead, titled `<Tier>/<Name>`: a story would show only its children.
- **Global styles** get a story too, titled `Foundations/<Name>`, next to their stylesheet in `styles/`.
- Stories are colocated, same as every other file type for a component: `MyAtom.stories.tsx` next to `MyAtom.tsx`, `MyAtom.spec.tsx`, `MyAtom.module.scss`.
- **A story's title is `<tier>/<Name>`** (`Atoms/Button`), so every component is one click away in the sidebar. No groups and no subfolders: a component made of parts sits alongside the rest (`Atoms/Row`, not `Atoms/Grid/Row`).
- **Docs pages** (how the library fits together, the design tokens) are MDX files in `docs/storybook/`, titled `Docs/<Name>`, `Foundations/<Name>` for a page about design tokens, `Providers/<Name>` for a provider, or `<Tier>/<Name>` for a component with nothing to see. Each gets its place in `storySort` in `.storybook/preview.tsx`: Docs first, so Storybook opens on `Docs/Introduction`, then Foundations, then the tiers. They're project-agnostic: English, no project copy.
- Framework integration: **`@storybook/nextjs`**, so stories correctly handle `next/image`, `next/link`, and App Router conventions.
- **Every component gets a docs page** (`autodocs`, tagged in `.storybook/preview.tsx`): its props table and every story. The first story, **`Default`**, takes its props from `args`: it's the docs page's live example, the one the controls drive. Tag it `'!dev'` so it only shows on the docs page, not as its own sidebar entry (ESLint: `no-restricted-syntax`). An arg that holds a React element (`children`, a `control`) gets `argTypes: { children: { control: false } }`: Storybook can only offer it as a raw object to edit. The other stories are fixed examples.
- **Show every state, side by side** (default, hover, focus, disabled; for controls also filled and invalid). Don't copy a state's CSS into a story: force it with **`storybook-addon-pseudo-states`**.
- **Story-only code lives in `.storybook/`**, laid out like the root: `components/`, `decorators/`, `consts/` and `types/`, with CSS Modules like any component. It never imports from the component library (`components/`), so it works in any project. Stories don't use inline styles.
    - Lay a story out with the components and decorators in `.storybook/`, each described in its doc comment, rather than one-off markup.
    - A story that renders a `Form` lays its fields out with `FormFieldRow` and a `FormFieldColumn` per field (a `CheckboxGroup`, `RadioGroup` and `Checkbox` included; anything else in a `Row` and `Column`), so a field is as wide as in a real form at every breakpoint.
- **Explain a story to its reader on the story itself**, with a `StoryExplanation` above it (it shows on the docs page too), not in a comment. Comments stay for notes to developers. A story that changes with the viewport says how to test it there: it names the toolbar's viewport menu by the sizes it lists (Phone … Desktop) and says what each size should show.

## 🛠 Linting & Formatting

- **ESLint** (based on `eslint-config-next`, extended with rules that enforce this guide where mechanically possible — e.g. `@typescript-eslint/consistent-type-definitions` for the `type`-over-`interface` rule) and **Prettier** for formatting.
- **stylelint** (`stylelint-scss`) for Sass-specific rules, notably the per-tier `max-nesting-depth` budget (see CSS Selector Nesting Depth).
- **Knip** (`knip.config.ts`) for unused files, exports, types and dependencies. Delete what it reports, don't ignore it: an ignore is only for something used outside the import graph, with a comment saying why. It checks the whole project, so it runs with `pnpm knip`, not in the pre-commit hook.
- Enforced via a pre-commit hook (husky + lint-staged) — never rely on code review to catch something a linter could.
- Rules that aren't mechanically checkable (e.g. descriptive naming) stay code-review-enforced.

## 📋 Forms

- **A field only shows the app's own messages**: FormField's `error` (e.g. `errors.email?.message`), `<Form errors>` for its control's `name`, or a control's own error for a check only it can make (a DatePicker's chosen date on a disabled day). A failed native check shows no message, so keep `required`, `type="email"`, `minLength` etc. only where the schema checks the same thing (see [ADR 0001](docs/adr/0001-field-messages-are-controlled.md)).
- **Fields are required by default, optional ones say so.** Give every field the schema requires `required`, a RadioGroup too: its `required` is a native check like a control's. A FormField or RadioGroup without it adds the optional marker to its label or legend: the dictionary's `label.optional` in parentheses. No asterisks. A CheckboxGroup has no `required` and never shows the marker: a group of checkboxes can't be required natively. `hideOptionalMarker` leaves the marker out of a field that isn't a form question, like a search input (see [ADR 0002](docs/adr/0002-fields-are-required-by-default.md)).
- **General error messages** (a required field, an invalid e-mail address, a failed submit) are the dictionary's `errors` namespace (`dictionary/errors.ts`). Reuse one before writing a new message, so the same problem reads the same everywhere.

## 📦 Exporting

- Use named exports for all functions, variables, and components. Enforced by ESLint (`no-restricted-exports`).

```ts
export function MyComponent();
export function myFunction();
```

### Exception

A default export is allowed only where a framework or tool reads one, and ESLint skips exactly these files:

- Next.js's files in `app/` (`page.tsx`, `layout.tsx`, `error.tsx`, `robots.ts`, …)
- stories (`*.stories.tsx`)
- config files: the root `*.config.*` files, `jest.environment.ts` with Jest, and `.storybook/`'s `main.ts` and `preview.tsx`

## 🧠 Naming: Components, Functions & Types

- Components → PascalCase
- Functions → camelCase
- Types → PascalCase
- Configuration (fixed values and settings) → UPPER_CASE, in `consts/`
- Tools, including a preconfigured instance (an `Intl` formatter) → camelCase, in `utils/`

ESLint (`@typescript-eslint/naming-convention`) rejects any other casing in TS files. Which of the allowed casings fits (a component or a function, configuration or a tool), and where a constant lives, is left to code review: the name alone doesn't tell.

Example:

```ts
export function MyComponent();
export function myFunction();
export type MyType = {};
export const MINUTES_PER_HOUR = 60;
export const listFormatter = new Intl.ListFormat('en', { type: 'conjunction' });
```

## 🧩 Props & Component Typing

- Props are defined using Readonly and destructured inside the function body. ESLint (`no-restricted-syntax`) rejects a component declared with `function` whose `…Props` parameter isn't `Readonly`.
- **A function declaration destructures its parameters on its first line**, never in its parameter list: `function getArea(size: Size) { const { width, height } = size; … }`. This goes for every function declaration, not only components. Enforced by ESLint (`no-restricted-syntax`).
- The props type should follow the convention `{ComponentName}Props` and be defined in the **same** file as the component logic.
- **The remaining props are spread last**: `<p className={clsx(css.text, className)} {...rest} />`, never before the props the component sets. A prop the component must control is destructured out of `rest` or left out of the props type with `Omit`, never protected by the spread's position. Enforced by ESLint (`no-restricted-syntax`). A prop destructured only to keep it off the element needs no further use: `no-unused-vars` ignores the siblings of a rest property (`ignoreRestSiblings`).
- **A union in an intersection is a named type**: name each alternative and their union, then intersect the names, never a union in parentheses. Name the union by what it chooses, prefixed with the component: `{ComponentName}ElementProps` for the element it renders, `{ComponentName}ActionProps` for an optional action. Enforced by ESLint (`no-restricted-syntax`).
- **A component that can render another element takes a `render` element, never an `as` prop**: `<Row render={<ul />}>`, `<Surface render={<Link href="/contact" />}>`. It renders through `renderElement` and types its props as `RenderElementProps<'div'>` with its default tag (`utils/render-element.ts`). As with Base UI's `render`, the props merge (`className`, `style` and event handlers combine, and the `render` element's own props win, children included) and both refs are kept, but without hooks, so the component stays a Server Component. Enforced by ESLint (`no-restricted-syntax`).

```ts
type IconCardProps = { icon: LucideIcon; step?: never };
type StepCardProps = { step: number; icon?: never };
type CardChipProps = IconCardProps | StepCardProps;

type CardProps = { title: string } & CardChipProps;
// not: type CardProps = { title: string } & (IconCardProps | StepCardProps);
```

- **The Base UI props a component takes are one named type**, `{ComponentName}BaseUIProps`: every `Pick` and `Omit` from Base UI, intersected there, and the props type intersects the name. A `Pick` or `Omit` from anything else stays inline.

```ts
type CheckboxBaseUIProps = Omit<BaseCheckbox.Root.Props, 'className' | 'render'> &
    Pick<Field.Root.Props, 'invalid' | 'disabled'>;

type CheckboxProps = CheckboxBaseUIProps & { label: ReactNode };
```

Example:

```ts
type MyComponentProps = {
    prop1: string;
    prop2: boolean;
};

export function MyComponent(props: Readonly<MyComponentProps>) {
    const { prop1, prop2 } = props;
    // Component logic
}
```

## 🌿 Git Branch Naming & Commit Rules

### Branch Naming

Branches are prefixed by type and tied to the GitHub issue they address: `<type>/<issue-number>-<short-slug>`.

- Types: `feature/`, `fix/`, `chore/`
- Example: `feature/123-contact-form`, `fix/145-header-overlap`

### Commit Message Rules

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/): `<type>(<scope>): <description>`.

```
feat(checkout): add address step
fix(checkout): correct shipping price rounding
chore(deps): bump next to 15.1
```

## 🧱 Styling Foundation

Global styles live in `styles/` at the root, loaded once from the root layout, in this order:

1. **`layers.css`** — only the order of the cascade layers (see CSS Cascade Layers). It's the first import of the root layout and Storybook's preview, before any component, so the browser sees the order before any layered rule.
2. **`reset.css`** — a modern CSS reset (not the `normalize.css` library): zeroes margins, `box-sizing: border-box` globally, sane `img`/media defaults. Its `body` rule also gives the page its look: the theme's background and text color, in the body type, which everything inherits.
3. **`variables.css`** — primitive design tokens as real CSS custom properties (colors, spacing, radii, typography scale, z-index, etc.), e.g. `--clr-primary`.
4. **`theme.css`** — maps primitive tokens to semantic/component-level tokens, e.g. `--button-clr-bg-primary: var(--clr-primary)`. For color, Atoms and Molecules consume these, never the raw color primitives from `variables.css`. Spacing, radii, borders, type, motion and z-index have no semantic layer, so components use those `variables.css` tokens directly.
5. **`utilities.css`** — global utility classes, used by their plain name (`className="sr-only"`). The one place a non-module class is fine.

**Text is never smaller than 14px.** Every `font-size` comes from the type scale in `variables.css` (or is `inherit`), and the scale's smallest step, `--font-size-body-sm`, is 14px. Form fields use at least `--font-size-body` (16px): iOS zooms the page into a field with smaller text. A new size goes into the scale with the same naming pattern, never as a literal; stylelint (`declaration-property-value-allowed-list`) rejects any other `font-size`.

**Fonts** are self-hosted with **`next/font/google`** in `styles/fonts.ts`, loading only the weights the type scale uses. Each font sets a CSS variable on `<html>` (the root layout, and Storybook's preview); `variables.css` builds the `--font-family-*` tokens on those variables, and components use the tokens. The test runner can't run `next/font`, so it's mocked in tests (see Testing).

**Only existing tokens.** A component stylesheet may only use custom properties defined in `variables.css`/`theme.css`, defined in that stylesheet itself, set by its component or one of that component's parts (`MyAtom` and its `my-atom/my-atom-part/` read each other's), or set at runtime by Base UI (e.g. a Select popup's `--anchor-width`) or `next/font`. A typo or a token from another project would silently render as nothing. Missing a value? Add the token (primitive in `variables.css`, semantic in `theme.css`) rather than hard-coding it.

Breakpoints are the one exception to "tokens are CSS custom properties": custom properties can't be used inside `@media (min-width: ...)` conditions, so they live as **Sass** variables and mixins instead, in `_breakpoints.scss`. The phone is the unprefixed base style; on top of it come **`phablet`** (576px), **`tablet`** (768px), **`laptop`** (992px) and **`desktop`** (1200px), each a `min-width` mixin, and all four in the `$breakpoints` map for styles generated per breakpoint.

```scss
// styles/_breakpoints.scss
$breakpoint-tablet: 768px;

@mixin tablet {
    @media (min-width: $breakpoint-tablet) {
        @content;
    }
}
```

```ts
// usage in a .module.scss
@use "../../styles/breakpoints" as bp;

.button {
  @include bp.tablet {
    padding: 12px 24px;
  }
}
```

Sass that more than one component needs goes in a partial in `styles/` too, never in a CSS module another component imports from its folder. Each component keeps its own `.module.scss` that `@use`s the partial. Sass that only a component and its own parts need goes in a partial in that component's folder.

```bash
styles/
├── layers.css
├── reset.css
├── variables.css
├── theme.css
├── utilities.css
├── fonts.ts
├── _breakpoints.scss
└── _my-shared-styles.scss
```

## 🎨 CSS Class Naming & Utility Function

- **CSS Modules** are mandatory, written in **Sass** (`.module.scss`). Global utilities live in `styles/utilities.css` (see Styling Foundation). For styles only known at runtime there's the `Style` Atom.
- Class names use **kebab-case**. Enforced by stylelint (`selector-class-pattern`).
- Access styles via bracket notation when using dashes in the className: `css['email-button']`.
- Use `clsx`-util function. ESLint (`no-restricted-syntax`) rejects a template literal or `+` in `className` or in a variable named `…className`.

```ts
import css from './MyComponent.module.scss';
import { clsx } from 'clsx';

// ❌ Avoid
const className = `${css['email-button']} ${isActive && '.active'}`;

// ✅ Allowed
const className = clsx(css['email-button'], isActive && '.active');
```

## 🎯 Avoid CSS Element Selectors

Never use element selectors for styling. Always prefer **class selectors**. Enforced by stylelint (`selector-max-type`, `selector-max-universal`, which allows `*` only right after `>`). The global `reset.css` is the one stylesheet that styles elements.

```scss
// ❌ Avoid
button {
}

// ✅ Allowed
.button {
}
```

The universal selector (`*`) counts as an element selector too. If you render the element, give it a class.

**Exception: content passed in as a prop.** An icon or any other `ReactNode` passed as a prop is the consumer's element, so the component can't easily give it a class. Style it from the slot that wraps it with `.slot > *`. Don't clone the element or inspect it to attach a class.

```scss
// ✅ Allowed: `icon` is a ReactNode prop, rendered inside <span className={css.icon}>
.icon > * {
    width: 100%;
    height: 100%;
}
```

## 🪆 CSS Selector Nesting Depth

Specificity is budgeted by component-library tier (see `CONTEXT.md`'s Design System vocabulary) — the higher the tier, the more nesting is allowed, since it's composing more underneath it. These are **maximums**: always prefer less nesting than the budget allows.

| Tier     | Maps to                                    | Max nesting depth                         |
| -------- | ------------------------------------------ | ----------------------------------------- |
| Atom     | `components/atoms/**`                      | 0 — no nested selectors other than states |
| Molecule | `components/molecules/**`                  | 1                                         |
| Organism | `features/*/components/**`                 | 2                                         |
| Template | `app/**/layout.tsx` (+ its `.module.scss`) | 3                                         |
| Page     | `app/**/page.tsx` (+ its `.module.scss`)   | 4                                         |

**User states don't count.** A nested selector made only of state pseudo-classes is free at every tier, because a state belongs with the rule it modifies: `&:hover`, `&:focus-visible`, `&:disabled`, `&:checked`, `&:invalid` and the like (the full list is `STATES` in `stylelint.config.mjs`), chained or inside `:not()`, where an attribute counts as a state too (`&:hover:not(:disabled, [data-popup-open])`). Everything else counts: modifiers (`&.small`), attributes (`&[data-invalid]`), pseudo-elements (`&::placeholder`), children, also when they hide behind a pseudo-class (`&:hover .icon`, `&:has(.icon)`, `&:not(.small)`, `&:is(…)`, `&:nth-child(…)`), and anything nested inside a state.

```scss
// ✅ Atom: depth 0, the states are free
.button {
    background-color: var(--clr-primary);

    &:hover:not(:disabled) {
        background-color: var(--clr-primary-hover);
    }
}

// ✅ Atom: modifiers and attributes go flat
.button.small {
}
.input[data-invalid] {
}

// ❌ Atom: a nested modifier spends a level
.button {
    &.small {
    }
}
```

Enforced via **stylelint** (`stylelint-scss`'s `max-nesting-depth` with an `ignorePseudoClasses` pattern of state pseudo-classes, configured per directory via overrides) — mechanical, so it's linted rather than left to code review, same principle as the rest of this guide's tooling.

## 🥞 CSS Cascade Layers

Every stylesheet sits in one cascade layer, declared once in `styles/layers.css`:

```css
@layer reset, tokens, atoms, molecules, organisms, templates, pages, utilities;
```

A later layer wins over an earlier one whatever the specificity, so a `className` a tier passes to the tier below always wins over that tier's stylesheet, hover and other states included. Specificity only decides within one layer.

| Layer       | Stylesheets                                                                |
| ----------- | -------------------------------------------------------------------------- |
| `reset`     | `styles/reset.css`                                                         |
| `tokens`    | `styles/variables.css`, `styles/theme.css`                                 |
| `atoms`     | `components/atoms/**`, and partials in `styles/` that output an Atom's CSS |
| `molecules` | `components/molecules/**`                                                  |
| `organisms` | `features/*/components/**`                                                 |
| `templates` | `app/**/layout.module.scss`                                                |
| `pages`     | `app/**/page.module.scss`                                                  |
| `utilities` | `styles/utilities.css`                                                     |

A stylesheet wraps all its CSS in its layer; `@use` stays above it. A partial with only mixins needs no layer: its CSS lands in the layer of the `@include`.

```scss
@use '../../../styles/breakpoints' as bp;

@layer atoms {
    .button {
        padding: var(--spacing-sm) var(--spacing-md);

        @include bp.tablet {
            padding: var(--spacing-sm) var(--spacing-lg);
        }
    }
}
```

**Inline styles overrule every `className`**, in every component: a value given to one element directly, through its `style` or a prop like `width`, is the most specific choice there is. So never use `!important` in a stylesheet to beat one. Styles only known at runtime that a component writes as CSS rules with the `Style` Atom count as inline styles, so they stay outside the layers.

Unlayered CSS beats every layer. That's left for those runtime styles and for Storybook's own styles in `.storybook/`, which sit on top of the stories. Anything else unlayered is a mistake.

Enforced via **stylelint** for the five component tiers (`project/tier-layer`, set per directory next to the nesting budget in `stylelint.config.mjs`). The global stylesheets in `styles/` are plain CSS that stylelint doesn't check, so their layers are kept by hand.

## 🔗 Use `type` Instead of `interface` in TypeScript

Default to the `type` keyword over `interface` for defining shapes in TypeScript. Avoid `interface` unless you are **extending** or **implementing** a class, or you need declaration merging on purpose.

```ts
// ❌ Avoid
interface MyComponentProps {}

// ✅ Allowed
type MyComponentProps = {};

// ✅ Allowed, extending or implementing a class
interface Identifiable {
    id: string;
}

class Model implements Identifiable {
    constructor(public id: string) {}
}

class Model2 extends Identifiable {
    constructor(public id: string) {}
}

// ✅ Allowed, intentionally augmenting a global or library module via declaration merging
declare global {
    interface Window {
        myAppVersion?: string;
    }
}
```

## 📦 Minimize Function Arguments

Keep the number of function arguments to a minimum. When multiple parameters are needed, combine them into an **options object**. This makes functions easier to maintain and extend later.

```ts
// ❌ Avoid
function getPosts(page: number, pageSize: number, searchTerm: string, signal: AbortSignal) {
    // Logic here
}

// ✅ Allowed
type GetPostsOptions = {
    page: number;
    pageSize: number;
    searchTerm: string;
    signal: AbortSignal;
};

function getPosts(options: GetPostsOptions) {
    const { page, pageSize, searchTerm, signal } = options;
    // Logic here
}
```

## 🎛 Naming Event Callbacks vs Behavioral Functions and Side Effects

### Event Callback Naming

For event handlers, follow this convention:
`on[Event][Modifier][Element]`.

- `[Modifier]` is optional in some cases.

```tsx
// ❌ Avoid
function MyComponent() {
    function updateEmailHandler() {
        // Logic here
    }

    return <button onClick={updateEmailHandler}>Update email</button>;
}

// ✅ Allowed
function MyComponent() {
    /**
     * on
     * [event] Click
     * [modifier] UpdateEmail
     * [element] Button
     */
    function onClickUpdateEmailButton() {
        // Logic here
    }

    return <button onClick={onClickUpdateEmailButton}>Update email</button>;
}

// ✅ Also acceptable for a standalone component where Modifier context is not yet known
function Input() {
    /**
     * on
     * [event] Change
     * [element] Input
     */
    function onChangeInput() {
        // Logic here
    }

    return <input type="text" onChange={onChangeInput} />;
}
```

### Differentiating Behavioral Functions and Side Effects

Not all functions are event callbacks. Some represent behavior or trigger side effects. In these cases, use clear, descriptive names like close for behavior or onClose for side effects.

```ts
// ✅ E.g. Inside a hook: behavioral function, not an event handler
function useMyHook() {
    function close() {
        // Logic to update state inside the hook
    }

    return { close };
}

// ✅ E.g. Component props: consumer cares about the side effect, not the event
function MyComponent(props) {
    const { onClose } = props;

    function onClickCloseButton() {
        // Component logic
        onClose && onClose();
    }

    return <button onClick={onClickCloseButton}>My button</button>;
}

```

## ✏️ Descriptive Names for Variables and Functions

Use consistently descriptive names for both variables and functions.

- Function names should clearly express the purpose or outcome of the logic.
- Variable names should describe their nature or content.

Avoid generic names, abbreviations, or single-character identifiers unless they are contextually appropriate.

```ts
// ❌ Avoid
function mapItems(items: Book[]) {
    return items.map(b => b.title);
}

// ✅ Allowed
function pickBookTitles(books: Book[]) {
    return books.map(book => book.title);
}
```

## 🏹 Arrow Functions vs function Keyword

- Use arrow functions when they serve as callbacks inside a method.
- Use the function keyword for standalone function declarations.
- Arrow functions may be used for very simple, single-line logic.

```ts
// ❌ Avoid
const myFn = () => {
    // Multi-line logic here
};
const MyComponent = props => {
    // Component logic here
};
const mappedItems = items.map(function () {
    // Map logic here
});

// ✅ Allowed
function myFn() {
    // Multi-line logic here
}
function MyComponent(props) {
    // Component logic here
}
const mappedItems = items.map(() => {
    //Map logic here
});
const mySingleLineFunction = (arr: string[]) => arr.join(' ');
```

## 📉 Avoid Using nested `if` and `else` or `else if`

Prefer **guard clauses** over nested `if` and `else` or `else if` statements. The idea is to exit a function or code block as soon as a condition is met, rather than nesting logic inside else statements. ESLint rejects an `else` after a `return` (`no-else-return`) and an `if` alone inside an `else` (`no-lonely-if`); other nesting is left to code review.

```ts
// ❌ Avoid
function exampleFunction(value: string) {
    if (value !== 'c') {
        if (value === 'a') {
            return 1;
        } else if (value === 'b') {
            return 2;
        } else {
            return 0;
        }
    }

    return undefined;
}

// ✅ Allowed
function exampleFunction(value: string) {
    if (value === 'c') return undefined;

    if (value === 'a') {
        return 1;
    }

    if (value === 'b') {
        return 2;
    }

    return 0;
}
```

## 🔐 Self-Closing Elements

For elements that do not receive children, use the self-closing notation. Enforced by ESLint (`react/self-closing-comp`).

```tsx
// ❌ Avoid
function MyComponent() {
    return <ComponentWithoutChildren></ComponentWithoutChildren>;
}

// ✅ Allowed
function MyComponent() {
    return <ComponentWithoutChildren />;
}
```

## ✅ Boolean Props

Pass `true` to a boolean prop by its name alone, without `={true}`. ESLint's `react/jsx-boolean-value` enforces it and `eslint --fix` rewrites it.

```tsx
// ❌ Avoid
<Field.Error match={true} />

// ✅ Allowed
<Field.Error match />
```

## 💬 Multi-line Comments

A comment of more than one line is a block, not a run of `//` lines. ESLint enforces that part (`multiline-comment-style`) and `eslint --fix` rewrites it.

- **Above a declaration** (a function, constant, type, class, or a property in a type or object), it's a `/** */` doc comment, so editors show it on hover.
- **Anywhere else** (above a statement, between JSX props), it's a plain `/* */` block.
- One-line comments stay `//`, and so do directives (`// eslint-disable-next-line`, `// @ts-expect-error`). In JSX children a comment is `{/* */}`.

```tsx
// ❌ Avoid
// The month the calendar opens on: the (first) chosen date's,
// or today's when undefined.
const defaultMonth = selected[0];

// ✅ Allowed
/**
 * The month the calendar opens on: the (first) chosen date's,
 * or today's when undefined.
 */
const defaultMonth = selected[0];

// ✅ Allowed
/*
 * A disabled input is left out of validation, so a disabled field never
 * blocks a submit.
 */
if (disabled) return;
```
