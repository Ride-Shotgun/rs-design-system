// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import button from "./button.html?raw"

const render = ({ variant, appearance, size, icon, iconPosition }) => {
  const template = document.createElement("template")
  template.innerHTML = button.trim()
  const el = template.content.firstElementChild
  const svg = el.querySelector("svg")

  // Filled is the base variant class; stroked appends "-stroke"
  const suffix = appearance === "stroke" ? "-stroke" : ""
  el.classList.replace("btn--primary", `btn--${variant}${suffix}`)
  el.classList.replace("btn--lg", `btn--${size}`)

  if (!icon) {
    svg?.remove()
  } else if (iconPosition === "end") {
    // append() moves an existing node, so the icon goes after the label
    el.append(svg)
  }

  return el.outerHTML
}

export default {
  title: "Components/Actions/Button",
  tags: ["autodocs"],
  render,
  argTypes: {
    variant: {
      control: {
        type: "inline-radio",
        labels: { primary: "Primary", secondary: "Secondary" },
      },
      options: ["primary", "secondary"],
    },
    appearance: {
      control: {
        type: "inline-radio",
        labels: { filled: "Filled", stroke: "Stroked" },
      },
      options: ["filled", "stroke"],
    },
    size: {
      control: {
        type: "inline-radio",
        labels: { lg: "Large", sm: "Small" },
      },
      options: ["lg", "sm"],
    },
    icon: { control: "boolean" },
    iconPosition: {
      control: {
        type: "inline-radio",
        labels: { start: "Start", end: "End" },
      },
      options: ["start", "end"],
      if: { arg: "icon" }, // only shown when icon is on
    },
  },
  args: {
    variant: "primary",
    appearance: "filled",
    size: "lg",
    icon: true,
    iconPosition: "start",
  },
}

export const Primary = {}

export const Secondary = {
  args: { variant: "secondary" },
}
