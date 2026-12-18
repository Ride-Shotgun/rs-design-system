A surface that holds one subject. Its edge says that everything on it belongs together.

## When to use it

- For the parts of a page that can each be read alone: _Next deadlines_, _Recent projects_.
- For a set of similar things that people recognise rather than compare, in a [Grid](?path=/docs/components-layout-grid--docs). The whole card is then one link.
- For a group of settings.

## When something else is better

- **Comparing facts:** use a [Table](?path=/docs/components-data-display-table--docs). In cards, the same fact is in another place every time.
- **Only to have a frame around something:** use a heading and space. If everything on a page is in a box, the boxes say nothing.
- **Inside another card:** use a heading, a [Separator](?path=/docs/components-layout-separator--docs) or a [Detail List](?path=/docs/components-data-display-detail-list--docs).

## Why it looks like this

It's a little lighter than the page, with a shadow that can just be seen. Lighter means nearer, so it needs no line around it. It's solid, because people read here. The space inside is 24px on every side, which is more than the space between the things in it. That's what makes them a group.

## A card that's a link

`.card--interactive` makes the whole card one link. Only the title is the link's name, so a screen reader doesn't read out the whole card. Don't put other buttons in it: people would press the wrong one.

## Its parts

A header with a title and perhaps one icon button, then the content, then a footer with buttons. All of them are optional, and their order never changes.
