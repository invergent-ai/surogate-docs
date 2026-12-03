---
title: Give a site its look
description: A site's colours, fonts and spacing come from its design package, kept with the site's files.
---

A site's design package sets how it looks: its colours, fonts, text sizes, spacing and corners. The package sits beside the site's pages in its files, so you save a change to the look, and undo it, like any other change. Apps' widgets on the site pick up the same look.

A site without a package gets the portal's own look. The site's frame (its header, navigation and footer) is a [layout](/portal/sites/layouts/), and it styles itself with the same tokens.

## The design package

The package is a folder named `design` in the site's folder:

```
sites/main/design/
  manifest.json    what the package is
  DESIGN.md        the brand in words
  tokens.css       the brand in values
```

It's just plain files, so you write and review it like the rest of the site.

**`manifest.json`** names the package:

```json
{
  "schemaVersion": "od-design-system-project/v1",
  "id": "civic",
  "name": "Civic",
  "category": "Public sector",
  "source": { "type": "local", "path": "design" },
  "files": { "design": "DESIGN.md", "tokens": "tokens.css" }
}
```

**`DESIGN.md`** describes the brand for people and coding agents: its theme, colour, typography, components, layout and depth, the dos and don'ts, and how it adapts to small screens.

**`tokens.css`** holds the values, as design tokens:

```css
:root {
  --bg: #ffffff;
  --surface: #f7f8fa;
  --fg: #111827;
  --muted: #4b5563;
  --border: #d1d5db;
  --accent: #1d4ed8;
  --font-display: system-ui, sans-serif;
  --font-body: system-ui, sans-serif;
  /* … the text sizes, line heights, section spacing and page width */
}
```

## The tokens

| Tokens | What they set | Required |
| --- | --- | --- |
| `--bg`, `--surface`, `--fg`, `--muted`, `--border`, `--accent` | the page, cards, text, secondary text, lines, and the brand colour | yes |
| `--font-display`, `--font-body` | the fonts of headings and text | yes |
| `--text-xs` … `--text-4xl`, `--leading-body`, `--leading-tight`, `--tracking-display` | text sizes, line heights and letter spacing | yes |
| `--section-y-*`, `--container-max`, `--container-gutter-*` | space between sections, the page's width and its margins on each kind of screen | yes |
| `--accent-on`, `--space-*`, `--radius-*`, `--focus-ring`, `--success`, `--warn`, `--danger` and others | text on the brand colour, spacing, corners, the focus ring, and status colours | no: they have defaults |

You can add tokens of your own, and the portal keeps them.

A value can be a colour, a size, `var()`, `calc()` or a colour function. Quoted names are only allowed in fonts. Anything else is refused, including images, `url()`, imports and markup.

The portal names fonts but doesn't load them. Use fonts the visitor's device already has, or ones a later version of the portal will serve.

## Check it

[`portal check`](/portal/developer/check-a-site/) reads the package along with the rest of the site:
- It names any required token that's missing.
- It names any value the portal refuses, with the reason.
- It refuses a manifest that isn't a design package's.

A problem in the package stops the whole change from going live, just like any other problem in the site's files.

To see the look, render the pages:

```sh
portal check ./portal-config --start --render
```

The check fails when text is hard to read against its background, so a low-contrast palette gets caught before anyone sees it. To show the change to others, make a [preview](/portal/developer/previews/).

## Design it in the studio

Before writing the package, administrators can try out a look in the portal's [design studio](/portal/console/studio/). Describe the brand, see pages in it, and adjust until it's right. The site still uses the package in its files.

## For apps

A widget matches the site it's on when it takes its colours from the page:
- **Colours:** `var(--foreground)` and `var(--muted-foreground)` for text, `var(--primary)` and `var(--primary-foreground)` for actions, `var(--background)`, `var(--card)` and `var(--border)` for surfaces and lines.
- **Fonts and sizes:** `var(--font-body)` for the font, `var(--space-4)` and `var(--radius-md)` for spacing and corners.

On a page, `--muted`, `--accent` and `--surface` hold the UI kit's light tints, not the site's colours, so don't use them for text or actions. A widget built on the Surogate UI kit picks up the site's look on its own. See [Build an app](/portal/developer/build-an-app/).
