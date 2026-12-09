---
title: Language of the apps
description: Keel's business app and Keel Builder speak Romanian and English. How the language is chosen, how to change it, what follows it and what stays as it was written.
sidebar:
  label: Language
---

The Keel business app and Keel Builder speak **Romanian** and **English**. Every screen, every message that says an action is not allowed, the drawing tools of the process editor, the problems Keel finds when you publish and the agent chats (the message box, its buttons, what the agent did and the panels around it) are written in the language you use. Romanian is the default.

## How the language is chosen

Keel takes the first of these that applies:

1. **The language kept in your account.** When you change the language while you are signed in, Keel keeps your choice in your account, so it follows you to another browser or another device. Keel reads it when you open the app after signing in.
2. **The language you chose in this browser.** It is kept in the browser as well, so the sign-in page, which comes before Keel knows who you are, already speaks it.
3. **Your browser's languages.** If you never chose, Keel reads the languages your browser prefers, in order, and takes the first one it speaks: Romanian or English.
4. **Romanian**, when your browser prefers neither.

The business app and Keel Builder keep a choice each: a person who uses both chooses once in each. A choice you made before Keel kept it in your account stays in your browser; press the language button once more to keep it in your account too. If Keel cannot reach your account at that moment, the choice still holds in the browser.

## Change the language

At the bottom of the left rail, beside the theme switch, there is a button named after the **other** language: **English** while the app is in Romanian, and **Română** while it is in English. Press it.

The app redraws in the new language at once. You are not signed out and the page does not reload. Whatever you were typing in a form that you had not saved is lost, so change the language before you start something, not in the middle of it.

## Numbers, dates and times

Numbers and dates are written the way the language writes them:

| | Romanian | English |
| --- | --- | --- |
| A number | 1.234,5 | 1,234.5 |
| A date | 7 dec. 2026 | 7 Dec 2026 |
| A count of things | 1 caz, 3 cazuri, 20 de cazuri | 1 case, 3 cases, 20 cases |

## What stays as it was written

- **Words people wrote.** The name of a case type, its fields, queues and rules, a case's title, a comment, a document's text and the names of people stay as their authors wrote them, whatever language you read in.
- **Some reasons inside a problem.** When Keel refuses a file because its text cannot be read, the sentence around the reason is in your language, but the reason itself, which comes from the tool that read the file, is in English. A few phrases inside a problem, such as the kind of an element, are English too.
- **A few sentences the server sends as text.** Most messages that say why something was refused (the notice that your access is suspended, a file that is too large or of a type the step does not take, a document of the wrong type, a case type or process that does not exist, a filter that does not fit, a duty plan Keel cannot keep, a panel that cannot be dissolved) are written in your language. A few still reach the screen as the server wrote them, in English: who is away on a panel, the lines of a duty-plan file that Keel cannot read, why a value you typed in a form is not accepted, and the refusals only builders meet when they work with a connection, an agent test or the audit.
- **A few words that belong to a tool Keel does not own.** The Forms tab's form designer page keeps its own English text, and the diagram viewer inside an agent's reply, with the link to its maker, keeps a few English words.

## Emails

The language of the emails Keel sends is not the language of the screens: it is a setting of the project. The project's owner picks Romanian or English under **Notifications** in Keel Builder's settings, and until then the installation's language applies, which is Romanian unless your administrator chose English. The email that invites a person to join the project follows the same setting. See [Settings](/keel/builder/settings/) for the language of the emails.
