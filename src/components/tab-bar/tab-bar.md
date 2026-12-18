The main navigation on phones, at the bottom of the screen. Four places, and More.

## When to use it

- On screens narrower than 768px, as a part of [App Shell](?path=/docs/layouts-app-shell--docs). It takes the place of the [Rail](?path=/docs/components-navigation-rail--docs).

## When something else is better

- **For actions:** it's for places only. _New project_ is in the page's header.
- **For views of one page:** use [Tabs](?path=/docs/components-navigation-tabs--docs).

## Why it looks like this

- **At the bottom**, because that's where the thumb is. The top of a phone can't be reached with the hand that holds it.
- **Four places and More.** With five, each is still wide enough for a thumb and for a word. Which four? Those that people open most on the move, beginning with Home.
- **Icons and names.** There's less room than in the Rail, and people look at it for an even shorter time.
- **Glass**, floating a little above the edge, so it's clear that the page goes on underneath.

## More

It opens a [Drawer](?path=/docs/components-feedback-drawer--docs) from the left with every place in the tool, in the order of the Rail, and the sections of Admin by name. When people are somewhere that isn't in the bar, More is marked. Something always is, so nobody wonders where they are.

## How it behaves

It's always there, in every place. A tap on the current one goes back to its first page. Mark it with `aria-current="page"`, or More with `aria-current="true"`.
