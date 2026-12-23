# To do

Design work outstanding in the design system: what's left to build in this
phase, provisional UI that needs a proper design review, and elements that
don't have a design yet.

## Still to build in this phase

- [ ] **Progress charts.** The Monitor Card's sparkline has no chart
      colour token and uses `--rs-color-text-subtle`; decide chart colours
      here and apply them to the sparkline too.
- [ ] **Login panel.**
- [ ] **Global header.**
- [ ] **App-specific sub-headers.**
- [ ] **App-specific sidebars.**

The header, sub-headers and sidebars replace the demo **Layouts › App
Shell** (`src/layouts/app-shell/`), which isn't shipped. Move its CSS into
`src/index.css` once it's a real layout, or remove it.

## Housekeeping

- [ ] **Commit the work in progress.** Cards, Card Grid, Tabs, Modal,
      Drawer, Menu, Empty State, the Form Field story and their token
      changes are all uncommitted.
- [ ] **Check in a browser.** These were only checked with lint and a
      Storybook build, never looked at:
  - [ ] Modal and Drawer opening and closing for real (`showModal()`,
        Escape, focus return, page scroll lock, the drawer's slide-in and
        reduced motion).
  - [ ] Menu opening from its button, its position next to the button, and
        flipping above it near the bottom of the window.
  - [ ] Card Grid columns at different widths.
  - [ ] Every new component in the dark theme.
- [ ] **Browser support.** Invoker commands (`commandfor`), the Popover API
      and CSS anchor positioning are recent. Confirm the browsers the
      internal tools need; if any are older, add a small opt-in script
      like `combobox.js`.
- [ ] **Move combined examples to Patterns** (agreed, deferred): delete
      confirmation (Modal), edit form in a modal, user menu, status filter
      (Menu).

## Needs design review

These were put together from existing tokens and the direction of the
other form fields, without a design to work from. They work and are
accessible, but the visual design hasn't been signed off.

### Form Hint — `src/components/form-hint/`

- [ ] **Review the design.**
- Current: extra-small regular text in `--rs-color-text-default`, placed
  directly under the control with an `xs` gap (`--rs-form-message-margin-top`).
- Placement: under the control. Some systems put hints between the label
  and the control instead; decide which.
- Colour: `--rs-color-text-subtle` was the first choice but fails WCAG AA
  for small text (about 3.7:1 on the page background; 4.5:1 needed), so
  `--rs-color-text-default` is used instead (about 9.6:1).

### Form Error — `src/components/form-error/`

- [ ] **Review the design.**
- Current: a filled red block sized to its text, using the existing
  `--rs-form-error-bg` and `--rs-form-error-text` tokens (white on red,
  about 6.4:1). Extra-small bold text, `xs`/`sm` padding, `xs` radius,
  same `xs` gap under the control as the hint.
- Order: when both are shown, the hint comes first and the error last.
- Open questions: add an icon? Should the error replace the hint rather
  than sit under it? Does it need a visually hidden "Error:" prefix for
  screen readers?

Both can be reviewed in context in **Patterns › Form** (With Errors story).

### Combobox — `src/components/combobox/`

The input is a standard Text Input, so it follows the other fields. The
dropdown (the popup list) was put together without a design.

- [ ] **Style the dropdown.** Design each part, then update
      `combobox.css` and the `--rs-combobox-*` tokens to match:
  - [ ] **Popup**: currently `xs` gap below the input, raised surface,
        form-field border, `sm` radius, `xs` padding. Needs a shadow?
        (There are no shadow tokens yet.)
  - [ ] **Options**: currently small regular text with `xs`/`sm`
        padding and an `xs` radius. Bold like field text?
  - [ ] **Hover and keyboard-highlighted option**: currently share the
        `surface-hover` background. Should they differ?
  - [ ] **Chosen option**: currently a blue tick on the right. Also give
        it a background (`surface-selected` exists)?
  - [ ] **No results message**: currently small text in the hint colour.
  - [ ] **Maximum height**: the list scrolls past `15rem`; confirm.
  - [ ] **Dark mode**: check every part above in the dark theme.
- [ ] **Test the behaviour** (`combobox.js`, the Interactive story).
      Accessibility checks come after the design system's framework is in
      place.
  - [x] **Mouse**: clicking into the input toggles the dropdown.
  - [ ] **Keyboard**
  - [ ] **Screen reader** (VoiceOver, NVDA)
- [x] **Z-index for popups**: the popup uses `--rs-z-dropdown` (15), between
      `--rs-z-nav` (10) and `--rs-z-modal` (20).
- [ ] **Client initials badge**: the reference design shows a coloured
      circle with initials before each option. That's a separate
      component with no design or colour tokens yet; options can hold it
      once it exists.

### Tag — `src/components/tag/`

- [ ] **Long code tags**: tags don't wrap or shorten, so a long service name
      can overflow a narrow space. Decide how to shorten them; the end is
      the part that differs, so it should stay visible.

### Table — `src/components/table/`

- [ ] **Bulk actions**: what people can do with the ticked rows, and
      whether that needs a "3 selected" bar.
- [ ] **Favourite star**: left out for now. Needs a design, including hover and
      "is a favourite" states.
- [ ] **Row actions**: a "…" button and menu at the end of each row. The
      Menu component now exists; add it to the table.
