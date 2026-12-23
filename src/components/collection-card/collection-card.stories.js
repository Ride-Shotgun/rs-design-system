// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import collectionCard from "./collection-card.html?raw"

// Shown in a frame with no image; the same icon as the table thumbnail
const PLACEHOLDER = `<svg class="card__media-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M4,5H20V19H4ZM4,16L9,11L13,15L16,12L20,16M15,9H15.01" /></svg>`

const render = ({ name, assets, projects, date, images }) => {
  const template = document.createElement("template")
  template.innerHTML = collectionCard.trim()
  const el = template.content.firstElementChild

  el.querySelector(".card__title").textContent = name
  const [count, summary, updated] = el.querySelectorAll(
    ".collection-card__details .card__meta"
  )
  count.textContent = assets
  summary.textContent = projects
  updated.textContent = date

  // Frames past the number of images show the placeholder icon
  el.querySelectorAll(".card__media").forEach((frame, i) => {
    if (i >= images) frame.innerHTML = PLACEHOLDER
  })

  return el.outerHTML
}

// Cards fill their container; this keeps the story at a typical card width
const cardWidth = (story) => `<div style="max-width: 24rem">${story()}</div>`

export default {
  title: "Components/Cards/Collection Card",
  tags: ["autodocs"],
  render,
  decorators: [cardWidth],
  parameters: {
    docs: {
      description: {
        component:
          "A group of assets, such as a folder or board, with a preview of up to four images. Built on the interactive base card, so the whole card is a link. Frames without an image show a placeholder icon.",
      },
    },
  },
  argTypes: {
    name: { control: "text" },
    assets: { name: "Asset count", control: "text" },
    projects: { name: "Summary", control: "text" },
    date: { control: "text" },
    images: {
      name: "Images",
      description:
        "How many preview frames have an image; the rest show the placeholder.",
      control: { type: "range", min: 0, max: 4, step: 1 },
    },
  },
  args: {
    name: "Collection name",
    assets: "11 assets",
    projects: "4 projects",
    date: "8 Apr",
    images: 4,
  },
}

export const Default = {}
