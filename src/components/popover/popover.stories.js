// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import popover from "./popover.html?raw"

// Opens it for design review; in the docs it starts closed
const open = ({ canvasElement }) =>
  canvasElement.querySelector("[popovertarget]").click()

export default {
  title: "Components/Feedback/Popover",
  tags: ["autodocs"],
  render: () => popover.trim(),
  parameters: {
    // Each story gets its own frame in the docs: it opens over the page, and
    // its ids have to be unique
    docs: { story: { inline: false, height: "12rem" } },
  },
}

export const Default = {}

export const Open = { play: open }
