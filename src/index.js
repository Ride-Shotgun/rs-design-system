import "./index.css"

// Component behaviour. Nothing runs on import: call these from the page.
export { initAll } from "./init.js"
export { initCombobox, initComboboxes } from "./components/combobox/combobox.js"
export {
  initCommandMenu,
  initCommandMenus,
} from "./components/command-menu/command-menu.js"
export {
  initDataTable,
  initDataTables,
} from "./components/data-table/data-table.js"
export {
  initDatePicker,
  initDatePickers,
} from "./components/date-picker/date-picker.js"
export { initDialog, initDialogs } from "./components/dialog/dialog.js"
export { initMenu, initMenus } from "./components/menu/menu.js"
export {
  initNotification,
  initNotifications,
} from "./components/notifications/notifications.js"
export { initSidebar, initSidebars } from "./components/sidebar/sidebar.js"
export { initTab, initTabs } from "./components/tabs/tabs.js"
export {
  initThemePicker,
  initThemePickers,
} from "./components/theme-picker/theme-picker.js"
export { initTooltip, initTooltips } from "./components/tooltip/tooltip.js"

// Called when something happens, rather than once for a page
export { confirmAction } from "./components/confirmation/confirmation.js"
export { showToast } from "./components/toast/toast.js"
