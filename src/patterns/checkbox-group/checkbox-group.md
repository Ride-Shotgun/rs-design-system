One question with any number of answers, and all of them in view.

## When to use it

- For two to about seven options that don't exclude each other: _What should the invite include?_

## When something else is better

- **Only one answer is possible:** use a [Radio Group](?path=/docs/patterns-radio-group--docs).
- **There are more than about seven:** group them under headings, or let people search.
- **Each works on its own, at once:** use a [Switch](?path=/docs/components-forms-switch--docs) for each.

## Why it looks like this

The options are under each other, so all the squares are on one line and can be scanned. Side by side, it's hard to see which square belongs to which word. Use the horizontal version only for two or three very short ones.

## The words

The question is the `<legend>`. Without it, a screen reader says _Email, checkbox_, and nobody knows what for. The answers are all the same kind of word.

If at least one has to be chosen, say so in the question: _Choose at least one_.
