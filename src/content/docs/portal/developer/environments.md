---
title: Environments
description: The environments file that names the portals a portal sends versions to, and the connector that holds each key.
---

This is the configuration behind [Environments](/portal/sites/environments/). That page explains how you send a version from one portal to another, what travels with it, and how the key is made.

## The environments file

You list the environments in `environments.yaml`, at the top of the portal's files:

```yaml
production:
  name: { ro: Producție, en: Production }
  url: https://portal.primaria.ro
  key: production-key
```

The key's connector lives in a file of its own, `connectors/production-key.yaml`:

```yaml
name: { ro: Cheia pentru Producție, en: Key for Production }
kind: secret
```

Here is what each key means and the rules it follows:

- The id (`production`) names the environment. Use lowercase letters, digits and dashes, and start with a letter. You can have at most 10 environments.
- `name` is what the console calls it, in Romanian, English or both.
- `url` is the other portal's address, with no path. Inside the same cluster you can also use its service address, such as `http://portal.portal.svc`.
- `key` is the secret [connector](/portal/developer/connectors/#a-connectors-file) of this portal that holds the key Production accepts versions with, here `production-key`.

The key only opens for the address that `environments.yaml` names, so if the address changes, set the key again. It is used for sending versions and nothing else: no action can use it, and Keel, the DMS and agents can't name it either.

Once the file is published, make the key as described in [Make the key](/portal/sites/environments/#make-the-key). Then, on Test, open **Connectors** and set the key's value as the secret of the connector `environments.yaml` names.
