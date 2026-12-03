---
title: Managing people from steps
description: Find, invite and change the portal's own people from forms, endpoints and jobs; give them groups, turn their accounts on or off, and unlock them.
---

The portal's **People** extension lets your steps manage the portal's own people, much as the console's **Users** page does. For example, a members' "my profile" form can let each person change their own name and fields, and an administrators' form or a job can invite people, give them groups and unlock them. Like every extension, it is open to every tenant of the portal.

## The actions

- **Find a person** looks up the person with a given email and keeps their id, their name, whether their account is on, their fields and their groups (whether given by hand or by a directory). If there is no such person, it keeps nothing.
- **Invite a person** sends someone new an invitation to a site, in the groups you name and with your own message, just as the console does. Someone who already has an account is not invited. The portal must be able to send mail.
- **Change a person** changes their name and the fields you name. Fields you leave out stay as they are. Your apps' person hooks see the change first, as they do in the console. It can also turn an account on or off, though never the last administrator's.
- **Change a person's groups** adds some groups and removes others, by name. A group that a directory gives stays given.
- **Unlock a person** clears the failed sign-ins that are holding them back.
- **Delete a person** turns the account off and marks it deleted. The person can no longer sign in, their tokens stop working, they lose the roles and groups given by hand, and they leave the list of people (you find them under **Deleted people** in **Users**). Their records and history stay, with their name. This action works in jobs only, run as an administrator. It will not delete the last active administrator, the person the job runs as, or an account that a directory or SCIM manages ("The account is managed by …"). An administrator can bring the person back from **Users**, **Deleted people**, with **Restore**. Erasing a person for good is still done in the console.
- **Check a login and password** tells you whether they are right, just as the sign-in page would, without signing anyone in. It keeps `valid`, the person's `userId` when the check passes, and `reason` when it does not (`invalid`, `locked`, `disabled` or `noPassword`). Only a job or an administrator learns more than `invalid`. A visitor, or a person who is only signed in, gets `invalid` alone, so nothing reveals whether an address has an account or whether a password is right for it. Each wrong check counts against the same limits as a sign-in: the limit for the address, and the limit for a network across addresses, where the portal sees the visitor's own network. So an address held back at sign-in is held back here too, and while it is locked, even a right password is not checked. The password is never written to the run's log, a form's saved submission or the audit log. The check itself is in the audit log as `auth.credentials_checked`, with the login only when the account exists. It works in forms and endpoints, for anyone.
- **Register a person** requests a new account for yourself, in a form anyone may send. It takes an email and a name, and the owner of the address chooses the password on the page the emailed link opens. A job or an administrator may also set a password and user fields. In a form anyone may send, or one sent by a person who is only signed in, those are refused, so no one can choose the password of an account for someone else's address. The portal mails the link, and the account is created only when the link is used, so it cannot sign in before then. This works only while **People may create their own account** is on, and it respects that setting's email domains and groups. Everyone except a job and an administrator gets the same answer whether the address has an account or not; if it does, the owner of the address is told by mail. The portal must be able to send mail, and the same limits as the sign-up page apply: 3 links an hour for one address and 5 for one network.

As in the console, what a directory or SCIM manages for a person (their name and fields) cannot be changed here.

## Who may do what

- **Administrators** can do everything, for anyone. On the portal's own tenant, that means an install administrator.
- **Signed-in people** can find and change their own name and fields, and nothing else. Any other address is refused the same way, whether it has an account or not.
- **A job** acts as the person it runs as (**Runs as**), who must be an administrator when the step runs. A job that runs as no one, or as someone who is not an administrator, is refused.
- **A job started by anything but time** (a record, a change to a person, mail, a text message, a payment, an app's event, a page request) can only find people, because what started it was written by others. A job that changes accounts must run on a schedule.
- **Not all or nothing with the portal's pages.** These actions change people the moment they run. If a later action in the same run fails, the person stays changed (the account stays off, the roles stay given). Changes a run makes to the portal's pages, folders and roles work differently: they are held back and written only when the run ends well. So in a job that also changes the portal's pages, put the people actions last.
- **Forms anyone may send and endpoints anyone may call** can use none of these actions, except **Check a login and password** and **Register a person**.

An API token can use these actions only when it may change the tenant (`tenant:write`), as in the console. An account that a directory turned off can only be turned back on by the directory, never by a step.

A members' form that lets people change their own name and fields lets them write anything in those fields. So keep any field that your apps or pages trust as set by an administrator off such a form.

Each change appears in the audit log under the person's name, marked as done **by an action**, and names the form, endpoint or job. It raises the same events as changes made in the console, so jobs that start on changes to people hear about it.

## Limits

- Invitations from steps: at most 50 an hour per portal, on top of each inviter's own limit and the portal's mail allowance.
- A person is never created without an invitation. Roles and organizations are changed in the console.
- Refusals are recorded in the audit log too, without the address that was asked for.
