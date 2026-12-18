// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import stack from "./stack.html?raw"
import button from "../button/button.html?raw"
import { toElement } from "../../../.storybook/to-element.js"

const render = ({ direction, gap }) => {
  const el = toElement(stack)
  if (direction !== "column") el.classList.add(`stack--${direction}`)
  if (gap !== "md") el.classList.add(`stack--${gap}`)

  el.replaceChildren(
    ...["First", "Second", "Third"].map((label) => {
      const item = toElement(button)
      item.classList.replace("btn--primary", "btn--secondary-stroke")
      item.textContent = label
      return item
    })
  )
  return el.outerHTML
}

export default {
  title: "Components/Layout/Stack",
  tags: ["autodocs"],
  render,
  argTypes: {
    direction: {
      control: {
        type: "inline-radio",
        labels: { column: "Column", row: "Row", between: "Row, pushed apart" },
      },
      options: ["column", "row", "between"],
    },
    gap: {
      control: {
        type: "inline-radio",
        labels: { sm: "Small", md: "Default", lg: "Large" },
      },
      options: ["sm", "md", "lg"],
    },
  },
  args: { direction: "column", gap: "md" },
}

export const Column = {}

export const Row = { args: { direction: "row", gap: "sm" } }

export const Between = { args: { direction: "between" } }
