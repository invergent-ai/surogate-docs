---
title: The org chart
sidebar:
  label: Org chart
---

The org chart holds your institution's units, positions and the people who hold them. It matters for access, because a grant can go to a position or a unit. This page is for administrators who manage it.

## Unit types and units

**Administration** › **Org chart** shows the units as a tree, with their positions. The **Unit types** panel on the right lists the kinds of unit (for example Directorate, Department and Office), each with **Rename** and **Delete**. To add one, type it in **New unit type** and press **Add**.

![The Org chart page with the unit types and no units yet](../../../../assets/screenshots/dms-org-unit-types.png)

To add a unit, press **New unit at the top level**, give the **Unit name**, an optional **Unit code (optional)** and the **Unit type**, and press **Create**.

![The New unit at the top level dialog for the Urban Planning Department](../../../../assets/screenshots/dms-org-new-unit.png)

Each unit has a menu (**Actions for the unit**) where you can **Edit the unit**, **Move the unit…**, add a **New subunit** or a **New position**, and **Delete the unit**. A unit that a physical handover names as its receiver cannot be deleted. You can also drag a unit onto another to move it, or onto the top of the tree to make it a top-level unit.

## Positions and holders

A position has a title and at most one holder. Its menu (**Actions for the position**) has **Rename the position**, **Move to another unit**, **Holder…**, **Vacate the position** and **Delete the position**. **Holder…** opens a list of active people for you to choose from.

![Choosing the holder of the position Secretary General](../../../../assets/screenshots/dms-org-holder.png)

### The head of a unit

The menu of a position also has **Make head of unit** and, on the head, **No longer head of unit**. A unit has at most one **head post**, shown as a mark on the position: marking another post of the unit takes the mark off the first. You need the right to manage the org chart for the whole institution.

The head also confirms the paper that is handed over to the unit ([Physical handovers](/dms/work/physical-handovers/#choose-the-receiver)). When the unit has no head, everyone who holds a post in it can.

The person who holds the head post is the head of the unit in the chart that Keel reads ([The Keel integration](/dms/admin/keel-integration/#the-organisation-chart)): Keel's queues follow the unit, and the head is the manager of the people of the unit and the one the people of the units below report to. A head post that nobody holds, or whose holder has never signed in to the DMS or is deactivated, gives the unit no head. **Moving a head post to another unit takes the mark off**: it is the head of the unit it leaves, not of the one it goes to. The audit log records making and taking off a head post.

A position nobody holds reads "Vacant". Deleting a unit, a position or a unit type cannot be undone.

![The whole org chart: units with positions and holders, and Vacant positions](../../../../assets/screenshots/dms-org-chart.png)

## Import from Excel

If your structure already lives in a spreadsheet, **Import from Excel** creates the units, positions and holders from it. The page has three steps: **Download the template**, choose the completed file, then **Check** and **Apply**. The check writes nothing. It labels each row **Create**, **Exists**, **Move holder** or **Error**, with a message, so you can press **Apply** once it looks right.

![The Org chart import page after Check: two rows to create](../../../../assets/screenshots/dms-org-import.png)

## Who gains or loses access

Access follows the position. A person who takes over a position gets the grants given to that position and to its unit, and loses them when they leave it. Moving a unit changes what the grants "with its subunits" reach.
