// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import breadcrumbs from "./breadcrumbs.html?raw"

export default {
  title: "Components/Navigation/Breadcrumbs",
  tags: ["autodocs"],
  render: () => breadcrumbs.trim(),
}

export const Default = {}
