---
title: RSA keys and DKIM checks
description: Make an RSA key pair, with the DKIM record that publishes it, and check that a domain publishes the DKIM record it should.
---

The portal's **Security** extension makes keys and checks DNS records. Both of these run for jobs and administrators only, so a form anyone may send, or an endpoint anyone may call, cannot use them. Like every extension, it is open to every tenant of the portal.

## Make an RSA key pair

**Make an RSA key pair** makes a new key pair. The private key is sealed away in a **secret connector** that you create for it on **Connectors** and name in the step. It never appears in the run, its log or its answer. The step keeps the public key, in PEM, and the DKIM record that publishes it (`v=DKIM1; k=rsa; p=…`). Keys are 2048 bits unless you ask for 3072 or 4096.

- Making a key again replaces the one kept in that connector.
- A DKIM record is longer than 255 characters, so your DNS host splits it into several strings, or asks you to.
- Larger keys take longer to make. A portal makes one at a time per site, and at most 20 an hour.

## Check a DKIM record

**Check a DKIM record** reads the record a domain publishes for a selector, at `<selector>._domainkey.<domain>`, and keeps:

- **found**: whether there is a DKIM record;
- **revoked**: whether its key was withdrawn (an empty `p=`);
- **records**: how many DKIM records the selector has;
- **matches**: whether its one record holds the public key you expected. Keys are compared as keys, however they are written (PEM, or the base64 a DKIM record holds). If you give no key, this is empty. If there are several records, it is false, because a verifier may read any of them;
- **record**: the record as published, up to 1,000 characters.

RSA and Ed25519 keys can be read. If DNS fails or does not answer in time, the step fails instead of saying there is no record. Names that are not public DNS names (`localhost`, `.local`, `.internal`) are refused.

## Encrypt and decrypt with AES and RSA

Four actions under **Security** protect data that must not be readable in the clear. Their keys always live in **secret connectors**: an action names the connector, and the key never appears in a form, an expression, a run's log or an answer.

- **Encrypt with AES** and **Decrypt with AES** use AES-256-GCM. The key is a secret connector holding 32 random bytes in base64, which you enter in the secret connector's **Set credentials** form. The text to encrypt is an expression (text, or base64 for bytes). **Associated data** is optional text that must match when you decrypt. The answer is the base64 of the 12-byte IV (new for every encryption), the encrypted text and the 16-byte tag, one after the other, so another system can read it. Decrypting gives the result as text or as base64.
- **Encrypt with RSA** and **Decrypt with RSA** use RSA-OAEP with SHA-256, with keys of 2048, 3072 or 4096 bits. The text is encrypted for the key pair a secret connector holds (made by **Make an RSA key pair**), or for a public key you paste in (a public key is not secret). Decrypting needs the private key from a secret connector, and nothing else will do. The text to encrypt can be at most the key's size in bytes minus 66, which is 190 bytes with a 2048-bit key. Anything longer fails with "The text is too long for RSA; use AES."

Plain texts can be at most 1 MB. Decrypting with a wrong key, a changed byte or different associated data only says "The data cannot be decrypted." and nothing more. A key of the wrong length makes the action fail when it runs.

- **Who may:** encryption works in any form, flow, endpoint or job. Decryption works in jobs, in flows, and in forms and endpoints that people sign in to. In a form anyone may send or a public endpoint, it is refused as soon as the file is saved.
- **Who may read it:** the decrypting actions take an optional **Who may read the text**, a list of up to 20 principals such as `group:HR` or `user:ana@example.ro`. Only a person on the list can read the result (a job reads as the person it runs as). Anyone else fails with "You are not allowed to read this text." Without the list, anyone who may run decryption, as described above, can read it.
- **The text decrypted is sensitive:** a **Write in the log** step that reads it writes `[sensibil]` instead, and so does an error that names it. A message or an answer that shows it shows it to the person it is meant for, but the copy kept in the run's history has `[sensibil]` instead. The value is still available to the steps that follow.
