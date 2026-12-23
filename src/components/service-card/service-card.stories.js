// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import serviceCard from "./service-card.html?raw"

// Service Status modifier -> label, as in the Service Status story
const STATUSES = {
  online: "Online",
  degraded: "Degraded",
  offline: "Offline",
}

const render = ({ name, address, description, status, meta }) => {
  const template = document.createElement("template")
  template.innerHTML = serviceCard.trim()
  const el = template.content.firstElementChild

  el.querySelector(".card__title").textContent = name
  el.querySelector(".service-card__heading .card__meta").textContent = address
  el.querySelector(".service-card__description").textContent = description

  const pill = el.querySelector(".service-status")
  pill.classList.replace("service-status--online", `service-status--${status}`)
  pill.textContent = STATUSES[status]

  const owner = el.querySelector(".service-card__footer .card__meta")
  if (meta) owner.textContent = meta
  else owner.remove()

  return el.outerHTML
}

// Cards fill their container; this keeps the story at a typical card width
const cardWidth = (story) => `<div style="max-width: 20rem">${story()}</div>`

export default {
  title: "Components/Cards/Service Card",
  tags: ["autodocs"],
  render,
  decorators: [cardWidth],
  parameters: {
    docs: {
      description: {
        component:
          "One app or service with its icon, name, address, description and status. Built on the base card; the status is the Service Status component, unchanged. The description stops after two lines.",
      },
    },
  },
  argTypes: {
    name: { control: "text" },
    address: { control: "text" },
    description: { control: "text" },
    status: {
      control: { type: "inline-radio", labels: STATUSES },
      options: Object.keys(STATUSES),
    },
    meta: {
      name: "Footer meta",
      control: "text",
      description: "`.card__meta` in the footer. Leave empty to remove.",
    },
  },
  args: {
    name: "Service name",
    address: "service.example.dev",
    description:
      "A short description of what the service does and who uses it, cut off after two lines so cards in a grid stay the same height.",
    status: "online",
    meta: "Owner",
  },
}

export const Default = {}
