// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import badge from "./badge.html?raw"
import { toElement } from "../../../.storybook/to-element.js"

const LABELS = {
  neutral: "Draft",
  info: "In progress",
  success: "Approved",
  warning: "Needs changes",
  danger: "Overdue",
  discovery: "New",
  muted: "Archived",
}

const render = ({ variant, label, dot }) => {
  const el = toElement(badge)
  el.classList.replace("badge--success", `badge--${variant}`)
  el.lastChild.textContent = `\n  ${label || LABELS[variant]}\n`
  if (!dot) el.querySelector(".badge__dot").remove()
  return el.outerHTML
}

export default {
  title: "Components/Data Display/Badge",
  tags: ["autodocs"],
  render,
  argTypes: {
    variant: { control: "select", options: Object.keys(LABELS) },
    label: { control: "text" },
    dot: { control: "boolean" },
  },
  args: { variant: "success", label: "", dot: false },
}

export const Default = {}

export const WithDot = { args: { dot: true } }

// A ring spreads from the dot: for something that's happening right now
export const Live = {
  render: (args) => {
    const el = toElement(render(args))
    el.querySelector(".badge__dot").classList.add("badge__dot--live")
    return el.outerHTML
  },
  args: { variant: "success", label: "On air", dot: true },
}

export const AllVariants = {
  render: ({ dot }) =>
    `<div class="stack stack--row stack--sm">\n${Object.keys(LABELS)
      .map((variant) => render({ variant, dot }))
      .join("\n")}\n</div>`,
}
