// A pattern is plain HTML that composes existing components. The markup
// uses the component classes unchanged; the pattern only adds its own
// block (.active-filters) for layout.
//
// These stories show the layout only: removing a filter is up to the page.
import activeFilters from "./active-filters.html?raw"

const render = ({ count }) => {
  const template = document.createElement("template")
  template.innerHTML = activeFilters.trim()
  const el = template.content.firstElementChild

  el.querySelectorAll(".btn").forEach((btn, index) => {
    if (index >= count) btn.remove()
  })
  // "Clear all" only helps when there's more than one filter
  if (count < 2) el.querySelector(".text-btn").remove()

  return el.outerHTML
}

export default {
  title: "Patterns/Active Filters",
  tags: ["autodocs"],
  render,
  argTypes: {
    count: {
      name: "Number of filters",
      control: { type: "range", min: 1, max: 3, step: 1 },
    },
  },
  args: {
    count: 3,
  },
}

export const Default = {}

export const SingleFilter = {
  args: { count: 1 },
}
