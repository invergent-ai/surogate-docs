---
title: Working together
description: See who else is editing in the console, edit the same page, form, flow or data model at the same time, and save the shared draft as one version.
---

You and other administrators can build the same portal at the same time. The console shows who is editing what, keeps everyone's changes in one shared draft, and turns that draft into a single [version](/portal/console/versions/) when anyone presses **Save**. Nobody has to reload the page, and nobody loses a change because someone else saved first.

All of this happens in the console, for the portal's administrators. Visitors, and site editors who aren't administrators, never see it.

## See who is editing what

In a list such as **Forms**, **Data**, **Flows**, **Jobs**, **Endpoints** or **Pages**, a small square with a person's initials appears next to every item someone has open right now. Hover over it to see their name. Screen readers read the name out too.

![The Forms list: two forms each have a square with the initials of the person who has it open, MI and AP.](../../../../assets/screenshots/portal-collab-lists.png)

Inside an editor, the top of the page shows **Editing now:** followed by the names of everyone else who has the same item open. In the data model, flow and page editors, and in the form builder, the field, step or block each person is working on is outlined in their colour, with their name on the outline. Each person has the same colour for everyone, so you quickly learn who is who.

![The data model editor: Editing now Ana Pop and Mihai Ionescu at the top, and the field Ana is working on outlined with her name.](../../../../assets/screenshots/portal-collab-editor.png)

In the form builder, the field someone else has selected is outlined the same way.

![The form builder: the message field is outlined with the name of Mihai Ionescu, who chose it.](../../../../assets/screenshots/portal-collab-form-builder.png)

Good to know:

- What people do shows up within a couple of seconds. Someone who closes the tab disappears at once. Someone whose connection drops disappears after 30 seconds at most.
- Only administrators who can edit the portal see this, and only they are shown.
- Others see only your name and what you're working on, nothing else about your tab. Opening and leaving an editor isn't written to the [audit log](/portal/console/audit/). Saves are, as always.
- An administrator who is seeing the portal as someone else takes no part in this, and can't edit the configuration while doing so.
- Lists and editors of every kind of item show who is there. [Which editors share a draft](#which-editors-share-a-draft) lists the items you can edit together.

## Edit the same item together

Everyone who opens the same item edits one shared draft, which the portal keeps. Each change reaches the others within a couple of seconds, without a reload. That covers adding, moving or deleting a field, a block or a step, changing a setting, and typing text.

When two people change the same thing at once:

- **Different parts.** Both changes stay. If one person adds a field while another drags a different field to a new place, both see the new field and the moved one, in the same order. A list of actions has no names to match on, so it is merged item by item: actions each person added stay, and an edit to one action and the deletion of another both stay. If both people touched the same action, or one person only reordered actions, the later list wins and the note names the whole list.
- **The same long text.** Two people can type in the same text, such as the text of a page, at the same time. Their changes are merged word by word, so both people's writing is kept. If both rewrite the very same word, the later change wins.
- **The same short setting,** such as a label or a tick box. The last change wins and everyone sees it. The person who wrote that setting before gets a note, in whichever of their tabs is open: **Mihai Ionescu changed "name › en" while you were editing it.** Press **Put my value back** to restore your value for everyone. **Dismiss** hides the note for you alone.
- **A deletion against an edit.** If one person deletes a field while another edits it, the deletion wins. The person who edited it sees **"…" was deleted by Ana Pop** and can press **Restore**. If the whole item is removed from the site while you have it open, the console tells you, keeps what you typed, and holds **Save** back until you press **Restore it**.

![The data model editor with a note that Mihai Ionescu changed the English name, offering Put my value back and Dismiss, above the Save button that includes his changes.](../../../../assets/screenshots/portal-collab-notice.png)

When you open an item that someone changed but didn't save, a line above the editor tells you: **There are unsaved changes from Mihai Ionescu (2 days ago).** Their changes are already in the editor, and the **Save** button names whose changes it includes.

![The data model editor with a line saying there are unsaved changes from Mihai Ionescu, and a Save button reading Save (includes changes from Mihai Ionescu).](../../../../assets/screenshots/portal-collab-draft.png)

### If you lose the connection

The editor keeps working. A line says **Disconnected. Your changes are kept here.** When the connection comes back, your changes are merged into the shared draft in the usual way, and the others see them.

If you're offline for more than 10 minutes, your changes are no longer merged automatically. The editor offers **Download my unsynced changes** so you keep a copy. Then open the item again to carry on from the shared draft.

### Limits

- Up to 20 people can edit the same item at once. The 21st person gets the item read-only, with a message, and can open it again when someone leaves.
- A shared draft that nobody has changed for 7 days is thrown away. So is the draft of an item that is removed or recreated. The portal keeps at most 500 drafts.
- Connector credentials are never part of a shared draft and are never shown to other editors. You set them the usual way. Connectors show who is editing them, but have no shared draft.

### If you lose the right to edit

If an administrator takes away your permission to edit the portal while you have an item open, the editor turns read-only and says **You can no longer edit the portal**. Your tab drops out: the others no longer see you, and nothing more from you is sent. Whatever you changed before stays in the shared draft under your name, and is saved along with everyone else's changes.

![The data model editor of an administrator whose permission was removed: a message says they can no longer edit the portal, and Save and Remove are greyed out.](../../../../assets/screenshots/portal-collab-rights-lost.png)

## Save together

Anyone editing the item can press **Save**. The button tells you what it includes, for example **Save (includes changes from Mihai Ionescu)**.

- Before saving, the editor sends the last thing you typed, so the version includes it. **Save** makes one version with everyone's changes in it. The other editors see **Ana Pop saved.** and carry on from the new version, right where they were, with nothing to reload.
- [Versions](/portal/console/versions/) shows who saved the version and who else contributed, for example **Admin, with changes by Mihai Ionescu**. The [audit log](/portal/console/audit/) has a line for each person who contributed, as well as one for the person who saved.

![The Versions page: the newest version, Model cereri saved, made by Admin with changes by Mihai Ionescu.](../../../../assets/screenshots/portal-collab-version.png)

- The usual checks apply to the shared draft. A save that would break the site is refused, and the console shows the problems, as always.
- If two people press **Save** at the same moment, only one version is made. The other person is told that nothing changed.
- A [proposed change](/portal/console/proposals/) from the portal's AI isn't part of the shared draft. It stays a proposal until an administrator approves it.

### When the site changes from somewhere else

Changes can reach the site without going through this editor: a save from another editor, an **Undo** or **Go back** in [Versions](/portal/console/versions/), an approved proposal, or a change from the command line or from Git. When that happens, the shared draft moves on to the new version for everyone editing:

- Everything you didn't change takes the new value.
- Where both the draft and the new version changed the same thing, the draft keeps its value and a note says **"…" also changed in version …**. Press **Use the value from the version** to take the version's value instead.
- Nothing is lost without you being shown.

If a save is refused because the site moved on while you were editing, the console takes in the newest version and saves again on its own, unless the newest version changed the same things you did.

## Which editors share a draft

| Editor | Who is editing | Shared draft |
| --- | --- | --- |
| Pages (with their style sheet) | yes | yes |
| Forms | yes | yes |
| Data models | yes | yes |
| Flows, contracts, named values | yes | yes |
| Jobs, endpoints | yes | yes |
| Collections, segments, guides, experiments, apps | yes | yes |
| Connectors | yes | no, because of their credentials |

A connector's editor still shows who else has it open, so you can agree who makes the change. If someone saved the same connector while you had it open, the console tells you when you save and offers to load the newest version.
