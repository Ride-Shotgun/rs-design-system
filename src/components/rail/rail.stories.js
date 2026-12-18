// Each variant is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth. What the last three buttons open comes
// from those components' own files.
import rail from "./rail.html?raw"
import commandMenu from "../command-menu/command-menu.html?raw"
import account from "../menu/menu-account.html?raw"
import notifications from "../notifications/notifications.html?raw"
import themePicker from "../theme-picker/theme-picker.html?raw"
import { initAll } from "../../init.js"
import { toElement } from "../../../.storybook/to-element.js"

const render = ({ create, admin, help }) => {
  const el = toElement(`<div class="backdrop">
    ${rail}${commandMenu}${notifications}${themePicker}${account}
  </div>`)
  el.style.height = "100vh"
  // Storybook has its own switch for this, so nothing is kept here
  el.querySelector(".theme-picker").dataset.remember = "false"

  const place = (name) =>
    [...el.querySelectorAll(".rail__link")]
      .find((link) => link.textContent.trim() === name)
      .closest("li")
  if (!create) el.querySelector(".rail .dropdown").remove()
  if (!admin) place("Admin").remove()
  if (!help) place("Help").remove()

  // Choosing a place moves the highlight, as an app would
  el.addEventListener("click", (event) => {
    if (event.target.closest("a")) event.preventDefault()
    const link = event.target.closest(".rail__link")
    if (!link) return
    el.querySelector(".rail [aria-current]").removeAttribute("aria-current")
    link.setAttribute("aria-current", "page")
  })
  initAll(el)
  return el
}

export default {
  title: "Components/Navigation/Rail",
  tags: ["autodocs"],
  render,
  parameters: {
    layout: "fullscreen",
    // Its own frame in the docs, because it's as tall as the window
    docs: { story: { inline: false, height: "48rem" } },
  },
  argTypes: {
    create: { control: "boolean", description: "The tool can create things" },
    admin: { control: "boolean", description: "This person can open Admin" },
    help: { control: "boolean", description: "The tool has help" },
  },
  args: { create: true, admin: true, help: true },
}

export const Default = {}

// What a person without extra rights sees in a small tool. The order and the
// positions of everything else stay the same.
export const Smallest = { args: { create: false, admin: false, help: false } }
