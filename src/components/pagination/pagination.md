Goes through a long list, one page at a time.

## When to use it

- Under a list or table with more than about 50 things, when people look for something, leave, and come back.

## When something else is better

- **It fits on a page or two:** show all of it.
- **People look for one thing:** offer [Search](?path=/docs/components-forms-search--docs) and filters first. Nobody finds a project by turning to page 14.
- **Only the newest matters**, as with notifications: a _Show older_ button under the list is enough.

## Why pages, and not an endless list

A page is a place. _It was on page 3_ is something people can remember, send to someone and come back to. In a list that grows as it's scrolled, they lose their place whenever they open something, and they never reach the bottom of the page.

## Why it looks like this

The current page is marked, and the first and the last are always there, so people know how much there is. The arrows stay in the same place, so it's possible to press one several times without looking.

## How it behaves

Each number is a link with its own address. Keep the filters and the sorting when the page changes. At the first and the last page, one arrow leads nowhere: take away its `href`, and leave it in view.
