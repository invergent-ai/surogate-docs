---
title: Connectors
description: The files that define a portal's connectors, and the actions that call a service, send mail, texts and Slack posts, or sign.
---

This is the configuration behind [Connectors](/portal/sites/connectors/). That page covers what the console shows for a connector, how you set and test its credentials, and what each kind of connector does.

## A connector's file

Each connector lives in its own file, `connectors/<id>.yaml`:

```yaml
name:
  ro: CRM
  en: CRM
group: sales
kind: http
baseUrl: https://crm.example.ro/api/v2
auth:
  type: bearer
timeoutMs: 3000
test:
  method: GET
  path: /ping
```

- `kind`: `http` for a service the portal calls, or `secret` for a key the portal signs with, which makes no calls.
- `baseUrl`: the address every call starts from, with http or https, and with no query or credentials in it.
- `auth`: how calls sign in:
  - `none`;
  - `bearer`: a token;
  - `basic`: a user name and password;
  - `{ type: header, name: X-Api-Key }`: a key in a header.
- `timeoutMs`: how long a call waits, up to 10,000 ms. Defaults to 5,000.
- `group`: groups connectors together in the console.
- `test`: the connection test, a GET or HEAD to a path under the base address.
- `perUser: true`: each person connects their own account. See [Each person's own account](/portal/sites/connectors/#each-persons-own-account).

The other kinds of connector:

- `mailbox` is a mailbox a [job](/portal/sites/jobs/#when-mail-arrives) reads (see [A mailbox's file](#a-mailboxs-file));
- `mail` is a mail account (see [A mail account's file](#a-mail-accounts-file));
- `sms` and `slack` send text messages and Slack posts (see [A text message and a Slack post](#a-text-message-and-a-slack-post));
- `mobile` sends push notifications to a mobile app (see [A push notification](#a-push-notification));
- `bucket` names a bucket on an S3-compatible storage service (see [A bucket's file](#a-buckets-file));
- `ftp` is an FTP, FTPS or SFTP server (see [A file server's file](#a-file-servers-file)).

A connector with `perUser: true` signs in as each person, using the account they connected under **Your connections**. If nobody is signed in, or the person hasn't connected an account, the action fails with "The connector is not connected."

Credentials never go in these files. You set them in the console, and they're tied to the connector as it was at that moment. If its `baseUrl`, `auth` or header changes, the connector counts as not connected until you set the credentials again.

## Call a service from an action list

Use the `http` action in any action list, such as a form's `actions`:

```yaml
- type: http
  connector: crm
  method: POST
  path: '"/clients/" + form.client'
  query:
    lang: locale
  body: "{'name': form.name, 'email': form.email}"
  into: answer
- type: message
  text:
    ro: "Client {{ vars.answer.body.id }}"
    en: "Client {{ vars.answer.body.id }}"
```

- **The call:**
  - `method` is GET (the default), POST, PUT, PATCH or DELETE.
  - `path` is added under the base address. It can never climb above it or reach another site.
  - `query` values are text, numbers, or true or false.
  - `headers` adds headers of your own, but not the sign-in header or the headers the request sets itself.
  - `body` is sent as JSON when it's an object or list, and as text when it's text. GET and DELETE send no body.
- **The answer** lands in `vars.<into>` as `status`, `headers` and `body`. A JSON body is parsed into values.
- **When it fails:**
  - Any answer other than 2xx is an error, unless its status is listed in `okStatus`. The answer is still kept, so `onError` can read it.
  - The portal doesn't follow redirects.
  - It doesn't reach private network addresses unless it was installed to allow that.
- **Limits:**
  - a call stops at the connector's `timeoutMs`;
  - an answer or body can be up to 1 MB;
  - a run makes at most 20 calls.

## Send an email from an action list

```yaml
- type: email
  to: form.email
  subject: '"We received your request"'
  text: '"Your reference is " + vars.reference'
```

- `to` is an address or a list of addresses. A run sends to at most 10 addresses, or 2 if nobody is signed in.
- `subject` and `text` are expressions.

To send through your own mail account, with a file attached:

```yaml
- type: email
  connector: town-mail
  to: form.email
  subject: '"Your certificate"'
  text: '"The certificate is attached."'
  attachments:
    folder: certificates
    names: '["adeverinta-" + vars.number + ".pdf"]'
```

- `connector`: a mail account connector.
- `attachments.folder`: the folder the files are in. `attachments.names`: an expression that gives their names, as a list.
- **Your own mail account:** with `connector`, the email goes out through one of your [mail accounts](/portal/sites/connectors/#mail-accounts), with that account as the sender, instead of through the portal's mail server.
- **Files:** `attachments` attaches up to 10 files from a [folder](/portal/console/files/), up to 10 MB in total, or 2.5 MB through Microsoft 365. The files are sent as they were when the run ended, even if they change before the email leaves. Only the folder's editors can attach its files, so if a visitor sends a form that attaches files, the action fails and nothing is sent.

## A text message and a Slack post

`sendSms` sends a text message through Twilio or Clickatell, and `slackMessage` posts to a Slack channel, each through its own connector. Their limits are listed under [Text messages and Slack](/portal/sites/connectors/#text-messages-and-slack).

```yaml
- type: sendSms
  connector: sms
  to: form.phone
  text: '"Cererea " + vars.number + " a fost înregistrată."'
- type: slackMessage
  connector: team
  text: '"Cerere nouă: " + vars.number'
```

Here's a Twilio account in `connectors/sms.yaml`, and a Slack webhook in `connectors/team.yaml`:

```yaml
name: { ro: SMS primărie, en: Town texts }
kind: sms
provider: twilio
from: "+40700000000"
accountSid: ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

```yaml
name: { ro: Echipa, en: Team }
kind: slack
```

- `provider`: `twilio` or `clickatell`.
- `from`: the sender. That's an international number, or for Twilio a Messaging Service's SID (`MG…`), or for Clickatell a sender name of 3 to 11 letters and digits.
- `accountSid`: Twilio's account SID, as Twilio's console shows it.
- Set Twilio's auth token or Clickatell's API key under **Connectors**. **Test** reads the account without sending anything.
- A connector of kind `slack` is a Slack incoming webhook. Create one in Slack for the channel, then paste its address, `https://hooks.slack.com/services/…`, under **Connectors**. There's no Test for it, because a test would show up in the channel.


## A push notification

`sendPush` sends a push notification to a mobile app's devices through Firebase Cloud Messaging or Pushwoosh. Its limits are listed under [Push notifications to a mobile app](/portal/sites/connectors/#push-notifications-to-a-mobile-app).

```yaml
- type: sendPush
  connector: app
  to: vars.devices
  title: '"Cererea " + vars.number'
  text: '"A fost înregistrată."'
  link: '"https://primaria.ro/cereri/" + vars.number'
```

- `to`: one device's push token, or a list of them.
- `link`: optional. An https address the app can open, sent as `data.link` through Firebase and as `link` through Pushwoosh.

In `connectors/app.yaml`, either a Firebase project or a Pushwoosh application:

```yaml
name: { ro: Aplicația primăriei, en: Town app }
kind: mobile
provider: firebase
project: primaria-app
```

```yaml
name: { ro: Aplicația primăriei, en: Town app }
kind: mobile
provider: pushwoosh
application: ABCDE-12345
```

## Hashes, signatures and random values

| Type | What it does | Takes |
|---|---|---|
| `hash` | A sha256, sha384 or sha512 hash | `algorithm`, `from`, `encoding` (`hex` or `base64`), `into` |
| `hmac` | A signature with a `secret` connector's key, at least 32 bytes long | `connector`, `algorithm`, `from`, `encoding`, `into` |
| `randomToken` | 16 to 64 random bytes, as text | `bytes` (32 when left out), `into` |
| `uuid` | A random id | `into` |

`hmac` signs whatever the list gives it, so don't sign what a visitor typed unless that's what you intend.

## A mail account's file

In `connectors/<id>.yaml`, a Microsoft 365 account:

```yaml
name: { ro: Poșta primăriei, en: Town mail }
kind: mail
provider: microsoft365
from: anunturi@primaria.ro
directory: 3f2a9c4e-0d1b-4e7a-9b5c-8d6e7f001122
clientId: 7c1e5a2b-4f3d-4c9e-8a7b-6d5e4f003344
```

- `provider`: `smtp`, `microsoft365` or `google`.
- `from`: the address the email is sent from.
- `directory` and `clientId`: Microsoft 365's directory (tenant) id and the app's id, as Microsoft Entra shows them.
- `fromName`: the sender's name, in Romanian and English (SMTP and Google only).
- `timeoutMs`: how long the service may keep the portal waiting, up to 60,000 ms. Defaults to 30,000.

An SMTP server takes `host`, `port` (587 by default) and `security`: `starttls` (the default), `tls` (port 465), or `none`, which is only for a server on your own network. Google Workspace needs only `provider` and `from`.

## A mailbox's file

In `connectors/<id>.yaml`:

```yaml
name: { ro: Cereri prin e-mail, en: Requests by email }
kind: mailbox
protocol: imap        # or pop3
host: mail.primaria.ro
folder: INBOX         # IMAP only; INBOX when left out
```

- `protocol`: `imap` or `pop3`.
- `host`: the mail server.
- `folder`: the folder to read. IMAP only; defaults to `INBOX`.
- **Port:** defaults to 993 for IMAP and 995 for POP3.
- **Security:** `tls` by default. IMAP also takes `starttls`. The mail server needs a certificate the portal trusts. `none` only works for a server on your own network, and only if the portal allows it.

## A SQL database's file

In `connectors/<id>.yaml`:

```yaml
name: { ro: Baza SIUI, en: SIUI database }
kind: sql
engine: postgres       # postgres, sqlserver, mysql or oracle
host: db.primaria.ro
port: 5432             # the engine's usual port when left out
database: siui         # for Oracle, the service name
schema: public         # optional: the default schema
security: tls          # or none, for a server of your own network
caCertificate: |       # optional: only for your own authority's certificate
  -----BEGIN CERTIFICATE-----
  ...
  -----END CERTIFICATE-----
allowWrites: false     # true lets actions and sources change data
maxRows: 1000          # 1 to 10,000; 1,000 when left out
timeoutMs: 10000       # milliseconds, at most 60,000; 10,000 when left out
```

- `engine`, `host`, `database`: required. `port` defaults to 5432 for `postgres`, 1433 for `sqlserver`, 3306 for `mysql` (which also works for MariaDB) and 1521 for `oracle`.
- `schema`: a default schema made of letters, digits and `_ $ . -`, up to 128 characters. The same rule applies to `database`.
- `security`: `tls` by default. Use `none` only for a server on your own network, where the portal allows it.
- `caCertificate`: PEM text, with one or more certificates.
- `allowWrites`: `false` by default. Set it to `true` if a [source's](/portal/developer/data-sources/#a-sql-source) add and remove queries, or a [database action](/portal/developer/data-sources/#database-actions) in `write` mode, need to change data.
- **Credentials:** `username` and `password`, set in the console under **Connectors**. They never go in the file.
- A connector that each person connects with their own account can't be used for a source, because sources read as the portal.

## A bucket's file

In `connectors/<id>.yaml`:

```yaml
name: { ro: Arhiva în cloud, en: Cloud archive }
kind: bucket
endpoint: https://s3.eu-central-1.amazonaws.com
bucket: primaria-archive
region: eu-central-1
```

- `endpoint`: the service's address, `https://` plus a host, with no path. For Cloudflare R2, that's `https://<account id>.r2.cloudflarestorage.com`.
- `bucket`: the bucket's name, as the service shows it.
- `region`: the bucket's region. Defaults to `auto`, which is what R2 expects.
- `virtualHosted`: `true` to reach the bucket as its own host (`primaria-archive.s3.example.com`). Without it, the bucket goes in the path, which most services accept.
- `timeoutMs`: how long one request waits, up to 60,000 ms. Defaults to 30,000.

A bucket connector takes no `baseUrl`, `auth`, `test` or `perUser`, because only the portal itself uses it.

## A file server's file

In `connectors/<id>.yaml`, an SFTP server:

```yaml
name: { ro: Server registratură, en: Registry server }
kind: ftp
protocol: sftp
host: sftp.primaria.ro
hostKey: SHA256:f2IO2+GZU5y3N8JriSY+2TfVUBjyih6+yr7OnJVUFt8
directory: /registratura
```

- `protocol`: `sftp`, or `ftp` for FTP and FTPS.
- `host`: the server's name or address, with no scheme or port.
- `hostKey`: the server's key fingerprint, as `ssh-keygen -lf` prints it, or a list of up to five.
- `directory`: where the actions' paths start. Without it, they start wherever the server puts you after sign-in.
- `auth: key` signs in with a private key instead of a password.
- `port`: defaults to 22 for SFTP.
- `timeoutMs`: how long the server may keep the portal waiting, up to 60,000 ms. Defaults to 10,000.

An FTPS server:

```yaml
name: { ro: Server FTP, en: FTP server }
kind: ftp
protocol: ftp
host: ftp.primaria.ro
security: starttls
```

- `security`: `starttls` (the default) secures the connection after it opens. `tls` secures it from the start, on port 990. `none` sends everything unencrypted, and is only for a server on your own network.

A file server connector takes no `baseUrl`, `test` or `perUser`, because only the portal itself uses it.

## A test that mocks the service

In a flow's file (`flows/<id>.yaml`), under `tests`:

```yaml
tests:
  - name: finds the client
    inputs: { id: "7" }
    mocks:
      crm:
        - method: GET
          path: /clients/7
          body: { name: Ana }
    expect:
      outputs: { name: Ana }
```

- `mocks`: for each connector, the answers its web calls receive, matched by `method` and `path`.
- `body`: what the mock answers.
- `expect`: what the test must see.

A mock matches the call's method and path, ignoring the query. Any call that no mock answers fails the test. In a test, `hmac` signs with a fixed test key, never the connector's secret.
