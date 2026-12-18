// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import separator from "./separator.html?raw"
import { toElement } from "../../../.storybook/to-element.js"

const render = ({ vertical }) => {
  const el = toElement(separator)
  if (vertical) {
    el.classList.add("separator--vertical")
    el.setAttribute("aria-orientation", "vertical")
  }

  return `<div class="stack${vertical ? " stack--row" : ""}">
  <span>Details</span>
  ${el.outerHTML}
  <span>Files</span>
</div>`
}

export default {
  title: "Components/Layout/Separator",
  tags: ["autodocs"],
  render,
  argTypes: { vertical: { control: "boolean" } },
  args: { vertical: false },
}

export const Horizontal = {}

export const Vertical = { args: { vertical: true } }
