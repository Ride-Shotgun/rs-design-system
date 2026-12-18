One choice out of a few, with all of them in view. It always comes in a group.

## When to use it

- For two to five options in a form, when people should read them all before they choose.
- When options need more than a word, or a hint of their own.

Use the [Radio Group](?path=/docs/patterns-radio-group--docs), which names the question as well as the answers.

## When something else is better

- **Any number can be chosen:** use [checkboxes](?path=/docs/patterns-checkbox-group--docs).
- **There are more than about five:** use a [Select](?path=/docs/components-forms-select--docs), or a [Combobox](?path=/docs/components-forms-combobox--docs) if there are many.
- **It changes the page straight away:** use a [Segmented Control](?path=/docs/components-forms-segmented-control--docs).
- **It's only yes or no:** use one [Checkbox](?path=/docs/components-forms-checkbox--docs).

## Why it looks like this

It's a circle, so it can't be mistaken for a checkbox. The dot grows from the middle when it's chosen, and the old one goes, which shows that the choice moved.

## How it behaves

Tab reaches the group once, and the arrow keys move inside it and choose. That's the browser's own behaviour, and it only works if all of them share a `name`.

A radio button can't be taken back. If _none_ is a valid answer, add it as an option.
