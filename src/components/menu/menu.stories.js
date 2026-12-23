// Each example is a plain HTML file, imported as a string with Vite's ?raw:
// the button that toggles the menu, then the menu. The docs "Show code"
// panel displays it for copying.
//
//   menu.html         a row's actions, with icons, a hint and a danger item
//   menu-user.html    a user menu lined up with the button's end edge
//   menu-select.html  a single choice, with the selected item checked
//
// The stories show each menu open in place, below its button, so it can
// be seen without clicking; the button doesn't toggle it here. Styles for
// that are in .storybook/preview.css. In a page, the menu is hidden until
// the button opens it.
import menu from "./menu.html?raw"
import menuSelect from "./menu-select.html?raw"
import menuUser from "./menu-user.html?raw"

// Keep the previews static: clicking the button would otherwise open the
// real popover on top of the preview copy.
document.addEventListener(
  "click",
  (event) => {
    if (event.target.closest(".sb-menu-preview [popovertarget]")) {
      event.preventDefault()
    }
  },
  true
)

const preview = (html, { end = false } = {}) =>
  `<div class="sb-menu-preview${end ? " sb-menu-preview--end" : ""}">${html.trim()}</div>`

export default {
  title: "Components/Overlays/Menu",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          'A list of links and actions that opens next to the button that toggles it. It uses the `popover` attribute: the button has `popovertarget="id"`, and the browser opens it above everything, closes it on Escape or a click outside, and announces the button as expanded or collapsed. No JS.',
          "Each menu and its button share an anchor name, set with `anchor-name` and `position-anchor`, so the menu opens below the button and flips above it when there's no room. Add `.menu--end` to line it up with the button's end edge.",
          "Shown here open in place below each button; the button doesn't toggle it.",
        ].join("\n\n"),
      },
      source: {
        transform: (code) =>
          code
            .replace(/^<div class="sb-menu-preview[^"]*">/, "")
            .replace(/<\/div>$/, ""),
      },
    },
  },
}

// A row's actions: icons, a shortcut hint, separators and a danger item
export const Default = {
  render: () => preview(menu),
}

// Lined up with the button's end edge, as for an avatar at the top right,
// with a radio group in a section
export const UserMenu = {
  render: () => preview(menuUser, { end: true }),
}

// A single choice: the selected item has aria-current and a check
export const Selection = {
  render: () => preview(menuSelect),
}
