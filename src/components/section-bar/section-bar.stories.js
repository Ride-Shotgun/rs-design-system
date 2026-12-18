// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth.
import sectionBar from "./section-bar.html?raw"
import { toElement } from "../../../.storybook/to-element.js"

export default {
  title: "Components/Navigation/Section Bar",
  tags: ["autodocs"],
  render: () => {
    const el = toElement(sectionBar)
    // Choosing a section moves the highlight, as opening its page would
    el.addEventListener("click", (event) => {
      const link = event.target.closest("a")
      if (!link) return
      event.preventDefault()
      el.querySelector("[aria-current]").removeAttribute("aria-current")
      link.setAttribute("aria-current", "page")
    })
    return el
  },
}

export const Default = {}
