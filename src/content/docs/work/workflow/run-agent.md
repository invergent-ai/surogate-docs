---
title: Run an agent
---

Open an agent from **Agents** in the left nav, then click **New chat** under the agent in the sidebar. It sits right after **Publish**. When the agent has Whiteboard or Programs turned on, those entries sit between it and **Inbox**. When multi-session is off, the entry reads **Chat**. The composer opens with a `Send a message...` field and an Add button for attachments. In Advanced view you'll also see shortcuts for **Commands**, **Skills** and **Scheduled** above it.

![The agent's left navigation: Overview, Configure, Publish, New chat, Inbox, Sessions, Missions and Scheduled work](../../../../assets/screenshots/work-agent-left-nav.png)

## What you'll see in the thread

The agent streams its reply in real time, token by token. Tool calls show up inline as bracketed events you can expand:

```
You: Compare our Standard and Pro plans.

Agent: I'll pull the pricing details for you.
[kb_list_pages: pricing-kb]
[kb_read_page: plans/standard-vs-pro]
Agent: Here's a comparison: ...
```

The bracketed items are **tool calls**: the agent searching a KB, calling an API, or running code. Expand any of them to see the arguments and results.

![Advanced view: each tool call on the timeline, here a web search followed by a fetch of two URLs](../../../../assets/screenshots/work-chat-tool-timeline.png)

## The workspace pane

![The workspace pane, where the files an agent creates or downloads show up](../../../../assets/screenshots/work-chat-workspace.png)

Every chat has a workspace. It holds the files the agent writes, downloads or generates, plus the ones you upload. Open **Files** above the composer to see it. There are **Upload files** and **Refresh workspace** buttons, and a download button on each file.

Click a file to open it beside the chat. Markdown, code, CSV and images preview in the browser. Word, Excel, PowerPoint and PDF files open in an office editor, where you and the agent can edit them together (see [Work with documents](/work/workflow/work-with-documents/) and [Office documents](/work/tools/office-documents/)).

Files last as long as the session and survive sandbox restarts. They're cleared when the session ends or resets.

## What the agent can do

Each agent has an allowlist of built-in tools, set in **Allowed tools** under **Configure → Governance** (left empty, every built-in tool is allowed):

| Tool | Purpose |
|---|---|
| `kb_search_pages`, `kb_list_pages`, `kb_read_page` | Search, browse and read any KB attached to this agent |
| `web_search`, `web_extract` | Research on the public web (Tavily / Exa) |
| `read_file`, `write_file`, `patch` | Read and change workspace files |
| `office_read`, `office_edit` | Read and edit Word documents, spreadsheets, presentations and PDFs live, in the editor beside the chat. You don't set these in **Allowed tools**: the agent gets them in chats that have a file pane, where the platform offers the office editor |
| `terminal`, `process` | Run shell commands and code in the isolated sandbox |
| `vision_analyze` | Analyze images |
| `browser_*` | Drive a real Chromium browser, handing over to the user for login or MFA |
| `consult_expert` | Pass a hard task to a fine-tuned expert |
| `create_artifact` | Render a chart, table, HTML, or SVG inline |

You describe what you want, and the agent decides which tools to use.

## Composer

![The composer with the Commands, Skills and Scheduled Tasks shortcuts above it](../../../../assets/screenshots/work-chat-composer.png)

| Control | What it does | Always visible? |
|---|---|---|
| Text field + Submit | Send a message | yes |
| **Add** (`+`) | Attach a file to the message (CSV, screenshot, document, …), and pick the session's browser profile | yes |
| **Simple / Advanced** | Switch between showing only the conversation and showing every step the agent took | yes |
| **Commands** | Slash commands: `/clear`, `/compress`, `/goal`, `/mission`, `/loop`, `/deep-research`, `/code`. Each one except `/clear` shows only when it's enabled for the agent | **Advanced only** |
| **Skills** | Invoke a skill by name: `/<skill-name>` | **Advanced only** |
| **Scheduled** | View `/loop` schedules for this agent | **Advanced only**, and only when `/loop` is enabled for the agent |

The three shortcut buttons above the composer appear only in **Advanced** view. In Simple view the composer is just the text field, the **+** and the view switch. You can always type a slash command directly instead: the palette opens as soon as your message starts with `/`.

`/goal` is covered in [Goals](/work/tools/goals/), and the Copilot (`⌘+/`) in [Copilot](/work/tools/copilot/).

![The Add menu: attach local files or cloud documents, and pick the browser profile for the session](../../../../assets/screenshots/work-chat-composer-tools.png)

## Interrupting mid-stream

While the agent is responding, the Submit arrow turns into a Stop button. Click it to interrupt the current turn. The partial work is kept in the event log, and your next message picks up from there.

![Mid-stream the Submit arrow becomes a Stop button](../../../../assets/screenshots/work-chat-stop.png)

## Cross-channel sessions

If you've linked a Slack or Telegram identity to your Surogate account, a session that started on the web carries on in Slack, with the same event log and the same memory. The Web channel shows everything, including tools, files and reasoning, that messaging channels usually leave out. Use Web when you want the full picture.

## Next

[Review what your agent did](/work/workflow/review-sessions/).
