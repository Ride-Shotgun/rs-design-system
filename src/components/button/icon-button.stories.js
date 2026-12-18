// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
//
// An icon button is a .btn with an icon size, so it has no CSS of its own.
import iconButton from "./icon-button.html?raw"

const render = ({ variant, appearance, size, label, disabled }) => {
  const template = document.createElement("template")
  template.innerHTML = iconButton.trim()
  const el = template.content.firstElementChild

  const suffix = appearance === "stroke" && variant !== "ghost" ? "-stroke" : ""
  el.classList.replace("btn--ghost", `btn--${variant}${suffix}`)
  el.classList.replace("btn--icon-lg", `btn--icon-${size}`)
  el.setAttribute("aria-label", label)
  if (disabled) el.setAttribute("disabled", "")

  return el.outerHTML
}

export default {
  title: "Components/Actions/Icon Button",
  tags: ["autodocs"],
  render,
  argTypes: {
    variant: {
      control: {
        type: "inline-radio",
        labels: { primary: "Primary", secondary: "Secondary", ghost: "Ghost" },
      },
      options: ["primary", "secondary", "ghost"],
    },
    appearance: {
      control: {
        type: "inline-radio",
        labels: { filled: "Filled", stroke: "Stroked" },
      },
      options: ["filled", "stroke"],
      if: { arg: "variant", neq: "ghost" },
    },
    size: {
      control: {
        type: "inline-radio",
        labels: { lg: "Large", sm: "Small" },
      },
      options: ["lg", "sm"],
    },
    label: {
      description:
        "The aria-label: what the button does. Required, because there is no visible text.",
      control: "text",
    },
    disabled: { control: "boolean" },
  },
  args: {
    variant: "ghost",
    appearance: "filled",
    size: "lg",
    label: "Add project",
    disabled: false,
  },
}

export const Ghost = {}

export const Primary = {
  args: { variant: "primary" },
}

export const SecondaryStroke = {
  args: { variant: "secondary", appearance: "stroke" },
}

export const Small = {
  args: { size: "sm" },
}

export const Disabled = {
  args: { disabled: true },
}
