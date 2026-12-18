// A layout's HTML is only empty regions (data-slot). Stories fill those slots
// with the same raw HTML that the component and pattern stories use, so
// nothing is duplicated and the code panel shows the whole page as it would
// be written.
import appShell from "./app-shell.html?raw"
import adminClients from "./example/admin-clients.html?raw"
import adminUsers from "./example/admin-users.html?raw"
import header from "./example/header.html?raw"
import home from "./example/home.html?raw"
import more from "./example/more.html?raw"
import projects from "./example/projects.html?raw"
import settings from "./example/settings.html?raw"
import commandMenu from "../../components/command-menu/command-menu.html?raw"
import dataTable from "../../components/data-table/data-table.html?raw"
import datePicker from "../../components/date-picker/date-picker.html?raw"
import dialog from "../../components/dialog/dialog.html?raw"
import account from "../../components/menu/menu-account.html?raw"
import notifications from "../../components/notifications/notifications.html?raw"
import pagination from "../../components/pagination/pagination.html?raw"
import rail from "../../components/rail/rail.html?raw"
import search from "../../components/search/search.html?raw"
import sectionBar from "../../components/section-bar/section-bar.html?raw"
import tabBar from "../../components/tab-bar/tab-bar.html?raw"
import themePicker from "../../components/theme-picker/theme-picker.html?raw"
import { initAll } from "../../init.js"
import { showToast } from "../../components/toast/toast.js"
import { toElement } from "../../../.storybook/to-element.js"

const fill = (slots = {}) => {
  const el = toElement(appShell)
  Object.entries(slots).forEach(([name, html]) => {
    const slot = el.querySelector(`[data-slot="${name}"]`)
    if (slot) slot.innerHTML = html.trim()
  })
  return el
}

export default {
  title: "Layouts/App Shell",
  tags: ["autodocs"],
  render: (_args, { parameters }) => fill(parameters.slots),
  parameters: {
    // Layouts fill the viewport rather than sitting in a padded canvas
    layout: "fullscreen",
    // Each story gets its own frame in the docs, because the shell is sized
    // by the window
    docs: { story: { inline: false, height: "48rem" } },
  },
}

// ---------------------------------------------------------------------------
// The example app: the same navigation around every page
// ---------------------------------------------------------------------------

const PLACES = [
  "Home",
  "Projects",
  "Schedule",
  "Reports",
  "Admin",
  "Help",
  "Settings",
]
const SECTIONS = ["Users", "Services", "Tenants", "Clients", "Projects"]
const PAGES = {
  Home: home,
  Projects: projects,
  Settings: settings,
  "Admin/Users": adminUsers,
  "Admin/Clients": adminClients,
}

const notBuilt = (name) => `<header class="page-header">
    <div class="page-header__text">
      <h1 class="page-header__title">${name}</h1>
    </div>
  </header>
  <div class="empty-state">
    <p class="empty-state__title">Not part of this example</p>
    <p>Home, Projects, Settings, and Users and Clients in Admin are.</p>
  </div>`

const INCLUDES = {
  "data-table": dataTable,
  "date-picker": datePicker,
  pagination,
  search,
}

const TOASTS = {
  saved: { title: "Profile saved" },
  success: { title: "Invites sent", description: "Four people were invited." },
  danger: {
    title: "The invites weren't sent",
    description: "Check your connection and try again.",
    variant: "danger",
  },
}

// The dialog's file holds its button too; here the menu and the page open it
const newProject = () => {
  const el = toElement(`<div>${dialog}</div>`).querySelector("dialog")
  el.id = "new-project"
  el.innerHTML = el.innerHTML
    .replaceAll('"dialog"', '"new-project"')
    .replaceAll("dialog-title", "new-project-title")
    .replaceAll("dialog-name", "new-project-name")
    .replace("Rename project", "New project")
    .replace(
      "Everyone on the project will see the new name.",
      "You can change the name later."
    )
  el.setAttribute("aria-labelledby", "new-project-title")
  el.querySelector("input").value = ""
  return el
}

const mark = (link, value) =>
  value
    ? link.setAttribute("aria-current", value)
    : link.removeAttribute("aria-current")

