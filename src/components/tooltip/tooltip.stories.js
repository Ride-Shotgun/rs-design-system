// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import tooltip from "./tooltip.html?raw"
import { initTooltip } from "./tooltip.js"
import { toElement } from "../../../.storybook/to-element.js"

const render = () => {
  const el = toElement(tooltip)
  initTooltip(el)
  return el
}

export default {
  title: "Components/Data Display/Tooltip",
  tags: ["autodocs"],
  render,
  // Room for the tooltip above the button
  decorators: [
    (story) => {
      const wrapper = document.createElement("div")
      wrapper.style.padding = "2.5rem"
      wrapper.append(story())
      return wrapper
    },
  ],
}

export const Default = {}

// Shown for design review, without hovering
export const Open = {
  play: ({ canvasElement }) =>
    canvasElement.querySelector(".tooltip__bubble").showPopover(),
}
