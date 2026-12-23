// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import card from "./card.html?raw"

const render = ({ title, text, meta, compact }) => {
  const template = document.createElement("template")
  template.innerHTML = card.trim()
  const el = template.content.firstElementChild

  if (compact) el.classList.add("card--compact")

  // An empty arg removes that part, to show which parts are optional
  const parts = { title, text, meta }
  Object.entries(parts).forEach(([name, value]) => {
    const part = el.querySelector(`.card__${name}`)
    if (value) part.textContent = value
    else part.remove()
  })

  return el.outerHTML
}

// Cards fill their container; this keeps the story at a typical card width
const cardWidth = (story) => `<div style="max-width: 20rem">${story()}</div>`

export default {
  title: "Components/Cards/Card",
  tags: ["autodocs"],
  render,
  decorators: [cardWidth],
  parameters: {
    docs: {
      description: {
        component:
          "The base for every card type: surface, border, radius, padding, spacing and text roles. Card types add their own class next to `.card` and style only what is new to them.",
      },
    },
  },
  argTypes: {
    title: {
      control: "text",
      description: "`.card__title`. Leave empty to remove.",
    },
    text: {
      control: "text",
      description: "`.card__text`. Leave empty to remove.",
    },
    meta: {
      control: "text",
      description: "`.card__meta`. Leave empty to remove.",
    },
    compact: {
      control: "boolean",
      description: "`.card--compact`: less padding, for dense lists and grids.",
    },
  },
  args: {
    title: "Card title",
    text: "Supporting text that describes what the card is about.",
    meta: "Meta details",
    compact: false,
  },
}

export const Default = {}
