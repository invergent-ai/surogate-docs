---
title: Give a site its own layout
description: A site's layout files, their markup and stylesheet, and the HTML blocks, fragments and page templates in a page's files.
---

This is the configuration behind [Give a site its own layout](/portal/sites/layouts/). That page covers what a layout is, what people see, and the HTML blocks, fragments and page templates a page can hold.

## A layout of the site's own

A site's layouts live in the `layouts` folder, next to its pages:

```
sites/main/layouts/
  civic.html       the frame, for every language
  civic.en.html    the frame in English, when English needs its own words
  civic.css        its stylesheet (optional)
```

The file name is the layout's name: lower-case letters, digits and hyphens, starting with a letter. A frame for a single language adds that language's two-letter code. A page picks the layout by name (see [A page that uses the layout](#a-page-that-uses-the-layout)). A site can have up to 32 layouts. The names `one-column` and `two-column` are already taken.

## The marked places

The frame is HTML, plus four elements of the portal's own. Write each one empty, with its end tag:

| Element | What goes there |
| --- | --- |
| `<portal-region name="main"></portal-region>` | the page's main content. Required. Add other regions, such as `name="aside"`, as the layout needs, using each name once. A page's `regions` refer to them by name. |
| `<portal-title></portal-title>` | the page's title, as its heading. At most once. Without it, the title appears at the top of the main region. |
| `<portal-locales></portal-locales>` | links to the same page in each of the site's languages. At most once. |
| `<portal-menu name="principal"></portal-menu>` | one of the site's [menus](/portal/sites/menus/), by its id, as navigation. Each menu at most once, and it may take a `class`. The menu itself is `sites/<site>/menus/<id>.yaml`, and the main menu, `principal`, exists even without a file. A name the site has no menu for is refused (`layout_menu`). |

Place them at the top level of the frame, or directly inside `div`, `section`, `article`, `aside`, `header`, `footer`, `nav`, `li`, `td`, `th`, `figure`, `details` or `blockquote`.

```html
<header class="civic-top">
  <nav aria-label="Meniu principal">
    <a href="/">Acasă</a> <a href="/servicii">Servicii</a>
  </nav>
  <portal-locales></portal-locales>
</header>
<div class="civic-hero"><portal-title></portal-title></div>
<div class="civic-body">
  <portal-region name="main"></portal-region>
  <aside aria-label="Noutăți"><portal-region name="aside"></portal-region></aside>
</div>
<footer class="civic-foot"><p>Primăria Exemplu</p></footer>
```

A frame for one language, such as `civic.en.html`, must have the same regions as `civic.html`.

## What a frame may hold

The portal checks the markup and refuses anything it doesn't accept, naming the element or attribute. Nothing is quietly dropped.

- **Elements:** text and structure, such as `header`, `nav`, `footer`, `section`, `article`, `aside`, `div`, `p`, `h2` to `h6`, lists, links, images, figures, tables and `details`. No `main` or `h1`, because the page supplies one of each. No scripts, styles, frames, forms, buttons or `svg`, and no comments.
- **Attributes:** `class`, `id`, `role`, `lang`, `dir`, `title`, `hidden`, `tabindex`, `aria-*` and `data-*`, plus each element's own, such as `href`, `src` and `alt`. No `style` and no event handlers. Images need `alt`, left empty for decorative images.
- **The portal's own names:** the frame can't use `id="main"`, ids starting with `portal-`, the roles `main`, `heading` and `application`, or the `data-` attributes the portal puts on placements. `tabindex` must be `0` or `-1`, and `target` can only be `_blank`.
- **Addresses:** links to pages of the site (`/…`, but not the portal's own `/_portal/…`), `?…`, `#…`, `https:`, `http:`, `mailto:` and `tel:`; images from `https:` or embedded as PNG, JPEG, GIF, WebP or AVIF. An address relative to the page, such as `logo.png`, is refused, because it would point somewhere different on every page.

A frame can be up to 256 KB.

### Images in each screen's size

Give an image its width in pixels, such as `<img src="https://img.example.ro/hero.jpg" width="640" alt="…">`. The portal then serves it at that width, and at twice the width for sharp screens, in a lighter format, so phones download less. An image without a width, or with its own sizes (`srcset`), is shown as it is. If the portal can't resize an image, visitors get the original.

## Its stylesheet

The stylesheet styles the frame using the site's [design tokens](/portal/developer/design/), by their own names:

```css
.civic-top {
  display: flex;
  justify-content: space-between;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}
.civic-foot { color: var(--muted); }
```

- It can't fetch anything from elsewhere: no `@import`, and `url()` only for addresses on the site (`/…`) or embedded images and fonts.
- It styles the frame's own elements and classes, not `html` or `body`, and not the content. On `html`, `body` and inside a region, the token names belong to the apps' widgets.
- It leaves the portal's own controls alone: the placement menus and the skip link.
- It can be up to 256 KB.
- **Browsers keep it for a year.** The portal serves the stylesheet at an address that holds a short code made from its text. When you change the stylesheet, the address changes, so visitors get the new one on their next visit and nobody has to clear a cache. Most of the portal's own scripts and styles are kept the same way, at addresses that change with each release, so don't link to them from your own markup. The few with a fixed address, such as the search script, are kept for 5 minutes.

## A page that uses the layout

In a page's file (`sites/<site>/pages/<page>.yaml`):

```yaml
path: /despre
title: { ro: Despre, en: About }
layout: civic
regions:
  main:
    - id: story
      app: portal
      preferences:
        html:
          ro: |
            <h2>Cine suntem</h2>
            <p>…</p>
          en: |
            <h2>Who we are</h2>
            <p>…</p>
  aside:
    - { id: news, app: content-block }
```

- `layout`: the layout's name, which is the file name without its extension: `civic` for `civic.html`.
- `regions`: each region the layout marks, such as `main` and `aside`, with the placements that go in it.

## An HTML block on a page

An HTML block is text the page holds itself: `app: portal`, with the text for each of the site's languages under `preferences.html`. It needs no app and no approval. Add it to a region of a page's file:

```yaml
- id: story
  app: portal
  preferences:
    html:
      ro: |
        <h2>Cine suntem</h2>
        <p>Program: luni–vineri.</p>
      en: |
        <h2>Who we are</h2>
        <p>Open: Monday to Friday.</p>
```

- `app: portal`: the portal's own block, which needs no app.
- `preferences.html`: the text for each of the site's languages.

Write each text as a `|` block, as above, because a plain value breaks at the first colon followed by a space. Give a text for every language of the site, and no others. The text is checked like a frame, except that the portal's own elements aren't allowed, and it can be up to 64 KB per language. An HTML block can go in any layout's regions.

## A pop-up window

A pop-up window is a block that holds other blocks and opens over the page. It's the portal's `popup` widget, with its blocks listed under `blocks`, the same way a group lists its own. Add it to a region of a page's file:

```yaml
- id: feedback
  app: portal
  widget: popup
  preferences:
    title: { ro: Spuneți-ne părerea dumneavoastră, en: Tell us what you think }
    button: { ro: Lăsați o părere, en: Leave feedback }
  blocks:
    - { id: feedback-form, app: portal, widget: form, preferences: { form: feedback } }
```

- `id`: the window's id, in lower-case letters, digits and hyphens. It becomes the element `<dialog id="popup-<id>">`.
- `title`: the window's title, in every language of the site, up to 200 characters.
- `button`: the label of the button that opens it, in every language of the site, up to 100 characters. Without a button, the window only opens from a link to `#popup-<id>`, such as one in an HTML block.
- A window takes no other `preferences` (`popup_preference`, with the reason `title`, `button` or `unknown_key`), and can't hold another pop-up window (`nested`).
- It's only drawn when something inside it is visible to the viewer. For example, if the only thing in it is a form they may not send, the window disappears. Forms inside windows count towards the page's limit of five forms.
- It's a native `<dialog>`, opened with `showModal()` by `/_portal/assets/popups.<hash>.js`. The page behind it is inert, **Tab** stays inside it, **Esc** and its close button ask to close it, and focus returns to whatever opened it. A form in a window is drawn fresh each time the window opens. If something has been typed, closing asks first (`window.confirm`). A window never closes while its form is being sent. When the form's own [actions](/portal/developer/actions/#ui-actions) close the window, it closes without asking.

To open a form in a window of its own, set `popup: true` on its placement. A listing's **Add** and **Edit** also open forms in a window: see [Forms](/portal/developer/forms/#a-form-on-a-page) and [Listings](/portal/developer/listings/#a-listing-on-a-page).

## A fragment

A fragment is text you write once and place on many pages. It lives in `sites/<site>/fragments/<id>.yaml`, and a page places it by its id. Change the file, and every page that holds the fragment changes with it. A fragment can hold anything an HTML block can. A site can have up to 200 fragments.

In `sites/<site>/fragments/<id>.yaml`, here `sites/main/fragments/program.yaml`:

```yaml
name: { ro: Program, en: Opening hours }
html:
  ro: |
    <p>Luni–vineri, 8–16.</p>
  en: |
    <p>Monday to Friday, 8 to 4.</p>
```

A page places it by its id, in a region of the page's file:

```yaml
- id: hours
  app: portal
  widget: fragment
  preferences: { fragment: program }
```

- `name`: the fragment's name, in each language.
- `html`: its text, for each of the site's languages.
- `fragment`: the fragment's id, which is the file name without its extension.

## A page template

A page template, in `sites/<site>/templates/<id>.yaml`, is a starting point for new pages. It holds a `name` in each language, a `layout` and `regions`, written just as in a page's file. Visitors never see it. Administrators start new pages from it in the console. A site can have up to 50.

## Check it

[`portal check`](/portal/developer/check-a-site/) reads the layouts and blocks along with the rest of the site, and reports each problem with its file:
- a page that names a layout the site doesn't have, or a region its layout doesn't have;
- markup or a stylesheet the portal doesn't accept, with the reason;
- a frame without a main region, or with a region named twice;
- a frame for a language the site doesn't have.

Any problem stops the whole change from going live. To see the layout itself, render the pages:

```sh
portal check ./portal-config --start --render
```
