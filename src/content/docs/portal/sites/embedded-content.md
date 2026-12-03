---
title: Embedded content
description: Show a report or a dashboard of another tool in a frame on a page, from addresses the site's administrators allow.
---

The **Embedded content** block shows another tool's page inside a page of your site, such as a dashboard from your reporting tool.

The portal only shows addresses the site's administrators have allowed. It adds nothing to the address: no sign-in, no token, nothing about the person looking. Who may see the report, and what they see in it, is up to the reporting tool.

## Allow addresses

Administrators keep the list of allowed addresses. Under **Sites**, open a site's **Settings** and go to **Embedded content**.

![The Embedded content part of a site's settings: two allowed addresses, Public reports at https://example.com/ marked for public pages, and Reporting dashboards at https://answers.example.ro/dashboard/.](../../../../assets/screenshots/portal-embed-site-settings.png)

1. Press **Add address**.
2. Give it a **Name**, so you can tell it apart.
3. Write its **Address prefix**: `https://`, the host, and, if you want to narrow it down, a path ending in `/`. The block can then show any address that starts with this prefix. For example, `https://answers.example.ro/dashboard/` allows `https://answers.example.ro/dashboard/12` but not `https://answers.example.ro/admin/`.
4. Tick **Public pages may use it** only for addresses that are safe for anyone to see. If you leave it unticked, only pages that need a sign-in can show it.
5. Save the site.

The portal's own address is never allowed. A frame showing the portal's own address would share its cookies and scripts, so saving the site is refused with "The portal's own address cannot be embedded". Such an address isn't shown even if it was saved earlier or came in by uploading the files.

A site can list up to 50 addresses. Addresses are matched the way the browser reads them: the host regardless of upper or lower case, the same port, and the path word by word. So `https://answers.example.ro.evil.example/` and `https://answers.example.ro/dashboardX` don't fall under `https://answers.example.ro/dashboard/`. An address with a login in it, or with an encoded slash, is never allowed.

If you remove an address that pages still show, the console first tells you which pages.

![The Embedded content part of a site's settings after Public reports was removed: a notice names the page /rapoarte, with a box "Also take the Embedded content blocks off those pages when I save".](../../../../assets/screenshots/portal-embed-remove-also.png)

- **Tick the box** and save: in the same save, the portal removes the Embedded content blocks that show the address from those pages. Everything else on the pages stays.
- **Leave it unticked** and the save is refused, naming the pages, until you change their blocks or put the address back.

Either way, you don't have to open each page first.

## Put the block on a page

On [Pages](/portal/console/pages/), open the page, press **Add** in a part, and choose **Embedded content**. Then fill in its settings:

- **Address:** the address to show. It must start with one of the site's allowed addresses. As you type, the console tells you if it doesn't.
- **Title:** shown above the frame, and read out by screen readers. Fill it in for each language.
- **Height (pixels):** 200 to 4,000. If you leave it empty, it is 800.
- **Show the link Open in a new window:** on by default. The link gives people a way round it when the other tool refuses to be shown in a frame.

![The Embedded content block's settings in the page editor: the address https://example.com/, a title in each language, a height of 420 and the link to a new window.](../../../../assets/screenshots/portal-embed-block-settings.png)

![The same block with an address the site does not list: the field is red and says "The address is not in the site's allowed list."](../../../../assets/screenshots/portal-embed-block-refused.png)

As with any block, you choose who sees it with **Who sees this block**. Someone the block isn't meant for sees no frame, and the page leaves no gap for it.

## What people see

People see the title, the other tool's page in a frame as wide as the part of the page, and **Open in a new window** below it.

![A public page of the demo site with the title "Public report" and, under it, the page of the allowed address in a frame.](../../../../assets/screenshots/portal-embed-page.png)

- **A page anyone may see** can show only addresses marked **Public pages may use it**. Saving anything else is refused. So is making a page or a site public while one of its blocks shows an address that isn't marked, and the message names the block.
- **An address no longer allowed** isn't shown to visitors at all. People who edit the block see "The address is no longer allowed on this site." in its place.
- **A preview** shows what anyone may see, so it shows the frame only for addresses marked for public pages.
- **Dashboards people arrange for themselves** can't offer this block, because it has settings that must be filled in first.

## When the frame stays empty

The portal can't tell when the other tool refuses to be shown in a frame. The browser just shows an empty frame or an error. There are two usual causes:

- The other tool doesn't allow the portal's address to frame it. In your reporting tool, add the portal's address to the origins that may embed it (BigConnect Answers calls them **Authorized origins**).
- The other tool signs people in with a cookie, which the browser has to keep from inside a frame on another site. Signing in through the same single sign-on as the portal solves this.

The link **Open in a new window** always works, so keep it on until the frame does.

## What the portal does for safety

- The frame gets only the rights it needs: it may run scripts, send forms, open pop-ups and download files (so a report's export works), and nothing more.
- The page tells the browser exactly which origins it may frame: those of the reports it shows, its own host, and the origins of the approved apps it loads, so an app's own frame keeps working. Nothing else can be framed.
- The address is checked when the page is saved, and again every time the page is shown, so taking an address off the list takes effect at once.

For the files behind it, see [Developer: Embedded content](/portal/developer/embedded-content/).
