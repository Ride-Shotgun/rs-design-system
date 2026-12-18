# To do

Design work outstanding in the design system: provisional UI that needs a
proper design review, and elements that don't have a design yet.

## Needs design review

These were put together from existing tokens and the direction of the
other form fields, without a design to work from. They work and are
accessible, but the visual design hasn't been signed off.

### The look as a whole

Colours and fonts are this system's own. Shape, depth and motion follow the
dashboard: neutral pages, soft shadows, small corners, and glass only on what
floats. **Foundations › Principles** has the rules.

- [ ] **Review it** in **Layouts › App Shell**, in light and dark. What's
      different from how this system started:
  - Buttons, tabs, badges and search are fully rounded; cards have 12px
    corners, fields 8px.
  - Primary buttons have dark text (`--rs-color-text-on-accent`). White on
    this pink is 2.9:1, and 4.5:1 is needed.
  - Pink text in light mode is darker (`--rs-color-text-accent`), for the
    same reason.
  - Text in fields and labels is medium or regular, not bold. Headings sit a
    little tighter.
  - The focus ring is blue, not pink, so it isn't mistaken for a button.
  - The arrow in a Select is grey, not pink.
  - Dark mode has lighter greys, its own lighter blue
    (`--rs-color-interactive-primary`) and softer status colours.
  - Search has no red button any more. Its HTML changed: copy it again from
    **Components › Forms › Search**.
- [ ] **Load Inter Tight 500** wherever the system is used. Buttons, tabs and
      labels use it.

### Colour themes — `tokens/themes.json`

- [ ] **Review the ten themes** in **Foundations › Colour › Themes**, and
      decide which ones to offer. They keep the Ride Shotgun kit's hues;
      lightness was adjusted so text passes WCAG AA.

### Glass and the window's colours

- [ ] **Review both** in **Layouts › App Shell** and in **Foundations ›
      Depth and glass**, in light, dark and a few themes.
  - Menus, dialogs, toasts and bars are glass; everything you read is solid.
  - Behind the page, the brand theme has a little pink, violet and blue
    (`--rs-color-backdrop-*`). It's new, so check it against the brand
    guidelines.
- [ ] **Look at it in Safari and Firefox.** Behaviour is tested in both, but
      their test builds don't draw the blur behind glass, so nobody has seen
      it there yet.
- [ ] **Try it on the slowest computer people use.** If glass is slow there,
      set `data-glass="off"` on `<html>`.

### The guidance

**Foundations**, **Guidelines** and the text on each component's page were
written together with the components. They give a reason for every rule, so a
rule can be argued with.

- [ ] **Read it as a team**, and agree on the rules that are decisions rather
      than facts: one primary button per page, sentence case, the order of
      the Rail, undo instead of a question where it's possible.
- [ ] **Two pages overlap with newer ones.** Scales repeats the values from
      **Layout and spacing** and **Size and shape**, and Z-index those from
      **Depth and glass**. Keep them for looking values up, or remove them.

### Touch sizes — `src/tokens/base.css`

- [ ] **Give 44px a name.** On touch screens the small control size is
      `2.75rem`, typed in, because no size token has that value.
- [ ] **Try the shell on a real phone**, with a thumb. The tab bar's "More"
      and the account menu are the ones to look at.

### Layout, data display, overlays and navigation

Everything in Storybook under Layout, Data Display, Feedback and Navigation,
plus Dropdown Menu and Date Picker. Rail, Tab Bar, Stat and Detail List follow
the dashboard's navigation, its numbers and its client panel.

- [ ] **Review the design** in light, dark and a colour theme.
- [ ] **Test with screen readers** (VoiceOver, NVDA) and on a touch screen.
      `npm test` covers the rest: WCAG checks on every story, and mouse and
      keyboard in Chrome, Firefox and Safari's engine.

### Form Hint — `src/components/form-hint/`

- [ ] **Review the design.**
- Current: extra-small regular text in `--rs-color-text-default`, placed
  directly under the control with an `xs` gap (`--rs-form-message-margin-top`).
- Placement: under the control. Some systems put hints between the label
  and the control instead; decide which.
- Colour: `--rs-color-text-subtle` was the first choice but failed WCAG AA
  for small text, so `--rs-color-text-default` is used instead. Subtle has
  since been darkened and passes, so decide which to keep.

### Form Error — `src/components/form-error/`

- [ ] **Review the design.**
- Current: a filled red block sized to its text, using the existing
  `--rs-form-error-bg` and `--rs-form-error-text` tokens (white on red,
  about 6.4:1). Extra-small medium text, `xs`/`sm` padding, `sm` radius,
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
  - [ ] **Popup**: currently the same as a menu: glass, `lg` radius, `xs`
        padding and the overlay shadow, `xs` below the input.
  - [ ] **Options**: currently small regular text with `xs`/`sm`
        padding and a `md` radius.
  - [ ] **Hover and keyboard-highlighted option**: currently share the
        `surface-hover` background. Should they differ?
  - [ ] **Chosen option**: currently a blue tick on the right. Also give
        it a background (`surface-selected` exists)?
  - [ ] **No results message**: currently small text in the hint colour.
  - [ ] **Maximum height**: the list scrolls past `15rem`; confirm.
  - [ ] **Dark mode**: check every part above in the dark theme.
- [ ] **Test the behaviour** (`combobox.js`, the Interactive story) with
      a screen reader (VoiceOver, NVDA). Keyboard and mouse work.
- [ ] **Client initials badge**: the reference design shows a coloured
      circle with initials before each option. Avatar now exists; try it in
      the options, and decide whether it needs colours per client.

## Not designed yet

Elements and states that need their own styling, with no design or tokens
yet.

### Form fields

- [ ] **Space between form fields**: `--rs-form-gap` (`space-lg`) in
      **Patterns › Form** (`src/patterns/form/`) is provisional; review.
- [ ] **Form width**: fields fill their container, which is very wide on
      large screens. Decide on a maximum width for forms.
- [ ] **Disabled and read-only states** for every field, checkbox and
      radio. Buttons and the switch use `--rs-opacity-disabled`.
- [ ] **File upload**: the native input looks very different in each
      browser.
- [ ] **Input prefix and suffix**: units or currency inside the field
      ("£", "kg").
- [ ] **Chips**: the dashboard's forms use them for several short values in one
      field, such as a client's other names.
- [ ] **Time input**: check `type="time"` with `form-field text-input`, and
      add a story. Dates have the Date Picker.

### Behaviour

- [ ] **Unsaved changes**: a Dialog or Drawer with a form closes with Escape
      or Cancel without asking, and what was typed is gone. Decide whether it
      should ask, or keep a draft.

### Tokens and decisions

- [ ] **Checkbox checked state**: uses semantic tokens directly
      (`--rs-color-interactive-primary`, `--rs-color-text-inverse`); add
      `--rs-checkbox-*` component tokens, and confirm blue rather than pink.
