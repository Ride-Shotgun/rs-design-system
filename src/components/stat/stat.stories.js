// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup.
import stat from "./stat.html?raw"
import { toElement } from "../../../.storybook/to-element.js"

const render = ({ label, value, caption, variant }) => {
  const el = toElement(stat)
  if (variant) el.classList.add(`stat--${variant}`)
  el.querySelector(".stat__label").textContent = label
  el.querySelector(".stat__value").textContent = value
  el.querySelector(".stat__caption").textContent = caption
  return el.outerHTML
}

export default {
  title: "Components/Data Display/Stat",
  tags: ["autodocs"],
  render,
  argTypes: {
    variant: { control: "inline-radio", options: ["", "warning", "danger"] },
  },
  args: {
    label: "In production",
    value: "12",
    caption: "across 5 clients",
    variant: "",
  },
}

export const Default = {}

const ROW = [
  { label: "In production", value: "12", caption: "across 5 clients" },
  { label: "Waiting for review", value: "3", caption: "oldest from Tuesday" },
  {
    label: "Needs changes",
    value: "2",
    caption: "due this week",
    variant: "warning",
  },
  {
    label: "Overdue",
    value: "1",
    caption: "since 10 March",
    variant: "danger",
  },
]

export const InARow = {
  render: () =>
    `<div class="grid grid--xs grid--fit">${ROW.map(render).join("")}</div>`,
}
