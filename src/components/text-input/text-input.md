A field for one line: a name, an address, a number.

## When to use it

- For a short answer that only the person knows.

## When something else is better

- **The answer is one of a few:** let people choose, with a [Radio Group](?path=/docs/patterns-radio-group--docs) or a [Select](?path=/docs/components-forms-select--docs). Choosing can't be misspelt.
- **More than one line:** use a [Textarea](?path=/docs/components-forms-textarea--docs).
- **A day:** use a [Date Picker](?path=/docs/components-forms-date-picker--docs).
- **Finding something:** use [Search](?path=/docs/components-forms-search--docs).

## Why it looks like this

- **A box with 8px corners**, because it's a container for something. Buttons are capsules, so the two are never confused.
- **A line that's darker than other lines**, at 3:1. It's the only thing that shows where to click.
- **As high as a small button**, so that the two line up in a row.
- **On touch screens the text is 16px.** Below that, phones zoom in when the field is tapped.

## Around the field

- **A label, always**, above it. A placeholder isn't a label: it's gone as soon as people type.
- **A width that fits the answer.** A field for a year that's as wide as the page makes people wonder what else to write.
- **The right `type`**, such as `email`, `tel` or `url`, and `autocomplete`. The browser can then fill it in, and phones show the right keyboard.
- **An error below it** that says how to fix it. See [Form Error](?path=/docs/components-forms-form-error--docs).

[Forms](?path=/docs/guidelines-forms--docs) explains the rest.
