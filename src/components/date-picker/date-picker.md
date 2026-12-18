A field for a day, with a calendar beside it. People who know the date type it, and everyone else can look.

## When to use it

- For a delivery date, a shoot day, or any day within the next or last year or so.
- When the day of the week matters. _Is the 12th a Friday?_ is usually the real question.

## When something else is better

- **A day long ago**, such as a birthday: use a plain `<input type="date">`. Nobody wants to turn 400 pages.
- **Only a month or a year:** use a [Select](?path=/docs/components-forms-select--docs).
- **A start and an end:** use two, side by side, and set `min` on the second to the date in the first.

## Why it looks like this

The field is the browser's own, so the date is written the way people's computer writes it: day first in London, month first in New York. The calendar starts the week on Monday, has a ring around today, and a filled circle on the chosen day.

Days that can't be chosen are still there, in grey. Without them the weeks wouldn't line up, and it wouldn't be clear that there is a limit.

## How it behaves

- Arrow keys move by a day or a week, Page Up and Page Down by a month, and Enter chooses.
- Set `min` and `max` if some days make no sense, and say why in a hint: _After the shoot on 4 March_.
- Choosing a day changes the field and fires its usual `change` event.
