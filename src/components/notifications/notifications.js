/**
 * Keeps the notifications panel in step: the unread count in the panel and on
 * every bell that opens it, the All / Unread filter, and "Mark all as read".
 *
 *   import { initNotifications } from "rs-design-system"
 *   initNotifications()
 *
 * The server has to know too. Opening one, or marking them all, fires a
 * bubbling "notifications:read" event with { ids } in event.detail: the
 * data-id of every item that was unread until now.
 *
 * After adding or removing items yourself, dispatch "notifications:update" on
 * the panel. Returns a function that removes the listeners again.
 */

const UNREAD = "notifications__item--unread"
const MOST = 99

export function initNotification(panel) {
  const list = panel.querySelector(".notifications__list")
  const empty = panel.querySelector(".notifications__empty")
  const summary = panel.querySelector(".notifications__summary")
  const readAll = panel.querySelector("[data-read-all]")
  const onlyUnread = panel.querySelector('[value="unread"]')
  const title = panel.querySelector(".notifications__title").textContent.trim()
  const controller = new AbortController()
  const { signal } = controller

  const items = () => [...list.querySelectorAll(".notifications__item")]
  const isUnread = (item) => item.classList.contains(UNREAD)
  // The rail has one, and so does the header on phones
  const bells = () =>
    panel.getRootNode().querySelectorAll(`[popovertarget="${panel.id}"]`)

  const update = () => {
    const unread = items().filter(isUnread).length
    const text = unread ? `${unread} unread` : "All read"
    // Only when it changed, because screen readers announce it
    if (summary.textContent !== text) summary.textContent = text
    readAll.setAttribute("aria-disabled", String(unread === 0))

    items().forEach((item) => {
      item.hidden = onlyUnread.checked && !isUnread(item)
    })
    const isEmpty = items().every((item) => item.hidden)
    list.hidden = isEmpty
    empty.hidden = !isEmpty

    bells().forEach((bell) => {
      bell.setAttribute("aria-label", unread ? `${title}, ${text}` : title)
      const count = bell.querySelector(".badge--count")
      if (count) count.textContent = unread > MOST ? `${MOST}+` : unread || ""
    })
  }

  const read = (some) => {
    const ids = some.filter(isUnread).map((item) => item.dataset.id)
    if (!ids.length) return
    some.forEach((item) => item.classList.remove(UNREAD))
    update()
    panel.dispatchEvent(
      new CustomEvent("notifications:read", { bubbles: true, detail: { ids } })
    )
  }

  list.addEventListener(
    "click",
    (event) => {
      if (!event.target.closest(".notifications__link")) return
      read([event.target.closest(".notifications__item")])
      panel.hidePopover()
    },
    { signal }
  )
  readAll.addEventListener("click", () => read(items()), { signal })
  panel.addEventListener("change", update, { signal })
  panel.addEventListener("notifications:update", update, { signal })

  update()
  return () => controller.abort()
}

export function initNotifications(scope = document) {
  return [...scope.querySelectorAll(".notifications")].map(initNotification)
}
