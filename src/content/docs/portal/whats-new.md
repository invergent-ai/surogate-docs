---
title: What's new
description: New features in Surogate Portal, newest first.
sidebar:
  label: What's new
---

Here's what changed in Surogate Portal, newest first. Each change links to the page that explains it.

<!-- releases -->

## December 17, 2026: Surogate Portal 0.125.3

### The agent's look in a website chat

- **A website chat shows the agent's look.** The chat on a portal page now has the agent's subtitle, logo, accent colour, welcome message, corner and suggested questions, as set in Studio. The block's own title, welcome message, colour and position still win. See [A chat for visitors](/portal/sites/assistants/#a-chat-for-visitors).

### Already in the portal, now documented

These features were already in the portal. The guide now describes them.

- **How the portal keeps things safe.** A page now says how sessions, passwords and the secrets you enter in the console are protected, and what the portal does for your visitors. See [Security](/portal/console/security/).
- **What pages give screen reader users.** The skip link, landmarks, tables and figures every page has, and what is left to you. See [Accessibility](/portal/sites/accessibility/).
- **The platform API.** Where to find its OpenAPI document, the three ways a program signs in, and the CSRF header a browser session sends. See [The platform API](/portal/developer/platform-api/).
- **Narrowing search results.** Results can be narrowed by kind, content type, category and tag, each with its count, and they show the words found, highlighted. See [Narrow the results](/portal/sites/search/#narrow-the-results). Developers: see [The search API](/portal/developer/search/#the-search-api).

## December 17, 2026: Surogate Portal 0.125.0

### A website chat that knows who is asking

- **A second agent for people who signed in.** A website chat can name another agent, and the sign-in provider the people use, so everyone who signed in through it chats with an agent that knows who they are. Everyone else keeps the first agent. See [A chat for visitors who sign in](/portal/sites/assistants/#a-chat-for-visitors-who-sign-in).
- **Programs can read a person's own records.** A new scope for OAuth clients, **Read a person's own records**, lets a program, such as a website chat's record status tool, read what one person owns, for that person and nobody else. See [Service accounts](/portal/console/service-accounts/#oauth-clients). Developers: see [Records for a service](/portal/developer/data-models/#records-for-a-service).
- **A record that keeps its case's stage.** Build, in the console, a model, a form and two jobs that keep a record's stage and decision in step with its Keel case. See [Keep a record in step with its case](/portal/sites/keel/#keep-a-record-in-step-with-its-case).

## November 17, 2026: Surogate Portal 0.123.0

### Data models that do the work

- **Calculated fields, rules and exact decimals.** Set it all up in the model's editor: fields the portal calculates for you, fields that apply only in some cases, rules between fields, rights per field and a lock on records. See [Calculated fields and checks](/portal/sites/model-logic/).
- **Lines and states.** A record can hold lines that are saved together, take a value from last month, and move between states, with a log of each move. See [Lines, values from other records and states](/portal/sites/model-lines-states/).
- **Forms bound to a model.** A form can create a model's records and open existing ones for editing. It gives you a grid for the lines, live figures and checks, and the model's states as buttons. See [Forms bound to a model](/portal/sites/model-forms/).
- **Files in records.** A new **File** field holds one file or several. Only people who may read the record can download them. See [Files in records](/portal/sites/data-models/#files-in-records).
- **Instructions on a field**, shown to the people who fill it in. See [Instructions on a field](/portal/sites/data-models/#instructions-on-a-field).
- **History and archiving.** A model can keep every version of its records and archive deleted ones, so you can restore a record or go back to an earlier version. See [History and archiving](/portal/sites/data-models/#history-and-archiving).
- **Data from your own databases.** Named SQL queries and web calls feed listings, field options and read-only models. Database actions run a query from a job, a form or a flow. See [Data sources](/portal/sites/data-sources/) and [Database actions](/portal/sites/database-actions/).
- **Maps.** Give a record a location, show a clickable map with base maps and layers, and save a map as a picture or a PDF. See [Maps](/portal/sites/maps/).

### Who may do what

- **Roles you make.** Create roles in the console, give a person several of them, and use any role in any permission. See [Roles](/portal/console/roles/).
- **Rights over some records only.** Row rules give people a verb on just some of a model's records, and you can hide fields from a role. The portal also records who acted on behalf of which entity, and why. See [Row access](/portal/sites/row-access/) and [User fields](/portal/console/user-fields/).
- **Stronger sign-in.** Password rules, a limit on wrong tries, an anti-robot check, a prompt to confirm it's you again before sensitive changes, and rules for each role. See [Sign-in policy](/portal/console/sign-in-policy/).

### Building in the console

- **Work together.** See who else is editing, work on the same page, form, flow or data model at the same time, and save the shared draft as one version. See [Working together](/portal/console/collaboration/).
- **Menus**, with submenus you order by dragging, and a choice of who sees each item. See [Menus](/portal/sites/menus/).
- **Embedded content.** Show a report or dashboard from another tool in a frame, as long as its address is one the site allows. See [Embedded content](/portal/sites/embedded-content/).
- **Keel workflows** can now be designed and published from the portal's console. See [Workflows](/portal/console/workflows/).
- **More form fields**: whole numbers, currency, phone numbers, dates, sliders, searchable dropdowns, passwords, formatted text and files. See [Form field types](/portal/sites/form-field-types/).
- **Scripts, programs and JavaScript** in jobs. See [Scripts and programs](/portal/sites/jobs/#scripts-and-programs).

## November 16, 2026: Surogate Portal 0.121.0

### Know your visitors

- **Analytics.** Count a site's visits and page views, see where visitors come from, and ask for their consent before recognising them on a later visit. See [Analytics](/portal/sites/analytics/).
- **Segments.** Group people by who they are, the pages they visited or how they visit, then show some blocks of a page only to that segment. See [Personalization](/portal/sites/personalization/).
- **Remembered and recommended pages.** A site can remember the pages people visited and recommend others. See [Remembered pages](/portal/sites/personalization/#remembered-pages) and [Recommended pages](/portal/sites/personalization/#recommended-pages).
- **A/B experiments.** Try different versions of a page's blocks on people who agreed to take part, count who goes on to reach a page or send a form, and keep the version that does best. See [Experiments](/portal/sites/experiments/).

### Operate the portal

Install administrators can see whether everything the portal depends on is responding, who gets told when something is down, the servers' warnings and errors, and which version is running. See [Operate](/portal/console/operate/).

## November 15, 2026: Surogate Portal 0.115.0

### Connect the services you already use

- **Payments.** Take payments and subscriptions through Stripe Checkout, and run jobs when a payment succeeds. See [Payments](/portal/sites/payments/).
- **CRM.** Create, read, change and find records in Microsoft Dynamics 365 and Salesforce, such as a lead from a contact form. See [CRM](/portal/sites/crm/).
- **Marketing lists.** Add people to Mailchimp or Constant Contact lists from forms and jobs, with their marketing permissions. See [Marketing](/portal/sites/marketing/).
- **Google Drive and Microsoft 365.** List, send, keep and share files from jobs, and make Google Docs from a template. See [Google Drive](/portal/sites/google-drive/) and [Microsoft 365](/portal/sites/microsoft-365/).
- **Read other sites.** Jobs can read a single web page or crawl a whole site, batch by batch. See [Web pages](/portal/sites/web-pages/).
- **Push notifications to a mobile app**, and **jobs started by a text message**. See [Push notifications to a mobile app](/portal/sites/connectors/#push-notifications-to-a-mobile-app) and [When a text message arrives](/portal/sites/jobs/#when-a-text-message-arrives).
- **Keys and DKIM.** Create an RSA key pair with its DKIM record, and check that a domain publishes it. See [Security](/portal/sites/security/).

### People and apps

- **Manage people from steps.** From forms, endpoints and jobs, you can find, invite and change people, add them to groups and unlock them. See [People actions](/portal/sites/people-actions/).
- **People's own accounts.** People can create their own accounts and reset their own passwords. See [People's own accounts](/portal/console/sign-in-policy/#peoples-own-accounts).
- **Apps in the console.** Add, change and remove apps. The form builder offers the apps' fields and option lists. See [Apps](/portal/console/apps/).

## November 14, 2026: Surogate Portal 0.100.0

### Everything in the console

Things you could only write as files before, you can now create and change in the console too:

- **Sites** and their settings, and **who sees and who edits** a site, page or block. See [Sites](/portal/console/sites/) and [Permissions](/portal/sites/permissions/).
- **The page editor** adds and sets up the portal's widgets, and lets you write text without HTML. See [Pages](/portal/console/pages/).
- **Vocabularies, libraries and folders.** See [Vocabularies](/portal/console/vocabularies/), [Libraries](/portal/console/libraries/) and [Folders](/portal/console/folders/).
- **Forms' actions, API endpoints, jobs, logic flows and their tests, contracts and named values.** See [Forms](/portal/sites/forms/), [Endpoints](/portal/sites/endpoints/), [Jobs](/portal/sites/jobs/) and [Flows](/portal/console/flows/).
- **Connectors, data models, guides and integrations** with Keel, the DMS and agents. See [Connectors](/portal/console/connectors/), [Data](/portal/console/data/), [Guides](/portal/console/guides/) and [Integrations](/portal/console/integrations/).
- **Environments and the data console.** See [Environments](/portal/sites/environments/) and [Data console](/portal/console/data-console/).

### Files and messages

- **File management.** Copy, move and rename files, create and unpack ZIP archives, resize images, and exchange files with FTP, FTPS and SFTP servers. See [File management](/portal/sites/file-management/).
- **Mail, texts and Slack.** Send mail with attachments, text messages and Slack posts from forms and jobs. See [Connectors](/portal/sites/connectors/).

## November 13, 2026: Surogate Portal 0.75.0

### More for a site's people

- **Wikis and knowledge bases**, with each article's history and a search. See [Wiki](/portal/sites/wiki/).
- **Calendars** that people can add to their own calendar apps. See [Calendar](/portal/sites/calendar/).
- **Announcements and polls.** See [Announcements](/portal/sites/announcements/) and [Polls](/portal/sites/polls/).
- **Site invitations.** Invite people to a site by email. They accept through the link in it. See [Invitations](/portal/console/invitations/).
- **Notifications in the browser**, for people who turn them on. See [Notifications](/portal/sites/notifications/).

### Documents and fields

- **Document actions.** Create and read PDF, Word, Excel and CSV files and barcode images. See [Document actions](/portal/sites/document-actions/).
- **New form fields**: a barcode or QR code, a barcode scanner, an IBAN and a signature pad. See [Extension form fields](/portal/sites/form-fields/).
- **Folders kept in a bucket.** A folder's files can now live in S3-compatible storage. See [Files](/portal/console/files/).

## November 12, 2026: Surogate Portal 0.67.0

### Versions you can go back to

- **Version history.** Every saved change to a portal's sites is a version you can open, compare, undo or go back to. See [Versions](/portal/console/versions/).
- **Send a version to another environment**, such as from Test to Production, for its administrators to approve. See [Environments](/portal/sites/environments/).

### Conversation on the site

- **Comments, ratings and moderation.** People can comment on a page or entry, rate it from 1 to 5, and flag anything that shouldn't be there. See [Comments](/portal/sites/comments/) and [Moderation](/portal/console/moderation/).
- **An activity stream** with posts and mentions. See [Activity](/portal/sites/activity/).
- **Blogs** and **forums or Q&A**. See [Blogs](/portal/sites/blogs/) and [Forums](/portal/sites/forums/).
- **Notifications** on the site, in the console and by email. See [Notifications](/portal/sites/notifications/).

## November 11, 2026: Surogate Portal 0.60.0

### Keel, the DMS and your agents

- **Surogate Keel.** Show each person their open work, start cases and processes from forms, and run jobs on Keel's events. See [Keel](/portal/sites/keel/).
- **Surogate DMS.** Show a DMS folder's documents or one document's versions on a page, file new ones from it, and find DMS documents in portal search. See [Documents](/portal/sites/documents/).
- **Chat with an agent on a page**, for people signed in or for any visitor. See [Assistants](/portal/sites/assistants/).
- **Agents in the console.** An agent helps you in the console: it proposes the changes you describe and suggests tags. Proposed changes wait for an administrator to approve them. See [Proposals](/portal/console/proposals/).

### More triggers for jobs

Jobs can now start when mail arrives, when people are created, changed or sign in, and when an app sends an event. See [Jobs](/portal/sites/jobs/).

## November 10, 2026: Surogate Portal 0.38.0

### Content, forms and data

- **Content types, libraries, collections and vocabularies.** Define the kinds of content your sites hold, and share them between sites. See [Content types](/portal/sites/content-types/) and [Content](/portal/console/content/).
- **Files**, public or secure. See [Files](/portal/console/files/).
- **Search** across a site and its files, tuned per site. See [Search](/portal/sites/search/).
- **Forms** built in the console, with drafts, consent and reviewers. See [Forms](/portal/sites/forms/).
- **Actions and flows.** Lists of actions that run when a form is sent, and short logic flows with tests. See [Actions](/portal/sites/actions/) and [Flows](/portal/sites/flows/).
- **Data models, listings and KPIs.** Your own tables of records, with an API, shown on pages as listings and figures. See [Data models](/portal/sites/data-models/), [Listings](/portal/sites/listings/) and [KPIs](/portal/sites/kpis/).
- **The data console**: read-only SQL over your data models. See [Data console](/portal/console/data-console/).
- **API endpoints and automation jobs** on a schedule or when records change. See [Endpoints](/portal/sites/endpoints/) and [Jobs](/portal/sites/jobs/).
- **User guides**: walkthroughs that show people around a page. See [Guides](/portal/sites/guides/).

## November 9, 2026: Surogate Portal 0.5.0

### The first release

Surogate Portal runs an institution's websites and portals, with many tenants on one install. Start with the [quickstart](/portal/quickstart/).

- **Users, groups and organizations**, managed in the console. See [Users](/portal/console/users/), [Groups](/portal/console/groups/) and [Organizations](/portal/console/organizations/).
- **Sign in with your organisation's account**: Active Directory or LDAP, SAML and OpenID providers, with group mappings and SCIM. See [Sign-in providers](/portal/console/sign-in-providers/), [Directories](/portal/console/directories/) and [SCIM](/portal/console/scim/).
- **Sign-in policies**: two-step sign-in, passkeys, certificate sign-in and live sessions. See [Sign-in policy](/portal/console/sign-in-policy/).
- **An audit log** you can download and check. See [Audit](/portal/console/audit/).
- **A design studio** for each tenant, layouts, and a page builder with previews at screen sizes. See [Design studio](/portal/console/studio/), [Layouts](/portal/sites/layouts/) and [Pages](/portal/console/pages/).
- **Search engines**: page descriptions, sitemaps and robots. See [SEO](/portal/sites/seo/).
- **Apps** with widgets and preferences, and **tokens** for the command line. See [Apps](/portal/sites/apps/) and [My tokens](/portal/console/tokens/).
