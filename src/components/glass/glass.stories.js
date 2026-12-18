// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import glass from "./glass.html?raw"
import { toElement } from "../../../.storybook/to-element.js"

const TEXT = {
  glass: "Toolbars are made of this.",
  thick: "Menus, dialogs and toasts are made of this.",
  clear: "Only over pictures.",
}

const render = ({ variant }) => {
  const el = toElement(glass)
  if (variant !== "glass") el.classList.add(`glass--${variant}`)
  el.querySelector("p").textContent = TEXT[variant]
  el.style.maxWidth = "26rem"
  return el.outerHTML
}

export default {
  title: "Components/Layout/Glass",
  tags: ["autodocs"],
  render,
  parameters: { backdrop: true },
  argTypes: {
    variant: {
      control: {
        type: "inline-radio",
        labels: { glass: "Regular", thick: "Thick", clear: "Clear" },
      },
      options: ["glass", "thick", "clear"],
    },
  },
  args: { variant: "glass" },
}

export const Default = {}

export const Thick = { args: { variant: "thick" } }
