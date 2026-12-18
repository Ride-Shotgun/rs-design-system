// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import avatar from "./avatar.html?raw"
import { toElement } from "../../../.storybook/to-element.js"

// A drawn placeholder, so the story needs no real photo
const PICTURE = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#9aa4c4"/><circle cx="20" cy="15" r="7" fill="#fff"/><path d="M6 40a14 14 0 0 1 28 0" fill="#fff"/></svg>'
)}`

const render = ({ size, name, picture }) => {
  const el = toElement(avatar)
  if (size !== "md") el.classList.add(`avatar--${size}`)

  if (picture) {
    el.removeAttribute("role")
    el.removeAttribute("aria-label")
    el.innerHTML = `<img class="avatar__img" src="${PICTURE}" alt="" />`
    el.firstElementChild.alt = name
  } else {
    el.setAttribute("aria-label", name)
    el.textContent = name
      .split(" ")
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
  }
  return el.outerHTML
}

export default {
  title: "Components/Data Display/Avatar",
  tags: ["autodocs"],
  render,
  argTypes: {
    size: {
      control: {
        type: "inline-radio",
        labels: { sm: "Small", md: "Default", lg: "Large" },
      },
      options: ["sm", "md", "lg"],
    },
    name: { control: "text" },
    picture: { control: "boolean" },
  },
  args: { size: "md", name: "Alex Morgan", picture: false },
}

export const Initials = {}

export const Picture = { args: { picture: true } }

export const Sizes = {
  render: (args) =>
    `<div class="stack stack--row stack--sm">\n${["sm", "md", "lg"]
      .map((size) => render({ ...args, size }))
      .join("\n")}\n</div>`,
}
