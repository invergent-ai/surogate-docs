---
title: Glossary
---

Every Surogate term you'll meet in Work mode, in one place.

| Term | Definition |
|---|---|
| **Agent** | A deployed AI service with a URL like `<slug>.cloud.surogate.ai`. It brings together a model, skills, knowledge bases, MCP servers, a persona and channels. |
| **AI disclosure** | The per-agent EU AI Act (Art. 50) notice telling end users they're talking to an AI: a banner on the web, or the first message on messaging channels. Levels: Basic / Enhanced / Full / None. |
| **Allowance (per-user)** | The usage budget one end user draws from on one agent: a period grant (subscription tier, trial or free-mode cap, which resets each cycle) plus a top-up bucket (token packs, which never expire). |
| **Browsing time** | The metered minutes, in real time, that a buyer's agent browser may stay open. Separate from the project's own web-browsing wallet. |
| **Buy page** | The hosted storefront at `/buy/<agent-slug>` where buyers sign in, buy offers and manage subscriptions. |
| **Buyer** | An end user who purchased access to a monetized agent. |
| **Channel** | A way for users to reach the agent: Web, Slack, Telegram, Website widget, API. One agent can have many doors. |
| **Channel identity** | A link between a platform-specific user (a Slack user, a Telegram user) and an internal Surogate user. It lets the same person share sessions across Slack and Web. |
| **CLARIFY** | Legacy name for `ask_user_question`: the agent (or Copilot) asks you a question in the chat, with options to pick from or a typed answer. |
| **Copilot** | The platform's built-in AI agent. Press ⌘+/ to open it. It runs platform operations for you. |
| **Default package** | The package that applies to users with **no** active purchase. You set it from the Free trial and Per-user limit cards on the Monetize tab. |
| **Develop mode** | The Studio area for builders (`/studio/*`). It adds Models, Compute, Hub, Datasets, Training and Evaluations. |
| **Entitlement** | What one buyer holds on one agent: subscription status, balances (usage, browsing, media), and their effective package across the subscription and pack planes. |
| **Escalation** | Something the agent flagged for a person on the team, either urgent or needing attention. It's claimed and resolved from Programs or the Inbox. |
| **EVENTS tab** | The full ordered log of everything that happened in a session: user messages, LLM responses, tool calls, results, decisions. It is only in Develop mode; Work mode has THREAD and TOOLS, and **Export events** in the session header downloads the same list. See [Reading the events log](/develop/features/sessions/#reading-the-events-log). |
| **Free trial** | A one-time usage grant for new users of a monetized agent, advertised on the buy page. It never refills, and a lapsed subscriber doesn't get a second one. |
| **Goal (`/goal`)** | A slash command that defines an outcome. The agent keeps working until an evaluator says satisfied / failed / blocked, or 20 iterations are used. |
| **Governance policy** | An agent's enforced guardrails: tool allow/deny, web and browser egress, and AI disclosure. They're checked before every tool call, on top of the always-on platform floor. |
| **Inbox** | A per-user queue of things the agent wants you to look at: `ask_user_question` prompts, action requests and completion notices. |
| **Journey** | A set of steps inside Programs that every person in it gets, counted from their own start date (day 0). |
| **Knowledge base (KB)** | A curated set of documents the agent can browse while it works, with `kb_search_pages`, `kb_list_pages` and `kb_read_page`. Sources → Curator → Wiki. |
| **Loop (`/loop`)** | A slash command that runs a prompt again and again, on a fixed or dynamic interval. |
| **MCP server** | An outside system the agent can use as a tool, such as GitHub, Slack, your CRM or internal APIs. It follows the open Model Context Protocol. |
| **Media credits** | The prepaid media wallet, counted in dollars of provider spend on image and video generation. You can also sell media credits to buyers in offers. |
| **Message (usage unit)** | About 1,000 tokens: one question plus the agent's answer. Commerce screens show this unit, while storage stays in tokens. |
| **Model tier** | Basic or Pro: the platform model class a buyer's package entitles them to. When planes disagree, the strongest tier wins. |
| **Offer** | A plan or pack you sell on one agent: price + usage + browsing time + media credits + a package. |
| **Opener (template)** | The fixed, Meta-approved WhatsApp message that opens a conversation outside the 24-hour window, for a journey step, a team alert or a message from the team. The questions aren't in it. They live in the step's skill. |
| **Package** | What a purchase unlocks beyond usage: capabilities, channels, KBs, connected tools, skills, model tier. Snapshotted at purchase. |
| **Persona (SOUL.md)** | The agent's identity, tone and rules, up to 20,000 characters. You edit it on the Identity tab of Configure. |
| **Platform floor** | The governance layer that is always on and can't be configured: it keeps file paths inside the workspace and checks path arguments. No agent policy can relax it. |
| **Pricing model** | How an agent charges: Free, Subscription, One-time packs, or Both. |
| **Programs** | The agent page for reaching out to people first: the people it follows, the journeys that write to them, the team, escalations and settings. |
| **Project (Surogate Desktop)** | A coordinator chat in Surogate Desktop that splits a goal into threads and keeps track of them. Not to be confused with a Studio project, the workspace your team shares. See [Projects in Surogate Desktop](/work/desktop/projects/). |
| **Quality flags** | Per-session tags: 👍 / 👎 (user feedback), `policy.denied`, `harness.crash`, `saga.compensated`, `expert.override`, `expert.endorse`. |
| **Session** | One conversation between a user and an agent. It records everything and survives crashes. |
| **Skill** | A small, reusable markdown file that tells the agent how to handle a particular kind of request. |
| **Step** | One message or call in a journey: when, on which channel, and the skill the agent follows with the reply. |
| **Surogate Desktop** | The app for your computer that lets an agent work on a folder you choose, run commands in a sandbox there and use your own browser. See [Surogate Desktop](/work/desktop/overview/). |
| **Thread** | A chat of its own that a project's coordinator hands a piece of work to. In a project with a folder, it works in its own copy of the folder. |
| **Tool** | Something the agent can do, such as `kb_read_page`, `web_search`, `read_file`, `terminal` or `browser_navigate`. The agent decides which to use. |
| **User (per-agent)** | An end-user account on a specific agent. Different from your operator account. |
| **Vault** | Encrypted storage for the project's keys and tokens (**Settings → Vault**), used by MCP servers, proxy models and voice providers. Secrets never reach the agent's sandbox. See [Vault](/work/settings/vault/). |
| **Wallet** | A prepaid balance that gets used up (tokens, browsing minutes, compute credits, media credits). The part your plan grants resets monthly, top-ups roll over, and work stops at zero. |
| **Work mode** | The area for operators (`/work/*`): Agents, Sessions, Library. You're here. |

## What's next

See the [FAQ](/work/reference/faq/) for known issues and fixes.
