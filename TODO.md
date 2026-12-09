# To do

Design work outstanding in the design system: provisional UI that needs a
proper design review, and elements that don't have a design yet.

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
- [ ] **Test the behaviour** (`combobox.js`, the Interactive story) with
      a keyboard, a mouse and a screen reader (VoiceOver, NVDA). It
      hasn't been tested in a browser yet.
- [ ] **Z-index for popups**: there's no token between `--rs-z-nav` (10)
      and `--rs-z-modal` (20), so the popup has no z-index and may sit
      under later positioned content. Add a `--rs-z-dropdown` (or
      similar) token.
- [ ] **Client initials badge**: the reference design shows a coloured
      circle with initials before each option. That's a separate
      component with no design or colour tokens yet; options can hold it
      once it exists.

## Not designed yet

Elements and states that need their own styling, with no design or tokens
yet.

### Form fields

- [ ] **Space between form fields**: `--rs-form-gap` (`space-lg`) in
      **Patterns › Form** (`src/patterns/form/`) is provisional; review.
- [ ] **Form width**: fields fill their container, which is very wide on
      large screens. Decide on a maximum width for forms.
- [ ] **Disabled and read-only states** for every field, checkbox and
      radio. There are no disabled tokens (colour or opacity) yet.
- [ ] **Toggle switch** for on/off settings.
- [ ] **Indeterminate checkbox**: the "some selected" state, for "select
      all" above a table.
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
      in light mode, and is used for placeholders, breadcrumb links and table
      headers.
