// The HTML file is the source of truth: stories apply their args to that
// markup, and the docs "Show code" panel displays the result for copying.
import menu from "./menu.html?raw"
import menuAccount from "./menu-account.html?raw"
import rail from "../rail/rail.html?raw"
import { initMenu, initMenus } from "./menu.js"
import { toElement } from "../../../.storybook/to-element.js"

// Opens it for design review; in the docs it starts closed
const open = ({ canvasElement }) =>
  canvasElement.querySelector("[popovertarget]").click()

const render = () => {
  const el = toElement(menu)
  initMenu(el)
  return el
}

export default {
  title: "Components/Actions/Dropdown Menu",
  tags: ["autodocs"],
  render,
  parameters: {
    // Each story gets its own frame in the docs: it opens over the page, and
    // its ids have to be unique
    docs: { story: { inline: false, height: "18rem" } },
  },
}

export const Default = {}

export const Open = { play: open }

// Who is signed in, and what belongs to them. Opens from the avatar in the
// Rail, and from the one in the header on phones.
export const Account = {
  render: () => {
    const avatar = toElement(rail).querySelector('[popovertarget="account"]')
    const el = toElement(`<div>${avatar.outerHTML}${menuAccount}</div>`)
    el.querySelector(".menu").classList.remove("popover--side")
    initMenus(el)
    return el
  },
  play: open,
}
