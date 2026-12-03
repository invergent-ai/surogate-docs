---
title: Directories
description: Let people sign in with their Active Directory or LDAP account, and bring the people list over from the directory.
---

**Directories** connects the portal to your organisation's Active Directory or another LDAP directory. Once it's set up, people sign in to the console with the username and password they already use at work, and the portal keeps its list of people in step with the directory. You need to be an administrator to set it up.

![The Directories page: the Corp AD directory with when it was last synced, and the SCIM provisioning card.](../../../../assets/screenshots/portal-directories.png)

## Add a directory

1. Press **New directory** and choose **LDAP** or **Active Directory**.
2. Fill in **Name** and **Slug**. The name is what the console shows; the slug is a short name in lower-case letters, digits and hyphens.
3. **Server URL** is the directory's secure address, such as `ldaps://dc.example.ro`. A plain `ldap://` address only works if you tick **Use StartTLS**, so passwords never travel unencrypted. If the server's certificate comes from your organisation's own certificate authority, paste that authority's certificate into **CA certificate**.
4. **Service account DN** and **Service account password** belong to an account the portal uses to look people up. It only needs permission to read people and groups.
5. **Base DN** is where your people live in the directory, such as `ou=people,dc=example,dc=ro`. If your groups live somewhere else, set **Groups base DN** too.
6. The attribute fields show, in grey, what this kind of directory usually uses: `sAMAccountName` and `mail` for Active Directory, `uid` and `mail` for LDAP. Leave them empty unless your directory is different. With Active Directory, disabled accounts are left out.
7. **Create users at sign-in and sync**: when this is on, anyone in the directory can sign in, and gets an account the first time they do. When it's off, only people who already exist in the portal can sign in through the directory.
8. **Link existing users by email**: if someone's email already belongs to a portal user, they sign in as that user. Administrators are never linked this way. Link them on their user page instead (see [Users](/portal/console/users/#linked-accounts)).
9. Press **Add directory**.

## Test and sync

Open the directory and press **Test connection**. The console tells you how many people the user filter finds, or why it couldn't connect:

| Message | What to check |
|---|---|
| **The server cannot be reached.** | The server URL, and that the directory accepts connections from the portal. |
| **The secure connection failed: check the address and the CA certificate.** | That the name in the URL matches the server's certificate, and that the CA certificate is pasted in. |
| **The service account's DN or password was refused.** | The service account DN and password. |
| **The search failed: check the base DN and the filter.** | The base DN, the groups base DN and the user filter. |

![A directory open in the console: Test connection says it finds 3 users, and its group mappings are below.](../../../../assets/screenshots/portal-directory-test-mappings.png)

Press **Sync now** to bring everyone the filter finds into the portal. New people are added, names and emails are updated, and people who are no longer in the directory are disabled. Anyone without an email in the directory is skipped, and the console tells you how many were skipped and why. If someone's directory email already belongs to another user, they keep their old email, and the console mentions it. A sync that finds nobody changes nothing.

As a safety check, if a sync would disable more than half of the directory's people, the console asks you first. Check the directory's settings, and if they're right, press **Sync anyway**.

Someone an administrator disabled stays disabled, whatever the directory says.

## Signing in through a directory

As soon as a directory is on, the sign-in page asks for **Email or username**. People type their directory username or their email, then their directory password. After 4 wrong passwords in 15 minutes, the portal stops passing that person's password to the directory for a while, so it never gets their directory account locked.

For people from a directory, the directory manages their name and fields, and they have no portal password. They change their password wherever they normally do at work.

## Delete a directory

Open it, press **Delete directory**, and confirm. Its people stay in the portal, but they lose the groups and roles the directory gave them and can no longer sign in through it.
