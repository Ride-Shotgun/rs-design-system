Navigation across the top, with panels for sections that have several pages.

## When to use it

- For a website or a help centre that people visit now and then, where names matter more than speed.

## When something else is better

- **For a tool:** use the [Rail](?path=/docs/components-navigation-rail--docs). Tools are used on wide, low screens, where height is what's missing. A bar at the top takes it from every table on every page.

## Why it looks like this

On a page that people read from the top, navigation at the top is found first. A section with several pages opens a panel that shows each with a few words about it, because visitors don't know the names yet.

## How it behaves

- Panels open with a click, not when the pointer passes over them. People cross the bar on the way to something else, and a panel that opens by itself is in their way.
- A section that opens a panel is a button. A section that's a page is a link. A small arrow shows which is which.
- Mark the current page with `aria-current="page"`.
