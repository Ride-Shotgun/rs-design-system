// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import card from "./card.html?raw"
import iconButton from "../button/icon-button.html?raw"
import switchHtml from "../switch/switch.html?raw"

const toElement = (html) => {
  const template = document.createElement("template")
  template.innerHTML = html.trim()
  return template.content.firstElementChild
}

const render = ({ title, description, body, footer, action, interactive }) => {
  const el = toElement(card)
  const header = el.querySelector(".card__header")
  const heading = el.querySelector(".card__title")

  heading.textContent = title
  el.querySelector(".card__body p").textContent = body
  if (description) {
    el.querySelector(".card__description").textContent = description
  } else {
    el.querySelector(".card__description").remove()
  }

  // The whole card is one link, so it holds no other controls
  if (interactive) {
    el.classList.add("card--interactive")
    heading.innerHTML = `<a class="card__link" href="#">${heading.innerHTML}</a>`
  }
  if (!footer || interactive) el.querySelector(".card__footer").remove()

  if (action && !interactive) {
    const wrapper = toElement(`<div class="card__action"></div>`)
    const button = toElement(iconButton)
    button.classList.replace("btn--icon-lg", "btn--icon-sm")
    wrapper.append(button)
    header.append(wrapper)
  }

  return el.outerHTML
}

export default {
  title: "Components/Layout/Card",
  tags: ["autodocs"],
  render,
  // A card fills its container, so give it a realistic one
  decorators: [(story) => `<div style="max-width: 26rem">${story()}</div>`],
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    body: { control: "text" },
    footer: { control: "boolean", if: { arg: "interactive", truthy: false } },
    action: {
      description: "An icon button beside the title.",
      control: "boolean",
      if: { arg: "interactive", truthy: false },
    },
    interactive: {
      description: "Make the whole card one link.",
      control: "boolean",
    },
  },
  args: {
    title: "Project settings",
    description: "Who can see this project and what they can do.",
    body: "Three people have access. Two more are waiting for approval.",
    footer: true,
    action: false,
    interactive: false,
  },
}

export const Default = {}

export const WithAction = {
  args: { action: true, footer: false },
}

export const Interactive = {
  args: {
    title: "Spring campaign",
    description: "Updated two hours ago",
    body: "14 of 20 shots are finished.",
    interactive: true,
  },
}

// Components together, as they'd be used
export const SettingsCard = {
  render: (args) => {
    const el = toElement(render(args))
    const rows = [
      ["Email notifications", true],
      ["Weekly summary", false],
    ].map(([label, checked]) => {
      const row = toElement(switchHtml)
      row.querySelector(".switch__label").textContent = label
      if (checked) row.querySelector("input").setAttribute("checked", "")
      return row.outerHTML
    })

    el.querySelector(".card__body").innerHTML =
      `<div class="form">${rows.join("")}</div>`
    el.querySelector(".card__footer").remove()
    return el.outerHTML
  },
  args: {
    title: "Notifications",
    description: "Changes are saved straight away.",
  },
}
