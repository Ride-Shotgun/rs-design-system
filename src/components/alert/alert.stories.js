// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import alert from "./alert.html?raw"
import { toElement } from "../../../.storybook/to-element.js"

const VARIANTS = {
  info: {
    icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1 5h2v2h-2V7Zm0 4h2v6h-2v-6Z",
    title: "Delivery moved to 12 March",
    body: "The client asked for one more week. The schedule has been updated.",
  },
  success: {
    icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1.4 14.6-4.2-4.2L7.8 11l2.8 2.8 5.6-5.6 1.4 1.4-7 7Z",
    title: "All shots approved",
    body: "The project is ready to deliver.",
  },
  warning: {
    icon: "M12 2 1 21h22L12 2Zm-1 8h2v5h-2v-5Zm0 6.5h2v2h-2v-2Z",
    title: "Two shots need changes",
    body: "Read the client's notes before you export.",
  },
  danger: {
    icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1 5h2v6h-2V7Zm0 8h2v2h-2v-2Z",
    title: "The upload failed",
    body: "The file is larger than 2 GB. Compress it and try again.",
  },
}

const render = ({ variant, title, body }) => {
  const el = toElement(alert)
  const content = VARIANTS[variant]
  el.classList.replace("alert--info", `alert--${variant}`)
  el.querySelector("path").setAttribute("d", content.icon)
  const [heading, text] = el.querySelectorAll("p")
  heading.textContent = title || content.title
  text.textContent = body || content.body
  return el.outerHTML
}

export default {
  title: "Components/Feedback/Alert",
  tags: ["autodocs"],
  render,
  argTypes: {
    variant: {
      control: {
        type: "inline-radio",
        labels: {
          info: "Info",
          success: "Success",
          warning: "Warning",
          danger: "Danger",
        },
      },
      options: Object.keys(VARIANTS),
    },
    title: { control: "text" },
    body: { control: "text" },
  },
  args: { variant: "info", title: "", body: "" },
}

export const Info = {}

export const Success = { args: { variant: "success" } }

export const Warning = { args: { variant: "warning" } }

export const Danger = { args: { variant: "danger" } }
