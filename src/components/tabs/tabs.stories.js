// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import tabs from "./tabs.html?raw"
import { initTab } from "./tabs.js"
import { toElement } from "../../../.storybook/to-element.js"

export default {
  title: "Components/Navigation/Tabs",
  tags: ["autodocs"],
  render: () => {
    const el = toElement(tabs)
    initTab(el)
    return el
  },
}

export const Default = {}
