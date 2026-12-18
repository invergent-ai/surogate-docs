---
title: Configure your agent
---

The **Configure** page is where you build the agent itself. You reach it from the agent's left navigation (`/work/agents/{id}/settings?tab=...`), and its nine tabs control who the agent is, what it can do, which model runs it, and where people reach it.

Getting the agent *to* people (its landing page, end-users, usage insights and pricing) happens on the sibling [Publish](/work/workflow/publish-agent/) page instead.

Each tab saves on its own. Most tabs have a **SAVE** button, which flashes a green **Saved** confirmation, or an amber **Unsaved changes** bar with **Save** / **Discard changes** that appears once you edit a field. A few toggles save the moment you flip them. Where noted, changes apply to **new sessions only** or reach live sessions on their next turn.

![The Configure tab bar](../../../../assets/screenshots/work-configure-tabs.png)

| Tab | What you set here |
|---|---|
| **Metrics** | Read-only dashboard: traffic, errors, latency, tokens, conversations, security alerts, connected resources |
| **Identity** | Name, slug, description, and the SOUL.md persona |
| **Capabilities** | Brainstorming gate, live browser, Whiteboard, multi-session, Programs, the built-in slash commands, and Saga where the deployment enables it |
| **Knowledge Bases** | Attach KBs the agent can search, in **Grounding**, **Grounding, no quotes** or **Reference** mode |
| **Skills** | Attach, write, import, and edit skills |
| **Tools** | Connect MCP servers and Composio toolkits, and manage the key vault |
| **Coding** | GitHub repos and coding-agent plans (only when `/code` is enabled) |
| **Model** | The serving model, plus the summary / vision / image / video role models |
| **Governance** | Policy enforcement, tool allow/deny, web & browser egress, SSH, EU AI Act AI disclosure, the inference log |
| **Intents** | The intents and entities detected on every message people send. See [Intents and entities](/work/workflow/intents/) |

System agents (like the platform copilot) hide the **Identity**, **Capabilities**, and **Governance** tabs, and non-admins see a "managed by platform administrators" notice in place of the tabs. The **Coding** tab appears only when the agent's coding capability (`/code`) is turned on in **Capabilities**.

## Metrics

![The Metrics tab: 24-hour stat cards and the seven-day conversations card](../../../../assets/screenshots/work-metrics-cards.png)

A read-only overview of the agent's health and footprint, with nothing to edit. It refreshes every minute while it's on screen and shows:

- **Four 24-hour stat cards**, each with an ⓘ tooltip. **Requests (24h)** gives the count and the time of the last request; its tooltip shows the hourly rate. **Error rate** is the share of model-gateway calls that returned HTTP ≥ 400 ("N of M failed"). **Latency** is the average round trip, with **p95** in the detail line. **Tokens (24h)** is the total; its tooltip splits it into prompt and completion and gives the average per call.
- **Four hourly bar charts** that match the cards: requests per hour, errors as a % of requests, average latency (the tooltip adds p95), and tokens stacked in/out. Quiet hours show as real gaps labelled "no requests", so you can tell them apart from "0% errors".
- **Conversations, last 7 days**: Sessions (with ↑/↓ against the previous 7 days), Resolved %, **Flagged** (a policy denial, a crash, or a thumbs-down), and Time worked (total model processing time, which leaves out wall-clock waiting), plus per-channel chips and the last-active time.
- **Topics**: the intents people raise most often in a period you pick, with the resolution and thumbs for each, and the entity values mentioned most. It is not shown for the platform's own agents. See [See the most frequent topics](/work/workflow/intents/#see-the-most-frequent-topics).
- **Deployment** / **Resources** (only for agents on a self-deployed model): model, base model, image, endpoint and creation time, plus the replica and CPU/memory figures stored on the agent record. Agents run on the shared runtime, so nothing uses those figures and Studio can't change them. Only the model deployment has replicas. The **Resources** card appears only when the agent record holds a CPU figure, a memory figure with its limit, or resource limits.
- **Security alerts**: the agent's five newest alerts, every open one first however old, then the ones acknowledged in the last seven days. Each says which rule fired, how serious it is, who was behind it and what they did, such as "23 messages in 1 minute from Website visitor v-3f2a". **Acknowledge** marks an alert as seen. It is not shown for the platform's own agents. The rules and where alerts go are in [Security alerts](/work/settings/security/).
- **Connected**: attached skills and MCP servers (with a dot showing whether each server is enabled), and **Manage skills →** / **Manage MCP →** shortcuts into those tabs.

