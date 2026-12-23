// Shared by modal.stories.js and drawer.stories.js, which show the same
// HTML files as a centred modal and as a drawer. Not part of the package.
//
// The stories show the dialog open in place, on a backdrop-coloured area,
// rather than calling showModal(): a real modal would cover the docs page
// and block the controls. The `open` attribute and the preview area are
// left out of "Show code", so the code is what goes in a page.
import checkboxGroup from "../../patterns/checkbox-group/checkbox-group.html?raw"

// Keep the previews static: the close buttons and the form would
// otherwise close the dialog, leaving an empty backdrop. The command event
// doesn't bubble, so it's caught on the way down.
const keepOpen = (event) => {
  if (event.target.closest?.(".sb-modal-preview")) event.preventDefault()
}
document.addEventListener("command", keepOpen, true)
document.addEventListener("submit", keepOpen)

// Enough options to make the body taller than the preview, so it scrolls
const WORKSPACES = [
  "34_ST_JOHN",
  "APEX_KITCHENS",
  "BOOTS",
  "EVE_SLEEP",
  "HOWDENS",
  "MOORES",
  "247_BLINDS",
  "WREN",
  "DFS",
  "MAGNET",
  "OMNIA",
  "SHARPS",
]

export const toElement = (html) => {
  const template = document.createElement("template")
  template.innerHTML = html.trim()
  return template.content.firstElementChild
}

// A checkbox group from the pattern's own HTML, with one option per workspace
export const workspaceGroup = () => {
  const group = toElement(checkboxGroup)
  const options = group.querySelector(".checkbox-group__options")
  const option = options.firstElementChild

  group.querySelector("legend").textContent = "Workspaces"
  options.replaceChildren(
    ...WORKSPACES.map((name) => {
      const copy = option.cloneNode(true)
      copy.querySelector("input").name = "workspaces"
      copy.querySelector("input").value = name
      copy.querySelector(".checkbox__label").textContent = name
      return copy
    })
  )

  return group
}

// Opens the dialog in place and, for a drawer, adds the modifier
export const openDialog = (html, { drawer = false } = {}) => {
  const el = toElement(html)
  el.setAttribute("open", "")
  if (drawer) el.classList.add("modal--drawer")
  return el
}

// The shell's own options, applied to the given dialog element
export const applyShellArgs = (el, { size, description, close, meta }) => {
  if (size !== "md") el.classList.add(`modal--${size}`)

  if (!description) {
    el.querySelector(".modal__description").remove()
    el.removeAttribute("aria-describedby")
  }

  if (!close) el.querySelector(".modal__close").remove()

  const metaEl = el.querySelector(".modal__meta")
  if (meta) metaEl.textContent = meta
  else metaEl.remove()

  return el
}

// Stand in for the backdrop; styles in .storybook/preview.css
export const modalBackdrop = (story) =>
  `<div class="sb-modal-preview">${story()}</div>`

export const drawerBackdrop = (story) =>
  `<div class="sb-modal-preview sb-modal-preview--drawer">${story()}</div>`

export const source = {
  excludeDecorators: true,
  transform: (code) => code.replace(/(<dialog\b[^>]*?)\s+open(="")?/, "$1"),
}

export const shellArgTypes = {
  size: {
    control: {
      type: "inline-radio",
      labels: { sm: "Small", md: "Default", lg: "Large" },
    },
    options: ["sm", "md", "lg"],
  },
  description: { control: "boolean" },
  close: { name: "Close button", control: "boolean" },
  meta: {
    name: "Footer meta",
    control: "text",
    description: "`.modal__meta`. Leave empty to remove.",
  },
}

export const shellArgs = {
  size: "md",
  description: true,
  close: true,
  meta: "No changes yet",
}

// For the alert, which the shell options don't apply to
export const hideShellArgs = Object.fromEntries(
  Object.keys(shellArgTypes).map((name) => [name, { table: { disable: true } }])
)
