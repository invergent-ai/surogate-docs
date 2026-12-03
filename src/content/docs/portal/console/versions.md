---
title: Versions
description: Every saved change to a portal's sites is a version you can open, compare, undo or go back to.
---

Every time someone saves a change to the portal's sites, the portal keeps it as a version: what changed, who saved it and when. **Versions** lists them, newest first. Open one to see what it changed, undo it, or take the sites back to it. Saves from [Pages](/portal/console/pages/) and from the design studio are versions too.

**Versions** is for administrators, and only appears in the menu when the portal keeps the site files itself.

![The Versions page: three saved changes, the newest marked Live, each with who saved it and an Undo button.](../../../../assets/screenshots/portal-versions.png)

## What the list shows

- Each version's description, who saved it and when. If several administrators worked on the same item together before one of them saved, the line reads, for example, **Ana Pop, with changes by Mihai Ionescu**. See [Working together](/portal/console/collaboration/).
- **Live** marks the version visitors see now. Usually that's the newest. If the newest couldn't go live, the page says **The newest version is not live yet**. Press **See what is not live** to compare it with the live version, or **Make it live** to try again.
- **Moved into the portal** is the version the portal started from, when the sites were moved in. You can't undo it.
- **Undid an earlier change** is an undo.
- **Went back to the version of …** means the sites went back to an earlier version, named by that version's date.
- **Changed outside the console** is a change your implementation team made directly.
- **Show older versions** loads the ones further back.

## See what a version changed

Press a version's description to open it. You see each file the version changed, line by line: the lines it removed and the lines it added, with a few unchanged lines around them for context. A new file shows as all added, and a removed one as all removed. A file too large to show is only named.

Under the buttons, the page tells you what the version is compared with, usually the version before it. The first version has nothing before it, so every file in it shows as new.

## Compare with the live version

When a version isn't live, its page offers **Compare with the live version**. This shows every difference between the two, no matter which versions in between made them. **Show what this version changed** takes you back to the version's own changes.

## Undo a change

1. Press **Undo** beside the version.
2. The portal tells you what undoing it will do. If later changes touched the same files, it names them, because undoing also puts those files back to how they were before this change. Undoing the very first version leaves the sites with no pages, and the portal warns you about that.
3. Press **Undo** to confirm.

Undoing never deletes history. The files that version changed go back to how they were before it, as a new version, and you can undo that one in turn.

If someone saved a change while you were deciding, the portal asks you to look at the newest versions first and then try again. If undoing would break the site, nothing changes and the page lists what is wrong.

## Go back to a version

Undo reverses what one version changed. Going back restores everything: every site file returns to how it was in that version.

1. Open the version.
2. Press **Go back to this version**. The newest version doesn't have this button, since the sites are already there. If no site file would change, the portal tells you so instead.
3. The portal names the files that will change. Press **Go back to this version** again to confirm.

Like an undo, going back adds a new version on top, so you can undo it too. The same checks as any save apply: if the old files would break the site today, nothing changes and the page lists what is wrong. If someone saved a change in the meantime, the portal asks you to look again first.

## Send a version to another environment

When the portal names other portals in its [environments](/portal/sites/environments/), such as Production, each version's page offers **Send to Production**.

1. Open the version.
2. Press **Send to Production**. The portal asks Production what would change there, and tells you how many files would be added or changed, and how many removed.
3. Press **Send**.

The version arrives on Production as a [proposed change](/portal/console/proposals/), named after this portal and the version. Nothing changes there until Production's administrators approve it. **Open it there** takes you to the proposal on Production. If Production is named by an address inside the cluster, find the proposal under **Proposed changes** on Production instead.

Sending a version again while its proposal is still open doesn't create a second one. Once that proposal is rejected or withdrawn, you can send the version again. If Production refuses, the page tells you why: the key isn't set, is no longer known there or isn't allowed to propose changes, Production has too many proposals open, or nothing differs.

One send can change at most 200 files and 500 KB on the other side. When two portals differ a lot, such as the first time, bring them closer by hand first, then send the versions that follow.

Saving, undoing, going back, sending and moving into the portal all appear in the [audit log](/portal/console/audit/).
