---
title: Per-agent users
sidebar:
  label: Users
---

The **Users** tab on an agent's [Publish](/work/workflow/publish-agent/) page is where you manage the people who chat with this agent through its public Web endpoint. They are **distinct from your operator account** (your `ops.surogate.ai` login).

<!-- summary -->
- Add a user by email, phone number, Slack member or a mix. Surogate sends no email.
- A phone number binds the user to WhatsApp at once. Slack and Telegram are linked from the person's row.
- Permission to message first is recorded per channel and checked again before every send.
- A user is one identity across Web, Slack, Telegram and WhatsApp, with one usage limit.

## When you'd use this

Pick the pattern that fits your agent:

<!-- cards -->
- **Internal-only agent.** Your team only. Don't add users here. Only operators in your tenant can chat with the agent, through `ops.surogate.ai`, and the Web endpoint at `<slug>.cloud.surogate.ai` stays locked.
- **Closed customer-facing bot.** You invite specific customers or partners and add them one at a time. The Web endpoint requires sign-in.
- **Open sign-up.** Visitors create their own accounts through Firebase. You configure it once at the project level, then turn on **Let anyone sign up** for each agent. See [Self-registration](/work/channels/self-registration/).
- **Public-facing bot.** Use the **Website widget** instead (see [Website widget](/work/channels/website-widget/)). Visitors stay anonymous unless you let them [sign in with your own provider](/work/channels/signed-in-visitors/), and your existing system manages who they are.

## Adding a user

