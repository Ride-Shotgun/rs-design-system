# AGENTS.md

Rules for AI agents working in this repository. Follow them for every change.

## Project

Ride Shotgun design system: tokens and components for internal tools.
Built with Vite and distributed as a package. Components are raw HTML + CSS
for now; no framework has been chosen.

Read `CONTEXT.md` for the project structure, Storybook groups and story
conventions, and `TODO.md` for outstanding work. Update `TODO.md` when a
task leaves something unresolved or resolves an item on it.

## Hard rules

- No Tailwind, CSS frameworks or utility-class systems.
- No new dependencies without asking first.
- Never edit `dist/` — it's build output.
- Run `npm run lint:css` and fix all errors before finishing a task.

## Working Practices

- Inspect existing code before making changes.
- Avoid unnecessary refactoring.
- Make small, focused changes.
- Explain significant architectural decisions.
- Preserve existing functionality.
- Do not run any write or edit terminal commands without prompting user
- Read terminal commands are OK

## Tokens

- Every custom property uses the `--rs-` prefix.
- Three tiers, in order: primitive → semantic → component.
  - Primitives (`--rs-color-blue-500`, `--rs-space-md`) are raw values.
    Never use colour primitives directly in component CSS; use a semantic or
    component token. Other primitives (spacing, sizes, type, radii, border
    widths, z-index) can be used directly.
  - Semantic tokens describe what a value does (`--rs-color-text-default`,
    `--rs-color-border-default`). Themes override these.
  - Component tokens follow `--rs-{component}-{property}-{variant}-{state}`
    and point at semantic tokens wherever possible.
- Never hardcode colours, spacing, radii, font sizes or z-indexes — use a token.
  If no suitable token exists, say so instead of inventing one.
- Dark mode is handled by overriding semantic tokens under
  `[data-theme="dark"]`. Don't write theme-specific component CSS unless
  the component really behaves differently in dark mode.
- Tokens are edited in `tokens/*.json`, then built with `npm run tokens`.
  Never edit `src/tokens/generated/`.
- Reuse existing tokens before adding new ones. When an existing token is
  used as a stand-in (e.g. `--rs-size-control-md` for a large icon), say
  so in a CSS comment and in `TODO.md`.

## Components, patterns and layouts

- A **component** has its own styled block and structure, whatever it
  contains. A **pattern** arranges existing components and adds only layout
  CSS. A **layout** is a page region.
- Each lives in its own folder under `src/components/`, `src/patterns/` or
  `src/layouts/`, with its CSS, `.html` example(s) and `.stories.js`.
- Add new CSS to `src/index.css` so it ships, and add new Storybook groups
  to `storySort` in `.storybook/preview.js`.
- Build on the base styles that already exist (e.g. every card is a
  `.card`, every overlay panel a `.modal`), not on copies of them.
- Prefer native HTML and browser features (`<dialog>`, `popover`, ARIA
  state attributes) to JS. Any JS is opt-in and exported from `src/index.js`.
- Components have no fixed widths; they fill their container.

## Stories

- Import the `.html` file with `?raw` and change it with args. Don't
  duplicate the markup in the story.
- One `Default` story with controls. Show different real-world content as
  separate named stories, not as a control.
- Story-only CSS goes in `.storybook/preview.css`, story-only widths in
  decorators. "Show code" must show only the markup an app would use.
- Check new stories with `npx storybook build -o <temp folder>`, outside
  the repo. The dev server may need restarting to show new folders.

## CSS

- BEM class naming (`.block__element--modifier`)
- Do not nest with `&__` and `&--`.
- Avoid bare element selectors nested inside components.
- Declaration order, with a blank line between groups:
  1. `content` (pseudo-elements only)
  2. Position
  3. Display / box model
  4. Decoration
  5. Typography
  6. Animation
  7. Overflow
  8. Other
- Prefer shorthands where possible; use `background-color` rather than
  `background` for a colour on its own.
- Let Prettier own formatting — don't hand-format against it.
