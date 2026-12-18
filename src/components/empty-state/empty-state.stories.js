// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import emptyState from "./empty-state.html?raw"
import { toElement } from "../../../.storybook/to-element.js"

const render = ({ title, description, action }) => {
  const el = toElement(emptyState)
  el.querySelector(".empty-state__title").textContent = title
  el.querySelector(".empty-state__description").textContent = description
  if (action) el.querySelector(".btn").textContent = action
  else el.querySelector(".empty-state__actions").remove()
  return el.outerHTML
}

export default {
  title: "Components/Data Display/Empty State",
  tags: ["autodocs"],
  render,
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    action: { control: "text" },
  },
  args: {
    title: "No projects yet",
    description: "Projects you create or join will appear here.",
    action: "New project",
  },
}

export const Default = {}

export const NoResults = {
  args: {
    title: "No projects match “winter”",
    description: "Check the spelling or try fewer words.",
    action: "Clear search",
  },
}
