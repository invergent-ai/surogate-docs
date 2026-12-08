---
title: Quickstart
---

In **10 minutes** you'll have a working agent answering questions in your team's Slack. You won't write any code or set up any servers.

## 1. Create the agent

On the **Agents** page (left nav), click the **+ Create agent** card. You land on the **Templates** page.

The template catalog holds about 90 ready-made agents in 23 categories, such as marketing, sales, support and engineering. Describe what you need at the top and the catalog narrows to the agents that fit. You can also take one of the quick starts.

![Describe what you need at the top of the Templates page, or pick one of the quick starts](../../../assets/screenshots/work-templates-describe.png)

If you'd rather look around, browse the catalog by category. To start with nothing attached, click **Start from scratch** on the **Empty Agent** card.

![The template catalog, filtered by category, with the Empty Agent card first](../../../assets/screenshots/work-templates-browse.png)

Fill in:

| Field | What to put |
|---|---|
| **Agent name** | For example `Acme Support Bot` |
| **What does this agent do?** | One or two sentences. This shapes the persona and shows on the overview page. |
| **URL slug** | Generated from the name, so `Acme Support Bot` becomes `acme-support-bot.cloud.surogate.ai`. You can rename it later under **Identity** → **Rename**, which changes the public URL. |
| **Model** | Leave it as `Surogate` (the platform default) |

Click **Create agent**. The agent takes about 30 seconds to provision, and its card on the Agents page then shows **Running**.

![The new-agent form: agent name, what it does, an auto-generated URL slug and the model picker](../../../assets/screenshots/work-create-agent-form.png)

You land on the agent's **Overview** page, which shows its public URL, stats, channels and recent sessions.

![The agent's Overview page: knowledge, skills, tools, channels and model, each with its next step](../../../assets/screenshots/work-agent-overview-cards.png)

## 2. Have your first conversation

On the agent's Overview page, click **New chat** under the agent in the sidebar, right after **Publish**. If multi-session is off for the agent, it reads **Chat**.

Type a question and press Enter. The agent streams its answer as it writes. Any tools it uses along the way, such as a KB search or a web fetch, appear inline, so you can see exactly what it did.

![A chat thread: the question, the tool calls the agent made, and its answer](../../../assets/screenshots/work-chat-thread.png)

Templates come without your team's content, so the agent doesn't know your product yet. Step 4 fixes that.

## 3. Publish to Slack

Click **Publish** in the left nav and open the **Channels** tab. Find **Slack** under **Add a channel** and click **Connect**. A wizard guides you through the rest.

![The Channels tab with Web and Slack live, and Telegram, WhatsApp and Website ready to connect](../../../assets/screenshots/work-publish-channels.png)

The wizard asks for three Slack credentials:

- **App ID** and **Signing Secret**, from your Slack app's **Basic Information** page
- **Bot Token** (`xoxb-…`), from **OAuth & Permissions**

No Slack app yet? The [Slack](/work/channels/slack/#configuration-in-surogate) page shows how to create one, which scopes it needs and where the Request URLs go.

Finish the wizard and, within a few seconds, Slack moves to the **Live** list. Send the bot a DM or `@mention` it in a channel to try it.

## 4. Make it smarter (optional but worth it)

Two small changes make a big difference. Both end on the agent's **Configure** page.

### Add a knowledge base

In the left nav under **LIBRARY**, click **Knowledge Bases** → **NEW KNOWLEDGE BASE**. Give it a name (for example `acme-product`) and pick its language. Add a few `.md` or `.pdf` sources, click **Build** and wait until the status reads `active`.

Then go back to the agent's **Configure** page, open the **Knowledge Bases** tab, click **Browse Library**, select your new KB and click **Attach selected**.

From now on, the agent searches the KB whenever a question matches what's in it.

### Tighten the persona

The agent's identity, tone and rules live on the **Identity** tab of **Configure**. The **DESCRIPTION** field holds a short summary, and the **SOUL.md** text area (up to 20,000 characters) holds the full persona. Replace the default with something like:

```markdown
# Acme Support Agent

You are the Acme support assistant. Speak as "we" when referring to Acme.
Tone: warm, concise, technically literate. Avoid corporate boilerplate.

When you don't know something, say "I'll get a human on this" rather
than guessing.
```

Save. New chats use the new persona. Chats already in progress keep the old one, so a conversation never changes voice halfway through.

![The Identity tab: basic info, the SOUL.md editor, and the unsaved-changes bar](../../../assets/screenshots/work-configure-identity.png)

## 5. Watch what it does

Every chat is a **session**. Open **Sessions** in the left nav and pick one.

Hover over the agent's replies and click 👍 or 👎. These ratings are what you'll use to improve the agent over time (see [Improve your agent](/work/workflow/improve-agent/)).

![The Sessions list, filtered by quality flags, showing one session marked Positive](../../../assets/screenshots/work-sessions-list.png)

## Getting started checklist

The **Getting started** row in the left nav, under **Sessions**, opens a checklist that follows this walkthrough. It opens by itself the first time you reach Work mode. The steps are:

1. **Account created**, already done.
2. **Create your first agent**.
3. **Add your knowledge**.
4. **Talk to your agent**, done when the agent replies.

When you've finished those, four optional steps appear: **Edit capabilities**, **Attach a skill**, **Attach a tool** and **Connect a channel**. Each step has a button that takes you to the right screen.

- The checklist only counts what you do while following it, so an agent you made earlier doesn't tick a step.
- Your progress is saved in your browser.
- Close the panel with the **X** whenever you like. The row stays in the nav, shows how many steps you've done, and changes to **Onboarding complete** at the end.
- **Skip onboarding** in the guide's coach bubbles turns onboarding off everywhere, including the Develop tutorial. You can pick it up again from this row.
- Develop mode has its own checklist: import a dataset, train a model, serve it, evaluate the training and test it in the playground.

## What you've done in 10 minutes

- A live agent on a public URL: `<your-slug>.cloud.surogate.ai`
- Available to your team in Slack
- Grounded in your product docs (through the KB)
- Speaking in your tone (through the persona)
- Recording every conversation so you can review and improve it

That's enough to start using it for real work. When you want to go further, read [Run an agent](/work/workflow/run-agent/) and [Improve your agent](/work/workflow/improve-agent/).

To let the agent work with files on your own computer, install [Surogate Desktop](/work/desktop/get-started/).
