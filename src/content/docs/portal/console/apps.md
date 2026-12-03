---
title: Apps
---

An app adds something to the portal's pages: a news list, a form, a clock. On **Apps**, an administrator adds the apps the portal knows about, decides whether each one may run, and chooses what it may learn about the people using the portal. Once an app is approved, its widgets can be [placed on pages](/portal/sites/apps/).

![The Apps page: one app approved and one waiting, with their widgets, where they come from and what each asks to know.](../../../../assets/screenshots/portal-apps.png)

## What you see

Each app shows:

- its name, its version, the address it comes from, and its status;
- **Widgets**: the parts of a page it offers. A widget **rendered by the app's server** is built by the app and sent to the portal. A widget that **runs in the browser** is a program the visitor's browser loads from the app;
- where its in-browser widgets load their programs from;
- **What it runs on the portal's server**: its [hooks](/portal/sites/apps/#hooks), such as a check on each person created or changed in the console or through the API, and what the hook sees of them;
- **What it may know**: what the portal tells the app about the person looking at the page.

| It asks for | The portal tells the app |
|---|---|
| Nothing about the person | nothing |
| Who the person is | their id and name |
| Their email | their email address |
| Their profile fields | the profile fields your portal has |
| Their roles | their roles in the portal, such as administrator |

## Add an app

1. Press **Add an app**.
2. Give it an **Id**: lower-case letters, digits and hyphens, starting with a letter. You can't change it later, and `portal` is reserved for the portal itself.
3. Give it a **Name** and a **Manifest address**. That's where the app serves its manifest: an `http:` or `https:` address with no user name or password. The id in the manifest must match the app's id.
4. Under **A person's data**, say what the app does with it: **It keeps no personal data**, or **It exports and erases at an address**. For the second, give the address and how long to wait for it (1,000 to 60,000 milliseconds, or 10,000 if you leave it empty). The portal only calls an address on a private network when the install allows it, or when the address is on the same server this app was approved from. Whenever an administrator [exports or erases a person](/portal/console/users/), the portal asks every app to do the same.
5. If the app has its own backend that it calls as the signed-in person, tick **It has a backend of its own**. Then fill in its **Audience**, its **Scopes** (one per line) and the **Token lifetime** (60 to 3,600 seconds, or 300 if you leave it empty).
6. Press **Save**. The portal reads the manifest. If it can't reach the manifest, or the manifest is wrong, nothing is saved and the address field tells you why. If another app can't be reached, that also stops the save; it's listed above the form.

A new app waits for approval. Press **Edit** on its card to open it again.

Moving the manifest to another server starts the app over. It waits for approval again, its event wires are removed, API clients stop acting as it until you assign it to them again, and its [connectors](/portal/console/connectors/) need their credentials set again. The editor warns you before you save.

If an app's settings have a problem, or its manifest couldn't be read, it shows as **Not running**. Press **Edit** to see why. If an app says nothing about what it does with a person's data, exporting or erasing anyone fails for the whole portal, and the editor tells you so.

## Remove an app

Open the app with **Edit** and press **Remove**. If a page, a connector or a job still uses the app, the portal refuses and tells you where. Removing the app also removes its approval and its event wires, and no API client acts as it any more. The data the app holds is not erased, so if a person's data must go, ask the app to remove it first.

## Approve an app

An app shows nothing on the pages until you approve it. People who can edit a page see **This app is waiting for an administrator's approval.** where the app would be. Visitors just see the page without it.

1. Read what the app asks to know.
2. Press **Approve**. The dialog lists it again, along with what the app runs on the portal's server and the addresses it comes from.
3. Press **Approve** in the dialog. The app appears on the pages straight away.

![The approval dialog lists what the app will be told.](../../../../assets/screenshots/portal-app-approve.png)

Approving decides what the portal **sends** the app and what the app may run on the portal's server. A widget that runs in the browser has the visitor's authority, like any program on the page. A hook runs with whatever its app may know about people. By approving, you trust the app's address for everything it serves there, so approve only apps you trust.

An app's check can refuse a change to a person and show a message on the field it names. If an app's checks stop working and start blocking changes, **Revoke** its approval. Its checks stop at once.

## When an app changes

The status tells you whether the app needs your attention again:

- **Approved**: it runs and is told what you approved.
- **New permissions**: a new version asks to know more, or to run something new on the portal's server. Whatever it adds is marked **New**. The app shows nothing until you approve it again.
- **Waiting for approval**: it has never been approved, or it now comes from a different address. It shows nothing until you approve it.

A new version that asks for the same things, or fewer, stays approved. If the app changes while you're reading it, your approval is refused. Look at it again and approve what it is now.

If an app shows **Its manifest has not been read yet**, the portal hasn't yet read what the app offers. Open it with **Edit** and press **Save**. Saving reads the manifest, and tells you why if it can't.

## Revoke an app

Press **Revoke** and confirm. The app disappears from the pages straight away. To bring it back, approve it again. **Revoke** is available whenever an approval is held, including for an app waiting on new permissions.

When you remove an app, its approval goes with it. If you later add an app with the same id, it waits for approval.

Every approval and revocation goes into the [audit log](/portal/console/audit/), with who did it and what the app was told.

Apps can also send and receive [events](/portal/console/events/). The approval decides what an app is told about the person an event concerns, too.

## For the apps' developers

At the bottom of the page, **For the apps' developers** shows this tenant's **Issuer** and **Keys**. An app's developers put both into the app's configuration so the app can check that each request really comes from this portal. Hand them these two values when they set up an app.

## Change a widget on a page

People who can [edit](/portal/sites/permissions/#editors) a page see a small menu on each widget:

- **Preferences** opens the widget's settings, such as a greeting or how many items to show. Press **Save** and everyone sees the change. A field you leave empty falls back to what the site's files say, though a required field can't be left empty. **Reset to defaults** puts every field back to what the site's files say.
- **Help** shows the app's help for the widget, if it has any.
- **Back to the section** closes the settings or the help.

The menu also has **Maximize**, which makes the widget fill the page, and **Minimize**, which leaves only its title. Anyone who sees a maximized or minimized widget, editor or not, can **Restore** it.

A change made with **Preferences** belongs to that widget on that page. If the site's files remove the widget or replace it with another, the change goes too.
