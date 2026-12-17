---
title: Intents and entities
---

An agent can label every message a person sends with an **intent** (what they want, such as checking the status of a request) and pull out **entities** (the details they gave, such as a case number). You define both. The labels show on each message in the session view, you can filter sessions by intent, and the agent sees them while it answers, so its persona can say what to do for each intent.

Detection runs on the side: a separate, short call to the model reads each message while the agent starts working on it, so the agent does not answer later because of it.

## Define the intents and entities

Open the agent → **Configure** → **Intents**. In Studio the same editor is on the agent's **Intents** tab.

- **Detect intents and entities** turns detection on or off. It switches on by itself when you add the first intent. Turned off, nothing is detected, and the tab says so.
- **Model used for detection**: **Main model** (the agent's own model, the most accurate) or **Summary model** (the agent's summary model from the **Model** tab, cheaper).
- **Intents**: each one has a **Name** (lowercase letters, digits and underscores, starting with a letter, such as `check_case_status`), a **Description** that tells the model when it applies, and **Examples**, one per line. Examples in the language your users write in work best.
- **Entities**: each one has a **Name**, a **Type** (**Text**, **Number**, or **Date** as `YYYY-MM-DD`), a **Description**, and an optional **Pattern**. A pattern uses Python regular-expression syntax, and a value is kept only when the whole value matches it. For a case number like `1234/2026`, use `\d{1,6}/\d{4}`.

Click **Save**. The next message in any session uses the new definitions, with no redeploy.

![The Intents tab: detection turned on with the main model, three intents (check_request_status, opening_hours and file_request) each with a description and examples, and the entity request_number with a pattern.](../../../../assets/screenshots/work-agent-intents-editor.png)

Limits: up to 100 intents with 20 examples each, and up to 50 entities. Descriptions and examples together can be at most 32,000 characters. A pattern can't contain a repeat inside a repeat, such as `(\d+)+`, because that can make checking a value very slow, and a value longer than 64 characters is never kept for an entity that has a pattern.

## What happens on each message

For every message a person sends, the model picks one of your intents, or **No intent** when none fits, gives its confidence, and lists the entities it found.

- A value that doesn't match its entity's pattern, isn't a number for a **Number** entity, or isn't a real date for a **Date** entity is not kept. It's shown crossed out, with the reason.
- If the result is ready within a moment and contains something useful, it's added to what the agent reads before it answers, as a short note (for example `[Message analysis] intent: check_case_status (confidence 86%); entities: case_number=1234/2026`). Your persona can then say how to handle each intent.
- If detection takes longer, the result is still recorded, but the agent answers without it. On phone calls the agent never waits for it.
- If the model can't give a usable answer, the message is marked **Not classified**.

Only messages people write are labelled. Messages from other agents, scheduled runs and the platform's own notes are not.

## See what was detected

Open a session and pick the **NLU** tab. Each message a person sent is listed with its text, the intent, the confidence, and the entities, plus any rejected values with the reason. A message whose result reached the agent before it answered is marked **Added to the agent's context**.

![A session's NLU tab: four messages from a visitor, each with its intent and confidence, and the request number found in the first one.](../../../../assets/screenshots/work-session-nlu-tab.png)

## Find sessions by intent

On **Sessions**, the **Intent** filter lists the intents found in your conversations, with how many conversations each one appears in. Pick one to see only those conversations. The filter appears once at least one intent has been detected, and it works together with the other filters.

![The Sessions filters with the Intent list open: each intent found in the conversations and the number of conversations it appears in.](../../../../assets/screenshots/work-sessions-intent-filter.png)

## See the most frequent topics

Open the agent → **Configure** → **Metrics** and scroll to the **Topics** card. In Studio it is at the bottom of the agent's **Overview** tab. It shows what people ask about, from the intents detected in their messages. It is not shown for the platform's own agents, such as the Copilot.

![The Topics card on the Metrics tab: the period list set to Last 30 days, a table of three intents with their conversations, share and resolution, and below it the entity request_number with its value.](../../../../assets/screenshots/work-agent-metrics-topics.png)

Pick the period at the top right of the card: **Last 7 days**, **Last 30 days** (the default), **Last 90 days** or **Custom**. For **Custom**, fill in **From** and **To** and click **Apply**. Both days are included, days run on UTC time, and a period can cover at most 366 days.

The table has one row per intent, the most frequent first. **No intent** (messages where no intent fitted) is always the last row.

- **Conversations**: how many conversations had a message with this intent in the period. A conversation counts once for an intent, however many of its messages had it.
- **Share**: that number as a share of all conversations that had an intent detected in the period. One conversation can have several intents, so the shares can add up to more than 100%.
- **Resolved**: the share of those conversations whose last answer ended normally and in which the agent did not hand the person to your team. The **Resolved** figure in **Conversations, last 7 days** only checks that the last answer ended normally, so the two differ for an agent that hands conversations to your team.
- **Thumbs up** and **thumbs down**: the ratings on the answers to messages with this intent. A rating counts for the intent of the message that answer replied to, so a thumbs-down on the answer to one question does not count against an intent asked about later in the same conversation.

Under the table, **Entities** lists each entity the agent found, the number of conversations it appeared in, and its most frequent values, up to ten, with the number of conversations for each. Values that differ only in capital letters or spaces are counted together.

**Export CSV** at the top of the card saves the intents table as a file for a spreadsheet, for the period you picked. **Export CSV** under **Entities** saves the entities and their values the same way.

The card says so when there is nothing to show. If intent detection is off for the agent, it says that, and in Work (**Configure** → **Metrics**) it also offers **Open Intents**, which takes you to the **Intents** tab to turn it on. If detection is on but no message was labelled in the period, it says that.