When there's nothing to show, the tab says so plainly. An agent on a **self-deployed model** points you to that model's own Models page instead of showing empty cards, and an agent with no traffic yet tells you the charts appear after the first conversation. A **BYO model active** banner appears when the agent runs on your own model, as a reminder that Surogate doesn't bill its token traffic.

![Hourly charts for requests, errors, latency and tokens](../../../../assets/screenshots/work-metrics-charts.png)

![The Security alerts card on the Metrics tab with one open alert, Repeated injection attempts, and its Acknowledge button.](../../../../assets/screenshots/work-metrics-security-alerts.png)

## Identity

![The Identity tab: name, locked slug, description and the SOUL.md editor](../../../../assets/screenshots/work-configure-identity.png)

This is who the agent is. There are two cards, each with its own **SAVE**.

**Basic info**

| Setting | What it does |
|---|---|
| **Name** | The display name shown on the agent card and across the UI |
| **Slug** | The URL and routing identifier. It's locked by default: click **Rename** and confirm the dialog to change it. The lock is there because renaming breaks channel routes, saved URLs, and integrations |
| **Description** | Shown on the agent card and added to the system prompt |

**Soul (SOUL.md)** is the agent's full persona: its tone, its rules, what it can and can't do. It goes into the system prompt of every session. A character counter caps it at **20,000** characters, and the **Anatomy of a SOUL.md** panel can drop in a starter template with **Apply template**. Changes apply to new sessions only; sessions already in progress keep the old persona.

## Capabilities

![The Capabilities tab: brainstorming gate, live browser, whiteboard, multi session, programs and slash commands](../../../../assets/screenshots/work-configure-capabilities.png)

Turn the agent's built-in behaviors on and off. The Brainstorming gate, Live browser support, Whiteboard, Multi session, Programs and slash-command switches save the moment you flip them. The Saga card, where it appears, has its own **Save** button for its toggle and number fields. Changes reach live sessions on their next turn.

| Capability | What it does |
|---|---|
| **Brainstorming gate** | Makes the agent run a short design or brainstorm pass with the user before creative or implementation work. Turn it off for an agent that should act straight away |
| **Live browser support** | Lets the agent drive a real browser (navigate, click, type, take screenshots). Turning it off removes the browser tools and hides the end-user Browser Profiles tab |
| **Whiteboard** | Adds a shared canvas you can draw on and the agent answers on: handwriting, sketches and equations instead of a message thread. When it's off, the agent has no board. See [Whiteboard](/work/tools/whiteboard/) |
| **Multi session** | Lets each user open several sessions with the agent. When it's off, every user gets one dedicated conversation per channel (web, Slack, Telegram or website) and always comes back to it. Their other sessions stay hidden until you turn this back on. End users see a **Chat** button instead of "New chat" |
| **Programs** | Lets the agent reach people first, on a schedule, on the channels they use (WhatsApp, Slack, Telegram and more). Each journey is a series of steps: the agent writes at the right moment, follows up on the reply, and alerts your team when something needs a person. Turning it on adds **Programs** to the agent's navigation. You can't turn it off while a step is active. Pause the journeys first, because the runtime stops running them the moment the capability is off. See [Programs](/work/tools/programs/) |
| **Saga** | Tracks multi-step tool chains and rolls back the completed steps when a later step fails. Its settings are **Step timeout (s)**, **Max retries**, and **Retry delay (s)**. **Hidden unless the deployment opts in** (`saga_ui_enabled` on the server). It's off on the hosted platform and available on-prem |

**Slash commands**: a master switch turns all the built-in chat commands on or off at once, with a toggle for each one below it:

![The slash-command switches, with a master toggle and one row per command](../../../../assets/screenshots/work-configure-slash-commands.png)

| Command | What it enables |
|---|---|
| `/compress` | Users compress the conversation by hand to free up context |
| `/code` | The coding-agent commands (Claude Code / Codex on the workspace). It also reveals the **Coding** tab |
| `/deep-research` | A planner and writer sub-agent that produces a markdown report with citations |
| `/loop` | Recurring runs, either on an interval or self-paced |
| `/mission` | Breaks an objective into tasks and orchestrates them, judging the results against a rubric |
| `/goal` | A session goal the agent works toward across turns |

