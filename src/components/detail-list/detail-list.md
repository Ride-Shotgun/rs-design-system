What we know about one thing: names on the left, values on the right.

## When to use it

- In the panel that opens from a row, on the page of a project or a client, and in a summary before something is sent.

## When something else is better

- **Several things side by side:** use a [Table](?path=/docs/components-data-display-table--docs).
- **People can change all of it here:** use a [Form](?path=/docs/patterns-form--docs).
- **One number matters most:** use a [Stat](?path=/docs/components-data-display-stat--docs).

## Why it looks like this

The names are quiet and the values are strong, because people know the names after the first time. The values start at the same edge, so the eye can run down them.

## When something is missing

Never leave the row out. Somebody will wonder whether it was forgotten or doesn't exist. Write _Not set_ in a quiet colour if that's fine, and in the warning colour if somebody should fix it.

It's a `<dl>`, so a screen reader reads each name together with its value.
