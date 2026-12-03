---
title: RSA keys and DKIM checks
description: The generateRsaKeys and verifyDkim actions, and a web connector signing in as a Google Cloud service account, as the site's configuration writes them.
---

This page shows how the site's configuration writes these actions. For what they do and their limits, see [RSA keys and DKIM checks](/portal/sites/security/) and [Connectors: Google APIs](/portal/sites/connectors/#google-apis).

## Make a key pair

```yaml
- type: generateRsaKeys
  bits: "2048"
  keepIn: dkim-key
  into: keys
```

`keepIn` names a secret connector (`kind: secret`) where the private key is sealed away. `into` receives `{publicKey, dkimRecord}`. `bits` is an expression that gives 2048, 3072 or 4096. Leave it out and you get 2048.

## Check a DKIM record

```yaml
- type: verifyDkim
  domain: vars.domain
  selector: "'mail'"
  publicKey: vars.keys.publicKey
  into: dkim
```

`into` receives `{found, records, revoked, matches, record}`. If you don't give a `publicKey`, `matches` is null.

Neither action is allowed in a form with `public: true`, or in an endpoint with `access: public` or a `cache`. The portal refuses it with `security_public`.

## A Google service account connector

In `connectors/sheets.yaml`:

```yaml
name: { ro: Foi, en: Sheets }
kind: http
baseUrl: https://sheets.googleapis.com/v4
auth:
  type: google
  scopes:
    - https://www.googleapis.com/auth/spreadsheets
  subject: ana@primaria.ro
```

- `baseUrl` must be https on `googleapis.com`.
- `scopes` holds 1 to 20 scopes.
- `subject` is optional: the Workspace person the connector acts as.
- `perUser` isn't accepted here.
- A connector with a `subject` can never be called from anything everyone can reach. The portal refuses that with `google_public`.
- Its credential is `serviceAccountKey`, the key's JSON file, which you set in the console.

## Encrypt and decrypt

```yaml
- type: aesEncrypt
  connector: cheie-cnp          # a secret connector of 32 bytes in base64
  text: form.cnp
  aad: "'responsabil-1'"        # optional associated data
  inputEncoding: text           # or base64
  into: cnpCriptat
- type: aesDecrypt
  connector: cheie-cnp
  text: vars.cnpCriptat
  aad: "'responsabil-1'"
  outputEncoding: text          # or base64
  into: cnp
- type: rsaEncrypt
  connector: rsa-insp           # a secret connector with the pair; or publicKey: "-----BEGIN PUBLIC KEY-----…"
  text: form.mesaj
  into: sigilat
- type: rsaDecrypt
  connector: rsa-insp
  text: vars.sigilat
  into: mesaj
```

A few rules apply to all four:

- `connector` is a reference, never an expression.
- AES output is the base64 of `IV(12) ‖ ciphertext ‖ tag(16)`. RSA uses OAEP with SHA-256.
- `rsaEncrypt` takes either `connector` or `publicKey`, not both.
- `aesDecrypt` and `rsaDecrypt` are refused in a public form or endpoint. They take an optional `who`: an expression for a list of up to 20 principals (`"['group:HR', 'user:ana@example.ro']"`). Only those principals may read the text.
- The decrypted text never shows up in plain form afterwards. The portal replaces it with `[sensibil]` in the run's log, in its errors and in the outcome kept in the history.

