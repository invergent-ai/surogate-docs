---
title: Connectors
description: Named connections to outside services that action lists use by name; their credentials are set in the console, never written in the portal's configuration.
---

A connector is a named connection to a service outside the portal, such as a CRM, a payments provider or a public register.

[Action lists](/portal/sites/actions/) and [logic flows](/portal/sites/flows/) use a connector by its name. Where it points and how it signs in are part of the portal's configuration. Its credentials are set in the console and never written into the configuration.

## What people see

**Administrators** see the portal's connectors under [Connectors](/portal/console/connectors/) in the console, grouped by the group each connector belongs to. Each one shows its name, its address, how it signs in, and whether it is connected:

![The Connectors page with New connector: Cloud archive, Requests by email and the portal's keys, each Not connected, each with Edit and Set credentials, and Test for those that can be tested.](../../../../assets/screenshots/portal-connectors-console.png)

**Set credentials** asks for whatever the connector needs to sign in. Here, for a connector that signs in with a token, it asks for the token:

![The dialog "Credentials for CRM": a Token field, with Cancel and Save.](../../../../assets/screenshots/portal-connectors-credentials.png)

**Each person** sees the connectors they connect for themselves, under **Your connections** on their account:

![The Your connections section of My account: the connector "My CRM account", Not connected, with a Connect button.](../../../../assets/screenshots/portal-account-connections.png)

## A connector

Every connector is one of these kinds:

- an http connector is a service the portal calls;
- a secret connector is a key the portal signs with, and makes no calls;
- a mailbox connector is a mail address that a [job](/portal/sites/jobs/#when-mail-arrives) reads (see [Mailboxes](#mailboxes));
- a SQL database connector is a database that [data sources](/portal/sites/data-sources/) read and [database actions](/portal/sites/database-actions/) run statements on (see [SQL databases](#sql-databases)).

You make connectors, change them and give them their credentials in the console: see [Connectors](/portal/console/connectors/#make-or-change-a-connector). Developers can also write them in the site's configuration: see [Developer: Connectors](/portal/developer/connectors/#a-connectors-file).

## Credentials

Administrators set a connector's credentials under [Connectors](/portal/console/connectors/). They are kept sealed, never shown again, and never written to a run's log.

Credentials are tied to the connector as it was when they were set. If the connector's address, the way it signs in, or its header changes in the portal's configuration, it counts as not connected until you set its credentials again. That way, a change to the configuration can never send them somewhere else.

Credentials only travel over https, unless the portal is installed to reach private networks.

## Call a service

An action list calls a service through a connector. A call has a method (GET when none is named, POST, PUT, PATCH or DELETE), a path under the connector's address, query values, a body, and headers of its own. The answer's status, headers and body are kept under a name the list chooses, and a JSON body is read into values. In the console, this is the action **Call a web service**, available in any action list: a form's [steps](/portal/console/forms/#steps), or an endpoint's, a job's or a flow's actions. Developers can also write it in the site's configuration: see [Developer: Connectors](/portal/developer/connectors/#call-a-service-from-an-action-list).

- **Where it goes:** the path is added under the connector's address. It can never climb above that address or reach another site. The call's own headers can't replace the sign-in header or the request's built-in headers. A GET or DELETE sends no body.
- **When it fails:**
  - An answer that isn't 2xx is an error, unless the call says that status is fine. The answer is still kept, so the list's error handling can read it.
  - The portal doesn't follow redirects.
  - It doesn't reach private network addresses unless it is installed to.
- **Limits:**
  - a call stops at the connector's time limit: at most 10,000 ms, and 5,000 when none is set;
  - an answer or body is at most 1 MB;
  - a run makes at most 20 calls.

## Google APIs

An http connector can sign in as a Google Cloud **service account** and call Google's APIs: Sheets, Drive, Calendar, Gmail and the others on `googleapis.com`.

1. In the Google Cloud console, make a service account, turn on the APIs your steps will call, and make a JSON key for the account.
2. On **Connectors**, make an http connector with the API's address, such as `https://sheets.googleapis.com/v4`. Under **Signs in with**, choose **A Google Cloud service account**, and write its **scopes**, one per line, such as `https://www.googleapis.com/auth/spreadsheets`.
3. To act as a person in your Google Workspace (for their Gmail or Calendar), name them under **Acts as**. The Workspace's administrator must first delegate those scopes to the service account.
4. Set the credential by pasting the whole key file.

**Test** asks Google for a token without calling any API. Your steps then call the API as they would through any connector. The portal adds the token, keeps it until shortly before it expires, and no step ever sees it. Paths keep Google's colons, as in `/spreadsheets/{id}/values/A1:append`.

- The connector's address is on `googleapis.com`, so the token only ever goes to Google. Services that ask for an identity token, such as Cloud Run or Cloud Functions, can't be called this way.
- Changing the scopes, or the person the connector acts as, means pasting the key again.
- If Google refuses the key (because it was revoked, or a scope wasn't delegated), the steps fail and say why. The portal waits a minute before asking Google again. Setting the key again, or a passing **Test**, makes it ask straight away.
- A connector that acts as a person is never called from a form anyone may send, or from an endpoint anyone may call.

To work with Drive files from your steps without writing API calls, use a **Google Drive** connector and the [Google Drive actions](/portal/sites/google-drive/) instead. Files in OneDrive and SharePoint have their own connector too: see [Files in OneDrive and SharePoint](/portal/sites/microsoft-365/).

## Email

An action list can send an email. In the console, this is the action **Send an email**, available in a form's [steps](/portal/console/forms/#steps), or a job's or a flow's actions. Developers can also write it in the site's configuration: see [Developer: Connectors](/portal/developer/connectors/#send-an-email-from-an-action-list).

- **When it goes:** the email only leaves once the whole run has finished successfully. If a later action fails, nothing is sent.
- **Limits:** a portal sends mail to at most 500 addresses an hour. A single run sends to at most 10 addresses, or 2 when nobody is signed in.
- **Your own mail account:** an email can go out through one of your [mail accounts](#mail-accounts), as its sender, instead of through the portal's mail server.
- **Files:** an email can attach up to 10 files from a [folder](/portal/console/files/), at most 10 MB together, or 2.5 MB through Microsoft 365. Files go as they were when the run ended, even if they change before the email leaves. Only the folder's editors can attach its files, so a form a visitor sends that attaches files fails and sends nothing.
- **When nothing can be sent:** if the portal has no mail server and the email names no mail account, the action fails with "The portal sends no email."

## Mail accounts

A mail account connector sends your forms' and jobs' email from your own address, through your own mail service:

- **SMTP:** any mail server, with a user name and password.
- **Microsoft 365:** an app registered in your Microsoft Entra directory, with the **Mail.Send** application permission and a client secret. Email goes out from the sender's mailbox but isn't kept in its Sent Items.
- **Google Workspace:** a service account with domain-wide delegation for `https://www.googleapis.com/auth/gmail.send`. Paste the whole JSON key file. The portal checks it when you save.

You make a mail account in the console as a connector of the kind **A mail account**: see [Make or change a connector](/portal/console/connectors/#make-or-change-a-connector). Developers can also write it in the site's configuration: see [Developer: Connectors](/portal/developer/connectors/#a-mail-accounts-file).

**Test** signs in to the service without sending anything, and tells you what is wrong: a secret Microsoft refuses, an app without Mail.Send, a key Google refuses. The credentials are kept for that one service, sender and server. If any of those change, set them again. An email already waiting to go out is only sent through the account as it was when the email was queued. An email waiting for an account that isn't connected yet is tried again later.

## Text messages and Slack

An action list can send a text message through Twilio or Clickatell, or post to a Slack channel, each through its own connector. In the console, these are the actions **Send a text message** and **Post to Slack**, available in a form's [steps](/portal/console/forms/#steps), or a job's or a flow's actions. Developers can also write them in the site's configuration: see [Developer: Connectors](/portal/developer/connectors/#a-text-message-and-a-slack-post).

- **When they go:** like emails, only once the whole run has finished successfully, and then from a queue. If the service is busy or doesn't answer, the message is tried again after 1, 2, 4… minutes. A message is never sent twice, and never through a connector that has changed in the meantime.
- **Numbers:** international numbers, such as `+40712345678`. Spaces, dots, dashes, brackets and a written `(0)` are taken out. A run texts at most 10 numbers, or 2 when nobody is signed in. A job texts as nobody unless it runs as someone.
- **Text:** a text message is 1 to 480 characters, or 160 when nobody is signed in, because text messages are paid for by the piece: about 67 characters each with Romanian letters. A Slack message is 1 to 4,000 characters, and a run posts at most 5.
- **A visitor's words in Slack** are posted exactly as written, so a visitor can't mention the whole channel or hide a link behind other words.
- **Each hour:** a portal sends at most 200 text messages, with at most 100 from one form or job and 5 to one number, and posts at most 100 Slack messages. Past these numbers, none of the run's messages leave, and the run's log in the console says why.
- Neither can be used in an [endpoint](/portal/sites/endpoints/).

## Push notifications to a mobile app

An action list can send a push notification to a mobile app's devices through Firebase Cloud Messaging or Pushwoosh, using a mobile app connector. In the console, this is the action **Send a push notification**, available in a form's [steps](/portal/console/forms/#steps), or a job's or a flow's actions. Developers: see [Developer: Connectors](/portal/developer/connectors/#a-push-notification).

- **To:** the devices' push tokens, as your app provides them: Firebase's registration tokens, or Pushwoosh's device tokens. Your app keeps them. The portal doesn't know who uses which device.
- **What it says:** a title of 1 to 100 characters and a text, together at most 3,500 bytes (about 1,700 Romanian letters). A link is an https address, and your app decides what it opens.
- **When they go:** like text messages, only once the whole run has finished successfully, then from a queue, and tried again when the service is busy. If Firebase says a device is gone, the portal gives up on it.
- **How many:** a run sends to at most 100 devices, or 5 when nobody is signed in. Each hour, a portal sends at most 1,000 push notifications, with at most 500 from one form or job and 10 to one device.
- They can't be used in an [endpoint](/portal/sites/endpoints/). These are the app's own notifications, separate from the [notifications](/portal/sites/notifications/) people see on the portal and in their browsers.

## Messaging accounts

- **Text messages:** a text message connector names Twilio or Clickatell, and the sender: a number, a Twilio Messaging Service, or a Clickatell sender name. Set Twilio's auth token or Clickatell's API key under **Connectors**. **Test** reads the account without sending anything. A job can also [start for each message the number receives](/portal/sites/jobs/#when-a-text-message-arrives).
- **A mobile app:** Firebase, with the project's id as Firebase's console shows it, or Pushwoosh, with the application's code, such as `ABCDE-12345`. Under **Connectors**, set Firebase's service account key (the whole JSON file, pasted in; it must belong to the project) or Pushwoosh's API access token. Give Firebase a dedicated service account with only the Firebase Cloud Messaging role, and not the Admin SDK's. **Test** asks Firebase to check a message without sending it. Pushwoosh has no such check, so it has no Test.
- **Slack:** a Slack connector is a Slack incoming webhook. Create one in Slack for the channel, then paste its address, `https://hooks.slack.com/services/…`, under **Connectors**. It has no Test, because a test would show up in the channel.

You make these in the console as connectors of the kinds **Text messages**, **A Slack channel** and **A mobile app's push notifications**: see [Make or change a connector](/portal/console/connectors/#make-or-change-a-connector). Developers can also write them in the site's configuration: see [Developer: Connectors](/portal/developer/connectors/#a-text-message-and-a-slack-post).

## Hashes, signatures and random values

An action list can work out a hash (sha256, sha384 or sha512), sign with a secret connector's key (which must be at least 32 bytes long), make 16 to 64 random bytes as text (32 when the list doesn't give a number), or make a random id. In the console, these are actions in the **Values** section of any action list. Developers can also write them in the site's configuration: see [Developer: Connectors](/portal/developer/connectors/#hashes-signatures-and-random-values).

A signature signs whatever the list hands it. Don't sign what a visitor typed unless that is the point.

## Mailboxes

A mailbox connector lets a [job](/portal/sites/jobs/#when-mail-arrives) read the mail that arrives at an address. You make it in the console as a connector of the kind **A mailbox**: see [Make or change a connector](/portal/console/connectors/#make-or-change-a-connector). Developers can also write it in the site's configuration: see [Developer: Connectors](/portal/developer/connectors/#a-mailboxs-file).

- **Credentials:** the mailbox's username and password, set under **Connectors**. They are kept for that one server. If the host, port, protocol or security changes, set them again.
- **Test:** **Test** signs in and opens the folder.

The portal only reads. It never marks, moves or deletes a message, so keep the mailbox tidy yourself, and have only one job read each mailbox. A POP3 mailbox with more than 10,000 messages isn't read.

## SQL databases

A SQL database connector names a database of your own: PostgreSQL, Microsoft SQL Server, MySQL or MariaDB, or Oracle. A [data source](/portal/sites/data-sources/) reads its tables for [listings](/portal/sites/listings/), [field options](/portal/sites/forms/#options-from-a-model-a-data-source-or-a-web-service) and [models](/portal/sites/data-models/#a-model-read-from-a-data-source), and the [database actions](/portal/sites/database-actions/) run statements on it. You make it in the console as a connector of the kind **A SQL database**: see [Make or change a connector](/portal/console/connectors/#make-or-change-a-connector). Developers can also write it in the site's configuration: see [Developer: Connectors](/portal/developer/connectors/#a-sql-databases-file).

![The connector siui in the editor: its name in each language, its kind A SQL database, the engine PostgreSQL, the server, its port and the database siui_demo.](../../../../assets/screenshots/portal-data-connector-sql.png)

- **What it asks:** the engine, the server and its port (the engine's usual port if left empty), the database (for Oracle, the service name), a default schema, and how the connection is secured.
- **Security:** the connection is encrypted (TLS) unless you choose **none**, which is meant for a server on your own private network. If your own certificate authority signed the server's certificate, paste its whole **CA certificate** as PEM text.
- **Allow changes:** off by default, so the connector only reads. With it on, [database actions](/portal/sites/database-actions/#changing-data) and a source's add and remove queries may change data.
- **Most rows a query reads:** 1 to 10,000, or 1,000 if left empty. A query that asks for fewer reads fewer. A query also stops reading once its answer reaches about 8 MB, whichever limit comes first, and the answer says there were more rows.
- **Credentials:** a user name and a password, set under **Connectors**. They are kept sealed and never shown again. Give the account only the rights the sources and actions need: a source that only reads needs an account that only reads.
- **Test:** **Test** connects, asks the database a trivial question, and tells you how long it took.
- **Tables:** **Tables** lists the tables and views the account can read, with the type of each column, so you can write a query without leaving the portal. The account itself is never shown.

![The dialog Tables and views: public.operatori and public.unitati, each with its columns and their types.](../../../../assets/screenshots/portal-data-connector-tables.png)

Here is what keeps your database safe:

- A statement is exactly one statement. A read is a SELECT and nothing else, and it holds no lock. A change is an INSERT, UPDATE, DELETE, MERGE or CALL. Schema changes, grants, transactions, the database's own procedures, and anything that reaches outside the database are never run.
- The portal reads each statement before sending it, the way the engine would. It catches a quote after a name, a comment the database would run (in MySQL, `/*! … */` and `/*+ … */`), a second statement with no `;` in between (in SQL Server), and a database function hidden behind quotes or escapes. For PostgreSQL, the database's own parser reads the statement a second time, and each statement is always sent on its own. These checks are a guard. The real lock is the account's own rights.
- **Give the connector an account that only reads**, and, where **Allow changes** is on, one that can change only the tables the statements need. No check can make a database safe from an account that may do everything.
- Values are never written into the text of a statement. They go to the database separately.
- A read runs inside a read-only transaction. Each database gets at most 5 statements at once.
- A server's name is looked up once, and the portal connects to that address. A name that leads to an address on a private network is refused, unless the portal is installed to reach private networks, as with other connectors.
- A query waits no longer than the connector's time limit: 10 seconds when none is set, and at most 60.
- When a database doesn't answer, people see a fixed sentence, such as "The database server could not be reached." Only administrators see the database's own words, in a job's log.

A data source reads as the portal, never as each person, so a connector that signs in as each person can't be used for one.

## Buckets

A bucket connector names a bucket in an S3-compatible storage service, such as Amazon S3, Cloudflare R2, MinIO or Garage. [Folders](/portal/console/files/#where-files-are-kept) keep their files in it. You make it in the console as a connector of the kind **A bucket (S3)**: see [Make or change a connector](/portal/console/connectors/#make-or-change-a-connector). Developers can also write it in the site's configuration: see [Developer: Connectors](/portal/developer/connectors/#a-buckets-file).

- **Credentials:** the bucket's access key ID and secret access key, set under **Connectors**. They are kept for that one service, bucket and region. If any of those change, set the keys again. Give the keys only what the folders need: listing, reading, writing and deleting under their prefixes.
- **Test:** **Test** reads the name of the bucket's first file, to show that it accepts the keys.
- **Addresses:** the service is reached at its `https:` address. An `http:` address, or one on your own network, only works where the portal allows it.

![The Connectors page: the bucket connector Cloud archive, not connected, with its address and bucket, "Access keys", and the Set credentials and Test buttons.](../../../../assets/screenshots/portal-connectors-bucket.png)

## File servers

A file server connector names an FTP, FTPS or SFTP server. The [file management actions](/portal/sites/file-management/#files-on-a-server) send files to it, fetch files from it, list its directories and remove files there. You make it in the console as a connector of the kind **An FTP or SFTP server**: see [Make or change a connector](/portal/console/connectors/#make-or-change-a-connector). Developers can also write it in the site's configuration: see [Developer: Connectors](/portal/developer/connectors/#a-file-servers-file).

- **Credentials:** a user name and a password, set under **Connectors**. An SFTP server can take a private key instead of a password: paste the private key, beginning `BEGIN OPENSSH PRIVATE KEY`, `BEGIN RSA PRIVATE KEY` or `BEGIN EC PRIVATE KEY`, without a passphrase. The portal checks the key when you save, and refuses a public key or one it can't read. A server that asks for the password as its own question (keyboard-interactive) gets it too. The credentials are kept for that one server, port, protocol and key. If any of those change, set them again.
- **Known servers:** an SFTP server is recognised by its key. Give the connector the server's fingerprint, as `ssh-keygen -lf` prints it. A server with several keys can have up to five. A server that shows a different key isn't used, and **Test** tells you which key it showed.
- **Encryption:** FTP goes over TLS (FTPS), and the server's certificate must be one the portal trusts. Plain FTP, without TLS, is only for a server on your own network, where the portal allows it, because otherwise passwords would cross the internet in clear text.
- **Test:** **Test** signs in and lists the connector's directory.

## Each person's own account

A connector can sign in as each person, using the account they connected under **Your connections** on their [account](/portal/console/account/#your-connections). When nobody is signed in, or the person hasn't connected, the action fails with "The connector is not connected." Whether a connector works this way is set in the site's configuration: see [Developer: Connectors](/portal/developer/connectors/#a-connectors-file).

A [named value](/portal/sites/values/) kept for the whole portal or for a site never uses a person's own connector. No named value sends email.

## In tests

A [flow's tests](/portal/sites/flows/#tests) never reach outside the portal. Each web call gets the answer the test supplies for that connector, and each email is listed in the result instead of being sent. In the console, a test supplies these under **More**, as **Answers to web calls**: see [Make or change a flow](/portal/console/flows/#make-or-change-a-flow). Developers can also write them in the site's configuration: see [Developer: Connectors](/portal/developer/connectors/#a-test-that-mocks-the-service).

A test's answer matches the call's method and path, ignoring the query. A call that no answer covers fails the test. In a test, signing uses a fixed test key, never the connector's secret.
