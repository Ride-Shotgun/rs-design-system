// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import dialog from "./dialog.html?raw"
import { initDialog } from "./dialog.js"

// Opens it for design review; in the docs it starts closed
const open = ({ canvasElement }) =>
  canvasElement.querySelector("[commandfor]").click()

const render = ({ size, longBody }) => {
  const el = document.createElement("div")
  el.innerHTML = dialog.trim()
  const dialogEl = el.querySelector("dialog")
  if (size !== "md") dialogEl.classList.add(`dialog--${size}`)
  if (longBody) {
    const body = el.querySelector(".dialog__body")
    // It scrolls, so people need to reach it with the keyboard
    body.setAttribute("tabindex", "0")
    body.innerHTML = `<div class="stack">${"<p>Long content scrolls here, between the title and the actions, so both stay in view however much there is to read.</p>".repeat(
      12
    )}</div>`
  }
  initDialog(dialogEl)
  return el
}

export default {
  title: "Components/Feedback/Dialog",
  tags: ["autodocs"],
  render,
  parameters: {
    // Each story gets its own frame in the docs: it opens over the page, and
    // its ids have to be unique
    docs: { story: { inline: false, height: "26rem" } },
  },
  argTypes: {
    size: {
      control: {
        type: "inline-radio",
        labels: { sm: "Small", md: "Default", lg: "Large" },
      },
      options: ["sm", "md", "lg"],
    },
    longBody: { name: "long content", control: "boolean" },
  },
  args: { size: "md", longBody: false },
}

export const Default = {}

export const Open = { play: open }

export const LongContent = { args: { longBody: true }, play: open }
