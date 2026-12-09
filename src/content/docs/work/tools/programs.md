---
title: Programs
---

A program is a journey the agent runs across people and channels: it gets in touch with people before they write to it, on the days you set, and follows up on what they say. You tell it who to follow and when to write; the agent writes each message itself and alerts your team when something needs a person.

<!-- summary -->
- **Programs** is on the agent's left navigation, or at `/work/agents/<agentId>/programs`. It only appears when the Programs capability is on for that agent.
- A **journey** is a set of steps every person in it gets, counted from their own start date (day 0).
- Each step goes out on the person's best reachable channel: WhatsApp, Slack, Telegram, a phone call, web chat or your own app.
- Your **team** is alerted when the agent escalates or someone stops replying.
- Build order: turn the capability on, connect a channel, create a journey, add steps, then **Review & activate** and enrol people.

## The parts of a program

The people, their steps, your team, the escalations and the settings all live on one page.

<!-- cards -->
- **Journey.** A set of steps every person in it gets, counted from their own start date. One agent can have several journeys, e.g. *Onboarding* and *Renewal*. **Day 0** is the date a person's journey counts from: their start date. Day 3 is three days after it; day -1 is the day before it.
- **Step.** One message (or call) in a journey: when it goes out, on which channel, and what the agent does with the reply.
- **Person.** Someone the agent follows. They may be reached on WhatsApp, Slack, Telegram, a phone call, web chat or your own app.
- **Team.** The colleagues told when the agent escalates or someone stops replying. An **escalation** is something the agent decided a person on the team should look at. See [Team and escalations](/work/tools/programs-team/).

## Before you start

<!-- steps -->

### Turn the capability on

Go to **Configure → Capabilities → Programs**. It is off by default, because Programs message real people. You can't turn it off while any step is active, so pause the journeys first.

### Connect a channel the agent can write first on

