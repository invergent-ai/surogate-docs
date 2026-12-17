---
title: Copilot (⌘+/)
---

The **Copilot** is an AI agent that runs the platform for you. Press **⌘+/** (Mac) or **Ctrl+/** (Windows/Linux) anywhere in `ops.surogate.ai`, ask in plain words, and it calls the platform's tools and reports back.

<!-- summary -->
- A drawer with a chat box. It looks things up, and builds and changes agents, skills, knowledge bases, Programs, datasets, training runs, evaluations and models.
- For anything it makes, it interviews you, shows a plan, and builds only after your yes.
- Anything that reaches real people, moves money or changes who can do what needs your yes to that exact action. The tool itself refuses without it.
- It changes things only in the project you have open. A viewer can only look things up.
- Secrets and payments stay with you: it tells you the page and the button.

<!-- facts -->
- **12** playbooks for building, testing, training and deploying
- **50 MB** largest file it turns into a dataset from chat
- **90 days** of usage and spend it can read
- **200** users in the overview report it rebuilds

## What it can do

<!-- columns -->

![The Surogate Copilot panel, opened over the workspace](../../../../assets/screenshots/work-copilot-panel.png)

<!-- column -->

The Copilot uses the platform's own tools on your behalf. The result is the same as if you had clicked through the UI yourself.

For the list of tools by area, see [Develop mode → Copilot](/develop/tools/copilot/).

<!-- /columns -->

**Look things up:**

- *"What agents do I have running?"*
- *"Find my agent Customer Helper."* It finds things by the name Studio shows, and by the internal name too.
- *"Which agent had the most sessions this week?"*
- *"Find conversations where people got stuck on pricing."*
- *"Show me the latest training run for sql-writer."*
- *"Show me what's in the support-chats dataset."*
- *"How's the loss going on my last run?"*
- *"Which GPUs can my project train on, and what did compute cost across my projects in the last 30 days?"*
- *"What skills does my customer-support-bot have attached?"*
- *"What failed this week?"*

**Build and change things:**

- *"Create a skill called `weekly-summary` that produces 5-bullet summaries."*
- *"Attach the `acme-product` KB to my customer-support-bot as reference material."* It attaches a knowledge base in one of three modes:
  - **Grounding**: answer from it and cite it.
  - **Grounding, no quotes**: the same, without citations.
  - **Reference**: consulted when useful.
- *"Connect this MCP server to my agent."*
- *"Switch customer-support-bot to the `qwen-support` model."*
- *"Start a training run with the conversations dataset."*

## Building an agent, skill or knowledge base

When you ask it to make something, it works through the same steps each time.

<!-- steps -->

### It interviews you

One question at a time: purpose, audience, tone, sources, tools, boundaries.

### It checks what you have

It looks at what already exists, so it doesn't build a duplicate.

### It shows you a plan

You approve the plan before anything is built.

### It builds and checks

It builds one piece at a time and reads each piece back to check it.

### It hands over

It finishes with links to everything and a few first messages to test with.

<!-- /steps -->

It follows a written build guide for each kind of thing it makes: agents, skills, knowledge bases, sub-agents, MCP server connections, Programs, testing and improving an agent with Simulate, datasets, RL environments, training runs, evaluations and model deployments. It has 12 of these playbooks:

| Playbook | What it covers |
|---|---|
| `build-agent` | Build or reconfigure a complete agent: soul, system prompt, capabilities, models, policy, and its skills, knowledge bases, MCP servers and channels |
| `build-skill` | Write a skill for an agent from your request, documents or an existing workflow |
| `build-knowledge-base` | Turn documents into a compiled knowledge base and attach it to an agent |
| `build-sub-agent` | Write a sub-agent (an `AGENT.md` preset) that an agent starts for a focused role, such as researcher, reviewer or writer |
| `connect-mcp` | Register an external MCP server (an HTTP endpoint, a stdio command or a Composio integration) and attach it to an agent |
| `build-program` | Set up an agent's Programs end to end: journeys and steps, step skills, the team, channels and senders, and the wording |
| `improve-agent` | Test an agent with a Simulate plan of made-up people, grade the results, fix its identity, skills or knowledge with your yes on each change, then re-check the people who failed |
| `build-dataset` | Turn your data (a chat attachment, a workspace file or a Hugging Face dataset) into a project dataset that the chosen training type can use |
| `build-environment` | Build a reinforcement-learning environment for GRPO from a task you describe, or route a project dataset to RULER mode. It publishes a version only on your yes |
| `run-training` | Plan and start an SFT, DPO, distillation or GRPO run after you approve the plan, then follow it |
| `run-evaluation` | Plan and start an evaluation of a model, an adapter or an agent on benchmarks, optionally against a base model, then read the results. It also re-runs, copies, edits, stops and deletes runs, and builds custom benchmarks from a dataset |
| `deploy-model` | Start serving a model already on the Models page after you approve the plan, check that it serves, stop it, and switch an agent onto it |

## Datasets, training, evaluations and models

### Datasets

*"Turn this file into a dataset."* It uploads one JSONL, JSON, CSV or Parquet file you attach in chat (up to 50 MB). It reshapes the file first when the change is mechanical.

To build a dataset from your agents' chats, generate a synthetic one, import a Hugging Face repository or scrub PII, it sends you to the Datasets page.

### Fine-tuning

*"Fine-tune a model on these support conversations."* It interviews you, plans the run and, after your yes, starts an SFT, DPO or distillation run.

- It follows the run's loss and can cancel the run, reporting its status as Studio sets it. A run that has already ended can't be cancelled.
- You can train on a Hugging Face dataset directly, without copying it into the project.

### Saved runs

*"Move my saved run to the RTX PRO 6000 and start it."* A refused run stays saved. Each of these happens only after your yes to the exact change:

- **Edit the run:** settings, a GPU on the run's own compute, Hugging Face subset. For a GRPO run: its learning rate, group size, steps, checkpoint interval and precision.
- **Start it.**
- **Delete runs** you no longer need.

### RL environments and GRPO

*"Build me an RL environment that rewards correct arithmetic answers."* It starts from a template or a ready-made environment in the catalogue, writes the code, and runs **Validate** until it passes. Before publishing, it shows you the reward code and real sample questions. It publishes a version only after your yes.

:::caution
A passed check means the environment runs. It says nothing about whether the reward is right, so read the reward it shows you.
:::

*"Train with GRPO on it."* It plans a GRPO run on a published version of the environment. For a dataset you already have, it plans a run scored by a judge model (RULER). It asks for your yes on the whole plan before starting.

With an outside judge, it saves the run without starting it. You paste the judge's key on the run's **Config** tab (never in the chat), and it starts the run once you tell it the key is in.

### Evaluations

*"Did my fine-tune help? Evaluate it against the base model."* It finds the trained run's adapter (a full fine-tune is added to the Models page first). It picks benchmarks with you and, after your yes, runs them against a base model that is serving.

- Each score comes with the number of samples behind it, so a result from a handful of samples isn't presented as more than it is.
- It can also re-run, stop and delete evaluations, and create, archive and restore custom benchmarks.
- Keys a benchmark or judge needs are pasted on the run's **Config** tab, not in the chat.

### Serving a model

*"Serve my fine-tuned model."* It starts serving a model that is already on the Models page, checks that it serves, stops it, and switches an agent onto it.

- **A finished run is not on Models until you add it** (see [Local Hub](/develop/features/models/#local-hub)). It tells you how.
- **It waits for Studio's own answer.** A refusal (too few credits, or Compute or Engine not set) comes back with Studio's reason.
- **A launch that fails** points you to the model page, where **View job** shows the logs.
- **No answer after about two minutes:** it tells you the start isn't confirmed yet and offers to check again, without starting the model a second time.
- **Proxy models** (OpenRouter, OpenAI-compatible) and Surogate's own models are always available and need no deploying.

## Asking the docs

Ask how the platform works, for example *"What does the Compute page do?"* It looks the answer up in the product documentation instead of answering from memory.

It also knows which page you have open and, where there is one, which doc covers that page.

## Phone lines

| You ask | What it does |
|---|---|
| *"What's the phone line of my support agent?"* | Reads the agent's number, how it answers, its recent calls, and what a line can be set to |
| *"Give my support agent a phone number."* | Shows the free numbers and takes one only after your yes to that number |
| *"Change its greeting to 'Salut!'."* | Changes only what you name and keeps the rest |
| *"Disconnect its phone line."* | Returns the number to the pool and keeps the settings |

Every change to a line, even a small settings edit, needs your yes to that exact change first.

It can't switch a line to another speech provider, because that needs your provider key. For that it sends you to the [Voice](/work/channels/voice/) screen. Surogate's own speech is Romanian only.

## Your project: billing, usage and members

| You ask | What it does |
|---|---|
| *"What plan is this project on, and how many credits are left?"* | Reads the plan and its limits, the credit balances and the workspace storage. For paying, changing the plan and buying credits, it sends you to [Settings → Billing](/work/settings/billing/) |
| *"What did compute cost this month?"* | Reads the project's platform-credit spend per workload and your own token usage across your projects, for up to the last 90 days |
| *"Who is in this project?"* | Lists the members and their roles |
| *"Add maria@acme.com as an editor."* | If you are an owner: adds someone who already has an account (by exact username or email), changes a member's role or removes a member, each after your yes |
| *"Make me a new project for the pilot."* | Creates a project you own, after your yes |

- Runs billed to your own cloud or Modal account are not in the spend number. It reads those from the compute costs instead.
- Adding a member sends no invitation or email.
- Making someone a viewer, or removing them, pauses their running work. Its question tells you so. See [Members](/work/settings/members/).
- In an enterprise deployment only administrators can create projects.

## Missions, scheduled work and reports

**Missions.** *"What is my research agent working on?"* It lists an agent's [missions](/work/tools/missions/) and reads one with its agents and last evaluation. After your yes it can pause, resume or cancel one.

- Pausing lets running agents finish.
- Cancelling can't be undone and refunds nothing.
- It only sees the missions you started yourself from Work chat.

**Scheduled work.** *"Which of my loops failed last night?"* It lists an agent's [scheduled work](/work/tools/scheduled-work/) with its status, schedule and last error. After your yes it runs one now, pauses, resumes or cancels it, or changes its name, prompt or schedule.

- Running one now is a real run: whatever its prompt does happens, including messaging people.
- It sees every schedule on the agent, with who made it.

**Reports.** *"Focus Ana's report on billing questions and refresh it."* It sets what a user's next report should focus on and starts a fresh activity report for one of the agent's users.

- It reads the overview across up to 200 users and, after your yes, rebuilds it.
- Reports use the platform's own model and spend no credits.

## Programs, people and the team

The Copilot works across these areas:

- **Programs:** run an agent's [Programs](/work/tools/programs/). List and build journeys and their steps, review a journey and dry-run it, send a test, activate or pause it, read its stats, and register WhatsApp templates.
- **People:** find and add people, rename them, make a Telegram start link, enrol people, change their follow-up, link their contacts, read their timeline and message them. After your yes it can also:
  - change whether someone may be messaged first on a channel;
  - bind their Slack member or WhatsApp number, replacing the one they had (one already bound to someone else is refused);
  - remove them from the agent. Removing keeps their account and history.

    If they are bound to no agent at all (not even this one), removing deletes the account for good. The question tells you which will happen.
- **WhatsApp forms:** build a [WhatsApp form](/work/channels/whatsapp/#forms) for a journey. After your yes it creates the form as a draft and fixes the problems Meta finds. After another yes it publishes the form and lets the agent send it.

  A published form can't be edited, and forms can be retired but not deleted, so it asks before each of those steps.
- **Team:** set up the team (what each member gets told about, can do and handles, and a Slack channel picked from the workspace as its shared alert place). Change the wording and channels on Settings, and claim or resolve escalations.
- **Also:** read your Inbox and mark items handled, read an agent's Insights, manage the plans on Monetize, and build the agent's [landing page](/work/workflow/landing-page/), including formatted text and image framing. Publishing or taking the page offline needs your yes.

:::caution
On a landing page that is already live, the Copilot's edits go public at once. They don't wait for **Publish changes** the way edits in Studio do.
:::

It knows what you are looking at. On the Programs page it is told which tab, journey and person you have open, so *"why didn't this step go out?"* needs no further context.

### `/build-program`

A playbook for setting a program up end to end.

<!-- steps -->

### Interview

One question at a time: who is followed and why, the date day 0 counts from, the rhythm, what each answer means and which is urgent, the channels, the team, the language of every message.

### Inspect and plan

It inspects what the agent already has and writes a plan for you to approve.

### Build

Only then does it build: the step skills, any missing WhatsApp forms and templates, the journey as a draft, the team and the wording.

### Review

It reviews and dry-runs the journey. It summarises what is live and what is still a draft, with a test script.

<!-- /steps -->

Some actions need an explicit confirmation step: activating a journey, sending a test, enrolling, messaging a person, changing the team, and changing a person's contact permission, binding or removing a person. The Copilot is instructed to take that step only after you say yes to that exact action. Called without it, the tool refuses and changes nothing.

## Testing and improving an agent

**`/improve-agent`** runs an agent through [Simulate](/work/workflow/simulate/).

<!-- steps -->

### Plan the test people

The Copilot drafts a plan of test people, each with a test. Or it builds one from the people you describe ("an angry customer who wants a refund").

### Run it

It runs the plan and gives you the link, so you can watch or take over.

### Read the result

When the run is over, it walks you through it: how many tests passed, then each failure and why it failed.

### Fix the failures

For each failure you want fixed, it drafts the change to the identity, a skill or a knowledge base and shows you the diff. Tell it how you want it worded and it redrafts from your note. Making a change and undoing one each need your yes on that exact change.

### Re-check

It re-runs only the people who failed and tells you which changes held.

<!-- /steps -->

It never loosens a safety rule to make a customer happier.

## How it asks before acting

There are two levels. The first comes from the Copilot's instructions. At the second, the tool itself refuses.

| Level | When | How |
|---|---|---|
| **It asks in the chat** | Spending GPU time or model usage (training, an evaluation, deploying a model, compiling a knowledge base); deleting anything; starting an agent in an error state; changing an agent's environment variables, policy or browser setting; overwriting a skill or sub-agent that already has that name; connecting an MCP server that runs a command on the runtime | A question in the chat. It waits for your answer. Building something new inside a plan you approved doesn't ask again: approving the plan was the yes |
| **The tool refuses until you confirm** | Anything that reaches real people, moves real money or changes who can do what (list below) | The tool runs only when the Copilot calls it again with the confirmation code the tool gave it. Its instructions allow that only after you say yes to that exact action |

The stricter level covers:

| Area | Actions |
|---|---|
| Programs | Activating a journey, sending a test, enrolling or messaging a person, changing the team |
| People | Changing a person's contact permission, binding or removing a person |
| WhatsApp forms | Creating, publishing or retiring a form, letting the agent send one or taking that back |
| Money | Changing plans on Monetize |
| Phone lines | Giving an agent a phone number, changing its line or disconnecting it |
| Project | Creating a project; adding, changing or removing a member |
| Landing page | Publishing or unpublishing it |
| Missions and scheduled work | Pausing, resuming or cancelling a mission; running, pausing, resuming, editing or cancelling scheduled work |
| Reports | Rebuilding the users overview report |
| RL environments | Publishing, forking or deleting one |
| Evaluations | Starting or deleting one |

- Your yes covers only what you were asked about. Anything different needs a new yes, and a yes to the plan does not count.
- A viewer who asks for one of these on an agent is refused before any question is asked.

**Answering.** Answer an open question in its question card, or type your reply in the chat box.

- Text that exactly matches one of the card's choices (case doesn't matter) picks that choice. Anything else is taken as your own answer.
- A message with images or attachments is never taken as the answer.
- A question that closes unanswered (see [Inbox](/work/tools/inbox/#when-nobody-answers)) is neither a yes nor a no. The Copilot doesn't act, says it is waiting, and asks again when you write.

Governance approvals in the Inbox are never the Copilot's to decide. It sends you to the Inbox page. For the exact tools and how each check works, see [Develop mode → Copilot](/develop/tools/copilot/#how-it-asks-before-acting).

## Only the project you have open

The Copilot changes things only in the project open in Studio.

- **Another project's item:** ask it to change an agent, skill, knowledge base, MCP server, journey, plan, person, model, training run, RL environment, evaluation or dataset that belongs to another of your projects. It refuses without changing anything, names the project the item is in, and asks you to switch to it first.
- **Checked before you're asked:** a change that needs a confirmation code is checked first, so you aren't asked to confirm something it would refuse. Some deletes are the exception: the Copilot asks first, and then the delete is refused.
- **Looking things up** can still reach your other projects.
- **A project you are not a member of:** its items show as "not found", the same as an id that doesn't exist.

## If you're a viewer

A viewer can use the Copilot to look things up, from the side panel or from the Work page, where its sessions are listed too.

If you ask it to change something, it tells you straight away that a viewer can only read. It can't change your role: a project owner does that in [Settings, Members](/work/settings/members/).

## Conversation history

The Copilot drawer keeps a history menu in its header (the clock/history icon). Open it to switch between past Copilot conversations, rename them, or start a new chat. Each conversation is its own session and picks up where you left off. A row's **⋯** menu has **Rename** and **Archive**. Archive takes the conversation off the list and keeps its record, but Studio can't bring it back. This menu has no Delete; [Sessions retention](/work/workflow/review-sessions/#sessions-retention) says what Delete and Archive remove.

## What the Copilot can't do

When you ask for one of these, the Copilot says it can't and tells you the page and the button. For the exact places, see [Develop mode → Copilot](/develop/tools/copilot/#what-the-copilot-wont-do).

### Things you set up yourself

These need a secret or move money, so you do them yourself. The Copilot explains the steps and links the page:

- connecting channels (WhatsApp, Slack, Telegram, Discord, Microsoft Teams), the WhatsApp number and its Meta webhook, and the Teams app package;
- an agent's API keys and the OpenAI-compatible API, and webhook secrets;
- connecting apps through Composio, git, SSH and coding-agent access, browser profiles, and saved keys in the Vault;
- Stripe Connect onboarding, and paying, changing the plan or buying credits (it can read the plan, credits and usage);
- inviting someone new (it can add people who already have an account).

It can still change an agent's environment variables, which is where channel keys live. Its instructions have it ask you first and never repeat secret values back.

### Done in Studio

| Area | Done in Studio |
|---|---|
| Agents and channels | Which channels are live, an agent user's password and memory, the agent-wide report prompts (it can set one person's report focus), and turning Programs on or off |
| Selling | The usage limit and **Free trial** card for people who haven't bought (it can set a paid plan's trial days) |
| Programs and the Inbox | Answering a question an agent asked, the Programs API and webhook, and sending a held outreach message now |
| Phone lines | Adding numbers to the pool, or switching a line to another speech provider |
| Knowledge bases, templates and skills | A knowledge base's settings, removing a source or file, stopping or rebuilding a compile; creating an agent from a [template](/work/workflow/templates/) (it can build a similar one with you, without the template's skills); publishing skill versions, the skill canvas, skill tests and optimization |
| Models, data and training | Anything on a model beyond starting, stopping and redeploying it, the [Data Hub](/develop/features/hub/), PPO runs, a coded reward over a dataset in your project (it offers a judge-scored run instead), the GRPO settings beyond the new-run form's, and importing or exporting evaluation results |

### Not possible yet

- **Reading a whole past conversation.** It links the conversation's **Thread** tab.
- **Telling you whether Stripe is connected and who bought.** It links the **Stripe Connect** and **Subscribers** cards on Monetize.

### Elsewhere

- **Browsing the web, and making images or videos.** Use a regular agent with browser or media tools.
- **Your password and account settings.** Those go through Settings.
- **Scaling agents.** Agents run on the shared runtime with no replicas, CPU or memory to set. It can start and stop them.
- **Starting a mission or scheduled work.** Start those from Work chat with `/goal`, `/mission` or `/loop`.

## Keyboard shortcuts

| Key | Does |
|---|---|
| **⌘+/** (or **Ctrl+/**) | Open the drawer |
| **Esc** | Close the drawer |
| **Enter** | Send the current message |
| **Shift+Enter** | New line in the chat box |

## When the Copilot misbehaves

<!-- faq -->

### It returns 401 "Invalid base LLM token"

The problem is in the admin-side config. Contact whoever runs your tenant.

### A tool returned an error

The Copilot tells you what went wrong instead of retrying blindly. Read the error, fix the cause, and ask again.

<!-- /faq -->

## What's next

<!-- cards -->
- [Goals (`/goal`)](/work/tools/goals/) Keep an agent working until it reaches a specific outcome.
- [Inbox](/work/tools/inbox/) The items an agent has raised with you.
- [Programs](/work/tools/programs/) Let an agent get in touch with people before they write to it.
