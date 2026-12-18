A button with an icon in place of words. It saves room where the same few actions are repeated or used all day.

## When to use it

- In toolbars, table rows and cards, where a label on every button would be louder than the content.
- For icons that people already know: close, search, add, more, a bell.

## When something else is better

- **The icon isn't obvious.** Use a [Button](?path=/docs/components-actions-button--docs) with words. Try to say on the phone what the icon means. If you need a sentence, use that sentence.
- **It's the main action of the page.** The main action always has words.
- **There are more than four in a row.** Nobody can tell them apart. Put the rare ones in a [Dropdown Menu](?path=/docs/components-actions-dropdown-menu--docs).

## Why it looks like this

- **A circle**, exactly as wide as it's high. It's the same shape as a button, without the words, so the two line up in a row.
- **Ghost by default.** A row of outlines is a pattern. A row of icons is a set of tools.

## What it always needs

- **A name**, in `aria-label`. Say what it does: _Close_, not _X_.
- **A [Tooltip](?path=/docs/components-data-display-tooltip--docs)** with the same words, for everyone who can see the icon and isn't sure.
- **Its subject**, if there are many of them: _Actions for Jo Lee_ in a table, not ten times _Actions_.
