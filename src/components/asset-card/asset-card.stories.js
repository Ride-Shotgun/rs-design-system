// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import assetCard from "./asset-card.html?raw"

// Shown in a frame with no image; the same icon as the table thumbnail
const PLACEHOLDER = `<svg class="card__media-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M4,5H20V19H4ZM4,16L9,11L13,15L16,12L20,16M15,9H15.01" /></svg>`

const render = ({ name, type, updated, image }) => {
  const template = document.createElement("template")
  template.innerHTML = assetCard.trim()
  const el = template.content.firstElementChild

  // The title attribute keeps the full name when the text is cut short
  const title = el.querySelector(".asset-card__name")
  title.textContent = name
  title.setAttribute("title", name)

  el.querySelector(".tag").textContent = type
  el.querySelector(".asset-card__meta .card__meta").textContent = updated

  if (!image) el.querySelector(".card__media").innerHTML = PLACEHOLDER

  return el.outerHTML
}

// About the width of a card in an asset grid
const cardWidth = (story) => `<div style="max-width: 14rem">${story()}</div>`

export default {
  title: "Components/Cards/Asset Card",
  tags: ["autodocs"],
  render,
  decorators: [cardWidth],
  parameters: {
    docs: {
      description: {
        component:
          "One file with its thumbnail, name, type and when it last changed. Built on the interactive base card, so the whole card is a link; the type is a Tag. Long names are cut to one line, with the full name in the title attribute.",
      },
    },
  },
  argTypes: {
    name: { control: "text" },
    type: { control: "text" },
    updated: { name: "Updated", control: "text" },
    image: {
      control: "boolean",
      description: "Off shows the placeholder icon.",
    },
  },
  args: {
    name: "PJH01041_BLT_SPRING_SUMMER_STYLEBOARD.pdf",
    type: "Styleboard",
    updated: "46m ago",
    image: true,
  },
}

export const Default = {}
