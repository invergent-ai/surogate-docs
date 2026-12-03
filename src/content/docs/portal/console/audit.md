---
title: Audit log
description: See what was done through the portal, by whom and how it went, download it, and check that nobody changed it.
---

The **Audit log** shows you everything that changed something in the portal: who did it, what they did it to, and whether it worked. Sign-ins and sign-outs are there too, and so are refused attempts, such as a sign-in with the wrong password or a change someone wasn't allowed to make. You need to be an administrator to see it.

![The Audit log: the latest events, each with who did it and to what, and the note that the log is intact.](../../../../assets/screenshots/portal-audit.png)

## Find an event

You can narrow the list with these filters:

- **Action**: what was done, such as **Changed roles** or **Work on behalf of an entity**.
- **Outcome**: **Done**, **Refused** or **Failed**.
- **From** and **To**: the days to look at, both included, in your own time zone.

Each event shows when it happened and the address it came from. For older events, press **Load more** at the bottom.

To see what one person did, and what was done to them, open their page under **Users** and press **See their audit events**. Press **Show everyone** to return to the whole log.

When someone works on behalf of an entity, the log records the entity, the person, their institution and the reason (see [Access to records by condition](/portal/sites/row-access/#working-on-behalf-of-an-entity)). Changes to roles and to people's own fields record both the old and the new value.

**Download CSV** saves the events your filters show, ready for a spreadsheet or an auditor. The institution and the reason get their own columns. If a download is very large, it ends with a note that it was cut short; narrow the filters to get the rest.

## Check that the log was not changed

Press **Verify the log**. The portal checks every event against the one before it and tells you one of two things:

- **The log is intact: N events checked.** Nothing was changed or removed.
- **The log was changed at event N.** Someone with access to the database altered or removed events from that point on. Tell whoever runs the portal.

The log never holds passwords, tokens or anything people typed into forms. For a refused sign-in, it keeps the login that was tried only when that login is a user's email or username. Anything else might be a password typed into the wrong field, so it isn't kept.

If a data model [keeps its history](/portal/sites/data-models/#history-and-archiving), each new version of a record is an event too. The event names the model, the record, the version number and what was done, but never the values. Any attempt to change or remove a version is refused and shows as **Refused**.

Events are kept for two years, unless whoever runs the portal sets a different period. When a person is erased, their name, email and address are removed from the events about them, but the events themselves stay.
