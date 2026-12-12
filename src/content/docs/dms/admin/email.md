---
title: E-mail
sidebar:
  label: E-mail
---

This page is for administrators: what to set so the DMS can send mail, and what people see until you do.

The DMS sends mail through one mail server of your institution: documents that people send, the reply to whoever wrote to the institution, the automatic mail of a reply at approval, and the receipt that a capture flow sends to the sender of what it registers. It is off until you name the mail server.

## What to set

Your IT team sets these once, in the settings of the installation:

- **The mail server**: its host name or address and its port (587 by default).
- **The encryption**: `starttls` (the connection opens in the clear and is upgraded, port 587), `tls` (encrypted from the first byte, port 465) or `none`. Use `none` only for a server on the same cluster as the DMS, never with a user name.
- **The account**: a user name and a password, both or neither.
- **The sender address**: required with a server. It is the sender of every message and the address a bounce returns to. Replies from recipients go there too, except for a document that a person sends, which asks for answers to the person's own address.
- **A private authority's file**: when the mail server's certificate comes from your institution's own authority, the file the certificate chains to.
- **The largest attachment**: 20 MiB unless changed, up to 50 MiB. A larger file is refused and the person sends a link instead.

A link in place of the file needs the public address of the DMS and a signing key to be set. Without them the DMS answers that links are not set up and the person sends an attachment.

The network around the DMS is closed by default. Ask your IT team to open it toward the mail server, naming the server's address and port; the same setting serves the mailboxes of [Capture](/dms/admin/capture-channels/).

## What people see

With mail off, **Send by e-mail** is not shown and an automatic reply says it cannot go. After you turn it on, send a document to yourself from **Send by e-mail** on its page: the message's state shows on the page as **Sending**, **Sent** or **Not sent** with the reason ([Send a document by e-mail](/dms/work/document-page/#send-a-document-by-e-mail)). With mail on, notifications are mailed too, in each person's language, as the system and not in the name of a person; [Notification settings](/dms/admin/notifications/) says how to switch kinds off and change the texts. A setting that is wrong stops the application at start with a message that names it. The audit log records that a message was queued, sent or failed, never what it said.
