---
title: Website widget accessibility
description: How far the website widget meets WCAG 2.1 levels A and AA, what was tested, how it works with the keyboard and a screen reader, and what does not conform yet.
sidebar:
  label: Widget accessibility
---

This page covers the [website widget](/work/channels/website-widget/): the chat that sits on your own site. It was last updated on 17 December 2026.

The widget aims to meet the Web Content Accessibility Guidelines (WCAG) 2.1, levels A and AA. **The widget partly conforms**: every state we test passes the automated checks for those levels, and the whole chat works with the keyboard alone, but a person has not yet audited it with a screen reader, and a few parts do not conform. They are listed under [What does not conform, or is not assessed](#what-does-not-conform-or-is-not-assessed).

## What was tested

- **Every state of the chat, with an automated checker.** The tests open the chat in each state it can be in and run the axe checker for the WCAG 2.1 A and AA rules. The states are the chat bubble alone, the welcome and the suggested questions, a notice that must be accepted, a notice that only informs, a conversation with bold text, a list and a link, a question with choices and the same question answered, an error, the line that asks to sign in, the paywall, the refusal of a message, the microphone idle and listening, a reply with its **Listen** button, the button while it reads and the **Read replies aloud** switch on and the line that says a reply could not be read, **My conversations** with items, empty and failed, the chat embedded in a page, a page in Romanian and a screen 320 pixels wide. These tests run on every pull request that changes the widget.
- **In a real browser, with colours.** The tests run in Chromium, which also checks the colour contrast of text. Each state is checked with three accent colours: the default, a pale yellow and a near black.
- **With the keyboard.** Tests press the real keys: opening the chat from the bubble with Enter and with Space, going round the chat with Tab and Shift+Tab, closing it with Escape, accepting the notice, sending a suggested question, answering a question with a button, opening **My conversations**, and pressing **Listen** and the **Read replies aloud** switch. They also check that every control Tab reaches shows a focus mark.

## Using the chat with the keyboard

- **Tab** and **Shift+Tab** move through the controls in reading order.
- **Enter** or **Space** presses a button, including the chat bubble. **Enter** in the message box sends the message, and **Shift+Enter** starts a new line.
- **Opening the chat** puts the focus on **Accept** when the notice must be accepted, and in the message box otherwise. A chat that opens by itself when the page loads never takes the focus from the page.
- **The chat that floats over your page** holds the focus once it is inside: Tab goes round its controls and does not leave to the page behind. **Escape** closes it, and the focus goes back to the chat bubble. The same happens when the visitor presses **Close chat**.
- **A chat embedded in a page** (the `inline` option of the snippet) never holds the focus. Tab goes on to the rest of the page after its last control, and Escape is left to the page.
- **Listen and Read replies aloud** are buttons. Tab reaches the switch in the header before the close button, and **Listen** under each reply, in reading order. **Enter** or **Space** presses them. The focus stays on **Listen** while the reply is read, and **Stop** is the same button, so pressing it again stops the reading.
- **My conversations** takes the focus when it opens and keeps it inside. **Escape** closes it, and the focus goes back to its button.
- **While the agent answers,** the message box is switched off. The focus waits on the conversation, and it comes back to the message box when the reply is in.
- **When a control goes away,** such as a notice that was dismissed or the buttons of a question that was answered, the focus stays in the chat. It is never left on nothing.
- **Every control shows a focus mark.**

![The chat opened with the keyboard: the message box has a double ring around it that shows where the focus is, and the words of the chat are in Romanian.](../../../../assets/screenshots/work-website-widget-focus-ring.png)

## Screen readers

- **Replies are read as they arrive,** one sentence at a time, and what is left when the reply ends. They are never read word by word. A list is read one item at a time. A table and a code block are each read once, whole, when they are complete; a table is read as its rows, with the cells separated by commas.
- **A question from the agent is read once,** with the text around it and the question itself. Its choices are buttons that the visitor reaches with Tab.
- **Errors, the sign-in line and the paywall are announced** when they appear.
- **My conversations** says *Conversation opened* or *New conversation started*. It does not read out what was said in a conversation that is opened.
- **Each message says who wrote it,** *You* or the agent's title, before its text. The title of the chat is a heading, each question is a group named by its prompt, and every icon is hidden from the reader.
- **The microphone** has one name and says *Listening* when it starts and *Stopped* when it ends.
- **Reading aloud and the screen reader.** While the **Read replies aloud** switch is on, the widget does not announce the text of a reply that the voice is reading. It holds a reply back until it is complete, then either leaves it to the voice or, when nothing is going to read it (the reading failed or was refused, the microphone is on, or the browser has not allowed sound), announces it whole. A question from the agent is always announced. The switch says so in its description. **Listen** says what it will do, *Listen to this reply* or *Stop reading this reply*, and tells the reader it is pressed while it reads. A failure, such as the speech service being busy, is announced like any other error.
- **The chat is a dialog while you are in it.** While the keyboard's focus is inside the chat that floats over the page, a screen reader treats it as a dialog and the page behind it as out of reach. When the focus is back on the page, because the page opened the chat on its own or the visitor clicked the page, the page is readable again.

## Language

Every word the widget draws is in one language, with the same wording in English, Romanian, Hungarian, German, French, Italian and Spanish. The first of these that is set decides:

1. The `language` option in the snippet.
2. The **Widget language** you choose in Studio under **Appearance**.
3. The language of the page (its `lang` attribute), and then the language of the visitor's browser.
4. English.

Only the first one that is set counts. A `language` option, or a Studio choice, that is not one of the seven counts as not set, and the next one decides. A page whose own language the widget does not have, such as Polish, gets English and not the browser's language, because Romanian words on a Polish page would be wrong. The widget also follows a page that switches language without reloading.

![A page in Romanian with the chat open. The page's text, the message box and the footer of the chat are in Romanian, and the chat shows the visitor's question and the agent's answer. The label under the answer, AI-generated, is in English because it comes from the agent's disclosure language.](../../../../assets/screenshots/work-website-widget-romanian-page.png)

The AI notice and the reply label come from the agent, in the **Disclosure language** you set under governance. The widget marks them with that language, so a screen reader reads them in the right voice even when it differs from the widget's. See [AI notice, reply label and privacy link](/work/channels/website-widget/#ai-notice-reply-label-and-privacy-link).

## Colours

- **Text on the accent is always readable.** The widget draws black or white on the accent, whichever reads better, for any colour you choose.
- **Links, borders and focus marks stay visible.** On the white and light grey surfaces of the chat, the widget darkens a light accent until they read.
- **Studio warns about a light accent.** The chat bubble is the accent on your own page. When it is so light that it hardly stands out on a white page, Studio says so under **Accent**, with the measured contrast and the 3:1 that the guidelines ask of a control.
- **Less motion.** For visitors whose system asks for it, nothing in the chat slides, blinks or pulses.

## Small screens and zoom

On a screen narrower or shorter than 480 pixels, the chat that floats over your page fills the whole screen, so nothing scrolls sideways. A page zoomed to 400% on a desktop screen has the same width, so the chat fills it in the same way. The automated tests check the chat at 320 pixels wide. A chat embedded in a page takes the size of the place you gave it.

## What does not conform, or is not assessed

- **Not audited with a screen reader by a person.** The checks above are automatic. A person who uses a screen reader every day has not yet gone through the chat, so problems that only a person finds may remain.
- **The agent's replies are not marked with their language.** The agent answers in the language of the visitor, which the widget cannot know, so a reply in a language other than the widget's may be read in the wrong voice.
- **The chat bubble against your page.** How well the bubble stands out depends on your page's background. Studio warns about a light accent on a white page and does not know your page.
- **The wording in Hungarian, German, French, Italian and Spanish** has not yet been read by native speakers.
- **The page behind the chat.** While the chat floats over your page, a visitor with a mouse can still click the page behind it. Once the focus is in the chat, Tab goes round the chat and does not reach the page behind it. If the visitor clicks the page, the focus is on the page, and a screen reader reads the page again.
- **Not assessed yet.** The chat zoomed by hand in each browser, and its use with magnifiers and voice control.

## Report a problem

If the chat keeps a visitor from doing what they came to do, tell the people who run your site. They can pass it on to Surogate. Say which page it is, what the visitor wanted to do, and which browser, keyboard or screen reader they use.
