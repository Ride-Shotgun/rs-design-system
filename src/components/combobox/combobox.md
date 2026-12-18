A field that finds. People type a few letters and choose from what's left of a long list.

## When to use it

- For one choice out of more than about fifteen: a client, a person, a project.
- When people know the name of what they want. Typing three letters is quicker than reading a hundred lines.

## When something else is better

- **A short list:** use a [Select](?path=/docs/components-forms-select--docs) or a [Radio Group](?path=/docs/patterns-radio-group--docs). They need no keyboard.
- **Any text is allowed:** use a [Text Input](?path=/docs/components-forms-text-input--docs). A combobox only takes what's in its list.
- **Finding something to open:** use [Search](?path=/docs/components-forms-search--docs) or the [Command Menu](?path=/docs/components-navigation-command-menu--docs).

## Why it looks like this

Closed, it's a field like all the others, because it's filled in like one. The list is as wide as the field and directly under it, so it's clear whose it is.

## How it behaves

- It opens when people click on it, type, or press the Down arrow. Arrows move, Enter chooses, Escape closes.
- The letters can be anywhere in the name. People often remember the second word.
- If nothing matches, it says so. An empty box would look broken.
- Choosing fires `combobox:change`.
