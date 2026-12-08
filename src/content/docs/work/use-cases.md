---
title: Use cases
description: Build a real support agent from an empty project, then extend it with a website widget, a weekly report, Slack, session triage, the Copilot and your own files.
---

This page follows one made-up shop, Northwind Bikes, from an empty project to a support agent that answers on its website and writes a report every Monday. Every screenshot comes from a real run of these steps. After the main walkthrough, five shorter recipes reuse the same agent.

<!-- facts -->
- **~30 s** from **Create agent** to a running agent
- **8** channels to publish on, from the website to the phone
- **20,000** characters for the persona in SOUL.md
- **0** lines of code for every recipe on this page

> All six use cases happen in Work mode. For training an expert, building datasets or running evaluations, see [Develop use cases](/develop/use-cases/).

## What you build

![An agent takes a SOUL.md, skills, knowledge bases and tools, runs under governance, and answers on web chat, the website widget, Slack, Teams, Discord, WhatsApp, Telegram and voice](../../../assets/diagrams/agent-anatomy.svg)

The agent is the box in the middle. You give it four kinds of input, Studio runs it, and people reach it on the channels you turn on. Each conversation becomes a session that you can open later.

## A support agent for your website

You need a few help pages (Markdown, PDF, TXT, DOCX or CSV) and a short written policy. Northwind uses three help pages and one page of return and repair rules.

<!-- steps -->

### Create the agent

Open **Agents** and click **Create agent**. Studio opens the template gallery; pick **Empty Agent**. Fill in **Agent name** and **What does this agent do?**. Studio suggests the **URL slug**; you can rename it later under **Identity**, which changes the public URL.

![The Create agent form filled in for Northwind Support: name, what it does, URL slug and model](../../../assets/screenshots/work-create-agent-form.png)

Click **Create agent**. The agent shows **Running** on the Agents page about 30 seconds later.

### Write the persona

Open **Configure** → **Identity** and replace the text under **Soul (SOUL.md)**. Say who the agent is, how it talks, and the rules it must never break. Click **Save**.

![The SOUL.md for Northwind Support: how it talks, what it does and two hard rules, at 1,069 of 20,000 characters](../../../assets/screenshots/work-configure-soul.png)

A SOUL.md change applies to new sessions. A conversation that is already open keeps the persona it started with.

### Teach it the policy with a skill

A skill is a Markdown file that tells the agent how to handle one kind of request. Northwind's skill, `northwind-policies`, holds the return, repair, warranty and delivery rules:

```markdown
---
name: northwind-policies
description: Northwind Bikes customer policies for returns, refunds, repairs,
  warranty and delivery. Use for any question about what a customer may
  return, what a repair costs, or how long something takes.
---

## Returns
- Unused bikes and parts: return within 30 days of delivery, in the original box.
- Ridden bikes: not returnable. Offer a repair or a trade-in check instead.
- Refunds over 200 EUR need a person to approve.
```

Open **Configure** → **Skills** → **Add skill**. Pick **Import a file** and drop the file.

![Add a skill: start from a template, write from scratch, or import a file](../../../assets/screenshots/work-skill-add-options.png)

Studio saves the skill to your Library and attaches it to the agent in one step.

![The Skills tab with northwind-policies attached](../../../assets/screenshots/work-configure-skills.png)

### Add your help pages

Open **Knowledge Bases** in the Library and click **New knowledge base**. Give it a **Display Name** and click **Create**. On its **Sources** tab, click **Add source** → **File upload**.

![Add a source: File upload is available, S3 and URL list are coming soon](../../../assets/screenshots/work-kb-add-source.png)

Select all the files at once. Tick **Each file is a source** if you want each page to keep its own status, so that one bad file doesn't fail the others.

![Three help pages selected, with Each file is a source ticked](../../../assets/screenshots/work-kb-upload.png)

Click **Add source**, then **Build**. The knowledge base goes from `idle` to `queued`, `compiling` and `active`. Northwind's three pages compiled into seven wiki pages in about a minute; a large corpus takes longer.

![The built knowledge base: 3 sources, 7 wiki pages, 1 agent attached and a completed build](../../../assets/screenshots/work-kb-built.png)

### Attach the knowledge base

Back on the agent, open **Configure** → **Knowledge Bases** → **Browse Library**. Select the knowledge base and click **Attach selected**.

![The knowledge base attached to Northwind Support, in Grounding mode](../../../assets/screenshots/work-configure-knowledge.png)

