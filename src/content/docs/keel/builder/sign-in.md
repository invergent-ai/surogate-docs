---
title: Sign in to Keel Builder
sidebar:
  label: Sign in and projects
---

Keel Builder, at https://keel-builder.surogate.ai, is where you design and publish your project's case types. You sign in with the same Surogate account you use in Studio, and you see every project you are a member of.

## Signing in

The sign-in page is titled **Sign in to Keel Builder**, with the line "Use your Surogate account."

![The Keel Builder sign-in page: Username or email, Password, Remember me, Sign in, and Continue with Google and Continue with GitHub.](../../../../assets/screenshots/keel-builder-sign-in.png)

1. Type your **Username or email** and your **Password**.
2. Leave **Remember me** on to stay signed in on this browser.
3. Press **Sign in**.

If your Surogate installation offers them, you can use **Continue with Google** or **Continue with GitHub** instead.

## Signing in with your organisation's account

If your organisation signs people in through its own identity provider, the page also shows **Sign in with your organisation**, above the form and separated from it by **or**.

![The Keel Builder sign-in page with Sign in with your organisation above the Surogate account form.](../../../../assets/screenshots/keel-builder-sign-in-organisation.png)

Press it, sign in on your organisation's page, and Keel Builder opens when you come back. You need no Surogate account for this. The projects you see, and your role in each, **Viewer**, **Editor** or **Owner**, come from the groups your organisation gives your account. To change them, ask whoever looks after your organisation's accounts.

The refusals and what to do are the same as in the business app. See [Signing in with your organisation's account](/keel/business/sign-in/#signing-in-with-your-organisations-account).

This sign-in does not reach Studio. As with a [sign-in from a portal](#signing-in-from-a-portal), the designer agent, the agents and knowledge bases lists and the project's helpers are not offered, and a draft that names an agent or a knowledge base cannot be tested or published from it. A service key cannot be created either: you can see the project's keys and revoke one. Sign in with your Surogate account for those.

If sign-in fails, the page tells you why:

| Message | What to do |
|---|---|
| **Enter your username or email and your password.** | Fill in both boxes. |
| **Wrong username or password.** | Check both and try again. |
| **Too many attempts. Wait a minute and try again.** | Wait, then try again. |
| **Your password must be changed. Change it in Studio, then sign in here.** | Change your password in Studio first. |
| **You have no Surogate account yet. Create one in Studio first.** | Sign up in Studio, then come back. |
| **The browser blocked the sign-in window. Allow pop-ups for this site and try again.** | Allow pop-ups for Keel Builder. |
| **Cannot reach Surogate. Try again.** | This is usually a passing problem. Try again. |

## Picking a project

Once you are in, Keel Builder opens the **Case types** page of the project you used last. The first time, it opens the first of your projects by name.

The switcher at the top of the left rail shows the project and your role in it: **Owner**, **Editor** or **Viewer**. Press it to see your **Projects**, each with your role. Pick another project and the same page opens there.

![The project switcher open over the left rail: the Projects list, with Example Bank picked and the role Owner beside each project.](../../../../assets/screenshots/keel-builder-project-switcher.png)

When an editor or owner opens a project that lacks its helpers (the case agent and the designer agent), Keel sets them up. See [The project's helpers](/keel/builder/designer-agent/#the-projects-helpers).

You create projects in Studio, and their owners add members there too. If you belong to no project, the app says **You are not a member of any project** and offers **Open Studio** and **Sign out**. If you follow a link to a project you don't belong to, you see **You are not a member of this project**.

## The left rail

The rows are grouped under **Design**, **Who does the work** and **Project**.

| Row | What it holds |
|---|---|
| **Overview** | "How what you built is holding up in live work, and what to change next.": counts of what is published, running and in drafts, how often agents needed a person, who did the steps, the slowest stages, the open drafts, and what is worth changing. |
| **Case types** | The project's case types, and the designer for each. See [Case types](/keel/builder/case-types/). |
| **Processes** | The project's BPMN processes: each one's drawing, its file, its problems, its versions and its connections. See [Processes](/keel/builder/processes/). |
| **Rules** | Decision tables, scorecards and calendars. See [Rules and calendars](/keel/builder/rules/). |
| **Queues** | Queue definitions and the project's supervisors. See [Queues and supervisors](/keel/builder/queues/). |
| **Agents** | How the agents of the project's case types are doing: figures, the steps they work, raised hands, what each may use and its sessions. See [The Agents page](/keel/builder/agents/). |
| **Knowledge** | "The knowledge bases this project's case types and agents read. The same ones every agent in Studio uses." |
| **Settings** | The business app's address, service keys and effects. See [Project settings](/keel/builder/settings/). |

The bar at the bottom shows your name. Its buttons switch between **Dark theme** and **Light theme**, **Open Studio** in a new tab, and **Sign out**.

## What your role lets you do

- **Viewers** see everything except agents' sessions, raised hands and exports, and they change nothing. Pages that edit show **You can view this project. Its editors and owners change it.**
- **Editors** change case types, rules, queues and connections in drafts, ask the designer agent, run dry runs, publish, set credentials and retry effects. They also read agents' sessions and raised hands, and export their runs.
- **Owners** can do everything editors do. They also appoint, invite and demote supervisors, and create and revoke service keys.

The full table is in [Roles and permissions](/keel/reference/roles/).

## Phones

The designer needs a desktop screen. Open a case type on a phone and you see **The designer needs a wider screen**, with a request to switch to a computer. Every other page works on a phone.

## Signing in from a portal

If your organisation runs Surogate Portal, its console may open Keel Builder in its **Workflows** section. The portal signs you in, so there is no second sign-in. Your role, **Viewer**, **Editor** or **Owner**, is the one the portal gives you, and the project is the one the portal is connected to. See [Workflows](/portal/console/workflows/).

In that window the builder asks the portal for a fresh sign-in every few minutes. If the portal stops giving one, because you signed out of the portal or lost access to the section, the builder ends the session with "The portal ended this session". Open **Workflows** in the portal again to carry on.

A portal sign-in reaches the project's workflows but not Studio, so a few things work differently:

- The designer agent, the agents and knowledge bases lists and the project's helpers are not offered: they need a sign-in through Studio.
- A draft that names an agent or a knowledge base cannot be checked, so you cannot test or publish it from the portal's window. Sign in through Studio for that.
- You cannot create a service key. You can see the project's keys and revoke one.
- The portal may stop you changing some workflows. For those, saving, reverting, retiring, moving instances, setting credentials, and updating, publishing or discarding a draft that changes one all answer "You may not change the workflow …".
- The builder runs only in the portal's window, and only when the portal opened it. If any other page opens it in a frame, it says "This page cannot be used in a frame".

Agents, knowledge bases and project members all come from Studio, which this sign-in cannot reach. Their pickers stay empty and the designer agent is not offered. Use the Studio sign-in when you need them.
