One question with one answer, and all the answers in view.

## When to use it

- For two to five options in a form, when people should know them all before they choose.

## When something else is better

- **More than about five:** use a [Select](?path=/docs/components-forms-select--docs).
- **More than one answer is possible:** use a [Checkbox Group](?path=/docs/patterns-checkbox-group--docs).
- **It changes what's on the page at once:** use a [Segmented Control](?path=/docs/components-forms-segmented-control--docs).

## Why it looks like this

The options are under each other, with the circles on one line, so people can compare the words. Use the horizontal version only for two or three very short ones.

## The order, and the first choice

Put them in an order that makes sense: small to large, or most common first. Choose one for people if it's right for most of them and safe for the rest. If it isn't, choose none, and let them decide. A wrong answer that was there from the start is never noticed.

## How it behaves

The question is the `<legend>`. All the options share one `name`, which makes them one choice. Tab reaches the group once, and the arrow keys move inside it.
