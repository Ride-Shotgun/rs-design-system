// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import status from "./status.html?raw"

// Modifier name -> example text
const EXAMPLES = {
  neutral: "Not started",
  info: "In review",
  success: "Active",
  warning: "At risk",
  danger: "Overdue",
  discovery: "New",
  muted: "Inactive",
}

const render = ({ variant, label, dot }) => {
  const template = document.createElement("template")
  template.innerHTML = status.trim()
  const el = template.content.firstElementChild

  el.classList.replace("status--neutral", `status--${variant}`)
  if (dot) el.classList.add("status--dot")
  // With no label, show the variant's example text
  el.textContent = label || EXAMPLES[variant]

  return el.outerHTML
}

export default {
  title: "Components/Status and labels/Status",
  tags: ["autodocs"],
  render,
  argTypes: {
    variant: {
      control: "select",
      options: Object.keys(EXAMPLES),
    },
    label: {
      description: "Leave empty to show example text for the variant.",
      control: "text",
    },
    dot: { control: "boolean" },
  },
  args: {
    variant: "neutral",
    label: "",
    dot: false,
  },
}

export const Default = {}

export const WithDot = {
  args: { variant: "success", dot: true },
}

export const AllVariants = {
  render: ({ dot }) =>
    Object.keys(EXAMPLES)
      .map((variant) => render({ variant, dot }))
      .join("\n"),
  argTypes: {
    variant: { table: { disable: true } },
    label: { table: { disable: true } },
  },
}