/** The whole app, open at one place. */
const app = (firstPlace, firstSection) => () => {
  const el = fill({ header, sidebar: rail, tabs: tabBar })
  el.append(
    ...[commandMenu, notifications, themePicker, account, more].map(toElement),
    newProject()
  )
  // Storybook has its own switch for this, so nothing is kept here
  el.querySelector(".theme-picker").dataset.remember = "false"

  const main = el.querySelector(".app-shell__main")
  let stopPage = () => {}

  const open = (place, section = SECTIONS[0]) => {
    const inAdmin = place === "Admin"
    const page = PAGES[inAdmin ? `Admin/${section}` : place]
    stopPage()
    main.innerHTML =
      (inAdmin ? sectionBar : "") +
      (page ?? notBuilt(inAdmin ? section : place))

    main.querySelectorAll("[data-include]").forEach((slot) => {
      const { include, placeholder } = slot.dataset
      slot.innerHTML = INCLUDES[include]
      if (placeholder) {
        const input = slot.querySelector("input")
        input.placeholder = placeholder
        input.setAttribute("aria-label", placeholder)
      }
      // So the component is a direct child, as it would be in a real page
      slot.replaceWith(...slot.childNodes)
    })
    stopPage = initAll(main)

    el.querySelectorAll(
      ".rail__link, a.tab-bar__link, .sidebar__link, .section-bar a"
    ).forEach((link) => {
      const [toPlace, toSection] = targetOf(link)
      const here = toPlace === place && (!toSection || toSection === section)
      mark(link, here && "page")
    })
    mark(
      el.querySelector("button.tab-bar__link"),
      !el.querySelector('.tab-bar [aria-current="page"]') && "true"
    )
  }

  // Where a link goes, from its name and where it is
  const targetOf = (link) => {
    const name = (names) =>
      names.find((option) => link.textContent.includes(option))
    if (link.closest('.section-bar, [data-section="Admin"]')) {
      return ["Admin", name(SECTIONS)]
    }
    if (link.ariaLabel?.includes("home")) return ["Home"]
    return [name(PLACES)]
  }

  // As an app would when a place opens without loading a new page
  const go = (place, section) => {
    open(place, section)
    el.querySelector("#more").close()
    el.querySelector(".app-shell__content").scrollTop = 0
    const title = main.querySelector("h1")
    title.tabIndex = -1
    title.focus({ preventScroll: true })
  }

  el.addEventListener("click", (event) => {
    const toast = event.target.closest("[data-toast]")
    if (toast) showToast(TOASTS[toast.dataset.toast])

    const link = event.target.closest('a[href="#"]')
    if (!link) return
    event.preventDefault()
    const inNavigation = link.closest(
      ".rail, .tab-bar, .sidebar, .section-bar, .app-shell__header"
    )
    if (inNavigation) go(...targetOf(link))
    else if (link.textContent.includes("All projects")) go("Projects")
  })
  el.addEventListener("menu:select", ({ detail }) => {
    if (detail.value === "settings") go("Settings")
    if (detail.value === "project") {
      el.querySelector("#new-project").showModal()
    }
  })
  el.addEventListener("command-menu:select", ({ detail }) => {
    if (detail.label === "Users") go("Admin", "Users")
    else if (PLACES.includes(detail.label)) go(detail.label)
  })

  initAll(el)
  open(firstPlace, firstSection)
  return el
}

// One small app, built only from this system, open at four of its places. The
// navigation, menus, notifications and themes all work. Make the window
// narrow to see it on a phone.
export const Home = { render: app("Home") }

export const Projects = { render: app("Projects") }

// Admin is one place with sections. Each section is a page of its own, and
// the bar above the title moves between them.
export const Admin = { render: app("Admin", "Users") }

export const Settings = { render: app("Settings") }

// Empty regions, labelled, to check the layout on its own. On phones the
// header and tabs take over from the sidebar.
export const Slots = {
  parameters: {
    slots: {
      sidebar: `<div class="rail">Sidebar</div>`,
      header: "<p>Header</p>",
      main: "<p>Main</p>",
      tabs: `<div class="tab-bar"><p class="tab-bar__link">Tabs</p></div>`,
    },
  },
}
