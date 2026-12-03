---
title: Group mappings
description: Turn your directory's or identity provider's groups into portal groups and roles.
---

A group mapping turns a group someone belongs to elsewhere into a portal group or role. For example, you can give everyone in the directory group `cn=editors,ou=groups,dc=example,dc=ro` the portal group **Editors**, and everyone in `cn=portal-admins,...` the **Administrator** role. You then manage membership in one place, your directory, and the portal follows.

Each directory and each sign-in provider has its own mappings, at the bottom of its window.

1. Press **Add mapping**.
2. Type the outside group. For a directory, that's the group's DN. For a provider, it's the group's name or ID, exactly as the provider sends it.
3. Choose the portal group or role it should give.
4. Press **Save mappings**. The console won't save a row with only one half filled in, so complete it or remove it.

While a directory has unsaved mappings, **Sync now** waits until you save. If you close the window with unsaved mappings, the console asks before discarding them.

Upper and lower case don't matter, and neither do spaces after the commas in a DN.

## When mappings apply

- A directory's mappings apply every time someone signs in through it, and at every sync.
- A provider's mappings apply every time someone signs in through it. The provider has to send the groups, so set **Groups claim** (OpenID Connect) or **Groups attribute** (SAML) on the provider.

Each time, the person gets exactly the groups and roles their mappings give, and loses any that no longer apply.

Changing or removing a mapping takes its group or role away at once from everyone the directory or provider gave it to. Anyone who still qualifies gets it back at their next sign-in, or at the directory's next sync.

## Mapped and hand-given access

Mappings never touch the groups and roles an administrator gives by hand. On a user's page, the **Roles** card shows hand-given roles as tick boxes. Below them, it lists each role a directory or provider gives, with that source's name.

A group's **Members** card marks members a directory added as **From** the directory, and only the directory can take them away. If someone was added both by hand and by a directory, they're listed once, marked **From** the directory.

The portal always keeps at least one active administrator, so a mapping never takes the role from the last one.