## Knowledge Bases

Attach the knowledge bases this agent can search. The header reads **Attach a knowledge base**. From here you can **Create a knowledge base**, **Browse Library** to attach ones you already have, or **Detach** an attached KB.

Each attached KB row shows its name, page count, compile status (active / compiling / queued / error), and a **mode** selector:

| Mode | What it does |
|---|---|
| **Grounding** | The KB is treated as the authoritative source for answers |
| **Grounding, no quotes** | The same authority, but answers come in plain prose without citations |
| **Reference** | The KB is there to look things up in, but isn't treated as ground truth |

The **Browse Library** view lets you search and select several cards at once. **Attach selected (n)** brings them in.

## Skills

![Adding a skill: start from a template, write from scratch, or import a file](../../../../assets/screenshots/work-configure-add-skill.png)

Attach reusable skills to the agent. The header reads **Attach a skill**, with an **Add skill** button. Each attached skill shows its name and origin (for example "Your copy · from template"), an optional **expert** badge, and **Edit** / **Detach** actions.

![Attached skills, each showing where it came from, with Edit and Detach](../../../../assets/screenshots/work-configure-skills-attached.png)

There are three ways to add a skill: **Start from a template** (recommended; you get a searchable browser filtered by category), **Write from scratch**, or **Import a file** (drag and drop a `.md` or `.zip`). The scratch and edit forms have **Name** (slug), **Display name**, **Description**, **Trigger** (comma-separated keywords), **Tags**, an **Is Expert** switch, and the **Content (SKILL.md)** body. **Browse Library** attaches skills you already have.

![The skill template browser: categories, a searchable list and a preview of the selected skill](../../../../assets/screenshots/work-configure-skill-templates.png)

See [Skills](/work/library/skills/) for help writing them.

## Tools

![The Tools tab: attach from your library, add a Composio toolkit, or connect an MCP server](../../../../assets/screenshots/work-configure-tools.png)

Connect outside systems (Slack, Stripe, your own APIs) as MCP servers. The heading is **Tools**, with a **Key vault** button for stored credentials. Each connected tool shows its name, its status, and **Manage** / **Disconnect** actions. Composio toolkits also get a per-agent OAuth **Connect** control.

There are three ways to add a tool:

- **From your Library**: attach an MCP server you've already registered.
- **Toolkits**: attach one from the searchable Composio catalog.
- **Add an MCP server** (recommended): the **AddServerForm**. Fill in **Name** and **What it does**, then pick a **Connection type**. *Remote endpoint (HTTP)* adds **Web address (URL)**, a choice of **API key / OAuth** sign-in, and **API key**. *Local command (stdio)* adds **Command** and **Environment** KEY=value pairs. Both have a **Timeout (seconds)**.

![The add-server form for a remote MCP endpoint](../../../../assets/screenshots/work-configure-add-mcp.png)

The **Key vault** button opens **Settings → Vault**, where your API keys are stored (masked, with **Update** and **Remove**). See [Vault](/work/settings/vault/) and [MCP servers](/work/library/mcp-servers/).

## Coding

This tab only shows when the agent's coding capability (`/code`) is enabled in **Capabilities**. It has two sections:

- **Repositories**: GitHub repositories, scoped to this agent, that the coding agents can work in.
- **Coding agents**: Claude Code / Codex plans owned by the agent and connected under its own service account.

## Model

![The Model tab: the serving model plus the summary, vision, image and video role models](../../../../assets/screenshots/work-configure-model.png)

Choose which models power the agent. Every chooser except the serving model defaults to **Platform default**. Fields you've changed glow amber, and one **SAVE** commits the whole tab.

| Setting | What it does |
|---|---|
| **Serving model** | The main model the agent runs on (the platform default is labelled "Surogate") |
| **Summary model** | Writes session titles and compresses context |
| **Vision model** | Understands images |
| **Image model** | Used by the `generate_image` tool. If you don't pick one here and there's no platform preset, the agent doesn't get the tool at all |
| **Video model** | Used by the `generate_video` tool, with the same hiding rule |

Media generation with platform models draws on the project's **media wallet** (see [Usage](/work/settings/usage/)). Surogate doesn't meter BYO image or video models. Wiring up an image or video model is also what lets you sell **media credits** on the [Monetize](/work/monetize/) tab.

