---
title: Access
description: Check who may view or edit a site, page or placement, and why, and add editors.
---

**Access** is where administrators find out who can see or edit the portal's sites, pages and placements, and where they add editors. Who may *view* a page is set elsewhere: in the site's settings, on the page's **Settings** tab, and in each block. [Who sees a page](/portal/sites/permissions/) explains how.

## Check someone's access

1. Under **Check access**, choose **A person** and type their **Email**. To check someone who hasn't signed in, choose **Anonymous visitor** instead.
2. Choose **View** or **Edit**.
3. In **Site, page or placement**, pick what you want to check.
4. Press **Check**.

You get **Allowed** or **Not allowed**. When access is allowed, the console also shows the steps that led there. For example: the site lets everyone view it, and the page lets the group **Funcționari** view it.

![Check access for ana@example.ro on the page main/intranet: Allowed, with the steps down to the group Funcționari.](../../../../assets/screenshots/portal-access-check.png)

## Check access to data, endpoints and sections

Under **Check access to data, endpoints and sections**, choose what you want to check:

- **Records**: type the person's **Email** (leave it empty to check a visitor), then choose the **Model** and the **Verb** (**Read**, **Add**, **Change** or **Remove**). You can also give a **Record id**. With a record id, the answer is about that one record. Without one, it tells you whether the person can do that verb on at least some records.
- **Endpoint**: choose the endpoint. The answer tells you whether the person, or a visitor, can call it.
- **Console section**: choose the **Section** and the **Level**. The answer tells you whether the person's roles open that section.

Press **Check**. You get **Allowed** or **Not allowed**. When it's allowed, the steps show which role granted it and, for records, which rule applied:

![Check access to data: ana.pop@example.com may change a sheet of her county, by the role DSP/DMS user and the rule on the sheet's entity.](../../../../assets/screenshots/portal-access-check-record.png)

## Add editors

Editors can edit a site or a page. That means they can always see it too, whatever its files say about viewing.

1. Under **Editors added here**, press **Add editors**.
2. Choose **Person** and type their **Email**, or choose a **Group** or an **Organization**. An organization includes every organization below it.
3. In **Site or page**, choose what they can edit.
4. Press **Add**.

![The Add editors dialog: the group Funcționari, for the page main/servicii.](../../../../assets/screenshots/portal-access-add-editors.png)

To take the right away, press the bin next to the editors and confirm. Editors also lose the right automatically when the person, group or organization is deleted, or when the site or page is removed from the site's files.

Administrators can always see and edit everything, so you never need to add them here.
