// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import button from "./text-button.html?raw"

const render = ({ variant, size, icon, iconPosition, disabled }) => {
  const template = document.createElement("template")
  template.innerHTML = button.trim()
  const el = template.content.firstElementChild
  const svg = el.querySelector("svg")

  el.classList.replace("text-btn--primary", `text-btn--${variant}`)
  el.classList.replace("text-btn--lg", `text-btn--${size}`)

  if (!icon) {
    svg?.remove()
  } else if (iconPosition === "end") {
    // append() moves an existing node, so the icon goes after the label
    el.append(svg)
  }

  // A link can't be disabled, so the disabled example is a <button>
  if (disabled) {
    const buttonEl = document.createElement("button")
    buttonEl.className = el.className
    buttonEl.setAttribute("type", "button")
    buttonEl.setAttribute("disabled", "")
    buttonEl.append(...el.childNodes)
    return buttonEl.outerHTML
  }

  return el.outerHTML
}

export default {
  title: "Components/Actions/Text Button",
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
    disabled: { control: "boolean" },
  },
  args: {
    variant: "primary",
    size: "lg",
    icon: true,
    iconPosition: "start",
    disabled: false,
  },
}

export const Primary = {}

export const Secondary = {
  args: { variant: "secondary" },
}

export const Disabled = {
  args: { disabled: true },
}
