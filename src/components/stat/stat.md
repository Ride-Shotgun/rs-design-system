One number that answers a question people ask every day.

## When to use it

- Three or four in a row at the top of Home or a report: _In production_, _Due this week_, _Overdue_.

## When something else is better

- **It's only nice to know:** leave it out. A number that nobody acts on takes the place of one that matters.
- **There are more than four:** use a [Table](?path=/docs/components-data-display-table--docs). Ten large numbers are ten times as hard to read as one.
- **How it changed is the question:** use a chart.

## Why it looks like this

The number is the largest thing, because that's what people look for. The name is above it, small, since after a week they know which one is where. Below it are a few words that say whether the number is good: _across 5 clients_, _2 more than last week_. Without them, _12_ is only a number.

## Colour

Colour the number only if somebody has to do something. _2 overdue_ in red is a message. If all four have a colour, none of them has one.

It's a `<dl>`, so a screen reader reads the name and the number together.
