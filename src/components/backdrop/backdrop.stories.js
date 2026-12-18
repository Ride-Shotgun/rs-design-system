import backdrop from "./backdrop.html?raw"
import { toElement } from "../../../.storybook/to-element.js"

export default {
  title: "Components/Layout/Backdrop",
  tags: ["autodocs"],
  render: () => {
    const el = toElement(backdrop)
    // Something to see it on, for the story only
    el.style.minHeight = "24rem"
    return el.outerHTML
  },
}

export const Default = {}
