// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
//
// The styles are in ../status/status.css, shared by every status pill.
import serviceStatus from "./service-status.html?raw"

// Modifier name -> label
const STATUSES = {
  online: "Online",
  degraded: "Degraded",
  offline: "Offline",
}

const render = ({ status }) => {
  const template = document.createElement("template")
  template.innerHTML = serviceStatus.trim()
  const el = template.content.firstElementChild

  el.classList.replace("service-status--online", `service-status--${status}`)
  el.textContent = STATUSES[status]

  return el.outerHTML
}

export default {
  title: "Components/Status and labels/Service Status",
  tags: ["autodocs"],
  render,
  argTypes: {
    status: {
      control: { type: "select", labels: STATUSES },
      options: Object.keys(STATUSES),
    },
  },
  args: {
    status: "online",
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
