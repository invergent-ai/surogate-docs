---
title: Projects in Surogate Desktop
sidebar:
  label: Projects
---

:::note
These projects are different from Studio projects, the workspace you share with your team (see [Members and roles](/work/settings/members/)). They exist only in Surogate Desktop; the agent's web app has no Projects page.
:::

A project in [Surogate Desktop](/work/desktop/overview/) is a coordinator chat plus the threads it hands work to. You tell the coordinator what you want, and it splits the work into threads. Each thread is a chat of its own with its own piece of the job. You follow them all from one place, answer the ones that need you, and mark them done.

## What you need

The agent needs **Multi session** turned on (it is by default). It's a switch under **Capabilities** on the agent's **Configure** page, and anyone who can edit the agent can change it (see [Capabilities](/work/workflow/configure-agent/#capabilities)). With it off, the agent keeps one conversation per user and has no projects. If you ask for one, it tells you so.

## Create a project

Open **Projects** in the sidebar, then press **New project**. The dialog asks for:

- **Name.** Up to 256 characters.
- **Goal.** What the project is for, up to 2000 characters. The coordinator and its threads see it.
- **Folder.** Press **Choose…** and pick a folder on this computer. The coordinator works in the folder itself, and each thread works in a copy of it. The field only appears when the agent lets chats work on folders on this computer; otherwise the project lives in the cloud.
After you pick the folder, Surogate shows its usual sheet, where you confirm it and choose **Work freely** or **Ask every time** (see [Approvals](/work/desktop/overview/#approvals)). The threads follow the same mode as the coordinator. Some folders are refused (see [Folders that are refused](/work/desktop/overview/#folders-that-are-refused)).

Press **Create project**, and its conversation opens.

The sidebar lists your projects under **Projects**. A dot on a project's mark means a thread is waiting on you. The **Projects** page shows them as cards, with a search box and **Sort by** **Activity**, **Created** or **Name**.

### Project settings

The gear in the project's header opens **Project settings**. It has the same **Name** and **Goal**, and:

- **Instructions.** How the project's threads should work: the tone, the format, what to leave out. Threads started after you change these follow the new version; threads already running keep the instructions they began with.
- **The conversation's model** and **The threads' model.** Choose **The agent's own**, **Basic** or **Pro**. The dialog notes that if you pick a model above your plan, it runs as your plan's model.

**Archive project…** is in the same dialog. It removes the project and its threads from your list, but keeps the files the project made and the agent's memory of it.

## The coordinator and its threads

The coordinator doesn't do the work itself. It plans, hands work out and keeps track. It doesn't make documents either: a Word, Excel, PowerPoint or PDF file is a thread's job.

Ask for what you want in the project's conversation. The coordinator starts a thread for each piece of the work and tells you which ones. Before starting work you didn't ask for, it checks with you in the conversation. If you'd like to approve every thread before it starts, tell the coordinator and it will remember.

In a project with a folder on your computer, a thread starts once Surogate Desktop has set up its copy of the folder. That happens right away while the app is running, or as soon as your computer is back. If the copy can't be set up, for example because the project's folder was moved or replaced, the coordinator tells you and the thread doesn't start.

Each thread is a full chat, with its own sandbox, working on one piece of the project. In a project with a folder, each thread works in its own copy of it, which keeps threads from tripping over each other's files. When a thread's turn ends, its changes are applied to the folder. If the same file changed in the folder in the meantime, the thread asks you what to do.

A thread's copy leaves out `.env` files, `node_modules/`, `.venv/`, build output and caches, and none of these come back from the thread. For work that needs them, use a chat on the folder.

A thread can't work with [files outside its folders](/work/desktop/overview/#files-outside-the-chats-folder). Ask the coordinator for that, or use a chat on the folder.

A thread saves the files it makes under `threads/<title>/`. They appear in the project's **Library**.

Threads can't start deep research, auto research or experiments yet. Ask for those outside a project.

## Follow the threads

The **Overview** button in the project's header opens a panel beside the conversation. Its **Threads** tab groups the project's threads:

| Group | What is in it |
|---|---|
| **Waiting on you** | Threads that need your reply or approval, or that failed. A row says why: **Question**, **Approval**, **Failed**, **Computer away** or **Files** |
| **Working** | Threads that are running now |
| **Idle** | Threads that finished their turn and wait for more |
| **Resolved** | Threads you marked done |

Each row shows the thread's title, its status, its progress (if it keeps a to-do list), how long ago it changed and the first files it touched. A dot on **Overview** means something is waiting on you.

The **Library** tab lists the files you add to the project and the files its threads produce.

### Reporting back

At the end of each turn, a thread reports to the coordinator, which reads the report and tells you where the work stands. In the conversation, the card for each started thread also shows its group and files.

### Answering a thread

When a thread has a question, it waits under **Waiting on you**. Click its row to read it beside the conversation, or **Open** to show it in the main window. Reply in the thread itself: a message to the coordinator doesn't answer the thread.

### Resolve and reopen

Press **Resolve** on a thread's row when its work is done. If the thread is still working, it's stopped first. It then moves to **Resolved**, and **Reopen** brings it back.

A new message to a resolved thread, from you or from the coordinator, reopens it. A thread with no activity for 7 days counts as resolved automatically.

## Threads and sub-agents

[Sub-agents](/work/tools/sub-agents/) are helpers an agent calls on inside its own chat, and you don't talk to them. A thread is different:

- It is a chat of its own that you can open and talk to.
- It is kept in the project after it finishes, and you can bring it back.
- It stays in view, in the groups above, until you resolve it.

## If the computer or the folder is away

A thread on a computer that is off or offline shows **Computer away** and carries on when the computer is back (see [When the computer is away](/work/desktop/overview/#when-the-computer-is-away)).

If a project's folder can no longer be reached on its computer, the Overview says why and offers **Use this computer for this project**. That moves the project to this computer and to a folder you choose here. Threads that already started keep their copies where they were made; new threads work in the new folder.
