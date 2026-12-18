A button does something, now. Its strength says how important the action is, and its label says what will happen.

## When to use it

- For an action: send, save, delete, open a dialog.
- With one **primary** button per page, for what most people came to do. See [Actions](?path=/docs/guidelines-actions--docs) for all the variants and where they go.

## When something else is better

| If it                                  | Use                                                                 |
| -------------------------------------- | ------------------------------------------------------------------- |
| Goes to another page                   | A link, `<a>`. It may look like a button                            |
| Is a small extra beside something else | [Text Button](?path=/docs/components-actions-text-button--docs)     |
| Has an icon that everyone knows        | [Icon Button](?path=/docs/components-actions-icon-button--docs)     |
| Is one of several rare actions         | [Dropdown Menu](?path=/docs/components-actions-dropdown-menu--docs) |
| Turns something on and off             | [Switch](?path=/docs/components-forms-switch--docs)                 |

## Why it looks like this

- **A capsule**, because almost everything else on a page is a rectangle. A shape without corners is recognised as something to press before its label is read.
- **32px or 40px high.** Small is for inside things: cards, tables, toolbars and forms. Large is for the page itself and for dialogs. On touch screens they're 44px and 48px, the size of a fingertip.
- **As wide as its words.** A button stretched across a column looks like a banner.
- **Medium weight** for the label. It's one step heavier than reading text, so it stands out without shouting.
- **Dark words on the brand's pink.** White would only reach 2.9:1 there, and 4.5:1 is needed to be read easily.

The reasons in full are in [Size and shape](?path=/docs/foundations-size-and-shape--docs).

## The label

Start with a verb, and say what it does to what: _Send invites_, not _OK_. Two or three words are enough. It's sentence case, and it never wraps. If it doesn't fit, it's too long.

An icon can help to find a button again. Put it in front of the label. Only an arrow that points somewhere goes after it.

## How it behaves

- **Under the pointer** only the shade changes. **While pressed** it gives by 3%, so people feel that it heard them.
- **Busy:** set `aria-busy="true"` if the action takes longer than about half a second. The button keeps its width and its name, shows a spinner, and can't be clicked again. It keeps keyboard focus too, so Enter still reaches it: ignore a second press in your code.
- **Disabled:** use it rarely. A grey button doesn't say why it's grey. Leave it alive, and say what's missing when it's pressed.
- **With the keyboard** it's reached with Tab, and pressed with Enter or Space.