WhatsApp, Slack, Telegram, or Voice with an outbound line. Web chat and your own app through the [Programs API](/work/tools/programs-api/) also count. See [How each channel reaches people](#how-each-channel-reaches-people).

### On WhatsApp, have an approved template

Once the 24-hour window has closed, WhatsApp only lets you open a chat with a text Meta has approved. Register one under **Publish → Channels**: open the **WhatsApp** row under **Live**, then **Templates**. See [Templates](/work/channels/whatsapp/#templates-the-opener).

### Attach a skill with the instructions

This is an ordinary [skill](/work/library/skills/) on the agent that says what to ask, what counts as done, and when to alert the team. Each step names the skill it follows.

### Add yourself to the team

Do it under the **Team** tab, so your test sends have somewhere to go and escalations reach someone.

<!-- /steps -->

## The page

The header strip shows four numbers, and each one takes you to its tab:

- **People followed**, with paused and ended counts.
- **Messages, last 24 h**, with replies and no-replies.
- **Alerts, last 24 h**.
- **Next send**.

Below it are five tabs:

| Tab | What it holds |
|---|---|
| **People** | Everyone enrolled in a journey: where they are, their next send, their last reply, their channels. |
| **Journeys** | Each journey's steps on a day timeline, their stats, and **Review & activate**. |
| **Team** | Who is told when something needs a person, on which channel, and what each may do. See [Team and escalations](/work/tools/programs-team/). |
| **Escalations** | The open and resolved escalations, with **Claim** and **Resolve**. |
| **Settings** | The journey's timezone, quiet hours and end; your wording; packages; each channel's sender. |

Every tab updates itself while it is open, so you never need to refresh.

## Journeys tab

<!-- TODO verify: add a screenshot of the Journeys tab (work-programs-journeys.png) once the release is deployed. -->

Use the switcher at the top to pick a journey (or **Fixed lists of people**, see [below](#fixed-lists-of-people)). Next to it you'll find:

- the journey's status: **Draft**, **Active** or **Paused**;
- **New journey**;
- **Review & activate** (or **Pause** once it is live).

Under the switcher you see how many people are active in it, its key and its timezone.

### The timeline

Steps sit on a vertical timeline, grouped into **Before**, **Day 0**, **Week 1**, **Weeks 2–4**, **Months 2–6** and **Later**. Each row says:

- **when it goes out** (*Day 3 at 09:00*, *Days 1–7, daily at 09:00*) and how long it waits for a reply;
- **the channels** it can use, and its next send once active;
- **its numbers so far** (*12 sent · 58% replied*);
- **what goes out.** On WhatsApp that is the template as the person will read it (its header, its button and the form it opens). On other channels it reads *Agent writes it · default: «…»* with the step's default wording.

**Preview** opens it under the row (as a bottom sheet on a phone; Esc closes it). It shows the message as a chat bubble, the form with its options, and the step's instructions under **What the agent does**. The template pickers in the wizard, the drawer and Settings show templates the same way.

Click a step to open it in the drawer. Its **⋯** menu also offers **Pause this step**, **Activate this step** and **Delete**.

**Steps | Stats** switches the list to a table with one row per step, over the **Last 7**, **30** or **90 days**. The columns are **Sent**, **Delivered**, **Read**, **Replied**, **Completed**, **No reply**, **Failed** and **Skipped**. Under each row you see the outcomes the agent recorded, why people were skipped, and the channels used. **Read** is only counted where the channel reports it (WhatsApp).

### Creating a journey

**New journey** opens a wizard of four short screens. Finishing it sends nothing: the journey starts as a **draft**.

1. **Start.** Pick a starting point. You can change every step later.

   | Preset | Steps |
   |---|---|
   | **Health follow-up** | A welcome, daily in the first week, twice a week in weeks 2–4, then reviews at months 2, 3 and 6. |
   | **Customer onboarding** | Welcome, first steps, a tip, then feedback at two weeks and a month. |
   | **Sales follow-up** | An introduction, two follow-ups and a last nudge, then it stops. |
   | **Appointment reminders** | Confirm the booking, remind the day before, ask how it went. |
   | **Blank** | No steps yet. |

2. **People.**
   - **Name**: prefilled from the preset.
   - **Key**: the key people are enrolled under, whether the agent, a package or you enrol them. It can't be changed later.
   - **Timezone**: used for people who have not set their own.
   - **How people join**: *The agent enrols them in conversation, with their consent*; *You enrol them under People*; or *They buy a package* (then pick the package; see [Monetize](/work/monetize/)).
   - **Finish after** (days, optional): counted from each person's start date. Leave it empty and people stay in until someone ends their follow-up.
3. **Channels & team.** The accounts the agent sends from, and on WhatsApp the **Opening template** every step uses until you give one its own. Under **Team alerts**, pick the channel each team member is alerted on first.
4. **Review.** A one-sentence summary of the journey, its steps, and **Instructions for these steps**: the skill every step follows until you give one its own. **Create journey** saves it as a draft and highlights **Review & activate**.

### Steps

**Add step**, or a click on an existing step, opens the step drawer. It has four sections.

#### When

| Field | Notes |
|---|---|
| **Name** | Only your team sees it, e.g. *Morning message, first week*. |
| **Sent** | **Once** (on one day) or **Repeating** (over a range of days). |
| **On day** / **From day** · **Until day** | Counted from the person's start date. **Negative days come before it**: day -1 is the day before. An empty **Until day** means no end. |
| **On these days** | The weekdays a repeating step fires on. |
| **Send once per person** | Fires on the first matching day in the step's window, then never again for that person, even if re-enrolled. Not offered on a **Once** step with a single time. |
| **At** | One or more local times. **Add a time** for twice a day. |
| **Timezone** | People who have their own timezone get the step at this time in theirs. |
| **Only some people** | Optional: **Only people in these stages** (a label you or the agent put on a person, comma-separated) and **Only if they have not written for** N days, for an "are you still there?" message. |

For **Send once per person**, skipped, cancelled or failed sends don't count, so the step tries again on the next matching day. Nor does a copy someone received as another person's contact. The timeline marks the step *once per person*.

#### Channel & content

| Field | Notes |
|---|---|
| **Send from** | The step's main channel and the account it writes from. |
| **WhatsApp template** · **Language** | The approved template that opens a WhatsApp chat once its 24-hour window has closed. **Preview what they receive** shows it, with its form if it has one. |
| **Data passed to the form** | When the template has a form button: values the form shows where it reads `${data.<key>}`, so one form can serve several steps. |
| **Default wording** | The wording the agent starts from on text channels. It sends it as is when it has nothing to add. |

#### Reply & follow-through

| Field | Notes |
|---|---|
| **Wait for a reply** (hours) | When this passes with no reply, the agent looks at the conversation and decides: a nudge, an alert to the team, a pause, or nothing. 1 to 168 hours, default 24. |
| **Alert the team after** (missed in a row) | The platform's fallback: if the agent has not acted after this many missed replies in a row, the team is alerted. Empty means no alert. |
| **Stop sending after** (missed in a row) | The platform's fallback: after this many missed replies in a row, stop sending this person steps until they write again. Empty means keep sending. |
| **Alert text** | Optional. `{name}`, `{phone}`, `{count}` and `{program}` are filled in. |

#### Instructions

| Field | Notes |
|---|---|
| **Skill** | What the agent asks and watches for once someone replies. **Read the instructions** previews it. Only skills attached to the agent are offered. |

When you edit a skill, the agent gets the change once its bundle is republished. Saving alone is not enough.

### How a step goes out

When a step is due for someone, the agent wakes up in that person's conversation with a short context block. It holds the journey and step, which day it is for them and their local date, who is writing, how their last steps went, their last form answers, and why the agent is awake.

The agent then writes the message in its own words, following the step's skill. Or it decides no message is needed and records why.

- **On WhatsApp, outside the 24-hour window**, the step's approved template goes first, and the agent carries on in its own words once the person answers.
- **When the person answers**, the agent is woken again with the same context, runs the step's skill with them, and records the result with `step_outcome` (for example *completed* or *declined*, with a label such as *red*).
- **When the wait passes with no reply**, the agent wakes once more and decides what to do. **Alert the team after** and **Stop sending after** apply only if it did nothing.
- **One open question per journey.** A person never has two steps of the same journey waiting for an answer. The later one is skipped with *An earlier step is still waiting for an answer*. A reply on any of their channels answers the step opened most recently.

### How the channel is chosen

For each person and each step, the agent writes on:

1. the person's **preferred channel**, when they have one and can be reached there;
2. else the channel **they last wrote on**;
3. else the **step's own channel**.

Reachable means three things: they have an account linked there, they have agreed to be contacted there, and the agent has a sender on that channel. On Telegram they must also have written to the bot at least once.

**If a message cannot be delivered** (for example WhatsApp reports it failed), the same step moves to the person's next reachable channel at once. The team only hears that a message did not arrive once every channel has failed. There is no timer: a message that was delivered but not answered stays where it is.

### Quiet hours, timezones and finishing

These live on the **Settings** tab, in the **Journey** card.

| Setting | What it does |
|---|---|
| **Timezone** | Used for people without their own. Give a person their own timezone (under People → **Edit details**) and every step reaches them at its local time in their zone. |
| **Quiet hours**, in each person's own time | A step due inside them waits and goes out when they end, e.g. at 08:00 for 21:00–08:00. A team member's message to a person waits too, and the team member is told when it will arrive; they can send it at once instead. Alerts to the team are never held. Review warns you when every send time of a step falls in quiet hours. |
| **Finish after** (days from the start date) | People past it are ended with the reason *Journey finished*. Leave it empty and they stay until someone ends their follow-up. |

### Review & activate

**Review & activate** opens a panel with three parts.

**Checklist.** Blocking problems disable **Activate**; warnings don't. Each item has a **Fix** link that takes you to the right place, and **Check again** re-runs it.

| Blocks activation | Warns only |
|---|---|
| There are no steps. | A step has no content for another channel the agent sends on. |
| A step fails its own check: no skill, no sender, a WhatsApp step without an approved template, or a timezone given as an offset. | Steps use different timezones. |
| | Every send time falls in quiet hours. |
| | Nobody is on the team. |
| | Nobody is enrolled yet. |
| | Some enrolled people cannot be messaged on any of the journey's channels. |

**Send a test.** Pick a step and a team member. The step's opener (its template on WhatsApp, otherwise its default wording) goes to them straight away, on the first of the step's channels they can be reached on. *Queued. It arrives within a minute.*

**Dry run.** Pick a **Start date** and a number of **Days** (up to 90, default 14). The list shows, day by day in the journey's timezone, what one person starting that day would get. Nothing is sent.

- A step that only goes out after silence is marked as such (*only if silent 3 days*).
- With a future start date, the steps before day 0 are shown too.

**Activate** turns on every step that is not already active. If something changed since you opened the panel and activation is refused, you get every problem in one list.

### Pausing, resuming and deleting

- **Pause** (confirmed first) stops every step: *No step sends until you activate it again. People stay in it, and the agent still answers anyone who writes.* Resume with **Review & activate**; missed sends are not made up.
- **A single step** can be paused or activated from its **⋯** menu.
- **Delete** is only offered while the journey is not active. Its steps are removed for good; the people in it and their conversations stay.
- **Delete step** stops the step sending. Its past runs are kept but no longer shown.

### A step's recent runs

An open step shows its **Recent runs**: one line per send time with chips such as:

- *12/14 sent*, *7 replied*, *5 no reply*, *1 escalated*;
- *2 not needed* (the agent decided no message was needed);
- *1 handled by agent* (a missed reply the agent dealt with itself).

Expand a run to see one row per person, which you can filter by **Escalated**, **No reply**, **Failures** or **Skipped**, each with:

| | Values |
|---|---|
| **Delivery** | *Queued*, *Sent*, *Delivered*, *Failed*, *Undelivered*, *Skipped*, *Cancelled* |
| **Response** | *Not started*, *Awaiting reply*, *Replied*, *In progress*, *Completed*, *Declined*, *Answered, not finished*, *No reply by deadline*, *Agent decided no message was needed* (with its note), *Answered by a contact* |
| **Escalation** | *Escalated*, *Escalation failed*, *Agent handled the missed reply* |

Delivery and response are kept apart so that a failed send never looks like a person who stayed silent. Click a person to open their panel, or open the conversation.

### Fixed lists of people

In the journey switcher, **Fixed lists of people** holds schedules that are not part of a journey. A schedule sends a step to the people you tick, on the weekdays and times you set, with no day counting.

**New schedule** opens the same drawer without the day fields. An open schedule lists the agent's users, each with a checkbox and a note on whether they can be reached on its channel.

## People tab

<!-- TODO verify: add a screenshot of the People tab (work-programs-people.png) once the release is deployed. -->

One row per person and journey:

| Column | What it shows |
|---|---|
| **Person** | Their number and who answers for them, e.g. *with Ana (daughter)*. |
| **Journey and step** | The journey, their day and current step. |
| **Next send** | In their own time. |
| **Last reply** | On any channel. |
| **Channels** | A channel chip is green when the person agreed to be contacted there. |
| **Status** | Their status. |

- **Filter** by **All / Active / Paused / Ended**, by journey, by stage, by channel, or search by name or number.
- **Export CSV** downloads every step sent, for one journey or all: one row per step and recipient, with delivery, read time, response, label, form answers and escalation.

On a [monetized](/work/monetize/#people-you-bring-in-never-need-a-plan) agent, anyone ever enrolled in a journey (even one that has ended), their confirmed contacts and your team never need a plan. They can write on any channel, unmetered.

**Enrol someone** lets you pick a person the agent already knows, a journey and **Day 0**. It appears once at least one journey is active. People can also be enrolled:

- by the agent in conversation, with their consent;
- by a package, when they buy it;
- by your own software, through the [Programs API](/work/tools/programs-api/).

### The person panel

Click a person to open their panel. You get the same panel from Users, Sessions, Inbox and Escalations.

| Part | What it does |
|---|---|
| **Message** | Sends them your text word for word, in your name, on the channel the agent would use. During their quiet hours it waits, and Studio tells you when it will reach them in their own time. Tick **Send now, even in their quiet hours** to send it at once. |
| **Pause**, **Resume**, **End** | Each asks for a reason. |
| **Channels** | Each account and its consent. **Link Telegram** makes a start link; see [Linking a person safely](#linking-a-person-safely). |
| **What the agent knows** | The agent's memory of this person. |
| **Messages and alerts** | What was sent to them or about them, with its state. |
| **Timeline** | Newest first: enrolled, paused, ended, each step with its delivery and answer, the label the agent recorded, form answers field by field, escalations and team messages. Each links to its conversation. |
| **Contacts** | See below. |
| **Conversations**, **Escalations** | For this person. |
| **Edit details** | Name, **Answered by**, **Start date (day 0)** (with **Approximate**), **Phase**, **Timezone** (*The journey's* or their own) and **Preferred channel** (*No preference* or one of their channels). |

- **A held message** shows *Held for their quiet hours, until …* under **Messages and alerts**, with **Send now**.
- **A newer message replaces a held one.** If the same team member sends the same person a newer message, it replaces the one still held, so the outdated one never goes out.
- **A preferred channel** can only be set where the agent has a sender and the person has an account and has agreed to be contacted.

### Followed people and their contacts

The person in a journey is the one being followed. They are a person in their own right, even without a phone. **Contacts** are people who answer for them, such as a relative or a carer, each with their own channels and a relation in your words (*daughter*, *carer*).

**Every step goes to the person and to every confirmed contact**, each on the channel chosen for them.

- **An answer from any of them answers the step for everyone.** The other copies read *Answered by a contact*, and the agent knows who answered.
- **While any copy is still waiting for an answer**, the next step waits too.
- **Stats and missed-reply alerts count people**, not copies.
- **The person and their contacts share one record and one memory**, and the agent sees both from any of their conversations. A contact's own panel says *Answers for …*.

There are three ways to link a contact:

<!-- cards -->
- **From the person panel.** **Add contact**, name the **Relation**, then pick the person. They must already be one of the agent's users.
- **In conversation.** The agent links them when the person or an already linked contact gives a number, matched **exactly**.
- **After a confirmation.** When someone the agent does not know says they are a relative, the agent asks an already linked contact, in that contact's own chat, whether the number is the relative's. When nobody can be asked, it passes the question to the team as an escalation.

A link is never made on a name alone, or on the newcomer's word alone. A link waiting for that confirmation shows **Confirm link**. **Remove** stops a contact receiving this person's steps and keeps their own record.

Say Ana enrols her father in a health follow-up. He becomes the followed person, with his own number, and Ana is his contact with the relation *daughter*. If Ana reports a problem, the alert names him and says Ana reported it.

### Linking a person safely

A person is never matched on a name. Accounts are linked in one of three ways:

- **The exact number.** A WhatsApp number given with its country code is that person on WhatsApp. On a [voice line](/work/channels/voice/#callers) with **Remember callers** on, a call from exactly that number is the same person too, with the same record, memory and journeys. Without that switch, every call stays separate, because caller ID can be faked.
- **A Telegram start link.** A Telegram bot never sees phone numbers and may only write to someone who has started it, so the person has to come to the bot. **Link Telegram** (on the person panel, on the Users tab, or when adding a team member) makes a one-use link that works for **48 hours**. Whoever opens it and presses **Start** is asked *Are you {name}?* and is linked only on **Yes**. Either way, the person (on their other channel) and the team are told.
- **A confirmation by a known contact**, as above.

### Stop and opt-out

A person who writes **STOP** (or *unsubscribe*, *opt out*, and a few equivalents in other languages) on a channel is honoured before the agent even reads the message.

- **Their permission on that channel is withdrawn** and, if they are a followed person, their follow-up ends.
- **The agent also stops** when someone asks in their own words.
- **A contact who opts out** stops receiving the steps.
- **The team is told** once.
- **A team member's "stop" is not an opt-out.** It reaches the agent as an ordinary message, and they keep getting alerts.

## Settings tab

General settings come first, then one card per channel.

**Journey.** The selected journey's timezone, quiet hours and **Finish after**; see [above](#quiet-hours-timezones-and-finishing).

**Messages.** Your wording on every channel. Each message is named by its purpose, with a line on when it is used. Empty fields use the default shown. Words in braces, such as `{name}`, are filled in.

| Group | Examples |
|---|---|
| What people read (first) | **Welcome**, and the Telegram linking question and answers, e.g. **Linking: are you them?** |
| **To your team** | **Your message did not arrive**, **Urgent alert not opened**, **Someone took a case**, **A case was resolved**, **Telegram linked** |
| **Why a message didn't arrive** | Each reason filled into those notices |
| **Plans and limits** | **Free trial ending**, **Free allowance used**, **Channel not in their plan** |
| **Checkout fields** | |

**Packages.** Which journey a package's buyer joins. If a package points at a journey that is not active, you get a warning that a buyer would join but hear nothing.

**Channels.** Each connected channel the agent writes first on, and the account it sends from. On WhatsApp you also pick:

- the approved template that opens a closed chat for **An alert to the team**, **Your message to someone** and **A welcome after a purchase**;
- the wording used when a WhatsApp message cannot go out.

**Manage templates** opens the Templates screen.

## How each channel reaches people

| Channel | Writing first | Notes |
|---|---|---|
| **WhatsApp** | Yes | Outside the 24-hour window only an approved template can open the chat; inside it the agent writes freely. Templates can carry quick-reply buttons and a **form button** that opens a native WhatsApp form. Reports delivered and read. See [WhatsApp](/work/channels/whatsapp/). |
| **Slack** | Yes | A direct message from the agent's Slack app, at any time; no templates. Needs **Personal assistant** mode. See [Slack](/work/channels/slack/#programs-on-slack). |
| **Telegram** | Yes, once they started the bot | The agent can write only to someone who pressed **Start**; a start link does that. No templates. See [Telegram](/work/channels/telegram/). |
| **Voice** | Yes, as a phone call | A step on Voice is a call from the agent's number. The agent talks it through, and what the person says is recorded like a reply. Busy, no answer or declined counts as failed, so the step moves to the next channel. Quiet hours apply to people; an urgent alert can ring a team member at any hour. Needs an outbound line on the number. |
| **Web chat** | Waits for their visit | A due step waits in the person's web chat and shows on their next visit. With **Browser notifications** on (Settings → Channels, when the platform has push set up), people who allowed notifications are told in their browser. |
| **Your app (API)** | Through your webhook | Steps for people you reach in your own app go to your webhook, and your app reports delivery and replies back. See [Programs API](/work/tools/programs-api/). |
| **Website widget** | No | Its visitors are anonymous, so there is no one to write to. |

Microsoft Teams and email cannot be used for Programs yet. Your administrator switches on outbound calls for the platform, with an outbound phone line (SIP trunk) for the agent's number.

## Limits in this release

- You can't configure branching between steps. The agent decides what happens next, using its tools and the person's history.
- While your Meta app is in development mode, Meta delivers only to the numbers on its recipient list, so steps seem to work for you and fail for everyone else.

## What's next

<!-- cards -->
- [Team and escalations](/work/tools/programs-team/): who hears about what, and the escalation queue.
- [Programs API and webhooks](/work/tools/programs-api/): enrol people and hear about their steps from your own software.
- [WhatsApp](/work/channels/whatsapp/): templates and forms.
- [Users](/work/channels/users/): the people the agent knows.
