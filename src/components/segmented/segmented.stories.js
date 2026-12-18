// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth.
import segmented from "./segmented.html?raw"
import { toElement } from "../../../.storybook/to-element.js"

const render = ({ block, disabled }) => {
  const el = toElement(segmented)
  el.classList.toggle("segmented--block", block)
  el.querySelectorAll("input")[2].disabled = disabled
  return el
}

export default {
  title: "Components/Forms/Segmented Control",
  tags: ["autodocs"],
  render,
  argTypes: {
    block: { name: "full width", control: "boolean" },
    disabled: { name: "last one disabled", control: "boolean" },
  },
  args: { block: false, disabled: false },
}

export const Default = {}

export const FullWidth = { args: { block: true } }

export const Disabled = { args: { disabled: true } }
