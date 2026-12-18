---
title: Security and privacy
description: How passwords and stored secrets are protected, which cookies the website widget sets, and how the widget refuses forged requests.
---

This page answers three questions people ask before they put an agent in front of customers: how are passwords stored, how are the keys and tokens you save stored, and what does the website widget leave in a visitor's browser. For what an agent may do, see [Governance & AI disclosure](/work/workflow/governance/). For who looked at which conversation, see the [Audit log](/work/settings/audit/). For alerts on unusual use of your agents, see [Security alerts](/work/settings/security/).

## Passwords

A password is never stored as typed, and nobody can read one back. A forgotten password is reset, not looked up. Two kinds of account have a password, and each is stored in its own way:

| Account | How the password is stored |
|---|---|
| **People who sign in to your agents with a password** (the accounts on an agent's [Users](/work/channels/users/) page) | A bcrypt hash with cost factor 12 and a random salt for every password. |
| **People who sign in to Studio** | A PBKDF2-HMAC-SHA256 hash with 100,000 iterations and a random salt for every password. |

When people sign in with Google, GitHub or your own Firebase project, Surogate doesn't hold a password for them at all. See [Authentication](/work/settings/authentication/).

## Stored secrets

The keys and tokens you save in Surogate are stored encrypted with AES-256-GCM. This covers the model API keys, the secrets of MCP servers and channels, the other keys and tokens in the [Vault](/work/settings/vault/), and the browser sign-ins an agent reuses (see [Browser profiles](/develop/features/browser-profiles/)).

You enter a value once and Studio never shows it again. It is decrypted only when Surogate uses it, for example when the MCP proxy adds a key to a call, and it never reaches the agent's sandbox. There is nothing for you to set up or change.

## The website widget's cookies

The [website widget](/work/channels/website-widget/) sets two cookies and keeps one value in the browser's local storage. Both cookies come from the agent's server, not from your site. List them in your site's cookie notice.

| Name | Lasts | What it is for |
|---|---|---|
| `surg_ws` | Until the visitor closes the browser window, or one hour for a [signed-in visitor](/work/channels/website-widget/#visitor-sign-in) | Ties the browser to its conversation. It holds a signed token that names the conversation and the page's address. The token is good for one hour, and the widget starts a new one by itself when it lapses. |
| `surogates_website_visitor` | One year, renewed each time the widget starts | A random id for an anonymous visitor. What the agent remembers about an anonymous visitor, and an AI notice they already accepted, are tied to this id. |
| `surogates-widget:look:` followed by the publishable key (local storage) | Until the visitor clears the browser's site data | The look you set in Studio, so the bubble is drawn right on the next page load. It holds nothing about the visitor. |

Both cookies are marked:

- **HttpOnly**, so scripts on your page and in the browser can't read them. Only the agent's server does.
- **Secure**, so the browser sends them only over HTTPS. Serve every page that shows the widget over HTTPS.
- **SameSite=None**. The widget runs on your site but talks to the agent's server, which is a different site, and a browser sends a cookie to a different site only when it is marked this way. That is also why Secure is required.

The visitor cookie is also **Partitioned**: a browser that supports it keeps a separate copy for each site that embeds the widget, so the same person has a different id on two sites.

The widget never stores the visitor's name, email or a signed-in visitor's sign-in token in the browser. A signed-in visitor's sign-in is held in the page's memory only and goes to the agent's address and nowhere else.

## How the widget refuses forged requests

Because the cookies ride along on requests from other sites, the agent's server checks two more things before it accepts anything from a chat.

- **The page's address.** The signed token in `surg_ws` records the address of the page that started the chat. Every request must come from an address on the agent's **Allowed origins** list, and from the same address that started the chat. A cookie copied to another site is refused.
- **A code only the real widget knows.** When the chat starts, the server gives the widget a random code, and a copy sits inside the signed cookie. Every request that changes something, such as sending a message, accepting the AI notice or answering a question, must send the code back in an `X-CSRF-Token` header, and the server compares it with the copy in the cookie. A page on another site can make the browser send the cookie but can't read the code, so its request fails. Reading the conversation changes nothing and doesn't need it.

## Personal data in the agent's replies

An agent can quote what it reads: a knowledge-base document that holds a personal numeric code, an IBAN or a card number. Turn on **Mask personal data in replies** under **Configure → Governance → Output validation** and the kinds you pick (CNP, IBAN, card number, US Social Security number, email address, phone number, IP address) are replaced by a tag such as `[CNP]` before the reply is shown, stored or sent on a channel, also while it streams in. Values you list under **Always show these values**, such as your institution's payment IBAN, stay as written. The masking looks for known shapes and checks a number's own check digits, so it is a layer and not a guarantee. A model can also check each reply and replace one it judges inappropriate. See [Output validation](/work/workflow/governance/#output-validation).

## Removing a conversation

**Delete** in Studio removes a conversation for good, with its files. **Archive** hides it, keeps its record and can't be undone from Studio. See [Sessions retention](/work/workflow/review-sessions/#sessions-retention) for what each one removes. To have old conversations removed automatically, set a retention policy on the agent: it can anonymize them, which masks the personal data Studio knows about, or delete them, and a project owner can put a conversation on legal hold so that nothing removes it. See [Data retention](/work/workflow/governance/#data-retention).
