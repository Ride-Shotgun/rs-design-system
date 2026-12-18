// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import button from "./button.html?raw"

const render = ({
  variant,
  appearance,
  size,
  icon,
  iconPosition,
  label,
  disabled,
  busy,
}) => {
  const template = document.createElement("template")
  template.innerHTML = button.trim()
  const el = template.content.firstElementChild
  const svg = el.querySelector("svg")

  // Filled is the base variant class; stroked appends "-stroke"
  // The others have only one appearance
  const suffix =
    appearance === "stroke" && ["primary", "secondary"].includes(variant)
      ? "-stroke"
      : ""
  el.classList.replace("btn--primary", `btn--${variant}${suffix}`)
  el.classList.replace("btn--lg", `btn--${size}`)
  el.lastChild.textContent = `\n  ${label}\n`
  if (disabled) el.setAttribute("disabled", "")
  if (busy) el.setAttribute("aria-busy", "true")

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
        labels: {
          primary: "Primary",
          secondary: "Secondary",
          ghost: "Ghost",
          danger: "Danger",
        },
      },
      options: ["primary", "secondary", "ghost", "danger"],
    },
    appearance: {
      control: {
        type: "inline-radio",
        labels: { filled: "Filled", stroke: "Stroked" },
      },
      options: ["filled", "stroke"],
      description: "Primary and secondary only.",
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
    label: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    variant: "primary",
    appearance: "filled",
    size: "lg",
    icon: true,
    iconPosition: "start",
    label: "Button label",
    disabled: false,
  },
}

export const Primary = {}

export const Secondary = {
  args: { variant: "secondary" },
}

export const PrimaryStroke = {
  args: { appearance: "stroke" },
}

export const SecondaryStroke = {
  args: { variant: "secondary", appearance: "stroke" },
}

export const Ghost = {
  args: { variant: "ghost" },
}

export const Danger = {
  args: { variant: "danger", icon: false, label: "Delete project" },
}

export const Disabled = {
  args: { disabled: true },
}

// Pressed, and working on it. The width doesn't change.
export const Busy = {
  args: { busy: true, icon: false, label: "Save changes" },
}

// Every variant in every size, enabled and disabled, for design review
export const Overview = {
  render: () => {
    const row = (args) =>
      [
        { variant: "primary", appearance: "filled", label: "Primary" },
        { variant: "primary", appearance: "stroke", label: "Primary stroke" },
        { variant: "secondary", appearance: "filled", label: "Secondary" },
        {
          variant: "secondary",
          appearance: "stroke",
          label: "Secondary stroke",
        },
        { variant: "ghost", appearance: "filled", label: "Ghost" },
        { variant: "danger", appearance: "filled", label: "Danger" },
      ]
        .map((variant) =>
          render({ icon: true, iconPosition: "start", ...variant, ...args })
        )
        .join("\n")

    const rows = [
      { size: "lg" },
      { size: "sm" },
      { size: "lg", disabled: true },
      { size: "sm", disabled: true },
    ].map((args) => `<div class="btn-group">\n${row(args)}\n</div>`)

    return `<div class="form">\n${rows.join("\n")}\n</div>`
  },
  parameters: { controls: { disable: true } },
}
