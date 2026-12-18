Puts the same space between things, in a column or a row.

## When to use it

- Whenever a few things belong together: buttons in a row, a heading with its text, cards under each other.

## When something else is better

- **Equal columns:** use a [Grid](?path=/docs/components-layout-grid--docs).
- **The fields of a form:** use the [Form pattern](?path=/docs/patterns-form--docs).

## Why it works like this

The space belongs to the group and not to the things in it. If every part had its own margin, it would look right in one place and wrong in the next, and the last one would always have a margin too many. Here there's one number to change, and it's always between things, never around them.

## Choosing a gap

Use `--sm` for things that are nearly one, such as buttons or an icon with its text. The default is for parts of one subject. Use `--lg` between subjects. What's inside a group is always closer than the groups are to each other.
