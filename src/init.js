import { initCombobox } from "./components/combobox/combobox.js"
import { initCommandMenu } from "./components/command-menu/command-menu.js"
import { initDataTable } from "./components/data-table/data-table.js"
import { initDatePicker } from "./components/date-picker/date-picker.js"
import { initDialog } from "./components/dialog/dialog.js"
import { initMenu, MENUS } from "./components/menu/menu.js"
import { initNotification } from "./components/notifications/notifications.js"
import { initSidebar } from "./components/sidebar/sidebar.js"
import { initTab } from "./components/tabs/tabs.js"
import { initThemePicker } from "./components/theme-picker/theme-picker.js"
import { initTooltip } from "./components/tooltip/tooltip.js"

// Every component that needs JavaScript, and the element it starts from
const COMPONENTS = {
  ".combobox": initCombobox,
  ".data-table": initDataTable,
  ".date-picker": initDatePicker,
  ".notifications": initNotification,
  ".sidebar": initSidebar,
  ".tabs": initTab,
  ".theme-picker": initThemePicker,
  ".tooltip": initTooltip,
  "dialog.command-menu": initCommandMenu,
  "dialog.dialog:not(.command-menu)": initDialog,
  [MENUS]: initMenu,
}

/**
 * Starts every component on the page, or inside one element:
 *
 *   import { initAll } from "rs-design-system"
 *   const destroy = initAll()
 *
 * Call it once per element: starting the same one twice doubles its
 * listeners. For HTML added later, pass the new element. The function it
 * returns removes all the listeners again.
 */
export function initAll(scope = document) {
  const destroyers = Object.entries(COMPONENTS).flatMap(([selector, init]) =>
    [...scope.querySelectorAll(selector)].map(init)
  )
  return () => destroyers.forEach((destroy) => destroy())
}
