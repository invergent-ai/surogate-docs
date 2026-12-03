---
title: Deep research (`/deep-research`)
---

`/deep-research <topic>` gets you a research report on a topic, with citations. The agent hands the topic to a dedicated **deep-research sub-agent**. That sub-agent plans the investigation, searches the web and collects the evidence, then passes it to a **research-writer** sub-agent for the final write-up.

## Basic use

![`/deep-research` in the command palette](../../../../assets/screenshots/work-chat-commands.png)

In any chat with an agent:

```
/deep-research How are EU banks approaching AI Act compliance for customer-facing chatbots?
```

The agent hands the topic over once, and the sub-agents return a markdown report with citations. You don't have to tell the agent to "search" or "write it up": the sub-agent handles all of that.

If you send `/deep-research` with no topic, the agent asks what you'd like researched, then runs the research on your reply.

## Single-shot semantics

`/deep-research` starts **exactly one** research agent. It does not retry.

- The topic goes to the sub-agent as a single research goal. It isn't split into sub-topics or spread over several parallel runs.
- The research agent runs in the background. Its report reaches the agent as a notification, and until it arrives the agent doesn't guess at the findings.
- If the research agent fails, the agent passes the failure on to you word for word and stops. Launching more attempts would only spend the same budget again. The planner waits at most **60 minutes** for the writer; a writer still running after that counts as timed out.

This stops one request from turning into a runaway fleet of research jobs. If a run fails, adjust the topic and send the command again yourself.

## When to use it

Use `/deep-research` when you want a **thorough, sourced answer** to an open question, such as a market overview, a summary of a regulation, a technical comparison or a background brief. For a quick reply from the agent's own knowledge, just ask in chat. What you get back is a report with citations.

The agent needs deep research turned on: the `/deep-research` capability toggle on the CONFIG → **Capabilities** tab (see [Configure an agent](/work/workflow/configure-agent/)). Once it is on, the agent lists the `deep-research` sub-agent among its helpers and knows to hand topics to it.

## Related pages

- [Slash commands](/work/tools/commands/): the full command reference.
- [Configure an agent](/work/workflow/configure-agent/): enabling the deep-research capability.
