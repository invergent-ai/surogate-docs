---
title: Website widget
---

The Website widget puts your agent on your own site as a chat bubble. It works on a marketing site, inside a SaaS app or on a customer portal.

## What you need

No outside accounts. Surogate issues a **publishable key** (prefixed `surg_wk_…`) when you enable the channel.

## Configuration

![Connecting the website widget: the allowed origins the chat bubble may load on](../../../../assets/screenshots/work-channel-website-connect.png)

Open the agent → **Publish** in the left nav → the **Channels** tab → find **Website widget** under **Add a channel** → **Connect**. Enter your **Allowed origins** on the connect screen, then click **Enable widget**.

| Field | What it does |
|---|---|
| **Allowed origins** | The exact addresses where the widget will be embedded, in the form `scheme://host[:port]`. If you serve both `https://www.acme.com` and `https://acme.com`, add both. A bare domain gets `https://` added automatically. Wildcards aren't supported. |

Once enabled, the **Manage** screen shows:

- **Embed code**: the script snippet, with a **Copy** button.
- **Allowed origins**: the same editor. Adding or removing an origin saves right away.
- **Messages per chat**: the most messages a visitor can send in one chat. `0` means no limit. Handy for keeping costs in check on a public widget.
- **Advanced → Publishable key**: the generated key (read-only).
- **Turn off**: removes the bubble from your site. Your key and settings stay in place.

Changes on the Manage screen save automatically. There is no save button.

## The embed code

Copy the snippet from the Manage screen and paste it before `</body>` on your site. It looks like this:

```html
<script src="https://cdn.jsdelivr.net/npm/@invergent/website-widget@2/dist/surogates-widget.global.js"></script>
<script>
  SurogatesWidget.mount({
    apiUrl: "https://acme-support-bot.cloud.surogate.ai",
    publishableKey: "surg_wk_...",
  });
</script>
```

`apiUrl` is the agent's endpoint and `publishableKey` is the key from the Advanced section. Drop the snippet into any page on an allowed origin and a chat bubble appears in the bottom-right corner. Clicking it opens the chat.

If you don't manage the site yourself, send the snippet to whoever does.

### Embedding with the key alone

If you'd rather not hardcode the agent's URL, use the key-only form. That way, renaming or moving the agent never breaks a live page. The widget finds the agent from the publishable key when the page loads:

```html
<script src="https://cdn.jsdelivr.net/npm/@invergent/website-widget@2/dist/surogates-widget.global.js"></script>
<script>
  SurogatesWidget.mountWithPairing({
    publishableKey: "surg_wk_...",
  });
</script>
```

Everything else works the same, including the allowed-origins check. If you pass `apiUrl` as well, the lookup is skipped and it behaves exactly like `mount`. The snippet Studio generates uses `mount` with an explicit `apiUrl`, and both forms work.

## Visitors are anonymous

The widget doesn't require your visitors to have Surogate accounts. A visitor is identified only by the HttpOnly session cookie the server issues when the widget starts up. The widget stores nothing in `localStorage`, so someone who clears their cookies or opens a private window counts as a new visitor.

Whether a returning visitor picks up their previous conversation depends on the agent's **Multi session** capability, under Configure → Capabilities:

| Multi session | What a page reload does |
|---|---|
| **Off** | The visitor returns to the same conversation, as long as their cookie is still valid and the origin and key are unchanged. |
| **On** (default) | Every load starts a fresh conversation. The cookie survives but the history doesn't, and an anonymous visitor has no chat list to go back to. |

If people come back to your support bubble in the middle of a task, turn Multi session off for that agent.

Because visitors are anonymous, the agent can't message them first, and [Programs](/work/tools/programs/) never reach anyone through the widget. To follow up with people from your own site, reach them on a messaging channel, or from your app through the [Programs API](/work/tools/programs-api/#people-in-your-own-app).

## When the widget says "origin not allowed"

The page's origin isn't in your **Allowed origins** list as an exact match. Add it on the Manage screen (it saves right away) and reload the page.

Wildcards don't work, so `https://*.acme.com` won't match anything. Add each subdomain on its own.

## Monetized agents and the widget

Selling happens on the agent's hosted **buy page**, not in the widget itself (see [Monetize your agents](/work/monetize/)). Two things matter for the widget:

- **Website is a sellable channel.** A buyer's package can include or exclude it. A visitor on a plan that excludes it is refused with *"Your current plan doesn't include this channel."* and the buy link, before any usage is spent.
- **Your own widget is a free side door unless you gate it.** If a monetized agent keeps its free operator widget enabled, visitors there chat without paying, and the Monetize tab warns you about this. Either disable the Website channel and sell only through your buy link, or rely on trial and allowance limits.

## Buyer-minted embed keys

Buyers of a monetized agent can resell it on **their own** site. On the buy page, an **Embed on your website** panel lets a buyer with a **funded purchase** (active subscription or a positive pack balance) enter their own origins and mint a personal `surg_wk_…` key. The panel puts it this way: *"Put this agent on your own site so visitors' chats come out of your purchased usage."*

How it behaves:

- Their visitors are anonymous, and every chat draws from the **buyer's** purchased allowance. When it runs out, visitors see a paywall that points back to your buy page.
- Origins are comma-separated exact matches (no wildcards, no paths). The panel produces the standard `SurogatesWidget.mount` snippet with a Copy button, and the button changes to **Update embed code** on refresh.
- The buyer's widget inherits your **Messages per chat** cap.
- Requirements: your Website channel must be enabled (otherwise the buyer sees *website channel not enabled*), and the buyer needs a funded purchase. A free trial doesn't count (otherwise: *purchase required*). Minting the first key also requires your project to be on Pro+, but refreshing an existing embed still works after a downgrade.
- Turning your Website channel off deactivates buyers' embeds too. They aren't deleted, and a later refresh reactivates them.

## What's next

If you need end-user accounts, see [Users](/work/channels/users/).
