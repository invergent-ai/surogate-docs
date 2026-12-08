---
title: Slash commands
---

Slash commands are shortcuts you type into the chat composer to steer the agent's next turn. Use them to start a goal, force a compression, run a coding agent, kick off research, and more.

## Typing a command

![The command palette listing every slash command enabled for the agent](../../../../assets/screenshots/work-chat-commands.png)

In any chat with an agent, type `/` as the **first character** of a message, followed by the command name and any arguments:

```
/goal Fix every failing test in tests/ and report the command that passes
```

Press Enter to send it like a normal message. A few rules apply:

- The `/` must be the very first character. A slash in the middle of a sentence is treated as plain text.
- Everything after the command name is passed as arguments, and arguments can span several lines (handy for a `Rubric:` block).
- If the command name isn't one of the built-ins below, the agent tries to run it as a [skill](#running-a-skill) with that name.

## All commands

| Command | What it does | Capability toggle | Details |
|---|---|---|---|
| `/clear` | Wipes the conversation history for this session **and destroys the session sandbox**, so you start from a clean slate. | Always on (no toggle) | None |
| `/compress` | Compresses the context right now instead of waiting for the automatic threshold. Refuses when the conversation has 5 messages or fewer. | `/compress` | None |
| `/code` | Runs a coding agent (Claude Code or Codex) in the session sandbox using your own plan. Has sub-commands for login, status and runs. | `/code` | [Coding agents](/work/tools/code/) |
| `/deep-research <topic>` | Hands the topic to a research sub-agent once, which produces a cited report. Single-shot. | `/deep-research` | [Deep research](/work/tools/deep-research/) |
| `/mission …` | Rubric-judged orchestration: a strict coordinator that breaks an objective down and drives it to completion. | `/mission` | [Missions](/work/tools/missions/) |
| `/goal …` | A session outcome the agent keeps working toward until an evaluator says it's met. | `/goal` | [Goals](/work/tools/goals/) |
| `/loop …` | Schedules a prompt to run on a recurring interval, or at the agent's own pace when you give no interval. | `/loop` | [Scheduled work](/work/tools/scheduled-work/) |
| `/stop` (or `/cancel`) | Interrupts the turn that's running right now. Messaging channels only. | Always on (no toggle) | None |
| `/<skill-name> [args]` | Runs an attached skill (or consults an active expert) by name. | Per skill attachment | [below](#running-a-skill) |

`/clear` and `/stop` are **always available** and have no capability toggle. Every other built-in is controlled by a per-agent toggle on the CONFIG page's **Capabilities** tab (see [Configure an agent](/work/workflow/configure-agent/)). A master switch there turns all built-in commands on or off at once, with individual toggles below it. When a command is turned off, typing it gets the reply "/<name> is disabled for this agent."

## `/clear` in detail

`/clear` does two things at once:

1. Replaces the whole conversation history with an empty context, so the next turn starts fresh.
2. Destroys the session's sandbox if there is one, so any files, processes or checkouts from this session are gone.

It confirms with `Conversation cleared.` Use it when the current context is no longer useful and you want a clean start in the same session. The durable event log is untouched; only the context the model sees is reset.

## `/stop` in detail

`/stop` (or `/cancel`) is how you interrupt an agent from Slack, Telegram or WhatsApp. Send it on its own, with nothing else in the message. It travels **out of band**, meaning it doesn't wait in line behind the turn it is cancelling, which is why it can stop a long run partway through. The bot replies `⏹ Stopping the current run…`, and nothing is added to the conversation history.

There is no `/stop` on Web. While a turn is running, the send button becomes a **stop** control that does the same job (see [Chatting with an agent](/work/tools/chat/)).

On Slack, typing `/stop` opens Slack's own command menu instead of sending a message. Put a single space before the slash so Slack passes it through.

## `/compress` in detail

`/compress` runs the configured context compressor straight away instead of waiting for the automatic threshold, then replies with a short summary of what it did. If the conversation has 5 or fewer messages, it refuses with "Context is too small to compress", because there is nothing worth compacting yet. Use it before you carry on with a long session that is close to its context limit.

## Running a skill

Any slash command that isn't a built-in is treated as a **skill** attached to the agent:

```
/research vector databases
/babysit-prs
```

When the command name matches an attached skill, the agent adds that skill's instructions (its `SKILL.md`) to your message before the model acts on it, and sets up any supporting files the skill comes with. Anything you type after the name is passed to the skill as its request. If the matched skill is an **active expert**, the command runs an expert consultation instead and brings the expert's deliverable back into the conversation.

If no attached skill matches the name, your message reaches the agent unchanged, as ordinary text that happens to start with `/`. Built-in command names are reserved and are never treated as skill names. Which skills are attached, and so which `/<skill-name>` commands exist, is set per agent on the [CONFIG → Skills](/work/workflow/configure-agent/) tab.

## Related pages

- [Goals (`/goal`)](/work/tools/goals/): work toward a session outcome.
- [Missions](/work/tools/missions/): the dashboard for `/goal` and `/mission` runs.
- [Scheduled work](/work/tools/scheduled-work/): the `/loop` schedules an agent runs.
- [Coding agents (`/code`)](/work/tools/code/)
- [Deep research (`/deep-research`)](/work/tools/deep-research/)
