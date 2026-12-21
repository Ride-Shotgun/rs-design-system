// Each example is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
import client from "./info-table.html?raw"
import asset from "./info-table-asset.html?raw"
import user from "./info-table-user.html?raw"

const renderInfoTable = (html, { title }) => {
  const template = document.createElement("template")
  template.innerHTML = html.trim()
  const el = template.content.firstElementChild

  if (!title) el.querySelector(".info-table__title").remove()

  return el.outerHTML
}

// About the width of a drawer
const drawerWidth = (story) => `<div style="max-width: 24rem">${story()}</div>`

export default {
  title: "Components/Data display/Info table",
  tags: ["autodocs"],
  render: (args) => renderInfoTable(client, args),
  argTypes: {
    title: { control: "boolean" },
  },
  args: {
    title: true,
  },
}

export const Default = {}

// Empty values, tags that wrap, and labels above longer content
export const AssetDetails = {
  render: (args) => renderInfoTable(asset, args),
  decorators: [drawerWidth],
}

export const UserDetails = {
  render: (args) => renderInfoTable(user, args),
  decorators: [drawerWidth],
}
