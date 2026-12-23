// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import statCard from "./stat-card.html?raw"

const render = ({ label, value, meta }) => {
  const template = document.createElement("template")
  template.innerHTML = statCard.trim()
  const el = template.content.firstElementChild

  el.querySelector(".card__text").textContent = label
  el.querySelector(".stat-card__value").textContent = value

  const sub = el.querySelector(".card__meta")
  if (meta) sub.textContent = meta
  else sub.remove()

  return el.outerHTML
}

// Cards fill their container; this keeps the story at a typical card width
const cardWidth = (story) => `<div style="max-width: 20rem">${story()}</div>`

export default {
  title: "Components/Cards/Stat Card",
  tags: ["autodocs"],
  render,
  decorators: [cardWidth],
  parameters: {
    docs: {
      description: {
        component:
          "One headline figure with a label and an optional sub-line. Built on the base card: the label and sub-line use `.card__text` and `.card__meta`, and only `.stat-card__value` is new.",
      },
    },
  },
  argTypes: {
    label: { control: "text" },
    value: { control: "text" },
    meta: {
      name: "Sub-line",
      control: "text",
      description: "`.card__meta`. Leave empty to remove.",
    },
  },
  args: {
    label: "All people",
    value: "29",
    meta: "27 staff · 2 external",
  },
}

export const Default = {}