![The Users tab: self-registration, search, Add user, and the agent's existing end users](../../../../assets/screenshots/work-publish-users.png)

Open the agent → **Publish** in the left nav → the **Users** tab → **Add user**:

| Field | Notes |
|---|---|
| **Email** | Their sign-in for the agent's web address. Give an email, a phone number, or both |
| **Phone** | Their WhatsApp number with country code, e.g. `+40 746 148 303`. Lets the agent recognise them on their first WhatsApp message. See [Enrolling by phone](#enrolling-by-phone-whatsapp) |
| **Slack member** | Optional. Pick the person from the agent's Slack workspace. See [Linking a Slack member](#linking-a-slack-member) |
| **Permission to message them first** | The agent may open a conversation with them on the channel you bound. Needed before [Programs](/work/tools/programs/) can write to them |
| **Display name** | Optional. What shows up in chat. Defaults to the email's local part |
| **Password** | Optional. Set one for password login, or leave empty for SSO / self-registration |

Click **Create user**. Surogate sends no email.

- **A user with an email** can sign in at the agent's web address straight away.
- **A user added with only a phone number** is recognised on their first WhatsApp message, or when a journey step writes to them.
- **If the email or number already belongs to an account**, that account is linked to this agent as it is (any password you typed is ignored). The confirmation tells you whose account it was.

Once a user signs in, the list shows their auth provider (Email & password, Google, or GitHub). You configure SSO providers project-wide through [Self-registration](/work/channels/self-registration/), not on this form.

You can also add someone you reach only on Slack or Telegram from [Programs](/work/tools/programs/) or the agent's team tools, by Slack member or by name alone, with Telegram linked afterwards through a start link.

### Enrolling by phone (WhatsApp)

When you add a user with a phone number, they are bound to that number on WhatsApp straight away, with no pairing code. Their first message from that number reaches the agent as them, and a journey step can start a conversation with them.

- **Give the country code.** The number is normalised to WhatsApp's own form (digits only, no `+`, no trunk `0`), so `+40 (0)746 148 303` and `0040746148303` end up as the same number. A number without a country code is refused.
- **One number, one person, per organisation.** If the number already belongs to another user, the form tells you and changes nothing. It never moves a number without telling you. Use that existing user, or change their number first. A team member's number can be changed from their **Edit** panel on the Programs **Team** tab.
- **Permission is recorded, not assumed.** The checkbox stores who granted permission and when, and the list shows it next to each user. If you leave it unticked, the user is still created and can chat with the agent, but no journey step will write to them first, and **Review & activate** warns you about them. WhatsApp's business messaging policy requires this opt-in. Any other rules that apply to what your steps ask about are yours to check before you roll out.
- **Withdrawing permission** happens in the person's **Edit** form. See [Permission to message first](#permission-to-message-first).

### Linking a Slack member

A journey step on Slack reaches a person through their workspace **member id**, the way WhatsApp reaches them through a phone number. Bind it from the person's row: **Link Slack member** opens the agent's workspace directory, which you can search by name or email, and stores the member you pick.

The email is there to help you recognise the right person. Surogate never uses it to match people automatically, because a person's Slack email often differs from the one they were enrolled with.

- The app has to be installed in that workspace (connecting the [Slack channel](/work/channels/slack/) does this).
- The person has to be a member of it.
- If someone has already paired their own Slack account with the agent, they are bound already and you only need to record permission.

### Permission to message first

Permission is recorded for each bound channel, along with who granted it and when, and shown on the person's row. **Edit** a person to grant or withdraw it for WhatsApp and Slack separately.

- **A withdrawal takes effect at once.** The runtime checks permission again every time it is about to send: queued steps to that person are cancelled, and later ones skip them and log a reason.
- **Re-activating a journey never restores permission.**
- **A person who writes STOP** withdraws it themselves. See [Stop and opt-out](/work/tools/programs/#stop-and-opt-out).

For someone who can be reached but hasn't agreed yet, the row shows **No permission to message first** with a **Grant** button. Click **Grant** once they have told you they agree, and it records that.

### Linking Telegram

A Telegram bot never sees phone numbers, so people link themselves.

1. **Link Telegram** in the row's menu creates a single-use start link (valid for 48 hours). Send it to the person.
2. They open it and press **Start**. Pressing Start also records their consent to be messaged on Telegram.
3. They are asked to confirm they are that person, and are linked only if they say yes.

See [Linking a person safely](/work/tools/programs/#linking-a-person-safely).

## Identity across channels

Each user on the Web endpoint is one identity. If they also use Slack, Telegram, or WhatsApp, those channel identities link to the same user, and they see the same sessions everywhere.

- **A user enrolled with a phone number** already has their WhatsApp identity, so they are never asked to pair.
- **On a [voice line](/work/channels/voice/#callers)** with **Remember callers** on, a call from exactly that WhatsApp number counts as the same person too, with the same record, memory and journeys. Callers are never matched by name, and with that switch off every call stands alone.

People are asked to link only when the channel is in **Personal assistant** mode. In **Team member** mode everyone shares the agent's identity and nobody is asked.

An unknown sender gets a private message from the bot with an 8-character pairing code (like `A3F7-K9M2`) and a link to the agent app's `/link` page. They sign in there, enter the code, and the identities are paired.

- Codes last **10 minutes**, work once, and a user gets at most one new code every 10 minutes.
- If the private message can't be delivered, the code (while still valid) is sent again on their next message.
- Users can also start from the web side: **Settings → Connected Channels → Link a channel**.

## Per-user usage limits

Usage is tracked per **(agent, end user)**. Because channel identities are linked, the limit follows the user across web, Slack, Telegram, and WhatsApp, and switching channels doesn't reset it.

You set the limits on the **Monetize** tab: a **Per-user usage limit** for free agents, and the **Free trial** for monetized ones (see [Monetize](/work/monetize/#free-trial-and-per-user-limits)). There is no per-row override on this page. A user who hits their limit sees a clear message in their chat, with a buy link if the agent sells access.

Each user's recorded **sign-in method** (email/password, Google, GitHub; blank for accounts you created here) also decides which password controls they see in their own Settings. See [Web](/work/channels/web/).

## Managing existing users

The list shows every user with their channels (one icon each), email, auth provider, Slack and Telegram accounts, and the date they were added. A **Team** tag marks members of the Programs team.

You can search by name or phone, and filter by:

- Channel: every channel the agent has, with counts, and empty ones dimmed.
- **No permission to message first**.
- **Team**.

Click a name to open their person panel, the same one Programs, Sessions and the Inbox open, with their channels, timeline, contacts, conversations and escalations.

The row's menu offers:

| Item | What it does |
|---|---|
| **Open person** | Opens the person panel |
| **Their conversations** | Sessions, filtered to them |
| **Edit** | Change their details and permission to message first |
| **Link Slack member** / **Change Slack member** | Bind their Slack member id |
| **Link Telegram** | Create a start link |
| **Disable** / **Enable** | Switch their access off or on |
| **Delete** | Removes them from this agent's user list and reports. Their account and conversations are kept, other agents aren't affected, and you can add them again anytime |

## Bulk operations

The Users tab adds people one at a time. To add many at once, an operator with admin permissions can script it against the REST API.

## What's next

That covers channels. Head back to your daily workflow at [Improve your agent](/work/workflow/improve-agent/), or jump to [Use cases](/work/use-cases/) for end-to-end recipes.