- [ ] **Person cell**: photo, name and email. Needs an Avatar component.
- [ ] **Empty state**: the Empty State component now exists; add a table
      example using it.
- [ ] **Loading state**, and page controls for long lists.
- [ ] **Row hover transition**: `table.css` hardcodes `0.2s ease-in-out`.
      Motion tokens now exist (`--rs-duration-md`, `--rs-easing-out`);
      decide whether to use them or add a shorter duration.

### Info table — `src/components/info-table/`

- [ ] **Hide empty fields**: a button to show or hide rows without a value.
- [x] **Drawer**: the panel this will often sit in. Now **Components ›
      Overlays › Drawer**.

### Cards — `src/components/card/` and the card types

- [ ] **Review the designs.** Built from the audit screenshot using the
      base `.card`; not signed off.
- [ ] **Stat card accent bar**: the "All people" example has a coloured bar
      along the bottom. Keep it as a stat card option, or drop it?
- [ ] **Endpoint method colours**: GET, POST, PATCH, DELETE are neutral
      code tags. The apps colour them; decide whether HTTP methods may use
      the status colours.
- [ ] **Endpoint role icon**: the shield icon on the role tag is left out,
      so scope and role tags look the same.
- [ ] **Monitor card status**: shown with the Service Status pill rather
      than a bare dot; the instance count (2/2) is a metric, not a badge.
      Confirm.
- [ ] **Card title heading level**: the examples use `<h3>`; apps should
      choose the level for the page.
- [ ] **Card Grid minimum width**: `--rs-size-card-min` (16rem) sets when
      columns drop; confirm.

### Tabs — `src/components/tabs/`

- [ ] **Review the designs** of the pill, pill-with-icon and text styles,
      including the small size against the primary button.

### Modal and Drawer — `src/components/modal/`

- [ ] **Review the designs**: widths (`sm` 25rem, `md` 37.5rem, `lg`
      56rem), header, footer band and the alert variant.
- [ ] **Backdrop click**: doesn't close the modal. Should it for
      informational modals?
- [ ] **Drawer motion**: `--rs-duration-md` (250ms) and `--rs-easing-out`
      are new tokens; confirm.

### Menu — `src/components/menu/`

- [ ] **Review the design.** It matches the Combobox list; both may need a
      shadow (see Tokens).
- [ ] **Closing after an action**: buttons in a menu don't close it. Apps
      call `hidePopover()` or add `popovertargetaction="hide"`; document
      which.
- [ ] **Keyboard**: Tab moves between items. Confirm arrow keys aren't
      needed.
- [ ] **User menu trigger**: a plain "User name" button until there's an
      Avatar component.

### Empty State — `src/components/empty-state/`

- [ ] **Review the design.**

### Colours

- [ ] **Project status colours**: matched to the general status colours by
      meaning, as the original values weren't available. Confirm each one,
      especially Cancelled, which is the same red as Archive failed. The
      mapping is in `src/components/status/status.css`.
- [ ] **Secondary stroke border in dark mode**: dark blue on near-black, so
      it's hard to see. Affects every `.btn--secondary-stroke`, including
      the filters in **Patterns › Active Filters**. Needs a dark value for
      `--rs-btn-secondary-stroke-border-color` and its hover.

## Not designed yet

Elements and states that need their own styling, with no design or tokens
yet.

### Form fields

- [ ] **Space between form fields**: `--rs-form-gap` (`space-lg`) in
      **Patterns › Form** (`src/patterns/form/`) is provisional; review.
- [ ] **Form width**: fields fill their container, which is very wide on
      large screens. Decide on a maximum width for forms.
- [ ] **Review the disabled state**: fields, checkboxes, radios and buttons
      use provisional greys (`--rs-color-surface-disabled`,
      `--rs-color-text-disabled`, `--rs-color-border-disabled`). Check both
      themes.
- [ ] **Read-only state** for fields.
- [ ] **Toggle switch** for on/off settings.
- [ ] **File upload**: the native input looks very different in each
      browser.
- [ ] **Input prefix and suffix**: units or currency inside the field
      ("£", "kg").
- [ ] **Date and time inputs**: check `type="date"` and `type="time"` with
      `form-field text-input`, and add stories.

### Tokens and decisions

- [ ] **Checkbox checked state**: uses semantic tokens directly
      (`--rs-color-interactive-primary`, `--rs-color-text-inverse`); add
      `--rs-checkbox-*` component tokens, and confirm blue rather than pink.
- [ ] **Select chevron colour**: `--rs-form-select-icon-color` points at
      `interactive-accent` (pink) as the nearest match to the reference's
      `hsl(1, 100%, 69%)`; confirm.
- [ ] **`--rs-color-text-subtle` contrast**: fails WCAG AA for small text
      in light mode, and is used for placeholders and breadcrumb
      links. Card text, card meta, the Empty State text and menu labels
      also use it.
- [ ] **Large icon size**: there's no token for app icons or large icons.
      `--rs-size-control-md` (2.5rem) stands in for the Service Card icon,
      the Modal alert icon and the Empty State icon.
- [ ] **Shadows**: there are no shadow tokens. The Menu and Combobox
      popups are separated from the page by a border only.
- [ ] **Chart colours**: see Progress charts above.
