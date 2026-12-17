---
title: Security
description: How the portal keeps sign-in sessions, passwords and the secrets you enter safe, and what it does to protect the people who visit a site.
---

This page says what the portal does to keep sign-ins, secrets and visitors safe, so you can answer your security team's questions. None of it needs setting up in the console. Where a setting exists, a link takes you to the page for it.

## Sign-in sessions

When someone signs in, the portal starts a session and gives the browser a cookie named `portal_session`.

- **The cookie is hard to steal.** It is **HttpOnly**, so scripts on a page can't read it. It is **SameSite=Strict**, so the browser sends it only when a request starts from the portal's own site. It is **Secure**, so the browser sends it only over HTTPS. The one exception is a local address such as `localhost`, so a developer can work on their own machine. Whoever runs the portal sets up HTTPS in front of it, so ask them if you are not sure that your portal has it.
- **The cookie holds a random token of 256 bits.** The portal keeps only a fingerprint of the token (a SHA-256 hash). Someone who reads a copy of the database finds nothing they can sign in with.
- **Every sign-in makes a new token.** The portal never uses a token the browser brought from before the sign-in, so nobody can plant a session for another person to sign in to.
- **A session ends** after the idle time and the longest time that the [sign-in policy](/portal/console/sign-in-policy/#passwords-and-sessions) sets, or at once when someone presses **End** on [My account](/portal/console/account/#sessions) or on a person's page under [Users](/portal/console/users/#sessions).
- **Another website can't change things for a signed-in person.** Every change a session makes also needs a second token that only the portal's own pages know. Programs that call the portal with a token of their own don't use sessions: see [The platform API](/portal/developer/platform-api/).

## Passwords

- **The portal never keeps a password.** It keeps a hash made with Argon2id, with a salt of its own for every password. The same password gives a different stored value each time. The earlier passwords that the sign-in policy remembers, so that people can't reuse them, are hashes too.
- **A wrong login and a wrong password get the same answer** and take the same work, so the answer doesn't tell anyone which logins exist.
- **Wrong tries, second steps and the anti-robot check** are set on the [Sign-in policy](/portal/console/sign-in-policy/) page.

## The secrets you enter in the console

Some things you type in the console are secrets. These are the client secret of a [sign-in provider](/portal/console/sign-in-providers/), the password of a [directory](/portal/console/directories/), the credentials of a [connector](/portal/console/connectors/) (the portal's own, and the ones each person connects), the signing secret of an [event webhook](/portal/console/events/), the webhook of an [alert](/portal/console/operate/#alerts), and the secrets of people's second steps.

![The dialog Credentials for CRM, with the note that they are kept sealed and never shown again, and a box for the token.](../../../../assets/screenshots/portal-connectors-credentials.png)

The portal **seals** every one of them before it saves it:

- **How:** AES-256-GCM, which both hides the value and shows if anyone changed it. Each secret gets a new random value of its own, so two equal secrets look different in the database.
- **The key** is not in the database. It belongs to the install, and whoever runs the portal keeps it. A copy of the database alone shows no secret.
- **Never shown again.** The console never shows a secret after you save it. To change one, set it again. **Remove** forgets it.
- **Never written down.** Secrets don't appear in the [audit log](/portal/console/audit/), or in the log or answer of an action's run.
- **If the install's key is replaced,** the portal can't open what the old key sealed. A connector's credentials then show as not set, and you enter each secret again. Ask whoever runs the portal to keep the key safe, and to keep a copy.

The keys that [actions](/portal/sites/security/#encrypt-and-decrypt-with-aes-and-rsa) encrypt and decrypt with live in secret connectors, so they are sealed the same way. The database's own password and the install's key are given to the portal when it is installed, outside the console, and the console never shows them.

## What the portal does for your visitors

These protections work on every site, with no setting to turn on.

- **The markup you write is checked, not trusted.** An HTML block, a layout or a fragment is read the way a browser reads it, checked against a list of what is allowed, and written back from that reading only. Scripts, event handlers and styles on single elements are refused, and the portal names each thing it refuses when you save. Nothing is dropped quietly. See [What a frame may hold](/portal/sites/layouts/#what-a-frame-may-hold).
- **A page tells the browser where scripts may come from.** Scripts may come only from the portal and from the [apps](/portal/console/apps/) you approved. Plug-ins are refused, and no other site may show the page in a frame. A page that you set up to show other sites in a frame also allows exactly those addresses, besides the site itself and the approved apps: see [Embedded content](/portal/sites/embedded-content/).
- **A file can't run.** The portal sends the files of a [folder](/portal/console/files/) so that the browser shows them as data, never as a page with scripts. The files in a model's records and in a form's answers download as files and are never shown in a page.
- **What you may not open looks like what doesn't exist.** A record out of your reach, a form's uploaded file, and an entry that is still a draft all answer "not found", the same as an address that was never there. Nobody can find out what exists by trying addresses. Pages and the files of secure folders are the exception. Someone who is not signed in is taken to sign in. Someone who is signed in but may not see a page gets a "no access" page, and someone who may not open a secure folder's file gets "not found".
- **No public address lists a folder's files.** Only the exact address of a file answers. Only people who may edit the folder see its list, in the console.
- **Sign-in goes back only to the same site.** After sign-in, the portal sends a person back to the page they came from, but only if it is a page on the same address. Any other address, even one written to look like a page of the site, takes them to the console.
- **Names of uploaded files are cleaned.** When someone downloads a file that a person uploaded to a record or a form, the file's name is made safe before it goes in the answer, so a name can't add anything to it.

## Where to read more

- [Sign-in policy](/portal/console/sign-in-policy/): second steps, password rules, session times and wrong tries.
- [Audit log](/portal/console/audit/): who did what, and a check that nobody changed the log.
- [The platform API](/portal/developer/platform-api/): how programs sign in to the portal's API, and the CSRF header.
- [Accessibility](/portal/sites/accessibility/): what the portal's pages give people who use a screen reader or the keyboard.
