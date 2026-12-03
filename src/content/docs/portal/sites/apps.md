---
title: Apps on a page
description: The apps the portal shows, their widgets on pages and their preferences.
---

An app is a separate program that runs next to the portal and adds widgets to your pages. An administrator [approves](/portal/console/apps/) it before anyone sees it.

The app describes what it offers in a **manifest**: a small JSON file at an address of its own. You tell the portal where the app is, then place its **widgets** on pages.

## What people see

**Visitors and people signed in** see an app's widgets as ordinary parts of the page, next to the portal's own. If a widget answers late or with an error, it shows **This section is not available right now.** and the rest of the page still loads. [Who sees a page](/portal/sites/permissions/) also applies to the widgets on it.

**People who may edit a page** can change what a widget shows with **Preferences** on the page (see [Preferences](#preferences)). Until an administrator approves the app, they see **This app is waiting for an administrator's approval.** in its place. Visitors simply see the page without it.

**An administrator** decides on the console's [Apps](/portal/console/apps/) page whether each app may run, and what it may know about the people using the portal:

![The Apps page: one app approved and one waiting, with their widgets, where they come from and what each asks to know.](../../../../assets/screenshots/portal-apps.png)

Pressing **Approve** opens a dialog listing what the app will be told:

![The approval dialog lists what the app will be told.](../../../../assets/screenshots/portal-app-approve.png)

The page also shows the tenant's **issuer** and **keys** address. An app uses them to check that what it receives really comes from the portal: see [For the apps' developers](/portal/console/apps/#for-the-apps-developers).

## Name an app

Each app the portal knows has a name and the address of its manifest. The address starts with `http:` or `https:` and contains no user name or password. An administrator decides which addresses the portal reads. An address on a private network is read only if the install allows it, or once the app has been approved from that server.

Add an app on the console's [Apps](/portal/console/apps/#add-an-app) page. Developers: see [Developer: Apps on a page](/portal/developer/apps/#name-an-app).

Every sync reads and checks each app's manifest. If an app can't be reached, or its manifest is wrong, the sync is refused and your pages stay as they were. When an app publishes a new manifest, the next sync picks it up, even if none of the files changed.

## Place a widget

In the console's [page editor](/portal/console/pages/#edit-a-page), use **Add a widget…** to put one of an app's widgets in a part of the page. App widgets are listed separately from [the portal's own](/portal/console/pages/#the-portals-widgets). If the widget needs a setting to work, the editor asks you for it.

- The widget's preferences are checked against what it accepts. A value that doesn't fit is refused, and the editor points to the field.
- Each widget has its own name on the page, in lower-case letters, digits and hyphens. The name appears in the page's address when someone changes the widget.

[Who sees a page](/portal/sites/permissions/) also applies to placements.

For your own words on a page you don't need an app: use an [HTML block](/portal/sites/layouts/#an-html-block).

## Preferences

A widget's preferences decide what it shows. Each field takes its value from the last of these that sets it:

1. the default from the app's manifest;
2. the value set where the widget was placed;
3. the value an editor saved with **Preferences** on the page, as long as it still fits. If the editor leaves a field empty, it goes back to the site's value.

If a widget runs in the browser, its preferences reach the visitor's browser too. Never put a secret in a preference.

## Build an app

An app's manifest lists its widgets, the preferences each one accepts, the events it sends and takes, and its hooks. [Developer: Apps on a page](/portal/developer/apps/#build-an-app) explains what the portal expects from an app and how the app checks what the portal sends. To start from a working app, see [Build an app](/portal/developer/build-an-app/).

## Events

Apps can send events and take them in. On the console's [Events](/portal/console/events/) page, an administrator connects an event to an app that takes it, and the portal checks that the two fit. To learn how an app declares, sends and takes events, see [Developer: Apps on a page](/portal/developer/apps/#events).

## Hooks

Hooks let an app run small checks and changes on the portal's own server, in a sandbox. They run at two moments:

- when someone creates or changes a person in the console or through the API;
- when an editor saves the preferences of one of the app's widgets.

A hook can refuse the change, with a message on the field it names, or change the person before they are saved.

Hooks run only for apps an administrator has [approved](/portal/console/apps/), and approving an app approves its hooks too. Disabling a person runs no hooks, and neither do people added by a provisioning system, a directory or a sign-in provider. To learn how an app builds a hook, see [Developer: Apps on a page](/portal/developer/apps/#hooks).
