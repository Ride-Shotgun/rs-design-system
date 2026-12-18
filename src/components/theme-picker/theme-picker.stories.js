// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth.
import themePicker from "./theme-picker.html?raw"
import rail from "../rail/rail.html?raw"
import { initAll } from "../../init.js"
import { toElement } from "../../../.storybook/to-element.js"

const button = toElement(rail).querySelector('[popovertarget="appearance"]')

const render = () => {
  const el = toElement(`<div>${button.outerHTML}${themePicker}</div>`)
  const panel = el.querySelector(".theme-picker")
  panel.classList.remove("popover--side")
  // Storybook has its own switch for this, so nothing is kept here
  panel.dataset.remember = "false"
  initAll(el)
  return el
}

// Opens it for design review; in the docs it starts closed
const open = ({ canvasElement }) =>
  canvasElement.querySelector("[popovertarget]").click()

export default {
  title: "Components/Navigation/Theme Picker",
  tags: ["autodocs"],
  render,
  parameters: {
    // Each story gets its own frame in the docs: it opens over the page, and
    // its ids have to be unique
    docs: { story: { inline: false, height: "26rem" } },
  },
}

export const Default = {}

export const Open = { play: open }
