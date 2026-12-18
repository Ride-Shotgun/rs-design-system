Rows and columns, for comparing the same facts about several things.

## When to use it

- When people ask _which one_, _how many_ or _what's different_.

## When something else is better

- **People sort it or select rows:** use a [Data Table](?path=/docs/components-data-display-data-table--docs).
- **It's about one thing:** use a [Detail List](?path=/docs/components-data-display-detail-list--docs).
- **There's only one column:** use a list.

## Why it looks like this

- **Lines between rows and none between columns.** People read along a row. Columns are held together by their edges.
- **Quiet headings.** They're read once, and the rows every time.
- **The first column is strong**, because it's the name people look for, and the link they press.
- **Numbers on the right**, all digits equally wide. A longer number is then a larger one, and can be seen without reading.
- **Room above and below the text.** That's what lets the eye stay in its row on the way to the last column.

## How it behaves

Keep it in `.table-wrapper`. On a small screen the table then scrolls sideways by itself and the page stays where it is. The wrapper can be reached and scrolled with the keyboard, so it needs a name.

If something is missing, write it: _Not set_. An empty cell could be a mistake.
