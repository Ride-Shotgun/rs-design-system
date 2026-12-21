// Each table is a plain HTML file, imported as a string with Vite's ?raw.
// The HTML file is the source of truth: the render function applies the
// story args to that markup, and the docs "Show code" panel displays the
// result for copying.
//
// Every story runs the real behaviour from table.js, so it returns a live
// element rather than a string, which would lose its listeners.
import table from "./table.html?raw"
import assets from "./table-assets.html?raw"
import { initTable } from "./table.js"

const renderTable = (html, { sortable, selectable, thumbnails }) => {
  const template = document.createElement("template")
  template.innerHTML = html.trim()
  const el = template.content.firstElementChild

  if (!sortable) {
    el.querySelectorAll(".table__sort").forEach((button) => {
      const heading = button.parentElement
      heading.removeAttribute("aria-sort")
      heading.removeAttribute("data-sort-key")
      button.replaceWith(...button.childNodes)
    })
  }

  if (!selectable) {
    el.querySelectorAll(".table__select-all, .table__select").forEach((input) =>
      input.closest("th, td").remove()
    )
  }

  if (!thumbnails) {
    el.querySelectorAll(
      ".table__heading--thumbnail, .table__cell--thumbnail"
    ).forEach((cell) => cell.remove())
  }

  initTable(el)
  return el
}

export default {
  title: "Components/Data display/Table",
  tags: ["autodocs"],
  render: (args) => renderTable(table, args),
  argTypes: {
    sortable: { control: "boolean" },
    selectable: { control: "boolean" },
    thumbnails: { control: "boolean" },
  },
  args: {
    sortable: true,
    selectable: true,
    thumbnails: false,
  },
}

export const Default = {}

export const Basic = {
  args: { sortable: false, selectable: false },
}

export const Sortable = {
  args: { selectable: false },
}

export const Selectable = {
  args: { sortable: false },
}

export const Thumbnails = {
  args: { thumbnails: true },
}

// A file library: thumbnails with a second line under each name, file type
// tags and status pills. The last row has no preview, so it shows an icon.
export const AssetLibrary = {
  render: (args) => renderTable(assets, args),
  args: { thumbnails: true },
}

// In a narrow space, the table scrolls sideways inside its frame
export const Scrolling = {
  decorators: [
    (story) => {
      const wrapper = document.createElement("div")
      wrapper.style.maxWidth = "30rem"
      wrapper.append(story())
      return wrapper
    },
  ],
}
