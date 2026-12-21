/*
 * Table behaviour: sorting by column, selecting rows and clicking a row
 * to open it. Each is optional, and depends on what's in the markup.
 *
 * Nothing runs on import. Call it for the tables on a page:
 *
 *   import { initTables } from "rs-design-system"
 *   initTables()
 *
 * or for one element, keeping the returned function to remove the
 * listeners again (for example when the element is removed):
 *
 *   const destroy = initTable(element)
 *
 * Sorting: clicking a heading with a .table__sort button sorts its
 * column, ascending first and then the other way. Cells sort by
 * data-sort-value if they have one (use it for formatted numbers), then
 * by the datetime of a <time>, then by their text. Empty cells always go
 * last.
 *
 * It first fires a bubbling "table:sort" event with { key, direction } in
 * event.detail, where key is the heading's data-sort-key. If the table
 * only holds one page of a longer list, call event.preventDefault() and
 * load the rows in the new order instead: the arrow still updates.
 *
 * Selecting: .table__select-all ticks every row's .table__select, and
 * shows a dash when only some are ticked. Any change fires a bubbling
 * "table:select" event with { values }, the values of the ticked rows.
 *
 * Opening: clicking anywhere on a row follows its .table__link, except on
 * other controls and in control columns, so a near miss on a checkbox
 * doesn't open the row. Ctrl or Cmd opens a new tab, as on any link.
 */

// Text that differs only by its numbers sorts by number: 2 before 10
const collator = new Intl.Collator(undefined, { numeric: true })

const compare = (a, b) => {
  const difference = Number(a) - Number(b)
  return Number.isNaN(difference) ? collator.compare(a, b) : difference
}

const sortValue = (row, index) => {
  const cell = row.cells[index]
  const value =
    cell?.dataset.sortValue ??
    cell?.querySelector("time")?.dateTime ??
    cell?.textContent ??
    ""
  return value.trim()
}

export function initTable(root) {
  const table = root.querySelector(".table__table")
  const body = table.tBodies[0]
  const selectAll = root.querySelector(".table__select-all")

  const controller = new AbortController()
  const { signal } = controller

  // Looked up each time, because the page may replace the rows
  const rowInputs = () => [
    ...body.querySelectorAll(".table__select:not(:disabled)"),
  ]

  const sortRows = (index, direction) => {
    const sign = direction === "ascending" ? 1 : -1
    const rows = [...body.rows].map((row) => ({
      row,
      value: sortValue(row, index),
    }))

    rows.sort((a, b) => {
      if (a.value === "" || b.value === "") {
        return (a.value === "") - (b.value === "")
      }
      return sign * compare(a.value, b.value)
    })
    body.append(...rows.map(({ row }) => row))
  }

  const sortBy = (heading) => {
    const direction =
      heading.getAttribute("aria-sort") === "ascending"
        ? "descending"
        : "ascending"

    table.querySelectorAll(".table__heading[aria-sort]").forEach((other) => {
      other.removeAttribute("aria-sort")
    })
    heading.setAttribute("aria-sort", direction)

    const proceed = root.dispatchEvent(
      new CustomEvent("table:sort", {
        bubbles: true,
        cancelable: true,
        detail: { key: heading.dataset.sortKey, direction },
      })
    )
    if (proceed) sortRows(heading.cellIndex, direction)
  }

  const openRow = (event) => {
    const link = event.target
      .closest(".table__row")
      ?.querySelector(".table__link")
    const control = "a, button, input, label, select, .table__cell--control"
    if (!link || event.target.closest(control)) return
    // Dragging to select text ends in a click too
    if (window.getSelection().toString()) return

    link.dispatchEvent(new MouseEvent("click", event))
  }

  const updateSelectAll = () => {
    if (!selectAll) return

    const inputs = rowInputs()
    const ticked = inputs.filter((input) => input.checked).length
    selectAll.checked = ticked > 0 && ticked === inputs.length
    selectAll.indeterminate = ticked > 0 && ticked < inputs.length
  }

  table.addEventListener(
    "click",
    (event) => {
      const heading = event.target.closest(".table__heading")
      if (heading?.querySelector(".table__sort")) sortBy(heading)
      if (!heading) openRow(event)
    },
    { signal }
  )

  table.addEventListener(
    "change",
    (event) => {
      if (event.target === selectAll) {
        rowInputs().forEach((input) => {
          input.checked = selectAll.checked
        })
      } else if (!event.target.matches(".table__select")) {
        return
      }

      updateSelectAll()
      root.dispatchEvent(
        new CustomEvent("table:select", {
          bubbles: true,
          detail: {
            values: rowInputs()
              .filter((input) => input.checked)
              .map((input) => input.value),
          },
        })
      )
    },
    { signal }
  )

  // Keep "select all" right when the page adds, removes or replaces rows
  const observer = new MutationObserver(updateSelectAll)
  observer.observe(body, { childList: true })
  updateSelectAll()

  return () => {
    controller.abort()
    observer.disconnect()
  }
}

export function initTables(scope = document) {
  return [...scope.querySelectorAll(".table")].map(initTable)
}
