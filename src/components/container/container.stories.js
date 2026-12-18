// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import container from "./container.html?raw"
import { toElement } from "../../../.storybook/to-element.js"

const render = ({ size }) => {
  const el = toElement(container)
  if (size !== "md") el.classList.add(`container--${size}`)
  return el.outerHTML
}

export default {
  title: "Components/Layout/Container",
  tags: ["autodocs"],
  render,
  // Tint the container so its edges can be seen
  decorators: [
    (story) =>
      story().replace(
        'class="container',
        'style="background-color: var(--rs-color-surface-selected)" class="container'
      ),
  ],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    size: {
      control: {
        type: "inline-radio",
        labels: { sm: "Small", md: "Default", lg: "Large" },
      },
      options: ["sm", "md", "lg"],
    },
  },
  args: { size: "md" },
}

export const Default = {}

export const Small = { args: { size: "sm" } }

export const Large = { args: { size: "lg" } }
