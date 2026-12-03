---
title: Workflows
description: Design and publish Keel's workflows from the portal's console, with the same sign-in, people and roles, and say who may change and who may start each one.
---

**Workflows** opens Keel's builder right inside the console, on the Keel project the portal is connected to. You don't sign in a second time: the builder learns who you are from the portal, and what you may do from the portal's lists.

You'll find it in the menu under **Data & automation**. It shows for the people named in the lists below, and for administrators. Keel has to be connected first: see [Integrations](/portal/console/integrations/#keel).

![The Workflows section while Keel is not connected: "Workflows are not connected", with a Connect Keel button.](../../../../assets/screenshots/portal-workflows-not-connected.png)

If Keel isn't connected, or its builder has no address, the page tells you so and offers **Connect Keel**.

## What you see

![The Workflows section with Keel's builder inside the console: the console's menu on the left, the builder's own menu beside it, the project and the signed-in person's role, Owner.](../../../../assets/screenshots/portal-workflows-section.png)

The console's menu stays where it is, showing the same person. The builder opens on the project, with the role the portal gives you.

When you **Sign out** of the console, the builder's session ends too. Every few minutes the builder asks the portal for a fresh sign-in, and the portal only gives one to someone who is still signed in and still has the section.

Each time someone opens the section, the [audit log](/portal/console/audit/) records "Opened the Workflows section", with the role they opened it with.

## Who may open it, and at what level

Under **Integrations → Keel**, **Workflows section** has three lists. Each one names groups, organizations or people. Someone in several lists gets the highest level.

