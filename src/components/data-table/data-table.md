A table that people work in: they sort it, choose rows, and do something with them.

## When to use it

- For a list that's longer than a screen, when people compare, sort or tidy up.

## When something else is better

- **Only to read:** use a [Table](?path=/docs/components-data-display-table--docs).
- **Things that are recognised by a picture:** use [Cards](?path=/docs/components-layout-card--docs) in a Grid.
- **Doing the same to several rows makes no sense:** leave out the checkboxes. An empty column is the first thing people see.

## Why it looks like this

- **The line above the table has two faces.** It says how many rows there are. As soon as one is ticked, it says how many are selected and what can be done. It's the same height, so the table doesn't jump under the pointer.
- **The arrows in a heading** say that it can be sorted, up or down. On the column that's sorted only one is left, and the heading is darker, so it's clear at a glance what the order is.
- **Each row has its own menu**, always visible. Actions that only appear on hover can't be found with a finger.

## How it behaves

- Pressing a heading sorts up, and again sorts down. Put `data-sort-value` on a cell when the text isn't what to sort by, as with dates.
- If only a part of the list is on the page, sort on the server: call `preventDefault()` on `data-table:sort`. Sorting 20 of 400 rows gives a wrong answer that looks right.
- The checkbox in the heading selects what's on this page, and says so.
- After something is done with the rows, clear the selection, and offer Undo in a [Toast](?path=/docs/components-feedback-toast--docs).

[Showing data](?path=/docs/guidelines-data--docs) explains which columns to show, and in what order.
