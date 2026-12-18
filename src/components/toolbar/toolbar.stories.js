// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import toolbar from "./toolbar.html?raw"

export default {
  title: "Components/Layout/Toolbar",
  tags: ["autodocs"],
  render: () => toolbar.trim(),
}

export const Default = {}
