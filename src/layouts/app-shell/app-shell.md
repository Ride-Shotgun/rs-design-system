The frame that every tool sits in. Open an example below and click through it: the navigation, Admin, Settings, search and the panels all work.

## When to use it

- For every internal tool, from the first day. Start with it, and fill it with your own places.

## When something else is better

- **A page without navigation**, such as signing in or a page that's sent to a client: use a [Container](?path=/docs/components-layout-container--docs) on the [Backdrop](?path=/docs/components-layout-backdrop--docs).

## Its parts

| Part                                       | On a computer                                                                       | On a phone                                                                |
| ------------------------------------------ | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Main places                                | [Rail](?path=/docs/components-navigation-rail--docs), on the left                   | [Tab Bar](?path=/docs/components-navigation-tab-bar--docs), at the bottom |
| Search, Notifications, Appearance, Account | In the Rail                                                                         | At the top right                                                          |
| Sections of Admin                          | [Section Bar](?path=/docs/components-navigation-section-bar--docs), above the title | The same, and by name behind More                                         |
| The page                                   | A pane beside the Rail, 8px from the edge                                           | The whole screen                                                          |

## Why it looks like this

The window is at the back and the page lies on it. So there are only two things to understand: where I can go, and where I am. The page scrolls on its own, and the navigation stays. Nobody has to scroll up to leave.

The theme's colours are on the window, behind the navigation. The page is neutral, so that the work on it looks as it should. A little of the colour fades out at the top of the page, to make the two belong together.

## On every page, in this order

1. A Section Bar, if the place has sections.
2. The [Page Header](?path=/docs/components-layout-page-header--docs), with the title and the main action.
3. Search and filters, above what they change.
4. The content.

## How it behaves

- The panels are in the page once, at the end. The Rail and the phone header open the same ones, so there's only one count and one list.
- When a place opens without loading a new page, move focus to its title, and scroll to the top.
- Back works everywhere. Every place, section and filter has an address.
- A link at the very start skips the navigation, for people who use the keyboard.
