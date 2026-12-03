---
title: Queues and supervisors
sidebar:
  label: Queues and supervisors
---

The **Queues** page is where you set up the project's queues and appoint its supervisors. Its subtitle reads "Queue definitions and the project's supervisors." As a builder, you decide what a queue is and in what order it serves work. Supervisors then decide, in the business app, who works each queue.

## Queues

The list shows each queue by name, with its key, its serving order in words and its priority. Queues appear in the order Keel serves them. Pick one to open it on the right. If you haven't picked one, the first opens.

![The Queues page: the Queues list with three queues, the Supervisors card under it, and the Committee queue open with its name, serving order and priority](../../../../assets/screenshots/keel-builder-queues.png)

Like everything else, you change queues in a [draft](/keel/builder/drafts/). With no draft open, your first change offers a new draft titled `Change queues`. To add a queue, press **+** (**New queue**) beside the **Queues** heading. The dialog asks for the queue's **Name**, shows the key it will get, and explains: "It is made in the draft, serving the oldest work first, at priority 100." Press **Create**.

A queue has:

- **Name**: what staff see, such as `Underwriting`. A blank name is not saved, and you see "Give the queue a name."
- **Serving order**: what **Get next** hands out first.
  - **Served first**: tick the kinds of work to serve before everything else, and put them in order: **Past-deadline work**, **Work past its goal**, **Agents' questions**, **Escalations**, **Steps**, **Votes**.
  - **Then**: how the rest is served, **Oldest first** or **Nearest deadline first**.

  Below them, the order is spelled out in words, just as staff see it in the queue: "Get next serves past-deadline work first, then agents' questions, then the nearest deadline."
- **Priority**: a whole number. "Queues with lower numbers are served first." **Get next** goes through a person's queues in priority order, then by key.

Steps, votes, agents' raised hands and escalations each name the queue they go to. See [Steps](/keel/builder/steps/#done-by).

Who works a queue is not part of its definition. Supervisors add and remove members on the business app's [Team page](/keel/business/supervisors/#queues-and-members), so they can reshuffle staff without waiting for a publish.

## Supervisors

Under the queues, **Supervisors** lists the project's supervisors by name. Supervisors are business app staff with extra rights: they staff queues, invite staff, set authority limits, turn agents off and on, and move cases by hand. See [The Team page](/keel/business/supervisors/).

The project's owners manage supervisors here. Editors and viewers can only see the list.

### Appoint someone who has an account

Use **Appoint a supervisor**. Type two letters of the person's name and pick them. The search lists people in the project's organisation and shows whether each is already staff or a supervisor. Keel confirms **_name_ is a supervisor.**

### Invite someone new

1. Press **Invite a supervisor**: "Add a person to this project's staff as a supervisor, by their work email."
2. Enter their **Email** and **Name**, and press **Invite**.

   ![The Invite a supervisor dialog: Email and Name filled in, Cancel and Invite](../../../../assets/screenshots/keel-builder-invite-supervisor.png)

3. Read the answer and pass on to the person what it gives you:
   - **Send *name* this link to set their password.** with a **Set-password link**. The link works once, until the time shown. If Keel has already emailed the person, the dialog says so first: **Keel emailed *name* a link to set their password. If it does not reach them, send them this one.**
   - ***Name* signs in with** the project's sign-in, **using** their email, with a **Sign-in link**. You get this when the project signs in through Google, GitHub or another outside sign-in.
   - ***Name* was on the staff already, and is now a supervisor.**
   - ***Name* can sign in with the account they have.** with a **Sign-in link**, for someone whose account already existed.
4. Press **Done**. The dialog shows the link only this once, so copy it before you close it.

Keel may refuse an invitation:

| Message | Why |
|---|---|
| **More than one account uses this email. Ask an administrator to add the person.** | The email is not unique across accounts. |
| **This person signs in through another sign-in project and cannot be invited here.** | Their account belongs to a different sign-in setup. |
| **This project has no organisation to invite people into. Ask an administrator.** | The project's business sign-in is not set up. |
| **This email or name is not accepted.** | Check the email and the name. |
| **Invitations cannot reach the runtime now; try again shortly.** | A temporary problem. Try again, or ask your administrator if it lasts. |

### Demote a supervisor

Press **Demote** beside their name. Keel asks **Demote *name*?** and explains "They stay on the staff, in their queues and with their authority." Press **Demote** to confirm. They lose only their supervisor rights.

You can't remove a supervisor from the staff in the business app. Demote them here first.
