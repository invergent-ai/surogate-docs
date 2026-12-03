---
title: Newsletters with Mailchimp and Constant Contact
description: Add people to Mailchimp or Constant Contact lists from forms and jobs, with their GDPR marketing permissions, and read, unsubscribe or remove them.
---

The portal's **Marketing** extension keeps your newsletter lists in [Mailchimp](https://mailchimp.com) or [Constant Contact](https://www.constantcontact.com). A form can add the person who fills it in to a list, with the marketing permissions they gave. A job, or a form sent by someone signed in, can read, unsubscribe or remove someone. Like every extension, it is open to every tenant of the portal.

## Connect Mailchimp

On **Connectors**, make a connector of the kind **A Mailchimp account**. Set its credential to an API key, which you create in Mailchimp under **Account → Extras → API keys**. The key ends with its data centre, such as `-us21`. **Test** reads the account and changes nothing.

Once the connector is saved, its page has **Show the lists**, which lists each list's name and id, and whether it has GDPR fields. A step names a list by its id, and **Copy** puts the id on your clipboard.

## Connect Constant Contact

Constant Contact has no key to paste. Instead, you connect the account through an app of your own.

1. In Constant Contact's developer portal, make an app. Choose the **Authorization Code** flow and refresh tokens. Note its API key and its client secret.
2. On **Connectors**, make a connector of the kind **A Constant Contact account**, with the app's API key, and save it.
3. The connector's page shows the **Address Constant Contact sends you back to**. Add it to the app's **Redirect URIs**, exactly as written.
4. Click **Connect to Constant Contact**, enter the app's client secret, and choose the account on Constant Contact's page. You land back on the connector's page, which names the connected account. If it is not the one you meant, sign in to the right account at Constant Contact and connect again. You have ten minutes to finish.

The portal keeps the account connected. If Constant Contact stops letting it in (because the app's access was removed, or it went unused for six months), the connector shows as not connected, and you connect it again. Connecting again also fixes things if the portal ever loses the account's newest token.

## Add a person to a Mailchimp list

In an action list, use **A Mailchimp member** with **What to do** set to **Save**:

- **List id**, and **The person's email**.
- **Status of someone new**: **Pending** sends them Mailchimp's confirmation email (double opt-in). It is the default, and what GDPR forms should use. **Subscribed** adds them straight away. Someone already on the list keeps their status unless the step sets one.
- **Merge fields**, such as `FNAME` and `LNAME`; **Tags to add** and **Tags to take off**, as lists; and **Language**, such as `ro`.
- **GDPR permissions**: each one named exactly as the list words it in Mailchimp, such as `Email`, and set to `true` or `false`. The list must have GDPR fields turned on. Permissions you leave out stay as they were. A name the list does not have stops the step before anything is written.

The other options:

- **Read** keeps the member's status, merge fields, tags and permissions, or nothing if the address is not on the list.
- **Archive** takes them off the list, while Mailchimp keeps their history.
- **Erase for good** deletes them and their data from the list, as a GDPR erasure requires. It works on one list at a time, so erase them from each list they are on. After that, Mailchimp will not let the portal add the address again.

If a list id does not belong to the account, the step says so instead of treating it as "nobody there". Someone who unsubscribed cannot be made **Subscribed** again, because Mailchimp refuses. Only **Pending** can ask them again.

## Add a person to Constant Contact lists

**A Constant Contact contact** with **What to do** set to **Save** signs the person up to one or more lists (given as a list of ids), with their first and last name.

- Someone who unsubscribed stays unsubscribed, unless **Sign up again someone who unsubscribed** is ticked. Without this check, Constant Contact would subscribe them again without asking.
- **Read** keeps the contact, or nothing. **Unsubscribe** stops all email to them, and **Who unsubscribes** records whether the person asked (**The person**) or you did (**The account**, the default). Everything else about the contact is kept.
- **Delete** removes the contact from all lists. Constant Contact keeps deleted contacts for a while, so for a GDPR erasure, delete them in Constant Contact itself too.

## Whose address

Reading, unsubscribing, archiving, erasing or deleting someone can be done by a job, by an administrator, or by a signed-in person for their own address. A members' form can let people manage their own subscription, but it cannot reach anyone else's.

When a signed-in person saves someone else's address, it works like a visitor's save, described below.

## Public forms

A form anyone may send can only add people, with **Save**. Reading, unsubscribing, archiving, erasing or deleting someone is refused there. So is subscribing someone without asking them: Mailchimp's status must be **Pending** (or left out), and **Sign up again someone who unsubscribed** must stay unticked.

A visitor's save is more limited too:

- An address already on the list is left as it is. Nothing about the person changes, and nothing is shown back.
- Someone deleted from Constant Contact is not brought back.
- Whatever goes wrong, the message is the same: *The address could not be added to the list.*
- Visitors can add at most 30 people an hour from one network, and 200 an hour across a portal. Every attempt counts.

When Mailchimp or Constant Contact refuses a step run by a job or by someone signed in, the step fails with the service's own message. Keys and tokens never appear in it.
