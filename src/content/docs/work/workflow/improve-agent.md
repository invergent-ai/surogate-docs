---
title: Improve your agent
---

Start with the evidence. The agent's **Metrics** tab ([Configure → Metrics](/work/workflow/configure-agent/#metrics)) shows its error rate, its latency, and a **Conversations, last 7 days** card. That card's **Flagged** count (a policy denial, a crash, or a thumbs-down) is the fastest way to find the sessions worth a closer look.

Then you have three levers, from least to most effort:

![The Metrics tab, where the Flagged count points at the sessions worth triaging](../../../../assets/screenshots/work-metrics-cards.png)

1. **Mark sessions**: give the ones that matter a 👍 or 👎
2. **Attach the right resources**: skills, KBs, or MCP servers to fill the gaps you're seeing
3. **Edit the persona**: SOUL.md changes how the agent behaves in every conversation

## 1. Mark sessions

In the THREAD view of any session, hover an assistant turn and click 👍 or 👎.

![The thumbs-up and thumbs-down controls under an assistant turn](../../../../assets/screenshots/work-chat-feedback.png)

| Mark | What it becomes |
|---|---|
| 👍 | Training-data candidate, regression-test reference, evaluation positive |
| 👎 | Triage queue, evaluation negative, **excluded from fine-tuning datasets** |

It's worth doing even if you aren't training experts yet. The marks cost you nothing now and give you labelled data later.

## 2. Attach the right resources

Most "the agent gave the wrong answer" problems come down to a missing skill or a fact missing from a KB.

- **Wrong facts**: add KB sources that cover the gap. See [Knowledge bases](/work/library/knowledge-bases/).
- **Wrong procedure or format**: write a skill. See [Skills](/work/library/skills/).
- **Can't reach an external system**: add an MCP server with the right Vault credentials. See [MCP servers](/work/library/mcp-servers/).

## 3. Edit the persona (SOUL.md)

If the tone is off, the agent crosses lines it shouldn't, or it makes claims it can't back up, fix SOUL.md under **Configure → Identity**.

```markdown
# Acme Support Agent

You are the Acme Corp customer support assistant. Speak in the first person
plural ("we") when referring to Acme. Never disclose internal ticket IDs.

Tone: warm, concise, technically literate. Avoid corporate boilerplate.

## Things you can do
- Look up an account by email
- Explain product features and pricing
- Open a support ticket
- Refund up to $100 without human approval (use the refund tool)

## Things you must not do
- Disclose another customer's information
- Make legally binding statements
- Promise feature delivery dates

When in doubt, say "Let me get a human on this" and call the `escalate` skill.
```

Saved changes apply to **new sessions only**. Sessions already in progress keep their old persona, because policies are frozen at session start by design.

**Don't put procedures in SOUL.md.** "When asked X, do Y, Z, then W" belongs in a skill. A good rule of thumb: SOUL.md is *what* the agent is, and skills are *how* it does specific tasks.

## When the agent is genuinely stuck

Use these only when something is actually broken. Each one goes further than the last:

1. **`/clear`** in the composer wipes the conversation context and destroys the sandbox. The session row stays, and the agent starts fresh.
2. **STOP → START** at the agent level. STOP lets work already in progress finish, then refuses new sessions and new messages. START lets them in again. Neither restarts anything, since agents run on the shared runtime, so use STOP to take the agent offline while you fix it.
3. **DELETE → re-deploy** keeps the slug and resets everything else.

## Verifying changes

To try a change on made-up customers before real ones see it, use [Simulate](/work/workflow/simulate/). It reviews each run and can make the fix for you.

Then start a new session, ask the same question that earned a 👎 before, and compare the answers. Don't continue an old session, because it keeps the old config.

For systematic regression checking, collect the 👎 sessions into a dataset and score a benchmark against it. See [Regression testing](/develop/loop/observe/#regression-testing).
