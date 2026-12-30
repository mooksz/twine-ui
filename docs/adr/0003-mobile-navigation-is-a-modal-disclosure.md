# The mobile navigation is a modal disclosure that keeps the Header usable, not a Drawer

On a phone, the Header's hamburger opens the site navigation in a panel that slides in from the right over a backdrop. It looks like the Drawer, but MobileNavigation is built on Base UI's `Collapsible`: a button with `aria-expanded` that shows and hides a `<nav>` below the Header. While it's open, the page behind it is out of reach, but the Header isn't.

- **The X stays in the Header.** The hamburger turns into an X in the same place, and the Header (logo, call to action) stays usable while the panel is open. The panel hangs below the Header (`top: 100%` of it) and fills the rest of the viewport.
- **The page behind it is inert.** The backdrop hides the page, so keyboard and screen-reader users can't reach it either: `main` and `footer` get `inert` while the panel is open. MobileNavigation reports its open state to the `LayoutProvider` (`providers/`) itself, whose `mobileNavigationOpen` makes Main and Footer inert. The Header isn't inert, so Tab cycles through the Header and the panel, then out to the browser.
- **The page doesn't scroll while it's open.** `overflow: hidden` on `<html>` locks it, so the sticky Header, which hides on a scroll down, keeps the panel in place.
- **It closes like a disclosure that floats.** The X, Escape (focus back on the trigger), a click on the backdrop, and a click or focus outside its area. The area is the trigger, the panel and an optional `containerRef`: the Header passes itself, so its own buttons don't close the panel. A change of page closes it too, since the Header stays mounted across client-side navigation. So does a resize that hides it, e.g. to the width where the Header shows its links: otherwise the page would stay locked and inert with no panel to close.

## Turned down

- **The Drawer.** It's a modal dialog that covers the whole viewport, the Header included, so the X can't stay in the Header.
- **A non-modal Drawer.** Base UI's Drawer can be non-modal, but then its own closes have to be filtered (a press on the Header's X counts as an outside press) and its popup, which is fixed to the viewport, needs the Header's height patched in as an offset. That's two workarounds against the primitive to get a disclosure's behaviour.
- **Making everything in `<body>` but the Header inert.** Toasts render in a portal in `<body>`, and a live region inside an inert subtree isn't announced. `main` and `footer` are named explicitly instead.
- **MobileNavigation setting `inert` itself.** It's a shared Molecule and doesn't know the page's layout, so the layout feature owns the state and decides what goes inert.

## Consequences

- The panel's height is `100dvh` minus its positioned ancestor's height, so it fills the viewport only when that ancestor (the Header) sits at the top of it: a sticky or fixed header.
- Main and the Footer's `<footer>` (`FooterElement`) are Client Components, since they read the `LayoutProvider`'s state. Their content stays on the server: the Footer is a Server Component that passes its content into `FooterElement`.
