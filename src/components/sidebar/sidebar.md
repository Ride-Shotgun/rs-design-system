Navigation as a list of names, down the left side. For tools with many places to go.

## When to use it

- When a tool has more than about seven places, or when they come in groups.
- Inside a [Drawer](?path=/docs/components-feedback-drawer--docs), as the list behind _More_ on phones.

## When something else is better

- **Up to seven places:** use the [Rail](?path=/docs/components-navigation-rail--docs). That's nearly every tool we have.
- **The sections of one place**, such as Admin: use a [Section Bar](?path=/docs/components-navigation-section-bar--docs).

Don't use a Rail and a Sidebar next to each other. Two columns of navigation make people look for everything twice.

## Why it looks like this

Names in a list are quicker to scan than icons in a column, because they start at the same edge. That takes about three times the width of a Rail, so it has to be worth it. It has no surface of its own, because navigation is part of the window, and the page lies on top.

The order is the same as in the Rail: Search and Create at the top, then Home and the tool's own places, Admin last, and what's about the person at the bottom.

## How it behaves

- The button at the top folds it to a column of icons. Remember that choice: `sidebar:toggle` tells you about it.
- Mark the current place with `aria-current="page"`, on every page inside it.
