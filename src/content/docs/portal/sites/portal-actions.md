---
title: Administering the portal from actions
description: Make, change and remove the portal's own pages, sites, blocks, folders and roles from a job or a form for administrators, as one version that Undo can take back.
---

The **Portal administration** actions let an action list do what an administrator does in the console: make a page, add a block to it, make a folder and say who may use it, or give someone a role. A yearly job could make next year's page and a folder for its archive, and a form for administrators could make a site for a new office.

![The job pagina-anului's Actions tab with Make a page open: the address of the page, the page template, who sees it, the title in each language, the site, and the name the answer is kept as.](../../../../assets/screenshots/portal-job-portal-actions.png)

## How they work

- **The same way as the console.** Each action checks what the console checks and refuses what it refuses, with the same message, which you find in `error.message` of the action. A change that would break the site is refused.
- **One version for a whole run.** All the changes a run makes are saved together as one version, written when the run ends well and described as "From job … : …". **Undo** in **Versions** takes the whole thing back. If the run fails, nothing is written, so a job that makes a page and then fails to add a block to it leaves no page behind. A later action can read what an earlier action in the same run made.
- **At most 20 changes** to the portal in a run. If someone else saved the site in the meantime, the run fails with "Someone saved this site meanwhile" and you can try it again.
- **Who may run them.** A **job** can run them only when **Runs as** is an administrator. A **form or endpoint** can run them only when the person sending it is an administrator, checked at the moment it runs. Otherwise the action fails with "You are not allowed to do this." and the refusal goes in the audit log. These actions are never allowed in a form anyone may send or in a public endpoint, and a job started by anything but time cannot use them.
- **Audit and review.** Each change appears in the audit log as done **by an action**, and names the job, form or endpoint. Proposed changes lists these actions among the things to look at closely.

Only administrators can go back over a version that adds or removes code (by undoing it or restoring an older version), just as only they can save that code.

The actions that only read (**Read a page**, **Read a portal (a site)**, **Read a text block's HTML**) run anywhere, and return only what the person may see.

## Pages

- **Make a page:** give the site, the address (`/` or lower-case words joined by hyphens), a title in each language, and who sees and who edits it. You can also give a layout or a **page template** to start from, whose blocks and style are copied. It keeps `{site, path}`.
- **Change a page:** change its title (only the languages you give change), layout, description, who sees and edits it, or its address. A new address that another page already has is refused.
- **Remove a page:** the home page is never removed, and neither is a page that has pages under it ("The page has pages under it."). Nothing is removed in a cascade.
- **Read a page:** keeps its site, address, title, layout, description, `parts` (each with its blocks: `id`, `kind` and `settings`) and who sees it. Blocks the person may not see are left out. Only administrators get the list of who sees the page, because it names people and groups; anyone else gets nothing there.

## Portals (sites)

- **Make a portal:** give a name in each language, one of the portal's own hosts, a path on it, the languages and who sees it. You can also choose **Copy the structure of this site**, which copies its pages, layouts, fragments, templates and design as they are. A portal has at most 50 sites. It keeps `{site, url}`.
- **Change a portal:** change its name, languages, home page, who sees and edits it, and its description.
- **Remove a portal:** refused while a job uses the site, and when it is the only site with an address.
- **Read a portal:** keeps its id, name, languages, home page, who sees it and the addresses of its pages. A portal the person may not see does not exist as far as they can tell, and pages they may not see are left out of the list. Only administrators get who sees it. As long as the site has not changed, reading reuses the files as they were read a moment ago, so a page that many visitors' forms read does not go back to the store every time.

## Blocks

Every block has an **id** that never changes, and the actions refer to blocks by it. **Add a block to a page** takes the site, the page, the part of its layout (the first part if left out), the position (**At the start**, **At the end**, or **After** a block's id) and the **kind**: a **text** (HTML, in each language), a **widget of the portal** (with its settings), a **form** or a **fragment**. It keeps `{blockId}`. **Change a block** changes its settings, its text in the languages given, or who sees it. **Remove a block** removes it by its id. Text goes through the same checks as **Edit as HTML**: a `<script>`, or anything else a block cannot hold, is refused and never reaches the page. **Read a text block's HTML** keeps the cleaned HTML of a text block or a fragment, and its text without the tags.

## Folders

- **Make a folder:** give an id, a name in each language, **Public** or **Secure**, who sees and edits it, and what to do **If it exists** (fail with an error, or use the existing one).
- **Change who may use a folder:** for **who sees** and **who edits**, replace the list, add to it or remove from it, and make the folder public or not. A secure folder with no one left in **Who sees it** is for its editors only; it never becomes public. A person named by email must already exist, because an action never creates a person. Making a folder public is recorded as a separate event in the audit log.
- **Remove a folder:** refused while it holds files ("The folder holds files: move or remove them first."), or while a form or an action names it.

## Roles and people

**Give or take roles** gives a person some roles and takes away others, by their email, as the console does. A run never gives a role it does not hold itself, and never leaves the portal without an active administrator. Roles that a directory gives are not taken away. **Make a role**, **Change a role** and **Remove a role** work with the roles an organisation defines. A portal that has only the two fixed roles says "no roles of its own to define". A role can carry no right that its maker may not give. Where the roles store cannot tell what the person holds, the role is made with no rights at all. Deleting a person is covered in [Managing people from steps](/portal/sites/people-actions/).
