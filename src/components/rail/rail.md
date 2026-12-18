The main navigation of every tool, down the left side. It has the same places, in the same order, wherever you are.

## When to use it

- In every tool, as a part of [App Shell](?path=/docs/layouts-app-shell--docs).

## When something else is better

- **More than seven places:** use a [Sidebar](?path=/docs/components-layout-sidebar--docs).
- **On phones:** the [Tab Bar](?path=/docs/components-navigation-tab-bar--docs) and the header take over by themselves.

## What's in it, from top to bottom

| Place                 | When                                                                                      |
| --------------------- | ----------------------------------------------------------------------------------------- |
| Logo                  | Always. It goes home                                                                      |
| Search                | Always. It opens the [Command Menu](?path=/docs/components-navigation-command-menu--docs) |
| Create                | Only if the tool makes new things                                                         |
| Home                  | Always                                                                                    |
| The tool's own places | Three or four, with names of one word                                                     |
| Admin                 | Only for people who can open it                                                           |
| Help                  | Only if there is help                                                                     |
| Settings              | Always                                                                                    |
| Notifications         | Always                                                                                    |
| Appearance            | Always                                                                                    |
| Account               | Always                                                                                    |

Leave out what a tool doesn't have, and never change the order of the rest. [Navigation](?path=/docs/guidelines-navigation--docs) gives the reason for each place.

## Why it looks like this

- **On the left side**, because screens are wide and height is precious.
- **An icon with its name under it.** The icon is found quickly by people who know it, and the name helps those who don't. Icons alone would have to be learned in every tool.
- **No surface of its own.** It's part of the window. The page is what lies on top.
- **One filled button: Create.** It's the main action of the whole tool, when there is one.
- **The current place has a filled shape behind its icon** and a bolder name. When it changes, the shape slides there, so it's clear what happened.
- **The bottom tools have no names**, only [tooltips](?path=/docs/components-data-display-tooltip--docs). They're the same in every tool, and everyone knows them after a day.

## Admin

Admin is one place, with as many sections as it needs. They're in a [Section Bar](?path=/docs/components-navigation-section-bar--docs) at the top of its pages.

## How it behaves

- Mark the current place with `aria-current="page"`, on every page inside it.
- Notifications, Appearance and Account open beside the Rail and don't cover it.
- In a low window the places move closer together, so that all of them stay in view.
- A number on an icon says how many things wait for this person. Say it in words too, for screen readers.
