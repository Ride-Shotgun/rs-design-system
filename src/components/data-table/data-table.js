/**
 * Sorting and row selection for a table.
 *
 *   import { initDataTables } from "rs-design-system"
 *   initDataTables()
 *
 * Sorting: a heading with a .data-table__sort button sorts by that column,
 * first up, then down. It compares each cell's text, with numbers in numeric
 * order; put data-sort-value on a cell to sort by something else, such as an
 * ISO date. Fires a cancelable "data-table:sort" event with { column,
 * direction }: call event.preventDefault() to sort on the server instead.
 *
 * Selection: the checkbox in each row, and one in the header for all of them.
 * Shows .data-table__selection while anything is selected, and fires
 * "data-table:select" with { values } (the checkboxes' values).
 *
 * Both events bubble. Returns a function that removes the listeners again.
 */

const collator = new Intl.Collator(undefined, {
  numeric: true,
  sensitivity: "base",
})

export function initDataTable(root) {
  const body = root.querySelector("tbody")
  const all = root.querySelector("[data-select-all]")
  const count = root.querySelector("[data-count]")
  const selection = root.querySelector(".data-table__selection")
  const countText = count?.textContent
  const controller = new AbortController()
  const { signal } = controller

  const emit = (name, detail, cancelable = false) =>
    root.dispatchEvent(
      new CustomEvent(name, { bubbles: true, cancelable, detail })
    )

  // -- Sorting ------------------------------------------------------------

  const valueOf = (row, column) => {
    const cell = row.cells[column]
    return cell.dataset.sortValue ?? cell.textContent.trim()
  }

  const sortBy = (heading) => {
    const column = heading.cellIndex
    const direction =
      heading.getAttribute("aria-sort") === "ascending"
        ? "descending"
        : "ascending"

    heading.parentElement
      .querySelectorAll("[aria-sort]")
      .forEach((other) => other.removeAttribute("aria-sort"))
    heading.setAttribute("aria-sort", direction)

    if (!emit("data-table:sort", { column, direction }, true)) return
    const sign = direction === "ascending" ? 1 : -1
    const sorted = [...body.rows].sort(
      (a, b) => sign * collator.compare(valueOf(a, column), valueOf(b, column))
    )
    body.append(...sorted)
  }

  // -- Selection ----------------------------------------------------------

  const boxes = () => [
    ...body.querySelectorAll('.data-table__select input[type="checkbox"]'),
  ]

  const update = () => {
    const list = boxes()
    const selected = list.filter((box) => box.checked)

    list.forEach((box) =>
      box
        .closest("tr")
        .classList.toggle("data-table__row--selected", box.checked)
    )
    if (all) {
      all.checked = list.length > 0 && selected.length === list.length
      all.indeterminate = selected.length > 0 && !all.checked
    }
    if (count) {
      count.textContent = selected.length
        ? `${selected.length} selected`
        : countText
    }
    if (selection) selection.hidden = selected.length === 0
    return selected.map((box) => box.value)
  }

  const setAll = (checked) => {
    boxes().forEach((box) => {
      box.checked = checked
    })
    emit("data-table:select", { values: update() })
  }

  root.addEventListener(
    "click",
    (event) => {
      const sort = event.target.closest(".data-table__sort")
      if (sort) sortBy(sort.closest("th"))
      if (event.target.closest("[data-clear]")) {
        setAll(false)
        // The button that had focus is gone
        all?.focus()
      }
    },
    { signal }
  )

  root.addEventListener(
    "change",
    (event) => {
      if (event.target === all) setAll(all.checked)
      else if (event.target.closest("tbody .data-table__select")) {
        emit("data-table:select", { values: update() })
      }
    },
    { signal }
  )

  update()
  return () => controller.abort()
}

export function initDataTables(scope = document) {
  return [...scope.querySelectorAll(".data-table")].map(initDataTable)
}
