// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import drawer from "./drawer.html?raw"
import drawerRecord from "./drawer-record.html?raw"
import { initDialog } from "../dialog/dialog.js"

// Opens it for design review; in the docs it starts closed
const open = ({ canvasElement }) =>
  canvasElement.querySelector("[commandfor]").click()

const render = ({ start, html = drawer }) => {
  const el = document.createElement("div")
  el.innerHTML = html.trim()
  const dialogEl = el.querySelector("dialog")
  if (start) dialogEl.classList.add("drawer--start")
  initDialog(dialogEl)
  return el
}

export default {
  title: "Components/Feedback/Drawer",
  tags: ["autodocs"],
  render,
  parameters: {
    // Each story gets its own frame in the docs: it opens over the page, and
    // its ids have to be unique
    docs: { story: { inline: false, height: "28rem" } },
  },
  argTypes: { start: { name: "from the left", control: "boolean" } },
  args: { start: false },
}

export const Default = {}

export const Open = { play: open }

export const FromTheLeft = { args: { start: true }, play: open }

// What opens from a row in a table: the record, in detail lists
export const Record = {
  render: (args) => render({ ...args, html: drawerRecord }),
  play: open,
}
