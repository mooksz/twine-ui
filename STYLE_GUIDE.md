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

- **Package manager**: always `pnpm`, never npm or yarn.
- We use these casing conventions:
    - **Directories**: _kebab-case_
    - **Next.js framework files (e.g., page.tsx, error.tsx, loading.tsx)**: _kebab-case_
    - **Component files and their CSS modules**: _PascalCase_, matching the component's exported name (e.g., `MyComponent.tsx`, `MyComponent.module.scss`)
    - **All other TS/JS files (hooks, utils, types, consts)**: _kebab-case_
    - **Test files**: Match the casing of their associated file (`MyComponent.spec.tsx`, `my-service-fn-1.spec.ts`)
- Every **component** lives in its **own directory** with its **own CSS module and tests**.
- **One component per file.** Only a spec or story file may also define small helper components for its own use. A part only one component uses gets its own directory inside that component's, e.g. `my-atom/my-atom-part/`, and the types its parts share go in a `types/` file there.
- We **do not** use barrel files.
- Shared consts, components, hooks etc live in the root dir following the same conventions as the feature scoped directories. See below.
- **Shared types** (used by more than one component or feature) live in the root **`types/`** directory and are imported as `@/types/...`. Never give it an `@types/...` alias: that would collide with npm's `@types` packages.
- Group constants, types and utils into subdirectories once a directory gets crowded.
- **Shared components** (root `components/`) are organized by component-library tier — `atoms/`, `molecules/` (see `CONTEXT.md`'s Design System vocabulary for what qualifies as each). **Feature-scoped components** (`features/*/components`) stay flat.
- **Providers** (a component that holds shared state and the React context it fills) live in the root **`providers/`**, or in `features/*/providers/` when only that feature uses it. Each has its own directory with its context next to it: `providers/my-provider/MyProvider.tsx` and `my-context.ts`. An Atom may read a provider's context.
- **Build an Atom on [Base UI](https://base-ui.com)** if it has the primitive, otherwise on a headless library or native HTML. Wrap the parts into one component with one props type, never re-export them. On native HTML, add the accessibility the HTML doesn't have by itself.
- **Icons** come from **[Lucide](https://lucide.dev)**, colored through `color`, never a literal `fill` or `stroke` color. Only brand logos are inline SVGs.
- **Copy goes in a `dictionary/`**, not in components, with a folder per language: shared copy in the root `dictionary/en/`, a feature's in `features/*/dictionary/en/`. A Client Component gets it with `const { t } = useDictionary()`, the server with `getDictionary()`. Values go in `{placeholders}`, and the UI's punctuation goes in the component: `'optional'`, not `'(optional)'`.
- **Copy used once is written where it's used**, not in a const that's mapped into elements. Make a const when it's reused, or when its name says what's looped over, like a story's `LEVELS = [1, 2, 3, 4, 5, 6]`.
- **Internal links**: build a dynamic href with a template literal that matches a route (`` `/products/${slug}` ``), and type an href passed around as a prop or variable as `Route` from `next`, not `string`.
- **Environment variables**: add every non-secret one to `.env.example`. Never commit secrets.

The project has a feature-based structure:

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
    │       ├── MyAtom.module.scss
    │       └── stories/                            # only for a component with many settings
    │           ├── MyAtomSortable.stories.tsx
    │           └── story-examples/                 # what the stories files share
    └── molecules/
        └── my-molecule/
            ├── MyMolecule.tsx
            ├── MyMolecule.spec.tsx
            ├── MyMolecule.stories.tsx
            └── MyMolecule.module.scss
└── consts/
    └── my-relevantly-grouped-consts.ts
└── dictionary/
    ├── create-dictionary.ts
    ├── create-dictionary.spec.ts
    ├── dictionaries.ts
    └── en/
        ├── en-dictionary.ts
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
            └── en/
                └── my-feature.ts
        └── providers/
            └── my-feature-provider/
                ├── MyFeatureProvider.tsx
                ├── MyFeatureProvider.spec.tsx
                └── my-feature-context.ts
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

- Write component tests with **React Testing Library**. Where Vitest and Jest differ, see [If you chose Vitest](#if-you-chose-vitest) and [If you chose Jest](#if-you-chose-jest).
- **Interact through `userEvent`, never `fireEvent`.** Create the user with `const user = userEvent.setup()` at the start of the test and `await` every interaction.
- **Coverage stays at 100%** (statements, branches, functions, lines). Cover a gap with a spec at the public interface, remove code that can't be reached, or, for a file that isn't meant to be tested (config, story-only data), add it to the runner's coverage excludes.
- **An Atom's or Molecule's spec checks its main states with axe** (default, disabled, invalid, open): render them, then `const results = await runAxe()` and `expect(results).toHaveNoViolations()`.
- Tests are colocated with the file they cover (`MyComponent.spec.tsx` next to `MyComponent.tsx`), per the casing rules above.
- **Query into a variable, never inline.** Store every queried element in a `const` named after what it is, and pass that const to `expect`, `toBe` and `user.*`. Don't put a `screen.getBy…`/`findBy…` inside an assertion or interaction, not even once:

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
- A spec uses Jest's globals (`describe`, `it`, `expect`, `jest`) without importing them.
- A file that isn't meant to be tested goes in `collectCoverageFrom` in `jest.config.ts`, as a `!` pattern.

## 📖 Storybook

- **Atoms and Molecules** get stories. Feature-scoped components don't.
    - **Exception: an Organism every page renders** (a site header or footer) gets stories too, titled `Organisms/<Name>`.
    - **Exception: an Atom or Molecule with nothing to see** (a `<main>` landmark) gets a docs page instead, titled `<Tier>/<Name>`.
- **Global styles** get a story too, titled `Foundations/<Name>`, next to their stylesheet in `styles/`.
- Stories are colocated: `MyAtom.stories.tsx` next to `MyAtom.tsx`.
- **A story's title is `<Tier>/<Name>`** (`Atoms/MyAtom`), without groups or subfolders, except the settings below. A part of a component sits alongside the rest: `Atoms/MyAtomPart`, not `Atoms/MyAtom/MyAtomPart`.
- **A component with many settings** gets a stories file per setting, in `my-atom/stories/`: `MyAtomSortable.stories.tsx`, titled `Atoms/MyAtom/Sortable`. Its basics stay in `MyAtom.stories.tsx`, next to the component. The example data and components they share go in `my-atom/stories/story-examples/`.
- **Docs pages** are MDX files in `docs/storybook/`, titled `Docs/<Name>`, `Foundations/<Name>` for a page about design tokens, `Providers/<Name>` for a provider, `Hooks/<Name>` for a hook, or `<Tier>/<Name>` for a component with nothing to see. Give each its place in `storySorts` in `.storybook/main.ts`.
- Stories and docs pages are project-agnostic: English, no project copy.
- **The first story is `Default`**: it takes its props from `args` and is tagged `'!dev'`. The other stories are fixed examples. Only `MyAtom.stories.tsx` has a `Default`; the files in `my-atom/stories/` don't.
- An arg that holds a React element (`children`, a `control`) gets `argTypes: { children: { control: false } }`.
- **Show every state, side by side** (default, hover, focus, disabled; for controls also filled and invalid). Don't copy a state's CSS into a story: force it with **`storybook-addon-pseudo-states`**.
- **Story-only code lives in `.storybook/`**, laid out like the root: `components/`, `decorators/`, `consts/` and `types/`, with CSS Modules like any component. It never imports from the component library (`components/`). Does an example use a component, and do several stories files share it? Then it goes in that component's `stories/story-examples/`.
- Lay a story out with the components and decorators in `.storybook/`, not with one-off markup or inline styles.
- A story that renders a `Form` lays its fields out with `FormFieldRow` and a `FormFieldColumn` per field (a `CheckboxGroup`, `RadioGroup`, `OptionCardGroup` and `Checkbox` included; anything else in a `Row` and `Column`), so a field is as wide as in a real form at every breakpoint.
- **Explain a story to its reader on the story itself**, with a `StoryExplanation` above it (it shows on the docs page too), not in a comment. Comments stay for notes to developers. A story that changes with the viewport says how to test it there: it names the toolbar's viewport menu by the sizes it lists (Phone … Desktop) and says what each size should show.

## 🛠 Linting & Formatting

- Enforce a rule with a linter when that's possible, not in code review.
- Rules that aren't mechanically checkable (e.g. descriptive naming) stay code-review-enforced.
- Delete what Knip reports. Only ignore something used outside the import graph, with a comment saying why.

## 📋 Forms

- **Let the app validate**, not the browser.
- **Error messages live in a dictionary**, also when they come through a resolver like Zod's. General ones (a required field, an invalid e-mail address, a failed submit) go in `dictionary/en/errors.ts`, a feature's own in `features/*/dictionary/en/`. Reuse a general one before writing a new message.

## 📦 Exporting

- Use named exports for all functions, variables, and components.

```ts
export function MyComponent();
export function myFunction();
```

### Exception

A default export is allowed only where a framework or tool reads one:

- Next.js's files in `app/` (`page.tsx`, `layout.tsx`, `error.tsx`, `robots.ts`, …)
- stories (`*.stories.tsx`)
- config files: the root `*.config.*` files, `jest.environment.ts` with Jest, and `.storybook/`'s `main.ts` and `preview.tsx`

## 🧠 Naming: Components, Functions & Types

- Components → PascalCase
- Functions → camelCase
- Types → PascalCase
- Configuration (fixed values and settings) → UPPER_CASE, in `consts/`
- Tools, including a preconfigured instance (an `Intl` formatter) → camelCase, in `utils/`

Example:

```ts
export function MyComponent();
export function myFunction();
export type MyType = {};
export const MINUTES_PER_HOUR = 60;
export const longDateFormatter = new Intl.DateTimeFormat('en', { dateStyle: 'long' });
```

## 🧩 Props & Component Typing

- Props are defined using Readonly and destructured inside the function body.
- **A function declaration destructures its parameters on its first line**, never in its parameter list: `function getArea(size: Size) { const { width, height } = size; … }`. This goes for every function declaration, not only components.
- The props type should follow the convention `{ComponentName}Props` and be defined in the **same** file as the component logic.
- **The remaining props are spread last**: `<p className={clsx(css.text, className)} {...rest} />`, never before the props the component sets. A prop the component must control is destructured out of `rest` or left out of the props type with `OmitStrict` (`@/types/omit-strict`), never protected by the spread's position. Use `Omit` only for a prop the component gives another type.
- **A union in an intersection is a named type**: name each alternative and their union, then intersect the names, never a union in parentheses. Name the union by what it chooses, prefixed with the component: `{ComponentName}ElementProps` for the element it renders, `{ComponentName}ActionProps` for an optional action.
- **A component that can render another element takes a `render` element, never an `as` prop**: `<MyComponent render={<ul />}>`. Build it with Base UI's [`useRender`](https://base-ui.com/react/utils/use-render).

```ts
type MyComponentLinkProps = { href: string; onClick?: never };
type MyComponentButtonProps = { onClick: () => void; href?: never };
type MyComponentElementProps = MyComponentLinkProps | MyComponentButtonProps;

type MyComponentProps = { title: string } & MyComponentElementProps;
// not: type MyComponentProps = { title: string } & (MyComponentLinkProps | MyComponentButtonProps);
```

- **Type arguments and parameters take a named type**: use an existing type, like React's `PropsWithChildren`, or give it its own `type`.
    - This goes for an object, a tuple, an intersection, a mapped or conditional type, and a union with a literal in it, like `'open' | 'closed'`. The parameter can be a function's, or a callback's in a type.
    - Simple types stay inline, like `Date | null` and `string[]`, and so do a function type and the keys in `Pick`, `Omit`, `OmitStrict`, `Extract` or `Exclude`.

```tsx
// ❌ Avoid
const [status, setStatus] = useState<'open' | 'closed'>('open');

type MyComponentProps = { onSort: (change: { key: string }) => void };

// ✅ Allowed
type Status = 'open' | 'closed';

const [status, setStatus] = useState<Status>('open');

type SortChange = { key: string };

type MyComponentProps = { onSort: (change: SortChange) => void };
```

- **The Base UI props a component takes are one named type**, `{ComponentName}BaseUIProps`: every `Pick`, `Omit` and `OmitStrict` from Base UI, intersected there, and the props type intersects the name. One from anything else stays inline.

```ts
type MyComponentBaseUIProps = OmitStrict<BaseComponent.Root.Props, 'className' | 'render'> &
    Pick<Field.Root.Props, 'invalid' | 'disabled'>;

type MyComponentProps = MyComponentBaseUIProps & { label: ReactNode };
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

1. **`layers.css`** — only the order of the cascade layers (see CSS Cascade Layers). It's the first import, before any component.
2. **`reset.css`** — the CSS reset, and the page's background, text color and body type.
3. **`variables.css`** — primitive design tokens (colors, spacing, radii, typography scale, z-index, etc.), e.g. `--clr-primary`.
4. **`theme.css`** — maps primitive tokens to semantic/component-level tokens, e.g. `--my-component-clr-bg: var(--clr-primary)`. For color, Atoms and Molecules use these, never the color primitives from `variables.css`. For everything else (spacing, radii, borders, type, motion, z-index) they use the `variables.css` tokens directly.
5. **`utilities.css`** — global utility classes, used by their plain name (`className="sr-only"`). The one place a non-module class is fine.

**Text is at least 14px, and at least 16px in form fields**: iOS zooms the page into a field with smaller text. Every `font-size` comes from the type scale in `variables.css` (or is `inherit`). A new size goes into the scale with the same naming pattern, never as a literal.

**Fonts** load in `styles/fonts.ts`, only in the weights the type scale uses. Components use the `--font-family-*` tokens.

**Only existing tokens.** A component stylesheet only uses custom properties from `variables.css`/`theme.css`, from its own component (its stylesheet, its code or its parts), or set at runtime by a library. Missing a value? Add the token (primitive in `variables.css`, semantic in `theme.css`) rather than hard-coding it.

**Breakpoints** are Sass mixins from `styles/_breakpoints.scss`, never a literal width in a media query. They're Sass because custom properties can't be used inside `@media (min-width: ...)` conditions. Write the phone's styles without a mixin and add the larger layouts on top:

```scss
@use '../../../styles/breakpoints' as bp;

@layer atoms {
    .my-atom {
        padding: var(--spacing-sm);

        @include bp.tablet {
            padding: var(--spacing-md);
        }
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

- **CSS Modules** are mandatory, written in **Sass** (`.module.scss`). Global utilities live in `styles/utilities.css` (see Styling Foundation).
- **No `style` attributes** on elements, except in specs and `.storybook/`. Write styles only known at runtime with the `Style` Atom.
- Class names use **kebab-case**.
- Access styles via bracket notation when using dashes in the className: `css['email-button']`.
- Combine class names with `clsx`, never with a template literal or `+`.

```ts
import css from './MyComponent.module.scss';
import { clsx } from 'clsx';

// ❌ Avoid
const className = `${css['email-button']} ${isActive && '.active'}`;

// ✅ Allowed
const className = clsx(css['email-button'], isActive && '.active');
```

## 🎯 Avoid CSS Element Selectors

Never use element selectors for styling. Always prefer **class selectors**. The global `reset.css` is the one stylesheet that styles elements.

```scss
// ❌ Avoid
button {
}

// ✅ Allowed
.button {
}
```

The universal selector (`*`) counts as an element selector too. If you render the element, give it a class.

**Exception: content passed in as a prop.** Style an icon or any other `ReactNode` passed as a prop from the slot that wraps it with `.slot > *`. Don't clone the element or inspect it to attach a class.

```scss
// ✅ Allowed: `icon` is a ReactNode prop, rendered inside <span className={css.icon}>
.icon > * {
    width: 100%;
    height: 100%;
}
```

## 🪆 CSS Selector Nesting Depth

Specificity is budgeted by component-library tier (see `CONTEXT.md`'s Design System vocabulary). These are **maximums**: always prefer less nesting than the budget allows.

| Tier     | Maps to                                    | Max nesting depth                         |
| -------- | ------------------------------------------ | ----------------------------------------- |
| Atom     | `components/atoms/**`                      | 0 — no nested selectors other than states |
| Molecule | `components/molecules/**`                  | 1                                         |
| Organism | `features/*/components/**`                 | 2                                         |
| Template | `app/**/layout.tsx` (+ its `.module.scss`) | 3                                         |
| Page     | `app/**/page.tsx` (+ its `.module.scss`)   | 4                                         |

**User states don't count.** A nested selector made only of state pseudo-classes is free at every tier: `&:hover`, `&:focus-visible`, `&:disabled`, `&:checked`, `&:invalid` and the like (the full list is `STATES` in `stylelint.config.mjs`), chained or inside `:not()`, where an attribute counts as a state too (`&:hover:not(:disabled, [data-popup-open])`). Everything else counts: modifiers (`&.small`), attributes (`&[data-invalid]`), pseudo-elements (`&::placeholder`), children, also when they hide behind a pseudo-class (`&:hover .icon`, `&:has(.icon)`, `&:not(.small)`, `&:is(…)`, `&:nth-child(…)`), and anything nested inside a state.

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

## 🥞 CSS Cascade Layers

Every stylesheet sits in one cascade layer, declared once in `styles/layers.css`:

```css
@layer reset, tokens, atoms, molecules, organisms, templates, pages, utilities;
```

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

A stylesheet wraps all its CSS in its layer; `@use` stays above it. A partial with only mixins and Sass variables needs no layer.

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

**Inline styles overrule every `className`**, and so do styles written with the `Style` Atom. Never use `!important` in a stylesheet to beat one.

Only those runtime styles and Storybook's own styles in `.storybook/` stay outside the layers.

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
function MyInput() {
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

Prefer **guard clauses** over nested `if` and `else` or `else if` statements. Exit a function or code block as soon as a condition is met.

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

For elements that do not receive children, use the self-closing notation.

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

Pass `true` to a boolean prop by its name alone, without `={true}`.

```tsx
// ❌ Avoid
<MyComponent isActive={true} />

// ✅ Allowed
<MyComponent isActive />
```

## 💬 Multi-line Comments

A comment of more than one line is a block, not a run of `//` lines.

- **Above a declaration** (a function, constant, type, class, or a property in a type or object), it's a `/** */` doc comment.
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
