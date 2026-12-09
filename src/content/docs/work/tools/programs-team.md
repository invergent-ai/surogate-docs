---
title: Team and escalations
---

The **Team** and **Escalations** tabs on an agent's [Programs](/work/tools/programs/) page decide who hears about it when the agent needs a person, and keep track of who is dealing with what. The agent decides when something needs the team, and your colleagues handle it.

<!-- summary -->
- **Team** lists the colleagues who are alerted when the agent escalates or someone stops replying.
- Each member is reached on WhatsApp, Slack, Telegram or your Studio inbox, with their own list of alerts and permissions.
- Alerts are **Urgent** (red), **Attention** (yellow) or **Missed replies**. An urgent alert can be a phone call, and an unopened one is sent again once after 30 minutes.
- **Escalations** is the queue: **Claim** to own an item, **Resolve** to close it. Every escalation also lands in your Studio Inbox.
- Team members can also work from their own chat: check on people, message them, enrol them, take escalations.

## Team tab

The team is the list of colleagues who are told when the agent escalates or someone stops replying. Each row shows:

- **The member.**
- **What they get and can do**, in plain words: *Everything*, or e.g. *Urgent + attention alerts; can message people*.
- **What they handle.**
- **The channel they are alerted on** (e.g. *WhatsApp on*). That can be a later one in their list when their first choice can't reach them.
- **Edit** and **Remove**.

Someone the agent follows can never join the team, because they would receive everyone else's alerts.

The **Members | Recent alerts** switch at the top flips between two views:

<!-- cards -->
- **Members.** The team, then the **Shared alert place** and **Add team member**.
- **Recent alerts.** The alerts and messages sent in your organisation's name, each with links to the person it was about and to Escalations. A message held for someone's quiet hours says *Held for their quiet hours, until …* and has **Send now**.

### Adding a team member

**Add team member** asks how to **Reach them on**. You can only pick channels the agent has connected:

| Choice | What you give | How alerts reach them |
|---|---|---|
| **WhatsApp** | Their name and WhatsApp number | The first alert opens with your approved alert template; the full alert follows when they tap. |
| **Slack** | A member chosen from the workspace (name optional) | A direct message from the agent's Slack app. |
| **Telegram** | Their name | **Add and make a Start link** shows a one-use link to send them. They are on the team at once, marked *Pending: waiting for them to press Start*, and alerts reach them from then on. |
| **Studio inbox only** | Nothing | **Send alerts to my Studio inbox**: alerts land in your Studio Inbox and nobody is messaged. |
| **Someone already here** | Search by name or number | Someone the agent already knows, on the channel they use. |

You also choose what they get and can do (see below). A new member starts with everything. Adding a member records their consent to alerts on that channel.

### Editing a member

**Edit** opens their panel:

| Field | What it sets |
|---|---|
| **Name** | Their name. |
| **How they are reached** | Change their WhatsApp number, choose or change their Slack member, or link Telegram with a start link. Adding a way to reach them records their consent to alerts there. |
| **Alert them first on** | The channel tried first. If that fails, the agent tries their other channels. |
| **What they get and can do**, **Handles** | See below. Then **Save**. |

### What a member gets and can do

When you add or edit a member, the **What they get and can do** card shows a plain summary. **Change** opens two lists of checkboxes, each with its own **Everything** box. There is also an **Everything** shortcut for both lists, and **Same as…** to copy another member's choices.

| Gets told about | Can do |
|---|---|
| **Urgent alerts** | **See people and reports** |
| **Attention alerts** | **Message a person** |
| **Missed replies** | **Enroll people** |
| **New people enrolled** | **Pause, resume or end** |
| **Daily report** | **Edit details** |
| **Delivery failures** | **See full phone numbers** |
| | **Manage the team** |
| | **Take and resolve escalations** |

