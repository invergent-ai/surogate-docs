---
title: Project settings
sidebar:
  label: Project settings
---

The **Settings** page, under **Project** in Keel Builder's left rail, is where you find what applies to the whole project: "The business app's address, service keys and effects." Settings for a single case type live elsewhere, on the designer's Settings tab (see [Case type settings](/keel/builder/case-type-settings/)).

![The Settings page: the Business app address with Copy, the Service keys table and the Effects table on its Failed tab](../../../../assets/screenshots/keel-builder-settings.png)

What you see depends on your role in the project. Every role sees **Business app**. Editors and owners also see **Effects**. Only owners see **Service keys** and the **New service key** button.

## Business app

**Business app** gives you the address of this project's Work page in the business app: "Send this address to the project's staff." Press **Copy**, then send it to the people who work the project's cases. Every role sees it.

## Service keys

A **service key** lets another system start cases on the project's behalf. That might be a core banking system or a web form your team connects to Keel. Treat a key like a password. Only owners see this section.

### Create a key

1. Press **New service key** in the page header.
2. Type a **Name**. The dialog says: "Systems sign in to Keel with a service key. Name it after the system that uses it."
3. Press **Create**.
4. The dialog shows the **Service key**: "Copy the key now. It is not shown again." Copy it, then press **Done**. The dialog stays open until you do, so a stray click cannot lose the key.

![The New service key dialog: a Name field, Cancel and Create](../../../../assets/screenshots/keel-builder-new-service-key.png)

Keel cannot show the key again. If you lose it, create a new key and revoke the old one.

### Revoke a key

The table lists each key with its **Name**, when it was **Created** and when it was **Revoked**. Until you create the first key, it reads "No service keys yet."

To revoke a key, press **Revoke** on it. Keel asks **Revoke *name*?**: "Systems using it can no longer sign in." Press **Revoke** to confirm. A revoked key stays in the list with its revoke date. You cannot turn it back on.

## Effects

An **effect** is work Keel does after a transition. It might start or resume an agent on a step, start or stop an agent's work on a work item, call another system for a system step, start the process a case's process node asks for, or start the case a process's task asks for. Keel runs each effect and tries again if it fails. When the last attempt fails too, Keel marks the effect **Failed**. This section is where you find those and retry them. Editors and owners see it.

Each tab shows the effects in one status: **Failed**, **Pending**, **Running**, **Done** or **All**. The section opens on **Failed**. A tab with nothing in it says so, for example "No failed effects." The table shows each effect's **Type**, its **Case** (a case's id, or **Process** and the instance's number for an effect of a process, such as `Process P-000003`), its **Status**, its **Attempts**, its **Last error**, when it was **Created** and when it was **Done**. It never shows what the effect carries, because that holds case data.

Press **Retry** on a failed effect to run it again. Keel says **The effect runs again.** If the effect is no longer failed, or Keel no longer has it, you see Keel's reason instead and the list reloads.

You decide what happens to a case when a system step's call fails for good on the step itself, under **When it fails for good** (see [Steps](/keel/builder/steps/#a-system)). When an agent fails for good on an agent step, the step goes to the people in its raised-hands queue.
