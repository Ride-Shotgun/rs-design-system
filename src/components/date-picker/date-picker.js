/**
 * Draws the calendar for a date field and keeps the two in step, following
 * the date picker dialog in the WAI-ARIA Authoring Practices.
 *
 *   import { initDatePickers } from "rs-design-system"
 *   initDatePickers()
 *
 * Choosing a day sets the field and fires its normal "input" and "change"
 * events, so nothing else needs to know about the calendar. min and max on
 * the field are respected. Month and day names follow the page's lang. Weeks
 * start on Monday; add data-week-start="0" to the root for Sunday.
 *
 * Keyboard, in the calendar:
 *   Arrows               previous / next day or week
 *   Home / End           start / end of the week
 *   Page Up / Down       previous / next month; with Shift, year
 *   Enter or Space       choose
 *   Escape               close
 *
 * Returns a function that removes the listeners again.
 */

// Dates are handled as UTC midnight throughout, so a day never shifts with
// the time zone or a clock change.
const DAY = 86400000
const parse = (iso) => (iso ? new Date(`${iso}T00:00:00Z`) : null)
const format = (date) => date.toISOString().slice(0, 10)
const addDays = (date, days) => new Date(date.getTime() + days * DAY)

const today = () => {
  const now = new Date()
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()))
}

// 31 January plus a month is the last day of February, not 3 March
const addMonths = (date, months) => {
  const year = date.getUTCFullYear()
  const month = date.getUTCMonth() + months
  const last = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
  return new Date(Date.UTC(year, month, Math.min(date.getUTCDate(), last)))
}

export function initDatePicker(root) {
  const input = root.querySelector('input[type="date"]')
  const popover = root.querySelector("[popover]")
  const title = root.querySelector(".calendar__title")
  const grid = root.querySelector(".calendar__grid")
  const weekStart = Number(root.dataset.weekStart ?? 1)
  const controller = new AbortController()
  const { signal } = controller
  let focused

  const formatter = (options) =>
    new Intl.DateTimeFormat(document.documentElement.lang || undefined, {
      timeZone: "UTC",
      ...options,
    })
  const monthName = formatter({ month: "long", year: "numeric" })
  const weekdayShort = formatter({ weekday: "short" })
  const weekdayLong = formatter({ weekday: "long" })
  const fullDate = formatter({ dateStyle: "full" })

  const startOfWeek = (date) =>
    addDays(date, -((date.getUTCDay() - weekStart + 7) % 7))

  const clamp = (date) => {
    const [min, max] = [parse(input.min), parse(input.max)]
    if (min && date < min) return min
    if (max && date > max) return max
    return date
  }

  const draw = () => {
    const month = focused.getUTCMonth()
    const first = startOfWeek(
      new Date(Date.UTC(focused.getUTCFullYear(), month, 1))
    )
    const now = format(today())
    title.textContent = monthName.format(focused)
    grid.setAttribute("aria-label", title.textContent)

    const days = Array.from({ length: 42 }, (_, index) => addDays(first, index))

    const head = days
      .slice(0, 7)
      .map(
        (day) =>
          `<th class="calendar__weekday" scope="col" abbr="${weekdayLong.format(day)}">${weekdayShort.format(day)}</th>`
      )
      .join("")

    const cell = (day) => {
      const iso = format(day)
      const outside = day.getUTCMonth() !== month
      const disabled =
        (input.min && iso < input.min) || (input.max && iso > input.max)
      return `<td role="gridcell" aria-selected="${iso === input.value}">
        <button
          class="calendar__day${outside ? " calendar__day--outside" : ""}"
          type="button"
          data-date="${iso}"
          tabindex="${iso === format(focused) ? 0 : -1}"
          aria-label="${fullDate.format(day)}"
          ${iso === now ? 'aria-current="date"' : ""}
          ${disabled ? "disabled" : ""}
        >${day.getUTCDate()}</button>
      </td>`
    }

    const weeks = Array.from({ length: 6 }, (_, week) =>
      days.slice(week * 7, week * 7 + 7)
    )
    grid.innerHTML = `
      <thead><tr>${head}</tr></thead>
      <tbody>${weeks
        .map((week) => `<tr>${week.map(cell).join("")}</tr>`)
        .join("")}</tbody>`
  }

  const goTo = (date) => {
    focused = clamp(date)
    draw()
  }

  const focusDay = (date) => {
    goTo(date)
    grid.querySelector('[tabindex="0"]').focus()
  }

  // Draw before it opens, so it's placed at its real size
  popover.addEventListener(
    "beforetoggle",
    (event) => {
      if (event.newState !== "open") return
      focused = clamp(parse(input.value) ?? today())
      draw()
    },
    { signal }
  )
  popover.addEventListener(
    "toggle",
    (event) => {
      if (event.newState === "open") {
        grid.querySelector('[tabindex="0"]').focus()
      }
    },
    { signal }
  )

  popover.addEventListener(
    "click",
    (event) => {
      const step = event.target.closest("[data-step]")
      if (step) {
        goTo(addMonths(focused, Number(step.dataset.step)))
      }

      const day = event.target.closest("[data-date]")
      if (day) {
        const changed = input.value !== day.dataset.date
        input.value = day.dataset.date
        popover.hidePopover()
        if (changed) {
          input.dispatchEvent(new Event("input", { bubbles: true }))
          input.dispatchEvent(new Event("change", { bubbles: true }))
        }
      }
    },
    { signal }
  )

  grid.addEventListener(
    "keydown",
    (event) => {
      const weekday = (focused.getUTCDay() - weekStart + 7) % 7
      const months = event.shiftKey ? 12 : 1
      const next = {
        ArrowLeft: () => addDays(focused, -1),
        ArrowRight: () => addDays(focused, 1),
        ArrowUp: () => addDays(focused, -7),
        ArrowDown: () => addDays(focused, 7),
        Home: () => addDays(focused, -weekday),
        End: () => addDays(focused, 6 - weekday),
        PageUp: () => addMonths(focused, -months),
        PageDown: () => addMonths(focused, months),
      }[event.key]
      if (!next) return

      event.preventDefault()
      focusDay(next())
    },
    { signal }
  )

  return () => controller.abort()
}

export function initDatePickers(scope = document) {
  return [...scope.querySelectorAll(".date-picker")].map(initDatePicker)
}
