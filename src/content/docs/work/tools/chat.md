---
title: Chatting with an agent
---

The chat is where you talk to an agent. You type a message, watch it reason and act, attach files for it to work on, and steer a turn with slash commands. This page covers the composer and the controls around it. Open a chat from an agent's left navigation or at `/work/agents/<agentId>/chat`.

## Sending a message

![A chat thread: the question, the tool calls the agent made, and its answer](../../../../assets/screenshots/work-chat-thread.png)

Type in the composer (the placeholder reads **Send a message...**) and press Enter to send. Shift+Enter adds a new line instead of sending, so a message can span several lines.

Once you send, the agent's reply **streams into the thread token by token** as it thinks and works. While a turn is running, the send button turns into a **stop** control: click it to interrupt the agent mid-turn. When the turn finishes, the composer is ready for your next message.

The composer is disabled, with a placeholder explaining why, when the session can't take input. That happens, for example, in a read-only view of a [scheduled run](/work/tools/scheduled-work/), or when the agent isn't running.

## Adding local files and attachments

Click the **+ (Add)** button on the left of the composer to open the attach menu, then choose **Add local files** to pick files from your computer. You can also **drag and drop** files straight onto the composer. (The menu also lists *Add from OneDrive* and *Add from Google Drive*. These are placeholders and are disabled for now.)

To work on a OneDrive or SharePoint file, tell the agent where the file is instead. With OneDrive or SharePoint connected through a Composio toolkit, the agent can pull the file into its workspace with `fetch_cloud_file` and read it from there. Files over 50 MB are refused.

The files you pick appear in a preview strip above the input, where you can remove any you change your mind about. When you send the message, the attachments go with it.

### What the agent does with them

- **Images** go to the agent inline on that turn, so a model with vision can actually see them. They are also saved to the session workspace with your other uploads.
- **Other files** (documents, spreadsheets, code, archives, audio, video) are saved to the **session workspace**, where the agent can open and work on them. The content of text and document files is also inlined into your message, so the model can read them straight away. Filenames are sanitized on the way in to guard against prompt injection.

### Limits

The composer checks your files against these limits *before* uploading. If a pick breaks one, it is rejected and a toast tells you why:

| Limit | Value |
|---|---|
| Images per message | 5 |
| Max size per image | 20 MB |
| Non-image attachments per message | 10 |
| Max size per attachment | 50 MB |
| Total attachment bytes per message | 200 MB |
| Accepted types | Any type that matches the composer's accept filter |

## Choosing a browser profile

![When the agent drives the browser, the pane opens beside the thread](../../../../assets/screenshots/work-chat-browser-pane.png)

![The Add menu, where attachments and the session’s browser profile are picked](../../../../assets/screenshots/work-chat-composer-tools.png)

When an agent has the [Agent browser](/develop/features/browser) enabled, the composer shows a **browser-profile selector** (an ID-card icon). Use it to start the session with a saved [browser profile](/develop/features/browser-profiles) that is already logged in. The agent then browses as you, signed in to the sites you captured, instead of starting from a blank browser.

A profile is attached to a session when the session is created, so the order matters:

1. Pick the profile **before you send the first message**. Click the ID-card icon and choose a profile from the list (or **No profile** to browse anonymously). The selected profile shows **Active**.
2. Send your first message. The session is created with that profile attached.
3. Once the session is active, the picker **locks**: the icon is disabled, and its tooltip explains that a profile must be chosen before the session starts. To use a different profile, start a new session.

The selector only appears for agents that support a live browser. See [Browser profiles](/develop/features/browser-profiles) to learn how to create and manage the profiles it lists.

## Answering a question the agent asks

When the agent calls `ask_user_question`, a tabbed question widget appears in the thread. You can answer in the widget, or **just type your reply in the composer**: while the question is waiting, a plain text message counts as the answer. If your text exactly matches a choice label (ignoring case), that choice is selected. Anything else is recorded as a free-form "Other" answer. If the prompt has several questions, your whole reply is recorded against each one.

A few exceptions. A message with images or attachments is always treated as an ordinary message. The shortcut stops working when the question's 30-minute window closes (see [When nobody answers](/work/tools/inbox/#when-nobody-answers)). And once the question has an answer, from the widget or typed, later messages are ordinary messages again.

## Simple and Advanced view

A **Simple / Advanced** toggle sits in the composer footer. It changes how much of the agent's work you see, not what the agent is allowed to do.

| View | What it shows |
|---|---|
| **Simple** (default) | The conversation, front and center. Behind-the-scenes steps are collapsed away: file listing and search, skill bookkeeping, memory and process calls, shell commands, code execution and browser steps. The workspace pane is hidden too, so the reply stays in focus. You see *what* the agent got done rather than *how*. |
| **Advanced** | Everything. Every tool call shows its command and output, the workspace pane is visible, and a row of quick-launch buttons appears above the input: **Commands**, **Skills** and **Scheduled**. Each opens the slash menu filtered to that category. |

Simple view only trims the transcript; the agent behaves exactly the same. The quick-launch buttons are only in Advanced view, but you can always open the slash menu by typing `/` (see below), in either view.

## Slash commands from chat

![The command palette listing every slash command enabled for the agent](../../../../assets/screenshots/work-chat-commands.png)

The composer supports slash commands. Type `/` as the **first character** of a message and a menu opens with the built-in commands and any skills attached to the agent. Keep typing to filter it. Everything after the command name is passed to the command as its arguments.

See [Slash commands](/work/tools/commands/) for the full list (`/clear`, `/compress`, `/goal`, `/mission`, `/code`, `/deep-research`, and more) and the per-agent capability toggles that turn them on.

## Invoking skills from chat

Any `/<skill-name>` that isn't a built-in command is treated as a **skill** attached to the agent. Type `/` and the skill name (the slash menu lists the skills this agent actually has), then add your request after it:

```
/research vector databases
```

The agent loads that skill's instructions and then acts on your message. See [Skills](/work/library/skills/) to learn how to find, attach and improve the skills that show up here.

## Scheduling tasks from chat

Use **`/loop`** in the composer to run a prompt on a recurring interval. Leave out the interval and the agent paces itself:

```
/loop 15m triage new PRs assigned to me
```

The slash menu suggests ready-made examples, plus the `/loop list` and `/loop cancel <id>` commands for managing loops. Your loops then appear on the agent's [Scheduled work](/work/tools/scheduled-work/) page, where you can also manage them and inspect their runs.

## Related pages

- [Slash commands](/work/tools/commands/): every `/` command and its capability toggle.
- [Skills](/work/library/skills/): find, attach and improve the skills you invoke with `/<skill-name>`.
- [Scheduled work](/work/tools/scheduled-work/): where `/loop` schedules live.
- [Browser profiles](/develop/features/browser-profiles): saved logins the profile picker offers.
- [Inbox](/work/tools/inbox/): questions and approvals an agent sends back to you.
