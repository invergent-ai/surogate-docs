---
title: Tenants
---

A tenant is a separate portal in the same install, with its own addresses, users, sign-in and settings. The **Tenants** page is for **install administrators**, on the main portal's console.

![The Tenants page: the default tenant and Romgaz.](../../../../assets/screenshots/portal-tenants.png)

The list shows every tenant. The one marked **Default tenant** is the main portal. It answers on every address that no other tenant has claimed.

## Create a tenant

1. Press **New tenant**.
2. Fill in the **Slug**: a short name in lower-case letters, digits and hyphens that starts with a letter, such as `primaria-sector-1`.
3. Fill in the **Name**: the tenant's name, as people know it.
4. Press **Create tenant**.

## Sites and addresses

Open a tenant to see its **Sites**. A site answers at one or more addresses, each a domain name with an optional path such as `/intranet`.

1. Press **New site** and give it a **Slug** and a **Name**.
2. Under the addresses, type a **Host** such as `www.example.ro` and, if you need one, a **Path prefix**. Press **Add address** to add more.
3. Press **Create site**.

The tenant's console is then at `/_portal/admin/` on these addresses, and that's where its administrators sign in.

## Site files

### Kept by the portal

The portal keeps every tenant's site files itself, including your own tenant's. Each saved change becomes a version that the tenant's administrators can see and undo on their [Versions](/portal/console/versions/) page. The card says **Kept by the portal** and shows since when the site has been live.

- **Make the newest version live** reads the files again and puts the newest version live. The card then tells you whether it went live, or what is wrong with it. It also asks each app what it offers. If an app can't be reached, or offers something wrong, the pages stay as they were.
- A tenant whose files the portal doesn't keep yet, such as one made while the store was not answering, has **Keep its files**. The portal takes the files that are live now as the first version and keeps every change from then on. The site itself stays as it is.

## Give a tenant an administrator

A new tenant has no users yet. Give it its first administrator from the tenant's page:

1. Open the tenant and press **Add administrator**.
2. Type their **Email** and **Name** and press **Add administrator**.
3. For a new person, the console shows a **First password**, once only. Press **Copy** and pass it on over a safe channel. They sign in on the tenant's console, and an administrator there can set a different password from [Users](/portal/console/users/#password).

If the email already belongs to a user of the tenant, that user becomes an administrator and keeps their password. A disabled account is enabled again.

The main portal (the default tenant) has no **Add administrator** button. Its administrators are install administrators, made on its own [Users](/portal/console/users/#roles) page.

You can do the same from the command line: see [Developer: The command line](/portal/developer/command-line/#tenants).
