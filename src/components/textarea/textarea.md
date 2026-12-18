A field for several lines: a comment, a brief, a description.

## When to use it

- When the answer is likely to be longer than one line.

## When something else is better

- **One line is enough:** use a [Text Input](?path=/docs/components-forms-text-input--docs). A large empty box asks for more than people want to write.
- **Text with headings, lists and pictures:** that needs an editor, which this system doesn't have yet.

## Why it looks like this

Its height is a hint. Three lines say _a sentence or two_, and ten lines say _tell us everything_. Set `rows` to what you expect.

People can drag it taller and never wider. Wider would break the column and make the lines too long to read.

## Around the field

If there's a limit, say so in a [hint](?path=/docs/components-forms-form-hint--docs) before people start to write, and let them paste more than fits. Cutting the text off without a word is the worst answer. Tell them by how much it's too long instead.
