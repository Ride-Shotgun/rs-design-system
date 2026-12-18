// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth.
import notifications from "./notifications.html?raw"
import rail from "../rail/rail.html?raw"
import { initAll } from "../../init.js"
import { toElement } from "../../../.storybook/to-element.js"

// The bell comes from the Rail, so the count on it can be seen too
const bell = toElement(rail).querySelector('[popovertarget="notifications"]')

const render = ({ read }) => {
  const el = toElement(`<div>${bell.outerHTML}${notifications}</div>`)
  const panel = el.querySelector(".notifications")
  panel.classList.remove("popover--side")
  if (read) {
    panel
      .querySelectorAll(".notifications__item--unread")
      .forEach((item) => item.classList.remove("notifications__item--unread"))
    panel.querySelector('[value="unread"]').checked = true
  }
  el.addEventListener("click", (event) => {
    if (event.target.closest("a")) event.preventDefault()
  })
  initAll(el)
  return el
}

// Opens it for design review; in the docs it starts closed
const open = ({ canvasElement }) =>
  canvasElement.querySelector("[popovertarget]").click()

export default {
  title: "Components/Feedback/Notifications",
  tags: ["autodocs"],
  render,
  parameters: {
    // Each story gets its own frame in the docs: it opens over the page, and
    // its ids have to be unique
    docs: { story: { inline: false, height: "34rem" } },
  },
  argTypes: { read: { name: "all read", control: "boolean" } },
  args: { read: false },
}

export const Default = {}

export const Open = { play: open }

export const NothingNew = { args: { read: true }, play: open }
