# Twine UI

A project-agnostic component library for Next.js sites, built mainly on Base UI, with React DayPicker or native HTML where Base UI has no primitive. Projects copy its code in and own it from then on.

## Design System

Vocabulary for the component library tiers. `STYLE_GUIDE.md` maps each tier to a folder and a CSS nesting budget.

**Atom**:
The smallest building block in the design system. Atoms can be combined to create larger components and may import other Atoms, provided those Atoms don't add meaningful context or standalone business significance. Atoms stay generic, reusable and presentation-focused. Guiding question: would you find it as a standard component in any UI kit (e.g. `Button`, `Input`, `Card`, `Alert`, `Accordion`, `Dialog`, `FormField`)? Then it's an Atom, however many Atoms it uses inside.
_Avoid_: Component (too generic — always say which tier).

**Molecule**:
A composition of multiple Atoms working together to form a more purposeful UI element. A Molecule introduces structure and can contain content or copy, but still represents a single, focused piece of functionality (e.g. an `AddProductDialog`). Guiding question: is it a pattern built for this kind of website out of those standard parts, rather than something a UI kit ships (e.g. `SectionHeader`, `Steps`, `DesktopNavigation`, `MobileNavigation`, `OptionCard` and its `OptionCardGroup`)? This is a judgement call, not a count of imports or a check for copy.

**Organism**:
A larger composition that combines multiple Molecules (and possibly Atoms) into a meaningful section of a page. Organisms are distinct parts of the user interface that convey clear business context and are recognizable as sections of the website or application (e.g. the `Header`, which combines the logo, the main navigation and a call to action). Maps to `features/*/components` in code: Organisms aren't part of the shared component library, so they don't get a shared-tier folder.

Templates and Pages, the tiers above Organism, belong to the project's `app/`: a route's `layout.tsx` and `page.tsx`.
