// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import endpointCard from "./endpoint-card.html?raw"

const METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE"]

const render = ({ method, path, scope, role }) => {
  const template = document.createElement("template")
  template.innerHTML = endpointCard.trim()
  const el = template.content.firstElementChild

  el.querySelector(".endpoint-card__body > .tag").textContent = method
  el.querySelector(".endpoint-card__path").textContent = path

  // An empty scope or role removes that tag, and the row if both are empty
  const tags = el.querySelector(".endpoint-card__tags")
  const [scopeTag, roleTag] = tags.children
  if (scope) scopeTag.textContent = scope
  else scopeTag.remove()
  if (role) roleTag.textContent = role
  else roleTag.remove()
  if (!tags.children.length) tags.remove()

  return el.outerHTML
}

// Cards fill their container; this keeps the story at a typical card width
const cardWidth = (story) => `<div style="max-width: 24rem">${story()}</div>`

export default {
  title: "Components/Cards/Endpoint Card",
  tags: ["autodocs"],
  render,
  decorators: [cardWidth],
  parameters: {
    docs: {
      description: {
        component:
          "One API endpoint: its method, path and the access it needs. Built on the compact base card; the method, scope and role are Tags, unchanged. Long paths wrap rather than widening the card.",
      },
    },
  },
  argTypes: {
    method: {
      control: "select",
      options: METHODS,
    },
    path: { control: "text" },
    scope: {
      control: "text",
      description:
        "What the endpoint does, such as read or write. Leave empty to remove.",
    },
    role: {
      control: "text",
      description:
        "The role it needs, such as user or admin. Leave empty to remove.",
    },
  },
  args: {
    method: "GET",
    path: "/api/v1/clients/{client_id}",
    scope: "read",
    role: "user",
  },
}

export const Default = {}
