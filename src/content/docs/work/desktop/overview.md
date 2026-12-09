---
title: Surogate Desktop
sidebar:
  label: Surogate Desktop
---

Surogate Desktop is an app for your computer that lets your agent work on a folder you choose, use your own browser and show you the web apps it starts. The agent still thinks in the cloud; the app is its hands on your machine, and you watch it work and step in whenever you like.

<!-- summary -->
- You chat with the agent as usual. Point a chat at a folder and it works on your real files, with nothing to upload or sync.
- Every command runs in a sandbox on your computer. The agent sees only the folders you give it.
- Each chat either **works freely** or **asks every time**. Network access, the browser and files outside the chat's folder ask in both modes.
- A **project** splits a larger goal into threads, each working in its own copy of your folder.
- Available for Linux (Ubuntu 24.04 LTS or later). macOS and Windows builds aren't published yet.

<!-- cards -->
- [Get started](/work/desktop/get-started/): your first chat on a folder and your first project, in about ten minutes.
- [Projects](/work/desktop/projects/): the coordinator, its threads and the Overview panel.

## What you can do with it

<!-- cards -->
- **Work on your real files.** Point a chat at a folder, and the agent reads, writes and organizes what's in it: documents, spreadsheets, code or data. The work happens where your files already are. Ask for something on your Desktop, in Downloads or in another folder, and the agent asks your permission first. See [Working on a folder](#working-on-a-folder) and [Files outside the chat's folder](#files-outside-the-chats-folder).
- **Run commands, safely.** Builds, scripts, data processing and file conversions all run in a sandbox on your computer, walled off from the rest of it. When the agent starts a web app in its sandbox, it can open it in the browser for you to look at, once you allow it.
- **Browse with your own browser.** The agent drives the Chrome, Edge, Brave or Vivaldi already installed on your computer, in a profile of its own. Downloads land in the chat's folder. You can take the browser over at any moment and hand it back when you're done. See [Your browser](#your-browser).
- **Run several jobs at once.** A project is a coordinator chat that hands work to threads, each a chat of its own, in its own copy of your folders. When a thread's turn ends, its changes land in your folder; if someone changed the same file meanwhile, the thread asks you what to do. Press **Stop**, and the turn's changes are undone. See [Projects](/work/desktop/projects/).

To copy, move, put back or delete files outside the chat's folder, the agent opens a window where you confirm each step. Threads never trip over each other, because each has its own copy.

## Safe by design

- **Nothing runs directly on your computer.** Every command runs in a lightweight virtual machine that Surogate Desktop starts for you. A chat's folder is connected to it only while that chat is working, and files you protect stay read-only inside it.
- **The agent sees only what you give it.** The file tools see the chat's folder, plus any other folder you let the agent read. Commands see only the chat's folder.
- **Changes outside the chat's folder always ask.** Every copy, move, change or deletion there asks you first, even in a chat that works freely, and any original it replaces goes to the Recycle Bin (see [Files outside the chat's folder](#files-outside-the-chats-folder)).
- **You decide what reaches the network.** Commands can reach the package registries they need. Your computer's own services stay out of reach of both the commands and the browser. For any other site, including your local network, the agent asks you first. A chat can also be set to work freely (see [Approvals](#approvals)).
- **You stay in control of the browser.** In a chat that asks every time, you approve each download and each file the agent gives a page. When you take the browser over, the agent pauses until you hand it back.
- **Signed updates.** Every release is signed, and your computer only installs releases signed with Surogate's key.

## Requirements

Surogate Desktop is currently available for Linux. The macOS and Windows builds aren't published yet.

| Computer | Status | You need |
|---|---|---|
| **Linux** | Available | Ubuntu 24.04 LTS or a later LTS release, on a 64-bit Intel or AMD computer. Hardware virtualization (Intel VT-x or AMD-V), turned on in the firmware settings. Without it, Surogate Desktop still works, but it runs the agent's commands several times slower. |
| **Mac** | Not published yet | A Mac with Apple silicon, on macOS 14 Sonoma or later. |
| **Windows** | Not published yet | Windows 11 on a 64-bit PC. Hardware virtualization, turned on in the firmware settings, and Windows's Virtual Machine Platform (the installer turns it on for you). An administrator account to install the app. |

On every computer you also need:

- for browsing, Google Chrome, Microsoft Edge, Brave or Vivaldi. The Snap build of Chromium is not supported.
- a Surogate account.

## Install

### On Linux

Run:

```bash
curl -fsSL https://surogate.ai/desktop/install.sh | bash
```

The script asks for `sudo` once. Then open Surogate from your applications, [sign in](#sign-in), and start a chat on a folder (see [Working on a folder](#working-on-a-folder)).

### On a Mac

:::note
The macOS and Windows builds aren't published yet. The two sections below describe how they will install.
:::

Open the disk image, `Surogate.dmg`, and drag **Surogate** to **Applications**. Then open Surogate from Applications and [sign in](#sign-in).

### On Windows

An administrator runs the installer, which installs Surogate for every user of the PC. If Virtual Machine Platform was off, the installer turns it on and asks you to restart Windows. Then open Surogate from the Start menu and [sign in](#sign-in).

### Updates

Surogate Desktop keeps itself up to date. It checks for updates when it starts and every 6 hours. When one is ready, the sidebar shows **Update available**, and **Restart to update** installs it.

| Computer | How the update installs |
|---|---|
| **Linux** | An administrator on the computer has to approve the install. If you aren't one, the sidebar says "An administrator needs to install this update." |
| **Mac** | **Restart to update** quits the app, puts the new version in its place and opens it. If your account can't change the folder Surogate is in (a standard account can't change Applications, for example), the sidebar says "An administrator needs to install this update". **Download** then opens the disk image for an administrator to install. |
| **Windows** | **Restart to update** asks Windows for an administrator's approval, then installs the update and starts the app again. |

If threads are still working when you restart to update, the app first asks whether to wait for them.

### Install options on Linux

Options go after `bash -s --`:

- `--version <x.y.z>` installs that release. Use it to go back to an earlier one:

  ```bash
  curl -fsSL https://surogate.ai/desktop/install.sh | bash -s -- --version <x.y.z>
  ```

- `--uninstall` removes Surogate Desktop. It asks before deleting your sign-in and the agent's browser profiles. Your folders are never touched.

  ```bash
  curl -fsSL https://surogate.ai/desktop/install.sh | bash -s -- --uninstall
  ```

### On a company network

On Linux, if your network inspects TLS traffic or your servers use their own certificate authority, pass your company's CA certificate (a PEM file) to the installer with `--ca-cert`. Pass it to `curl` as well:

```bash
curl --cacert company-ca.pem -fsSL https://surogate.ai/desktop/install.sh | bash -s -- --ca-cert company-ca.pem
```

After that, Surogate Desktop, your Chrome, Edge and Brave, and the commands the agent runs all trust it.

### Remove Surogate Desktop

| Computer | How to remove it |
|---|---|
| **Linux** | Run the installer with `--uninstall` (see [Install options on Linux](#install-options-on-linux)). |
| **Mac** | Open the menu under your name at the bottom of the sidebar and choose **Remove Surogate from This Mac…**. It asks before deleting your own data, then quits and moves the app to the Trash. If your account can't change the folder Surogate is in, it only removes your own data, and an administrator has to remove the app. |
| **Windows** | Open the same menu and choose **Remove Surogate from This Computer…**. Once an administrator approves, it removes the app for every user of the PC. It asks before deleting your own data. |

Removing the app never touches the folders your chats worked on, or another user's data.

## Sign in

The first time you open the app, it asks for your agent's address (for example `https://agent.example.com`). Paste it and press **Connect**, then **Continue in your browser** and sign in there.

The computer joins that one agent, so the app works with one agent at a time. Signing in adds the computer to the agent's list under [Settings > Devices](#devices).

## The app's window

The sidebar has:

- **New**, which starts a new chat.
- **Projects**, which opens your projects as cards (see [Projects](/work/desktop/projects/)).
- **Inbox**, **Missions** and **Skills**, the agent's own pages, as in its web app.
- **Search**, which filters the lists below to projects and chats whose names contain what you type.
- The **Projects** list. A dot on a project's mark means a thread is waiting on you.
- **Recents**, your chats that are not part of a project, newest first. Older ones load as you scroll down. A laptop mark means the chat works on a folder on a computer; point at the chat to see which one.
- Your name, at the bottom. It opens a menu with **Settings**, **Account settings**, **Devices**, **Usage**, **Get help**, **Plans and billing**, **Log out** and **Remove this agent…**. On a Mac and on Windows, the menu also has the item that removes the app (see [Remove Surogate Desktop](#remove-surogate-desktop)).

The centre shows the chat or the page you open. In a project, the **Overview** button in the header opens a panel with the project's threads and files. A chat outside a project has no Overview panel.

## Working on a folder

Start a new chat in the app. The line under the composer tells you where the chat will work:

| The agent | The line under the composer |
|---|---|
| Lets chats work on folders on a computer, with **Multi session** on (see [Capabilities](/work/workflow/configure-agent/#capabilities)) | Says the chat works in a folder on this computer. Use **Choose another folder** and **Use the last folder** to switch between picking a new folder and reusing the last one. |
| Has **Multi session** off | No line is shown, and the chat works in the cloud. |
| Can't use folders on this computer | Says why, and the chat works in the cloud. |

When you send the first message, Surogate shows a sheet titled **Work in** the folder:

<!-- steps -->

### Check the folder

Press **Change…** to pick another.

### Choose how it works

Pick **Work freely** or **Ask every time** (see [Approvals](#approvals)).

### Confirm it

Press **Use this folder**.

<!-- /steps -->

The agent works in this folder, and its commands run in the sandbox (see [Safe by design](#safe-by-design)).

:::note
The sheet also tells you that the files the agent reads, and whatever its commands print, are sent to the agent in the cloud and can stay in the conversation.
:::

### Folders that are refused

Surogate refuses a folder, and tells you why, when it:

- is your home folder, or holds it (including `/`).
- is, holds or lies inside a credentials folder in your home: `.ssh`, `.aws`, `.gnupg`, `.kube`, `.docker`, `.azure` or `.config/gh`.
- is, holds or lies inside the app's own data or cache, or where the agent's browser runs.
- is inside one of the computer's system folders, or one where the sandbox keeps its own tools (such as `/usr` or `/etc`).
- has `*`, `?`, `[` or `]` in its path.

A path that doesn't exist, or isn't a folder, is refused too.

### Files outside the chat's folder

Ask for something that isn't in the chat's folder, for example "look on the Desktop for this month's invoices", and the agent can still reach it. Each step outside the chat's folder opens a window from Surogate Desktop and waits for your answer.

These windows appear in both modes, and none of them has an option to stop asking.

| The agent wants to | What the window offers |
|---|---|
| **Read a folder** | **Allow** the agent to read the folder you named, such as Desktop, Downloads or a path. Choose how long: **For the rest of this chat**, or **Just this request**, which ends when the agent finishes the task. The agent can then list and read files there, but it changes nothing without asking again. A folder you've already allowed, or one inside it, doesn't ask a second time. The folders refused as a chat's folder are refused here too (see [Folders that are refused](#folders-that-are-refused)). |
| **Copy files** | A list of the files, each with a box ticked, and where they go. Untick a file to leave it out, and the agent tells you it wasn't copied. If a name is already taken in the destination folder, a number is added, such as `report (1).xlsx`, so nothing is overwritten. |
| **Move files** | The same list. Each file is copied to the new folder, then the original goes to the Recycle Bin (the Trash on a Mac). An original inside the chat's own folder is removed instead. |
| **Change a file** | The agent copies the file into the chat's folder, changes the copy, then asks to put it back. **Put back** sends the original to the Recycle Bin and puts the edited copy in its place. **Keep only the copy** leaves the original as it was and the edited copy in the chat's folder. If the file is open in another program, such as Excel, the agent asks you to save and close it first. |
| **Delete files** | **Move to the Recycle Bin**, or **Keep it** (**Keep them** for several). Nothing outside the chat's folder is deleted for good, so you can restore it from the Recycle Bin if you need it. |
| **Make a new file there** | The agent creates it in the chat's folder, then moves it using the same window. |

Only the file tools reach these folders. The agent's commands, and the sandbox they run in, see only the chat's folder.

What the agent reads goes to it in the cloud, as with the chat's folder. To end a read before the chat does, use **Remove access** in Settings (see [Around the app](#around-the-app)).

A project's threads can't work outside their folders; ask the coordinator instead, or use a chat on the folder. If an older Surogate Desktop replies "The Surogate app on this computer cannot work outside the chat's folder yet", update it (see [Updates](#updates)).

## Approvals

Each chat has a mode, shown in the chat's bar as **Works freely** or **Asks every time**.

<!-- cards -->
- **Work freely.** Runs commands and changes files without asking first. The sheet starts on this one.
- **Ask every time.** Asks you before each command, each file change and each input to a running command. Reading never asks: looking at files, listing folders, searching and checking on a running command all go straight through.

Three things ask in both modes:

| What | When it asks |
|---|---|
| **Network access** | Any site beyond the package registries, including your local network, asks first (see [Safe by design](#safe-by-design)). **Allow** covers the connections waiting now; later ones ask again. **Allow all its ports for this chat** lets that site through on every port for the rest of the chat. In the browser's prompt, **Allow for this chat** does the same for the browser. |
| **The browser** | The first time a chat uses your browser, and each time it wants to open a port of the chat's own web app in it. |
| **Files outside the chat's folder** | Reading another folder, and each copy, move, put back or deletion there (see [Files outside the chat's folder](#files-outside-the-chats-folder)). **Allow and stop asking** does not cover them. |

In **Ask every time**, every action the agent takes on a page asks too: opening an address, running a script, clicking, typing, dragging, uploading a file and downloading. Reading the page doesn't.

**Switch the mode from the bar.** Switching to **Asks every time** takes effect at once. Switching to **Works freely** opens a confirmation from Surogate Desktop itself, because only the app can make a chat less safe.

Each action's prompt also has **Allow and stop asking**, which allows that action and switches the chat to working freely.

## Your browser

The agent's browser profile is separate from yours. Firefox isn't supported.

Choose the browser in Surogate's **Settings**, under **Browser** (**Agent's browser**). A change takes effect the next time the agent's browser starts.

## When the computer is away

If the computer is off, asleep or offline, a chat that needs it shows **Waiting for** and the computer's name. The work pauses and carries on when the computer is back. Anything that already ran isn't run again.

Past **20 waiting chats**, a new local operation fails at once with "Too many sessions are waiting for" the computer.

Quitting the app also makes the computer unavailable. To keep it available, leave **Keep running when the window is closed** on in Settings (it keeps Surogate in the tray), and turn on **Start at login**.

## Devices

In the agent's web app, open **Settings** and the **Devices** tab. The tab only appears for an agent that lets chats work on folders on a computer.

<!-- cards -->
- **Computers.** Lists each computer that can work on folders through this agent, with when it was added, reauthorized and last seen. **Revoke** cuts it off at once and cancels whatever it was doing. Its chats show **Local access revoked** until you restore access from Surogate on that computer.
- **Surogate Desktop sign-ins.** Lists each sign-in with **End**, which signs that Surogate Desktop out. You only see this list if you signed in to the web app less than 10 minutes ago; otherwise it asks you to sign in again.

When a computer is added or reauthorized, a banner in the web app says "`<computer>` can now work on folders of your computer through `<agent>`" for 7 days. **Review** opens the Devices tab. Dismissing the banner hides it in that browser only.

## Around the app

- **Tray.** Surogate's icon sits in the tray on Linux, in the menu bar on a Mac and in the notification area on Windows. Its menu has **Show Surogate**, **Quick entry**, the computer's name, **Settings…** and **Quit Surogate**.
- **Quick entry.** A small window for starting a new chat from anywhere. If another app already uses the shortcut, Settings tells you, and you can open quick entry from Surogate's icon instead.
- **Notifications.** When Surogate's window is hidden or behind another app, it notifies you about new items in your inbox, chats that finish, and questions waiting for you ("Surogate is asking you something"). Clicking a notification opens that chat. If many arrive at once, they're combined into one notice that opens the inbox.
- **Settings.** Appearance, **Start at login**, **Keep running when the window is closed**, **Developer mode**, your account, **This computer** (name, connection, sandbox), **Browser** and **Folders and permissions**.
- **Uninstall.** See [Remove Surogate Desktop](#remove-surogate-desktop).

| Quick entry shortcut | Computer |
|---|---|
| Ctrl+Alt+Space | Linux, in an X11 session. In a Wayland session there is no shortcut: open it from the tray. |
| Option+Space | Mac |
| Ctrl+Alt+Space | Windows |

**Folders and permissions** lists each folder chats work on and each chat on it, with:

- its mode
- the sites it may reach
- its use of the browser, and the ports of its own servers the browser may open
- the folders outside its own it may read ("Reads Desktop", with ", for this task" when it lasts one request)
- its background processes

**Take back** withdraws an allowance, **Remove access** ends a read and **Stop** ends a process.

## Good to know

<!-- faq -->

### Why doesn't a free-working chat ask about files?

In a chat set to **Work freely**, downloads from a page are saved and the agent's uploads go through without a prompt. Set the chat to **Ask every time** to approve each one.

### What does a project thread leave out?

A thread's copy of a folder leaves out `.env` files, dependency folders such as `node_modules/` and `.venv/`, build output, caches and editors' temporary files, and none of these come back from the thread either. For work that needs them, such as running the project's own install or tests that read its `.env`, use a chat on the folder.

### Does Java trust my company's CA?

No. Programs in the sandbox use the system's certificates, which include your CA, but Java keeps its own store. If the agent's Java programs need the CA, add it to Java's store yourself.

### Does the app use a proxy my computer must name?

A proxy your computer must name is not used for the connection to Surogate. The app's window does go through it, but the link to Surogate doesn't. If that proxy is your only way to the internet, the computer can't be linked.

### Can another site open a preview I allowed?

Yes. A link or redirect on another site can open your allowed preview in a tab, as any site can open any address. Nothing else from that site reaches your preview.

### What if an update asks me to reinstall?

Once in a while, an update or the installer stops with a message ending "remove Surogate Desktop with --uninstall, and install it again". It means the files that verify updates on your computer are no longer the way an install left them. Do what it says:

```bash
curl -fsSL https://surogate.ai/desktop/install.sh | bash -s -- --uninstall
curl -fsSL https://surogate.ai/desktop/install.sh | bash
```

Your folders stay as they are.

<!-- /faq -->
