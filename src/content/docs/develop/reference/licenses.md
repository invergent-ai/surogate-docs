---
title: Licences and enterprise mode
---

This page says under which licence each part of the platform is published, and what an enterprise installation changes for the people who use it.

## Licences

| Part | Licence | Source |
|---|---|---|
| **Surogate Engine**, the trainer and the model server | Apache-2.0 | [`invergent-ai/surogate`](https://github.com/invergent-ai/surogate) |
| **Surogate Hub**, versioned storage for skills, datasets and models | Apache-2.0 | [`invergent-ai/surogate-hub`](https://github.com/invergent-ai/surogate-hub) |
| **Surogate Studio**, the web app and the server you use to build, train and run agents | AGPL-3.0 | The licence text comes with the product. |
| **Surogate Keel**, the case and process engine | AGPL-3.0 | See [The Keel licence](/keel/reference/license/). |

The [intro](/develop/#how-the-platform-is-built) lists the agent runtime with the other repositories.

### Apache-2.0: the Engine and the Hub

The Apache License 2.0 lets you use, change and pass on the Engine and the Hub, in your own products too, whether or not you sell them. It grants a perpetual, worldwide licence with no fee, which the licensor cannot take back, and a licence to the patents that the code needs. In return, you keep the licence and the notices when you pass the code on, and you say what you changed. Read the licence text for the exceptions it makes, such as the end of the patent licence for someone who sues over a patent in the code.

A few pieces inside the Engine come from other projects and keep their own licences. The licence files of those pieces ship with the Engine.

### AGPL-3.0: Studio

Studio is published under the GNU Affero General Public License, version 3. You may use Studio, read its source and change it. The AGPL is written for software that people use over a network: if you change Studio and let other people use your changed version through a network, you have to offer them the source code of your changed version, under the same licence. Studio as you received it, with no change, brings no such duty. This is a plain summary and not legal advice: the licence text is what binds.

The licence covers the code of Studio. Your agents, skills, datasets, models and documents are yours.

## Enterprise mode

An enterprise installation is a Surogate platform that one organisation runs for itself, in its own environment. It is set up by the people who run the installation, and it changes the platform for everyone who uses it.

You can tell that an installation is in enterprise mode by what is missing:

- The sign-in page has no **Google** or **GitHub** button and no sign-up. An administrator makes each user's account, in **Settings**, and gives the user a first password to change at the first sign-in.
- Only administrators of the platform see **New project**. See [In enterprise mode](/work/settings/members/#in-enterprise-mode).
- **Settings** has no **Billing** tab and no **Authentication** tab.

### Every project is on the Enterprise plan

In enterprise mode, every project runs on the **Enterprise** plan. It makes no difference which plan a project had when it was created, or whether the installation was in another mode before: the Enterprise plan applies to every project now.

- **Every allowance is unlimited.** Agents running at the same time, workspace storage, Hub storage, web-browsing minutes, compute credits, tokens and media all have no limit. **Settings** > **Usage** shows no wallet cards and no usage-by-agent section: with no limit, there is nothing to measure.
- **Nothing is debited.** Using tokens, browsing time, compute or media takes nothing from a wallet, and no operation stops because a wallet is empty.
- **Training is on** for every project, as on any paid plan.

Some parts of the product exist only for the hosted service, and enterprise mode closes them: paid plans, top-ups and payment details, selling an agent (see [Monetize](/work/monetize/)), buy links, and the sign-in of an agent's own end users through a project's Firebase. The product does not send usage analytics from an enterprise installation.

What stays: the public template catalogue, the chat widget that you embed on a website, and every feature that depends only on credentials your administrator has set, such as the language models, Modal and Composio.

If a limit or a missing screen puzzles you, ask your administrator whether your installation runs in enterprise mode.
