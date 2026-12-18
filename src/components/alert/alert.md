A message about this page that stays for as long as it's true.

## When to use it

- When something about the page needs to be known before people go on: _Delivery moved to 12 March_, _This project is archived_.
- When something went wrong and the page itself is affected.

## When something else is better

| If                                 | Use                                                                |
| ---------------------------------- | ------------------------------------------------------------------ |
| It worked, and that's all          | [Toast](?path=/docs/components-feedback-toast--docs)               |
| It's about one field               | [Form Error](?path=/docs/components-forms-form-error--docs)        |
| It needs an answer before going on | [Confirmation](?path=/docs/components-feedback-confirmation--docs) |
| It's about one row in a list       | [Badge](?path=/docs/components-data-display-badge--docs)           |

## Why it looks like this

It's on the page and not above it, because it's part of what the page says. It's directly above what it's about: at the top for the whole page, inside the card for one card. The colour and the icon say how urgent it is, and the words say it again.

One at a time. Two alerts above each other mean that people read neither.

## The words

The title says what happened, and the text what to do about it. If there's something to do, add a button for it.

## For screen readers

An alert that appears later needs `role="alert"`, so that it's read out at once. One that was there from the start doesn't: it's read in its turn.
