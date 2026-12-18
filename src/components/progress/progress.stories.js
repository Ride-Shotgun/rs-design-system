// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import progress from "./progress.html?raw"
import { toElement } from "../../../.storybook/to-element.js"

const render = ({ label, value, unknown }) => {
  const el = toElement(progress)
  const bar = el.querySelector("progress")
  el.querySelector(".progress__label").textContent = label

  if (unknown) {
    bar.removeAttribute("value")
    bar.textContent = ""
    el.querySelector(".progress__value").remove()
  } else {
    bar.setAttribute("value", value)
    bar.textContent = `${value}%`
    el.querySelector(".progress__value").textContent = `${value}%`
  }
  return el.outerHTML
}

export default {
  title: "Components/Feedback/Progress",
  tags: ["autodocs"],
  render,
  decorators: [(story) => `<div style="max-width: 26rem">${story()}</div>`],
  argTypes: {
    label: { control: "text" },
    value: {
      control: { type: "range", min: 0, max: 100 },
      if: { arg: "unknown", truthy: false },
    },
    unknown: { name: "unknown amount", control: "boolean" },
  },
  args: { label: "Uploading 3 files", value: 60, unknown: false },
}

export const Default = {}

export const UnknownAmount = {
  args: { label: "Preparing the export", unknown: true },
}
