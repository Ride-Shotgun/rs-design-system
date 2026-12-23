# Context

Background for anyone (person or AI agent) picking up work on the Ride
Shotgun design system. Rules live in `AGENTS.md`; outstanding work lives in
`TODO.md`.

## What this is

A design system of tokens and components for Ride Shotgun's internal tools
(Dash, DAM, AI Studio and others). Components are plain HTML + CSS, with a
small amount of optional JS. No framework has been chosen.

The package will be installed as a dependency by the apps. It ships only
CSS, HTML and JS from `dist/`; apps don't need Storybook. Storybook is the
documentation site, deployed to GitHub Pages from `main`.

## Structure

| Path                     | What's in it                                                                    |
| ------------------------ | ------------------------------------------------------------------------------- |
| `tokens/*.json`          | DTCG token source of truth: primitives, semantic and component, light and dark. |
| `src/tokens/generated/`  | CSS built from the JSON by `npm run tokens`. Never edit; Prettier ignores it.   |
| `src/base/`              | Reset and base spacing.                                                         |
| `src/foundations/`       | Storybook docs pages for tokens, generated from the JSON.                       |
| `src/components/`        | One folder per component: `.css`, one or more `.html` examples, `.stories.js`.  |
| `src/patterns/`          | Arrangements of components with layout-only CSS.                                |
| `src/layouts/`           | Page regions. Only a demo App Shell so far, not shipped.                        |
| `src/reference/`         | CSS from the starter project, used as reference only. Not imported anywhere.    |
| `src/index.css`          | Imports everything that ships. A new component's CSS must be added here.        |
| `src/index.js`           | Package entry. Exports the JS behaviours (combobox, table).                     |
| `.storybook/preview.css` | Story-only chrome (preview wrappers). Never shipped.                            |

## Storybook groups

- **Foundations**: tokens (colour, type, scales, z-index, component tokens).
- **Components**: one styled block with its own structure, whatever it
  holds. Sub-groups: Actions, Navigation, Forms, Status and labels, Data
  display, Feedback, Overlays, Cards.
- **Patterns**: existing components arranged for a job, adding only layout
  (Button Group, Form, Checkbox/Radio Group, Active Filters, Card Grid).
- **Layouts**: page regions (header, sidebar, main). Demo only so far.

Sidebar order is set by `storySort` in `.storybook/preview.js`.

## How stories are written

- The component's `.html` file is the source of truth, imported with
  `?raw`. Stories change it with args; they don't rewrite the markup.
- One `Default` story with controls for options. Different real-world
  content is shown as separate named stories (as Table and Modal do), not
  as a control.
- Overlays (Modal, Drawer, Menu) are shown open and static in the preview,
  inside a story-only wrapper. "Show code" strips the wrapper and the
  `open` attribute.
- Story-only widths (e.g. a `20rem` card wrapper) are in decorators only.
  Components have no fixed widths.
- The running dev server doesn't always pick up a new component folder or
  a file caught mid-write. Restart Storybook, or re-save the story file.

## Platform choices

Native browser features are used before JS:

- Modal and Drawer: `<dialog>` with `showModal()`, opened and closed with
  invoker commands (`commandfor` / `command`).
- Menu: the Popover API with CSS anchor positioning.
- Tabs: links with `aria-current`, or toggle buttons with `aria-pressed`.

These are recent features (see TODO for browser support checks).

## Commands

| Command                   | Does                                                      |
| ------------------------- | --------------------------------------------------------- |
| `npm run storybook`       | Builds tokens, then runs Storybook on port 6006.          |
| `npm run tokens`          | Rebuilds `src/tokens/generated/` from `tokens/*.json`.    |
| `npm run lint:css`        | Stylelint. Must have no errors before a task is finished. |
| `npm run build`           | Builds tokens and the package into `dist/`.               |
| `npm run build-storybook` | Builds the static docs site.                              |

A pre-commit hook runs lint-staged (Stylelint fix and Prettier).

## Current phase

Built so far: foundations; actions (Button, Text Button); navigation
(Tabs); forms (Form Field, Text Input, Textarea, Select, Search, Combobox,
Checkbox, Radio, Label, Hint, Error); status and labels (Status, Service
Status, Project Status, Tag); data display (Table, Info Table); feedback
(Empty State); overlays (Modal, Drawer, Menu); cards (Card, Stat, Service,
Monitor, Endpoint, Collection, Asset); patterns listed above.

Still to build in this phase, and everything waiting on review, is in
`TODO.md`.
