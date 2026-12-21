// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
//
// The styles are in ../status/status.css, shared by every status pill.
import projectStatus from "./project-status.html?raw"

// Modifier name -> label
const STATUSES = {
  draft: "Draft",
  "pre-production": "Pre-production",
  production: "Production",
  complete: "Complete",
  "auto-archived": "Auto-archived",
  archiving: "Archiving",
  archived: "Archived",
  "archive-failed": "Archive failed",
  cancelled: "Cancelled",
}

const render = ({ status }) => {
  const template = document.createElement("template")
  template.innerHTML = projectStatus.trim()
  const el = template.content.firstElementChild

  el.classList.replace("project-status--draft", `project-status--${status}`)
  el.textContent = STATUSES[status]

  return el.outerHTML
}

export default {
  title: "Components/Status and labels/Project Status",
  tags: ["autodocs"],
  render,
  argTypes: {
    status: {
      control: { type: "select", labels: STATUSES },
      options: Object.keys(STATUSES),
    },
  },
  args: {
    status: "draft",
  },
}

export const Default = {}

export const AllStatuses = {
  render: () =>
    Object.keys(STATUSES)
      .map((status) => render({ status }))
      .join("\n"),
  argTypes: {
    status: { table: { disable: true } },
  },
}
