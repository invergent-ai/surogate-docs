---
title: Invitations
description: The invitations block of a site's file, which says whether its editors invite people, into which groups and for which email domains.
---

This page is the configuration behind [Invitations](/portal/console/invitations/). Go there for how to invite people, what the person sees, how to follow the invitations you've sent and what happens to them later.

## Let a site's editors invite

A site's `site.yaml` decides whether its editors can invite people, which groups they can invite them into, and which email domains they can invite:

```yaml
invitations:
  editors: true
  groups: [Members]
  domains: [primarie.ro]
```

- `editors`: whether the site's editors can invite people. Leave it out and only administrators can.
- `groups`: the groups editors may invite people into, by name, 10 at most. The portal ignores any name it doesn't have.
- `domains`: if you set it, editors can only invite addresses at these email domains. Domains match exactly, so `primarie.ro` doesn't cover `mail.primarie.ro`.
