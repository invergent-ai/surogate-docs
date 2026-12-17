---
title: Connectors
description: Setting, removing and testing the credentials of the portal's connectors.
---

**Connectors** gives administrators one place to see all of the portal's [connectors](/portal/sites/connectors/), grouped by the group each one belongs to. For each connector you see its name, its address, how it signs in, and whether it is connected. If each person connects a connector with their own account, you see how many people have done so.

Press **New connector** to make one, or **Edit** to change one: see [Make or change a connector](#make-or-change-a-connector). Developers can also write connectors in the site's configuration: see [Developer: Connectors](/portal/developer/connectors/).

## Make or change a connector

**New connector** asks for an id (lower-case letters, digits and hyphens, which you can't change once saved), a name and description in each language, a group to list it under, and its **Kind**. What comes next depends on the kind:

- **A web service:** its address, how it **Signs in** (nothing, a token, a user and password, or a header and its name), whether **Each person connects their own account**, a **Connection test** path, and how long a call waits.
- **A secret:** a value that actions sign or check things with, and whether each person has their own.
- **A SQL database:** the engine (PostgreSQL, Microsoft SQL Server, MySQL or MariaDB, or Oracle), the server, its **Port** (leave it empty for the engine's usual port), the **Database** (for Oracle, the service name), a **Default schema**, how the connection is secured (use **CA certificate** for a server signed by your own authority), **Allow changes**, and the **Most rows a query reads**. Once it is connected, **Tables** lists what its account can read.
- **A mailbox:** IMAP or POP3, the server, its **Security** and **Port** (leave it empty for the usual port), and for IMAP, the folder to read.
- **An app's connector:** the app, and the connector type that app defines.
- **A bucket (S3):** the endpoint, the bucket, its region (`auto` if you leave it empty), and whether the bucket is addressed as a host of its own.
- **An FTP or SFTP server:** the server and its port. For FTP, its security. For SFTP, the server's keys (paste the lines `ssh-keygen -lf` prints) and whether the portal signs in with a password or a key. Then the directory that paths start from.
- **A mail account:** SMTP, Microsoft 365 or Google Workspace, and the sender's address and name. For SMTP, add its server. For Microsoft 365, add the directory and app ids.
- **Text messages:** Twilio or Clickatell, and the sender. For Twilio, add the account SID. Once you save, **Replies** shows the address to give the service, so that a [job](/portal/sites/jobs/#when-a-text-message-arrives) hears the messages the number receives.
- **A Slack channel:** its name. The channel's webhook is its credential.
- **A mobile app's push notifications:** Firebase and the project's id, or Pushwoosh and the application's code. The service account key or API access token is its credential.

![The connector crm: its name in each language, its group sales, and its kind, a web service, kept since it was made.](../../../../assets/screenshots/portal-connector-edit.png)

A connector keeps the kind it was made with. Any problem shows up next to its field, and **Save** waits until they are all fixed. A problem in another file, such as a folder whose storage is no longer a bucket, is listed with that file.

You never type credentials into the editor. Set them here, once the connector is saved. If you change what the credentials are for, such as the address, server or sender, the console warns you before **Save**: the connector shows **Not connected** until you set them again.

**Remove** takes the connector away and forgets its credentials. It asks you first.

## Set credentials

**Set credentials** asks for whatever the connector's sign-in needs: a token, a user name and password, a key, or a secret. They are sealed away and never shown again: see [how the portal keeps secrets](/portal/console/security/#the-secrets-you-enter-in-the-console). To change them, just set them again. **Remove** forgets them, after asking you. Any action that uses the connector then fails until it is connected again.

Credentials are tied to the connector as it was when you set them. If its address or sign-in changes in the portal's configuration, it shows **Not connected** until you set them again.

## Test

**Test** calls the connector's test path with its credentials, then shows what came back and how long it took. You can test a connector once every 2 seconds.

For a SQL database, **Test** connects and asks the database a trivial question, then tells you how long it took to answer. **Tables** lists the tables and views the account can read, with each column and its type.
