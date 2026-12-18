// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import grid from "./grid.html?raw"
import card from "../card/card.html?raw"
import { toElement } from "../../../.storybook/to-element.js"

const PROJECTS = [
  ["Spring campaign", "14 of 20 shots are finished."],
  ["Product launch film", "Waiting for client feedback."],
  ["Brand refresh", "Edit starts on Monday."],
  ["Training videos", "Sound mix in progress."],
  ["Event highlights", "Delivered last week."],
]

const render = ({ size }) => {
  const el = toElement(grid)
  if (size !== "md") el.classList.add(`grid--${size}`)

  el.replaceChildren(
    ...PROJECTS.map(([title, body]) => {
      const item = toElement(card)
      item.querySelector(".card__title").textContent = title
      item.querySelector(".card__body p").textContent = body
      item.querySelector(".card__description").remove()
      item.querySelector(".card__footer").remove()
      return item
    })
  )
  return el.outerHTML
}

export default {
  title: "Components/Layout/Grid",
  tags: ["autodocs"],
  render,
  argTypes: {
    size: {
      name: "item width",
      description: "How narrow an item may get before the row wraps.",
      control: {
        type: "inline-radio",
        labels: { sm: "Small", md: "Default", lg: "Large" },
      },
      options: ["sm", "md", "lg"],
    },
  },
  args: { size: "md" },
}

export const Default = {}

export const SmallItems = { args: { size: "sm" } }

export const LargeItems = { args: { size: "lg" } }
