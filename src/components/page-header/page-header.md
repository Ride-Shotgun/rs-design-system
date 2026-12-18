Says where you are, and what most people do here. Every page starts with one.

## When to use it

- Once on every page, at the top. Only a [Section Bar](?path=/docs/components-navigation-section-bar--docs) goes above it.

## Its parts

- **The title** is the page's only `<h1>`. It's the same word as in the navigation, so people know that they've arrived where they wanted to go.
- **A line about it** is optional. Use it for something that's worth knowing, such as a number or an order: _12 in production, newest first_. Not to explain what projects are.
- **Actions** are at the end of the same line. One primary button, and one or two quieter ones. The rest go in a menu.
- **[Breadcrumbs](?path=/docs/components-navigation-breadcrumbs--docs)** go above the title, if the page is inside another one.

## Why it looks like this

The title is the largest text on the page, and there's nothing else that size. People see it first, and it answers the first question. The main action is always in the same corner, so after a few days they reach for it without looking.

On a phone, the actions move below the title. They stay in the same order.

## How it behaves

When a place opens without loading a new page, move focus to the title. Give it `tabindex="-1"` for that. Otherwise, a screen reader says nothing, and people don't know that the page has changed.