### Test it like a customer

Click **New chat** under the agent and ask a question that touches a rule:

> I bought a gravel bike from you 3 weeks ago for 1,450 EUR. I've ridden it twice and the gears keep skipping. Can I return it for a full refund?

Check three things in the answer. It quotes the policy. It says a ridden bike can't be returned and offers a repair instead. It doesn't promise the 1,450 EUR refund. Click **Ran 3 commands** to see how it got there: it searched the knowledge base, then read the repair-booking page.

![The agent's answer, with the three commands it ran: a help-centre search, a knowledge base search and a read of the repair-booking page](../../../assets/screenshots/work-chat-answer.png)

Give the answer a thumbs-up if it's right. The session is saved under **Sessions**, where you can open it again later.

When the agent needs details before it can act, it asks for them in a short form inside the chat, one question at a time. Northwind's agent asked for the order number and two drop-off times before booking the repair. The agent's **Inbox** shows a badge while a question waits for an answer.

![The agent asks two questions in the chat: the order number, and two times to drop the bike off](../../../assets/screenshots/work-chat-questions.png)

### Put it on your website

Open **Publish** → **Channels**, find **Website widget** and click **Connect**. Add every address the chat will appear on, with and without `www`.

![Connect the website widget: allowed origins for the Northwind site](../../../assets/screenshots/work-widget-connect.png)

Click **Enable widget**. Copy the **Embed code** and paste it before `</body>` on your site.

![The widget is Active: embed code, allowed origins and a per-chat message limit](../../../assets/screenshots/work-widget-active.png)

<!-- /steps -->

Visitors now see a chat bubble on the site. **Messages per chat** caps how long one visitor's chat can run; `0` means no limit. The [website widget](/work/channels/website-widget/) page covers styling and the publishable key.

## A report every Monday

The agent can run a task on a schedule, with nobody watching. Each run is a session you can open afterwards.

<!-- steps -->

### Describe the task

Open **Scheduled work** under the agent and click **New schedule**. Write **What to do** as if you asked in a chat. The run can't ask you anything back, so say exactly what the result should contain.

### Pick when it runs

Choose **On days and times**, keep **Mon**, and set the time. The box at the bottom reads the schedule back in words and lists the next three runs.

![New schedule: a Monday returns report at 09:00, with the next three runs listed](../../../assets/screenshots/work-schedule-new.png)

### Check the schedule

Click **Create schedule**. The row shows the next runs and the actions **Runs**, **Run now**, **Pause**, **Edit** and **Cancel**.

![The Monday returns report on the Scheduled work page](../../../assets/screenshots/work-scheduled-work.png)

<!-- /steps -->

Click **Run now** once to see the first report without waiting for Monday. The run appears under **Runs**; click it to open its session, which is read-only.

A scheduled run can only use what the agent's tools reach. Northwind's first run had no access to chat history or an order system, so it said so instead of making up numbers, and suggested adding a returns page to the help centre.

![The first Monday report: no chat count without a source, one refund request that needs a person, and a gap in the help centre](../../../assets/screenshots/work-scheduled-report.png)

To get real figures, give the agent a source first, such as an MCP server for your order system or a knowledge base of weekly exports. Then run it again. You can also start a schedule from any chat with `/loop`; see [Scheduled work](/work/tools/scheduled-work/). If Slack is connected, the agent can post the report into a channel on its own ([Slack](/work/channels/slack/)).

## The same agent in Slack

Your team can ask the agent the same questions in Slack. You need permission to create a Slack app in your workspace.

<!-- steps -->

### Create the Slack app

Name it `northwind-support` and follow the [Slack](/work/channels/slack/#configuration-in-surogate) setup: scopes, Request URLs and install. Keep the App ID, Signing Secret and Bot User OAuth Token (`xoxb-…`).

### Connect it in Studio

Open **Publish** → **Channels**, find **Slack** and click **Connect**. Enter the App ID and paste the Request URLs into Slack. Then paste the Signing Secret and Bot Token and click **Connect Slack**. The defaults, **Require @mention** and **Reply in thread**, suit most teams.

### Try it

Send the bot a direct message: *"What does a standard service cost?"* Then invite it to a channel with `/invite @northwind-support` and mention it. It replies in the thread.

<!-- /steps -->

Slack sessions appear in **Sessions** next to web sessions. To have the bot answer every message in one channel without an @mention, set up **Free Response Channels**.

## Find and fix bad answers

Mark answers as you read them, then fix the failures in batches.

<!-- steps -->

### Mark a week of traffic

Open **Sessions** each morning and read a few threads. Give a thumbs-down to wrong, off-tone or made-up answers and a thumbs-up to good ones. One session in five is enough to see patterns. A thumbs-down opens **What was wrong with the response?**: write the reason in a sentence, so you remember it when you fix it.

![A thumbs-down on Northwind's answer: it claimed it sent the times to the workshop, but it has no tool that does that](../../../assets/screenshots/work-chat-thumbs-down-reason.png)

### Sort the failures by cause

In **Sessions**, a session with a thumbs-down shows a **👎 Negative** chip. Click the **Negative** filter to list only those, or turn on **Group by failure mode**.

![Sessions filtered views: Needs attention, Negative, Denied, Crashed, Overridden and Positive, with Northwind's session marked Negative](../../../assets/screenshots/work-sessions-negative.png)

Open each one and decide what went wrong.

| What you see | Usual cause | Fix |
|---|---|---|
| It answered without searching the knowledge base | The knowledge base isn't attached, or no skill says to use it | Attach it, or say when to search in a skill |
| It searched, but the result was wrong or empty | The sources miss the fact | Add or fix the source, then **Build** |
| It found the right page and ignored it | The persona overrides the facts | Tighten SOUL.md |
| It used the wrong tool | Too many tools, or no skill for the task | Detach the tool, or write a skill |
| It said it did something it has no tool for | Nothing in SOUL.md says what it can't do | Add a rule, such as "you can't book; say a person will confirm" |
| It crashed or looped | A runtime problem | Send the session to your admin |

### Check the fix in a new session

Ask the worst questions again in a **New chat**. A session that is already open keeps the configuration it started with, so it won't show your change.

<!-- /steps -->

With more than a handful of cases, turn them into a test set. In Develop mode, open **Datasets** → **New dataset**, pick the agent and set **Quality** to **Negative** ([Datasets](/develop/features/datasets/)). Run every later change against that set before you ship it.

## Ask the Copilot instead of clicking

The Copilot knows the platform and can act in your project. Press **⌘/** anywhere in Studio and ask.

| Ask | What it does |
|---|---|
| *"How many sessions did each of my agents have this week?"* | Lists your agents and summarizes their last 7 days |
| *"Show me Northwind Support's skills and knowledge bases."* | Reads the agent and links each item |
| *"Find sessions from the last 7 days where people got stuck."* | Searches sessions and gives you links |
| *"Create a skill called `weekly-summary` that writes 5 bullets."* | Asks you one question at a time, shows a plan for approval, creates the skill and links it |
| *"Delete the `test-summarizer-bot` agent."* | Asks you in the chat first, naming the agent, then deletes it |

It asks before anything destructive or anything that costs money, and waits for your answer. It works in your current project and has no web access. The [Copilot](/work/tools/copilot/) page lists its playbooks, such as `/build-agent` and `/improve-agent`.

## Work on a folder on your computer

The agent can work on files on your own computer, such as invoices, data exports or a code repository, without uploading them. You need a computer that runs [Surogate Desktop](/work/desktop/overview/#requirements), and an agent with **Multi session** on.

<!-- steps -->

### Connect Desktop

Install [Surogate Desktop](/work/desktop/get-started/#1-install-the-app) and connect it to your agent.

### Ask for the work

Press **New** and describe the job, for example *"Merge these monthly exports into one spreadsheet and flag rows with missing totals."*

### Share the folder

Pick the folder, choose **Ask every time**, and press **Use this folder**.

### Approve, then trust

Approve each command and file change as the agent asks. Once you trust its work, switch the chat to **Works freely** from its bar.

<!-- /steps -->

The agent's commands run in a sandbox and see only the folder you shared. For a larger goal, [start a project](/work/desktop/projects/#create-a-project): a coordinator splits the work into threads, each in its own copy of the folder.

## Where to go next

<!-- cards -->
- [Configure an agent](/work/workflow/configure-agent/): every Configure tab, from Identity to Governance.
- [Channels](/work/channels/web/): web chat, the widget, Slack, Teams, Discord, WhatsApp, Telegram and voice.
- [Review sessions](/work/workflow/review-sessions/): read a thread, its tool calls and its skill path.
- [Develop use cases](/develop/use-cases/): turn your sessions into datasets, train an expert and evaluate it.