## Governance

![The policy-enforcement switch and the allowed/denied tool lists](../../../../assets/screenshots/work-governance-tools.png)

These are the agent's guardrails, and they are **enforced**: the combined policy is checked before every tool call the agent makes. An **Unsaved changes** bar gathers your edits across the cards and clears once a save succeeds ("Governance settings saved."). Edits reach live sessions on their **next wake**, with no redeploy needed.

- **Policy enforcement** is the master switch. When it's off, the agent's own rules below are dropped, but the platform floor (workspace path containment, path-argument hygiene) still applies. AI disclosure then falls back to the deployment-wide default; it doesn't simply turn off.
- **Tool access** has **Allowed tools** and **Denied tools** multi-selects, grouped by the built-in tool catalog. An empty "Allowed" list means every built-in tool is allowed. A tool can't be on both lists, and unknown tool names are rejected when you save. MCP tools are **not** governed here: restrict them by detaching the MCP server. A denied tool is still visible to the model and blocked when called, so expect the agent to try, get `Blocked: <reason>`, and report it. The coordination board's tools are left off the lists on purpose, since denying them would strand work. Whatever the lists say, a project's coordinator keeps `agent`, `send_message`, `list_agents` and `stop_agent`, a sub-agent keeps `send_message` so it can reach its parent, and a session whose agents are running keeps `send_message`, `list_agents` and `stop_agent`.
- **Approval-gated tools** is a third list that this form doesn't show, and **saving the form drops it**. Set it through the agents API and apply it again after each Governance save. Tools on this list aren't refused: the call waits for a human to **Approve** or **Reject** it in the [Inbox](/work/tools/inbox/). It's also the only list that accepts MCP tool names. See [Governance & AI disclosure](/work/workflow/governance/#tools-that-need-approval-first).
- **Web & browser egress** has a **Default action** of *Allow* or *Deny*, plus a rules table. Each **Add rule** row sets a **Domain** (glob patterns like `*.acme.com` work; CIDR ranges don't), **Ports**, **Proto** (tcp/udp), and **Action** (allow/deny). This controls which URLs the web-fetch and browser tools may open (`web_extract`, `browser_navigate`). It does **not** restrict `web_search` (a search query isn't a URL), the terminal, coding agents, or MCP servers. Restrict those by denying the tool or detaching the server. See [Governance & AI disclosure](/work/workflow/governance/) for the full picture of network controls.
- **SSH** holds the agent's own SSH keys and remote targets: which hosts the agent can reach, and with which credentials. It works independently of the policy toggle.
- **EU AI Act transparency** has an **AI disclosure** toggle ("Tell end-users they are talking to an AI. Art. 50 of the EU AI Act requires this from 2 Aug 2026 on every channel.") and a **Disclosure level**: **Basic** (a short AI notice before the first interaction), **Enhanced** (adds a summary of capabilities and limitations), **Full** (the complete Art. 50 disclosure with legal references), or **None** (no disclosure text, which is not compliant for end-user chat). Below the level, **Disclosure language** picks the language of the built-in notice (English, Romanian, Hungarian, German, French, Italian or Spanish, shown in the list by their own names, for example Română), and **Custom disclosure text** replaces the built-in text with your own, up to 500 characters. [Governance & AI disclosure](/work/workflow/governance/) covers how each channel delivers the disclosure and the fields below the level.
- **Inference log** has one switch, **Keep only metadata and hashes in model events**. Each model call is always logged with its time, caller, model, duration, errors and hashes of what was sent and returned. With the switch on, streamed text, reasoning text and the model's uncorrected wording are not stored, and the conversation stays in the session. It works whether **Policy enforcement** is on or off. See [Inference log: metadata and hashes only](/work/workflow/governance/#inference-log-metadata-and-hashes-only).
- **Data retention** removes old conversations by itself: a number of days after the last activity, then **Anonymize** or **Delete**, with saved conversations kept if you want. Only project owners can change it. See [Data retention](/work/workflow/governance/#data-retention).

A denial goes back to the model as a tool error and is recorded as a `policy.denied` event. The **Denied** chip on **Sessions** finds the sessions that had one, and the **POLICIES** tab of the session in Develop mode lists them (see [Sessions](/develop/features/sessions/)).
