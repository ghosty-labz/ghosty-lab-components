# Ghosty Lab

A React + Tailwind component library and the website that showcases it, in a single
pnpm/Turborepo monorepo.

## What's inside

| Package | Path | Description |
| --- | --- | --- |
| `@ghosty-lab/ui` | `packages/ui` | The component library. Base UI + React 19 + Tailwind v4, bundled with tsdown. |
| `@ghosty-lab/web` | `apps/web` | The showcase site, built with TanStack Start. |

## Stack

- **[pnpm](https://pnpm.io)** workspaces for package management
- **[Turborepo](https://turbo.build)** for task orchestration and caching
- **[tsdown](https://tsdown.dev)** (rolldown) to bundle the library and emit its types
- **[Base UI](https://base-ui.com)** for the unstyled, accessible component primitives
- **[React 19](https://react.dev)** + **[Tailwind CSS v4](https://tailwindcss.com)** for the components
- **[TanStack Start](https://tanstack.com/start)** (Vite 8, SSR) for the website
- **TypeScript** in strict mode across the workspace

## Getting started

```bash
pnpm install
pnpm dev
```

`pnpm dev` builds the library, then starts the site on <http://localhost:3000> with the
library rebuilding in watch mode alongside it.

## Scripts

Run from the repo root; Turborepo fans each one out to every package.

| Command | Description |
| --- | --- |
| `pnpm dev` | Library in watch mode + website dev server |
| `pnpm build` | Build the library, then the website |
| `pnpm typecheck` | `tsc --noEmit` across the workspace |
| `pnpm clean` | Remove build output, caches, and `node_modules` |

To target one package, use a filter:

```bash
pnpm --filter @ghosty-lab/ui build
pnpm --filter @ghosty-lab/web dev
```

## The component library

`packages/ui` is ESM-only and ships two entry points:

```ts
import { Button, Card, cn } from "@ghosty-lab/ui";
```

```css
@import "@ghosty-lab/ui/styles.css"; /* design tokens */
```

React and React DOM are peer dependencies, so consumers bring their own copy.
[`@base-ui/react`](https://base-ui.com) is a regular dependency — it is bundled into the
dependency tree, not something consumers install themselves.

### Base UI underneath

Components are thin, styled wrappers around [Base UI](https://base-ui.com) primitives
rather than hand-rolled markup, so keyboard behavior, focus management, and ARIA come
from a library that is tested against those cases. Two consequences worth knowing:

**Every component takes a `render` prop.** It replaces the rendered element, which is how
you compose a component with a router link without nesting a `<button>` inside an `<a>`:

```tsx
<Button nativeButton={false} render={<Link to="/components" />}>Browse</Button>
```

Pass `nativeButton={false}` whenever `render` produces something other than a `<button>`,
so Base UI adds the `role` and keyboard handling that element is missing. `render` also
accepts a callback that receives the element props and the component state:

```tsx
<Button render={(props, state) => <button {...props} data-loading={state.disabled} />} />
```

**State shows up as `data-*` attributes.** A disabled `Button` carries `data-disabled`,
which is what the built-in disabled styling keys off — so it applies whether the button is
natively disabled or `focusableWhenDisabled`.

Base UI has no Card primitive; `Card`, `CardTitle`, and `CardDescription` are built with
its [`useRender`](https://base-ui.com/react/utils/use-render) hook so they expose the same
`render` prop as everything else.

### Styling model

Components are styled with plain Tailwind utility classes and merge an incoming
`className` through [`tailwind-merge`](https://github.com/dcastil/tailwind-merge), so any
utility can be overridden at the call site:

```tsx
<Button variant="secondary" className="w-full rounded-none" />
```

`className` also accepts Base UI's callback form, for classes that depend on state:

```tsx
<Button className={(state) => (state.disabled ? "grayscale" : "")} />
```

### Color

Design tokens live in `src/styles.css` as a Tailwind v4 `@theme` block: two color ramps
and `rounded-ghost`.

**`ghosty-labz-green`** is the brand color — `rgb(157, 227, 80)` / `#9de350`. It is what
`Button`'s `primary` variant fills with, what the site's active nav link underlines with,
and what focus rings are drawn in. The bare `ghosty-labz-green` utility is the brand color
exactly; the numbered steps hold its hue and vary lightness for interaction states:

| Token | Use |
| --- | --- |
| `ghosty-labz-green` (= `-400`) | The brand color. Fills, accents. |
| `-50` / `-100` / `-200` | Tinted backgrounds. |
| `-500` / `-600` | Hover and active states for a `-400` fill. |
| `-700` | The lightest step usable for focus rings, borders, and icons (3.3:1 on a pale background). |
| `-900` / `-950` | Brand-colored text at body size (7.9:1). |

It is a *light* green, which constrains how it can be used: pair fills with
`text-ghost-950`, never `text-white` — dark ink gives 12.6:1 where white gives 1.6:1 and
fails WCAG outright. The same goes for anything that must clear a contrast floor against
the page: start at `-700`, not at the brand color itself.

**`ghost-*`** is the neutral ramp — page background, borders, body text, and the
`secondary` and `ghost` button variants.

Because Tailwind generates CSS by scanning source files, an app consuming this library
must point Tailwind at the component source. `apps/web/src/styles/app.css` shows the
pattern:

```css
@import "tailwindcss";
@import "@ghosty-lab/ui/styles.css";
@source "../../../../packages/ui/src";
```

### Adding a component

1. Check whether [Base UI](https://base-ui.com/react/overview/quick-start) has a primitive
   for it. If it does, wrap that; if it does not, build the element with `useRender` and
   `mergeProps` so it still accepts a `render` prop.
2. Create `packages/ui/src/components/<name>.tsx`.
3. Re-export the component and its prop types from `packages/ui/src/index.ts`.
4. Add a demo section to `apps/web/src/routes/components.tsx`.

## The website

`apps/web` uses TanStack Start with file-based routing. Routes live in `src/routes`, and
`src/routeTree.gen.ts` is generated by the Vite plugin — it is committed so a fresh clone
typechecks before the first build.

`vite build` emits a client bundle plus a server bundle (`dist/server/server.js`) that
exports a `fetch` handler. `pnpm --filter @ghosty-lab/web start` serves the built output
locally via `vite preview`; deploying to a specific host means adding the matching
TanStack Start deployment adapter.

## Requirements

- Node.js >= 20
- pnpm 10 (pinned via `packageManager`)
