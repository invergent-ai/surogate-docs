---
title: Accessibility statement
description: How far the Keel business app and Keel Builder meet WCAG 2.1 levels A and AA, what was tested, and what does not conform yet.
sidebar:
  label: Accessibility
---

This statement covers the Keel business app and Keel Builder. It was last updated on 8 December 2026.

Keel aims to meet the Web Content Accessibility Guidelines (WCAG) 2.1, levels A and AA. **Keel partly conforms**: every screen we test passes the automated checks for those levels, and the main tasks work with the keyboard alone, but a person has not yet audited the apps with a screen reader, and a few parts do not conform. They are listed under [What does not conform](#what-does-not-conform).

## What was tested

- **Every screen, with an automated checker.** The tests open each screen of the apps with realistic data, open its menus and dialogs, and run the axe checker (axe-core 4.14.1) for the WCAG 2.1 A and AA rules. The business app has 119 screens and states in the tests, and Keel Builder has 161. A screen that fails makes the console's test run fail.
- **In a real browser, with colours.** The same tests run in Chromium, which also checks the colour contrast of text and controls. Keel Builder's screens are also run in the dark theme, and every Tab stop is checked for a visible focus mark.
- **With the keyboard.** Tests use the keys alone to move through each app's rail and pages, open and close dialogs, work a menu and the tabs, and fill and send the main forms: inviting staff, completing a step, answering an agent, creating a service key and editing a field.
- **On a phone.** The business app's screens are checked at 390 pixels wide. Keel Builder's pages are made to work on a phone too, but its tests run at a desktop width.
- **The page itself.** Each app's page names its language and lets you zoom, and each screen has a title of its own that changes as you move through the app, such as "Cases · Keel" or "Settings · Keel Builder".

## Using Keel with the keyboard

- **Tab** and **Shift+Tab** move through the controls in reading order; the rail comes first, then the page.
- **Enter** or **Space** presses a button or opens a menu; the **arrow keys** move through a menu's items.
- **Tabs**: in Keel Builder, and in the side panels of a case in the business app, a row of tabs is one Tab stop: use the **left** and **right arrow keys**, **Home** and **End** to move between them. Elsewhere in the business app each tab is a Tab stop of its own, pressed with **Enter** or **Space**.
- A **dialog** takes the focus when it opens and keeps it inside; **Escape** closes it and puts the focus back where you were.
- In the business app, a table or a page body that is wider or taller than the screen becomes a Tab stop, so it can be scrolled with the arrow keys.

## What does not conform

- **Not audited with a screen reader by a person.** The checks above are automatic. A person who uses a screen reader every day has not yet gone through the main tasks, so problems that only a person finds may remain.
- **The diagrams and the designer.** The process diagram modeller and the case type's flow canvas need a wide screen and a pointing device, and they have no keyboard alternative; the case type designer as a whole needs a wide screen, which does not meet WCAG's reflow rule (1.4.10). The pages around them, and everything you can edit in a form, conform.
- **The form designer.** The drawing area inside the forms tab is made by a third-party tool. Two problems are known in it: its sidebar tabs contain items that are not tabs, and the dimmed entries of its palette have a contrast of about 3:1.
- **A drop-down list open on a page.** While a list of choices is open on a page (not inside a dialog), a screen reader may still reach the page behind it.
- **The focus mark of buttons, tabs, checkboxes and switches.** It is visible, but its contrast with the background is below the 3:1 that WCAG 2.1 asks of the parts of controls (1.4.11) when read strictly. The focus mark of inputs and of scrolling areas meets it.
- **Not assessed yet.** Whether the text still works when zoomed to 200% or shown at 320 pixels wide (1.4.4, 1.4.10), and whether the live pages that update by themselves, such as a case's watch page, need a way to pause (2.2.2).
- **Some colours come from the shared design kit.** Keel corrects the ones that failed the contrast checks in its own style sheet; the rest are the design kit's, and we fix them with each kit release.

## Report a problem

If something in Keel keeps you from doing your work, tell the supervisors of your project, or the people who run Keel in your organisation. They can pass it on to Surogate. Say which screen it is, what you wanted to do, and which browser, keyboard or screen reader you use.
