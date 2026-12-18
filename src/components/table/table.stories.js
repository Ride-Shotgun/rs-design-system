// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import table from "./table.html?raw"

export default {
  title: "Components/Data Display/Table",
  tags: ["autodocs"],
  render: () => table.trim(),
}

export const Default = {}

// Narrower than its content: the table scrolls, not the page
export const Scrolling = {
  decorators: [(story) => `<div style="max-width: 20rem">${story()}</div>`],
}