![The Workflows section of the Keel settings: the builder's address, who sees, changes and administers workflows, who works in workflows and who supervises, and the rules of one workflow.](../../../../assets/screenshots/portal-workflows-settings.png)

| List | In the builder, the person is | They may |
|---|---|---|
| **Who sees workflows** | a Viewer | read every workflow and its drafts |
| **Who changes workflows** | an Editor | draw, upload, clone, test and publish |
| **Who administers workflows** | an Owner | also appoint supervisors, unbind people (below), and change every workflow |

The portal's administrators always have the highest level. Anyone who isn't in any list doesn't see **Workflows**, and the section's address answers "You have no access here".

**What the builder can't do with the portal's sign-in.** The portal's sign-in works for the builder and nothing else. It doesn't open any of the project's cases, and it isn't a Studio login. So, whatever your level:

- The designer agent, the agent and knowledge base pickers, and the project's helpers need a Studio sign-in, so they aren't offered.
- A workflow that names an agent or a knowledge base can't be checked without Studio, so you can't test or publish its draft from here. Do that in the builder, signed in with Studio.
- You can't create a service key here. A key would outlive the portal's say-so about the person and bypass the lists below. Owners can still see and revoke keys.

**Builder address** is where Keel's builder lives. The builder's own server must allow the portal's address to frame it: see [Developer: Keel](/portal/developer/keel/#the-workflows-section).

## Who works in workflows

- **Who works in workflows:** these people work on cases and processes in Keel with their portal sign-in. They aren't invited in Keel and have no password there.
- **Who supervises workflows:** these people are the project's supervisors in Keel.

If you leave both empty, Keel keeps its own list of staff, as before. Once either list has someone in it, the portal tells Keel who each person is on every request. That means taking someone out of a list takes effect on their very next request.

**Who stays staff.** The portal only makes someone staff, or a supervisor, while it names them. Once it stops naming them, the staff row it made is removed on their next request, along with the queues it put them in, and they are refused. The portal never removes or demotes staff and supervisors that Keel itself named. They stay as Keel has them, although the portal may still keep them out of the work app.

**Who the person is.** Keel recognises a portal person by their portal id, not their email. The first time someone signs in, Keel finds the user in its runtime with the email the portal gives, and ties that user to the portal id. From then on the id is what counts. If the email changes in the portal, they are still the same user in Keel, with the same steps, queues and history. The email and name Keel shows are copies of the portal's, kept up to date.

- If no Keel user has the person's email at their first sign-in, they are refused until a user with that email exists.
- Each Keel user is tied to one person per portal. If someone else in the same portal later takes the same email, they don't become that user, and the first person keeps their place. When two portals are trusted for one Keel project, the same user counts as one person in each, and each portal only removes the queues it gave.
- A person tied to a Keel user who has since left the project's organisation is refused within a minute.

**Unbinding.** When an administrator disables or erases a person in the portal, the portal tells Keel, which unbinds them: it removes their tie to the Keel user, the queues the portal gave them, and the staff row the portal made. Without this, if the same email were added again later, the new person would be refused, because the Keel user would still be tied to the old id. The portal doesn't unbind people who were disabled some other way (by a directory sync or SCIM). For those, an owner of the project uses Keel's API, which lists the portal's people and unbinds one: see [Developer: Keel](/portal/developer/keel/#the-workflows-section). The builder has no screen for it yet.

## Who is in each queue

Under **Who is in each queue**, press **Add queue**, choose a queue by the key Keel gives it, and name the portal's groups, organizations or people who belong in it. They join the queue alongside the people Keel itself puts there.

A person stays in the queue for as long as the portal names them. After you take them out, they leave the queue at their next sign-in. The portal only removes the places it gave, never the ones a Keel administrator gave by hand.

## Each workflow

Under **Each workflow**, press **Add workflow** and choose one from the project's case types and processes, as Keel lists them. **A key Keel does not list yet** lets you type a key by hand, for a workflow you'll publish later. Each workflow then has three lists:

- **Who changes it:** only these people may change it in the builder. That covers saving, reverting, uploading or restoring its files and those of its scenarios, connections and move mappings; retiring or reinstating a case type; moving the running instances of a process; setting or deleting a connection's credentials; and updating, publishing or discarding a draft that changes it. Everyone else who changes workflows can see it but not change it. Workflow administrators can change every workflow. If you leave this list empty, everyone who changes workflows can change it.
- **Who starts it:** only these people may start it through the portal. If a form, a job or an endpoint runs for anyone else and tries to start the workflow with **Start a case** or **Start a process**, it fails with "You may not start the workflow …". A run with no person behind it, such as a public form, is refused too, since nobody on the list is behind it. The one exception is a job of the portal's own that has no one to run as: it starts the workflow with the portal's key for the project. A job that runs as a person is held to the list just as that person would be.
- **Who sees it:** only these people see its cases or its processes' instances. If you leave it empty, all staff do.

Keel enforces **Who sees it** everywhere the work is listed, counted, streamed or opened: in Keel's work app, and in the portal's own views of Keel's work (**My work**, the Keel overview). Someone the list doesn't name:

- won't find its cases or instances in any list, and gets "not found" if they open one by its address;
- isn't told when one changes, either in the live updates the work app listens to or in the updates of cases they follow;
- sees none of its items in the queues, their figures or counts, or in **Get next**, which never hands one of them out;
- isn't offered it among the case types and processes they can start, and sees none of its cases in a process's list of cases.

A few exceptions apply:

- Supervisors always see every workflow.
- Someone who holds a step of a case or an instance still sees that one, so they can finish what they were given.
- A builder in the Workflows section sees every workflow's definition, because **Who sees it** is about the work, not the design. Who sees the section at all is set by **Who sees workflows**.

## Cloning a workflow

In the builder, editors and owners see **Clone** at the end of each row under **Processes** and **Case types**. It copies a process or a case type as its published version holds it. A workflow that only exists in a draft has **Clone** too, and then it copies the draft's file.

![The Clone dialog opened on a process in the console: Name, Key and Draft, with the note that who changes, starts and sees the workflow in the portal is copied too.](../../../../assets/screenshots/portal-workflows-clone.png)

**Clone** asks for:

- the **Name** of the copy;
- a **Key**, which starts as the original's with `-copy` and must not be taken;
- a **Draft**: a new one, or one that's already open;
- for a case type, its own **Number prefix**, so its cases are numbered separately from the original's.

It saves the copy in the draft along with the original's scenarios and connections, then opens it there. A connection's credentials aren't copied, so set them on the copy.

![The copy of a process, opened in the draft "Clone of Aprobare credit", with the original's diagram.](../../../../assets/screenshots/portal-workflows-cloned.png)

Nothing published changes. The copy is published on its own, starting from version 1, and changing it never touches the original.

**The rules are copied.** The dialog says "Who changes, starts and sees it in the portal is copied too." When the copy is made, the portal copies the workflow's lists under **Each workflow** to the copy's key, so whoever may change, start and see the original may do the same with the copy. The console confirms it: "The rules of … were copied to …." This save is a version of the portal's configuration, like any other.

There are limits on when the rules are copied:

- They are copied only from a workflow you may change, and only to a copy Keel hasn't published. Cloning onto the key of a published workflow copies nothing, whatever the builder says.
- If the original has no rules, or the copy's key already has its own, nothing is copied.
- If Keel can't say what it has published, nothing is copied and the console tells you. Set the rules under **Integrations → Keel** instead.

If the copy's lists should differ from the original's, change them in **Integrations → Keel**.

**A message two processes wait for.** A copy of a process waits for the same messages and signals as the original. When you test or publish, the check warns you: "the message … is also awaited by the process …: rename it in one of them if both should not receive it". It's a warning, not a refusal. Rename the message in the copy if only one process should receive it.

## What is not covered yet

- The builder has no Permissions tab. Who changes, starts and sees each workflow is set in the console, under **Integrations → Keel**.
- The portal doesn't unbind people in Keel when they are disabled by a directory sync or SCIM: see **Unbinding**.
- Review and publish doesn't yet warn you that a publish changes who sees a workflow.
- The designer agent, and the agent and knowledge base pickers, need a Studio sign-in. With the portal's sign-in they offer nothing.
- Steps a person claimed go back to their queue the next time Keel sees the person leave. Taking someone out of a list doesn't move their steps by itself.