- **A new member starts with everything**, and so does anyone added before these choices existed.
- **Replies to a member's own requests always reach them**, whatever they get told about.
- **The same lists apply in Studio and in chat** (see [Team commands in chat](#team-commands-in-chat)). A member who can't do something is told so in plain words.

**Handles** is a short note in your words, e.g. *medication questions, weekday mornings*. The agent reads it to decide who to alert. It can address an escalation to the members whose handles fit; when none fit, it alerts everyone who receives that kind of alert. Leave it empty and the member handles anything.

### Shared alert place

Alerts can also go to a Slack channel the whole team watches, as well as to each member. It needs Slack connected on the agent. A shared place receives urgent alerts, attention alerts and missed replies.

- **Add a channel**: search the workspace's channels under **Slack channel** and **Add** one.
- **Invite the app first**: shown on a channel the app is not in yet. Invite the agent's Slack app there.
- **Type a channel ID instead**: use this if the channels can't be listed. The ID is in Slack, under the channel's name → About. **Name** is optional.

## Alerts

The agent raises an escalation with a severity:

| Severity | When | How it reads |
|---|---|---|
| **Urgent** (red) | The agent gave the person urgent instructions to get help now. | 🔴 before the reason; *🔴 Urgent* in the Inbox. |
| **Attention** (yellow) | Anything else that needs a person. This is the default. | *🟡 Needs attention* in the Inbox. |
| **Missed replies** | From the platform itself: a person has not answered the last N steps of a journey (set on each step as **Alert the team after**). | |

Each member gets the kinds of alert they signed up for, on their first channel, falling back to their others. On WhatsApp, outside the 24-hour window, an alert opens with your approved alert template (chosen under **Settings → Channels → WhatsApp**). Quiet hours never hold alerts to the team.

**An urgent alert can be a phone call.** A member alerted on [Voice](/work/channels/voice/) gets a call from the agent's number. The agent reads the alert out and asks them to say yes or press 1 to confirm (the voice line's **After an urgent alert on a call** wording, editable with its other lines). A call that is busy, unanswered, declined, or answered without a yes or a 1 sends the same alert at once on the member's next alert channel.

**An unopened urgent alert is sent again, once.** If no team member has read an urgent alert on WhatsApp after 30 minutes, it goes out again to the whole team, starting *🔴 Reminder, not yet opened after 30 minutes*. That lets a colleague step in when the first person is away from their phone. "Read" here means WhatsApp's own read receipt.

## Escalations tab

This is the queue of everything escalated, split into **Open** and **Resolved**. Each item shows:

- **Severity**: **Red**, **Yellow**, **Missed replies**, or **Nobody told** when no one could be reached.
- **The person** (click to open their panel), the channel, and the step if it came from one.
- **The agent's reason** and when it happened.
- **Unclaimed** or **Owner: …**.

**Open conversation** takes you to the conversation it came from.

<!-- cards -->
- **Claim.** Makes you the owner, so colleagues see it is being handled. Team members can do the same from their own chat (see [Team commands in chat](#team-commands-in-chat)).
- **Resolve.** Closes it and moves it to **Resolved**. It also closes the matching Inbox item.

Escalations are recorded even when they come from a conversation outside any journey, or from someone the agent doesn't know yet.

## In the Inbox

Every escalation also lands in the Studio [Inbox](/work/tools/inbox/), titled **Needs your attention: <person>**. It is addressed to the operator responsible: whoever activated the step it came from or, outside a step, whoever last changed the team.

The item reads *🔴 Urgent* or *🟡 Needs attention* with the person's name. It opens to **What happened**, the last messages of **The conversation**, **What the agent knows about them**, **Open conversation**, **View person**, **Claim** and **Resolve**.

- **Claim and Resolve** act on the same record as the Escalations tab.
- **Resolving an escalation anywhere** (Studio, the Inbox or a team member's chat) closes its Inbox item.
- **You cannot answer in the person's own chat** from an Inbox item.

## Team commands in chat

Team members can work with the agent from their own chat, on any channel they are reached on, within their permissions. They ask in their own words, and the agent uses these tools:

| Tool | What the team member can ask |
|---|---|
| `team_overview` | A digest of everyone followed: their journey, day, status, last reply and last step's outcome, recent alerts, and the next send. Or one person in detail. Phone numbers are masked; a member allowed to see them can ask for a number, which comes in a separate message. |
| `team_message_person` | Send a person their message, word for word, on the person's preferred or last-used channel. The agent shows a preview first and sends only after a yes. Inside the person's quiet hours the message waits, and the preview says when it will arrive in the person's local time; they can ask to send it now. |
| `team_update_person` | Pause, resume or end someone's follow-up, correct their start date, name, who answers for them, timezone or preferred channel. Previewed first, changed only after a yes. |
| `team_enroll_person` | Enrol someone by WhatsApp number, Slack member, a Telegram start link, or as someone the agent already knows. Previewed first. |
| `team_escalation` | Take an escalation (*"I'll handle Ion"*) or mark it resolved (*"done"*), on the same record as the Escalations tab. Without a name it is the person in the latest alert they received. The colleagues who got that alert are told who took or resolved it. |
| `team_tell_member` | Pass a team member's words to a colleague (*"tell the doctor to enrol Vasile"*), signed with who asked. The colleague's answer comes back in their own conversation and is passed on the same way. |

Whoever enrols someone by number or Slack member vouches for that person's consent. The welcome message goes out at once.

## What's next

<!-- cards -->
- [Programs](/work/tools/programs/): journeys, steps and people.
- [Inbox](/work/tools/inbox/): the rest of what the agent raises to you.
