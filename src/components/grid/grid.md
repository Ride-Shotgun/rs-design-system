Equal columns that fit as many things in a row as there's room for.

## When to use it

- For [cards](?path=/docs/components-layout-card--docs), pictures and [numbers](?path=/docs/components-data-display-stat--docs) of the same kind.

## When something else is better

- **Things of different widths in a row:** use a [Stack](?path=/docs/components-layout-stack--docs).
- **Rows and columns with a meaning:** use a [Table](?path=/docs/components-data-display-table--docs).

## Why it works like this

You don't say how many columns there are. You say how narrow a thing may get before it stops working, and the number of columns follows. The same grid then works on a phone, in a narrow panel and on a large monitor, without anybody having to think of them.

Everything in a row is equally high, so that the bottom edges line up. An uneven edge looks as if something is missing.

## Choosing a size

Choose the size by the content. A number with a name fits in `--sm`. A card with a title and two lines needs the default. Add `--fit` when there are only two or three things and they should fill the row.
