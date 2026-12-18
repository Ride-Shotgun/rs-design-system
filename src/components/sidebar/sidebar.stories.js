// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import sidebar from "./sidebar.html?raw"
import { initSidebar } from "./sidebar.js"
import { toElement } from "../../../.storybook/to-element.js"

const render = ({ collapsed }) => {
  const el = toElement(sidebar)
  if (collapsed) {
    el.classList.add("sidebar--collapsed")
    el.querySelector("button").setAttribute("aria-expanded", "false")
  }
  initSidebar(el)
  return el
}

export default {
  title: "Components/Layout/Sidebar",
  tags: ["autodocs"],
  render,
  decorators: [
    (story) => {
      const wrapper = document.createElement("div")
      wrapper.style.height = "30rem"
      wrapper.append(story())
      return wrapper
    },
  ],
  parameters: {
    backdrop: true,
    layout: "fullscreen",
  },
  argTypes: { collapsed: { control: "boolean" } },
  args: { collapsed: false },
}

export const Default = {}

export const Collapsed = { args: { collapsed: true } }
