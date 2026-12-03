---
title: Landing page
---

A public marketing page for an agent, at `/landing/<agent-slug>`. It's the page you send people to before they buy or chat: a headline, your photo, what the agent does, and a button that leads to your pricing page.

Build it in **Publish → Landing page**. Nothing is public until you turn on **Live**.

## The link, and going live

The share card at the top of the tab controls whether the page exists and where it lives:

- **Live / Off** is the switch that publishes the page. While it is off, `/landing/<slug>` returns "not found" to everyone, including you.
- **Copy link** and **Open** give you the public URL. On a phone the URL itself is hidden (it's unreadable at that width) and the two buttons take its place.
- **Look** picks one of six themes. Your [buy page](/work/monetize/) uses the same one, so the agent's two public pages match.

How saving works depends on whether anyone can see the page yet:

- **While the page is off**, nobody can see it, so your edits save themselves a moment after you stop typing (*Draft saved*).
- **Once it is live**, whatever you save is what visitors see, so changes wait until you click **Publish changes**. Until then visitors keep seeing the last published version. If you leave with unpublished changes, they're kept in this browser and offered back to you next time (*You left changes unpublished*).

**Undo** and **Redo** cover the whole page: edits, deletes, moves and layout swaps (Ctrl+Z outside a text field).

## Editor and preview

The block forms sit on the left, and the page itself on the right, live, at a real **Phone** (390 px) or **Desktop** (1440 px) width, so it lays out exactly as it would on that device. Clicking a section in the preview opens its form, and opening a form scrolls the preview to it. On a narrow screen the two sides become an Edit / Preview toggle. **Full-screen preview** shows the page alone. The preview uses the same renderer as the public page, and its links are inert.

## Two tabs

- **Landing page**: the blocks your page is made of.
- **Layouts**: ready-made pages you can start from.

## Blocks

![The block editor: an expanded hero block above the collapsed features, steps and section blocks](../../../../assets/screenshots/work-landing-blocks.png)

A page is an ordered list of blocks. **Add a block** inserts one where you want it, including **Add at the top**. Each block collapses to a single row, so even a long page stays easy to move around. Reorder blocks by dragging the grip, with Alt+arrow keys, or with the arrow keys on the grip. You can also duplicate a block. **Hide from page** keeps a block in the editor but off the public page (it's removed before the page leaves the server). Delete a block and the toast offers **Undo**.

| Block | What it is |
|---|---|
| **Hero** | Headline, a sentence, a photo, and one or two buttons. Left or centred; the photo can be rounded or a circle |
| **Portrait** | A person: round photo, name, role, short bio |
| **Section** | A heading and formatted text, optionally beside an image on the left or right |
| **Steps** | A numbered sequence |
| **Features** | A grid of reasons or services |
| **Quote** | One big pull quote with attribution |
| **Testimonials** | What people say, with their names |
| **Gallery** | Two to six photos in a grid, with optional captions |
| **FAQ** | Questions that open to their answers |
| **Video** | YouTube, Vimeo, or a video file played right on the page |
| **Contact** | Email, phone, WhatsApp, Telegram and an address, plus an optional **Start a chat** button, since the agent is a way to reach you too |
| **Socials** | Icon links to X, Instagram, LinkedIn, YouTube, Facebook, TikTok, GitHub, WhatsApp, Telegram, email or a website |
| **Call to action** | A closing line and one or two buttons |

A page can hold **one hero**, and you can repeat every other block as often as you like. Blocks start out blank and you fill them in over time. Anything empty simply isn't rendered, and you can save the page at any point. A contact value that doesn't look like what it claims to be (an email without `@`, say) stays hidden until it does. The page builds the `mailto:`, `tel:` and WhatsApp links itself from what you type.

### Images

Images are **linked, not uploaded**: drag an image from a web page or paste its link. Only `http://` and `https://` links are accepted. If a link fails to load, you'll get tips on finding one that works.

**Adjust image** opens a framing tool: drag to set the focal point, **Zoom**, turn in quarter turns, mirror, or **Reset**. Framing is applied when the page is displayed, so the image itself is never altered or copied. Give every image a description (**Image description (alt text)**) for screen readers and link previews.

### Text

Prose fields have a formatting toolbar: **Bold**, **Italic**, **Underline**, **Link (Ctrl+K)**, **Heading**, **Small heading**, **Bulleted list**, **Numbered list** and **Quote**, with Ctrl+B, Ctrl+I and Ctrl+U. The text is stored as Markdown. HTML is deliberately never rendered: this page shares an origin with pages that hold sign-in tokens, so markup you type is never executed. Only `http(s)`, `mailto:` and `tel:` links make it onto the page, and they open without passing your page's address along.

### Buttons

You choose where every hero and call-to-action button (and the optional second one) goes:

- **Pricing & access page**: your buy page, where offers, sign-in and chat live.
- **Chat with the agent**: the agent's own web app.
- **A link I choose**: any `http(s)` URL.

The first two are worked out from the agent itself, so they can't be mistyped and keep working if the agent is renamed. A button with no label is not rendered.

## Layouts

There are eight starting points, each shown as a thumbnail. Each is a whole page, with the copy written as prompts for you to type over: **The practitioner**, **One screen**, **The product**, **The long read**, **The profile**, **The local service**, **The course** and **Link in bio**.

Selecting one opens a preview first, rendered in **your** chosen look, because a layout never changes your theme. **Use this layout** replaces what's on the page (**Replace my page** asks first when you have work to lose), and **Undo** brings your page back. After that it's ordinary blocks, and you can edit, move or delete every one.

## Sharing

The page carries OpenGraph tags, so a link posted to Slack, WhatsApp or LinkedIn unfurls with the agent's name, your hero's opening sentence (without its formatting) and your hero's photo (or, if there isn't one, the first portrait's), instead of a generic card. Unpublished pages produce no preview.
