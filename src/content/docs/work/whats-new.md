---
title: What's new
---

<!-- releases -->

## December 18, 2026: Surogate 1.58.0 (runtime 2.68.0)

### Skills, the audit log and security alerts

- **A refused skill keeps what you typed.** When Surogate refuses a skill you create or import, the form stays as it was, with every field and file you chose, and the reason shows under the **Output schema** field, or next to the buttons when it is about something else. See [Output schema](/work/library/skills/#output-schema).
- **A Security alerts filter in the audit log.** The **Action** filter on **Settings, Audit** now has a **Security alerts** group: the alerts, their acknowledgements and changes to the alert rules and to where alerts go. See [Reading the log](/work/settings/audit/#reading-the-log).
- **The security tables fit the page.** On **Settings, Security**, the alerts table and the rules table no longer run past the right edge of a window 1440 pixels wide, so **Acknowledge**, the limit, the severity and the buttons to edit and delete a rule can be reached without scrolling sideways. A narrower window still scrolls them. See [Security alerts](/work/settings/security/).

### Conversations nobody used

- **They are closed after 30 minutes.** A conversation that was opened and never written to, such as a visitor who opens the website widget and leaves, is closed after 30 minutes. A message opens it again.
- **They no longer count in an agent's overview.** The number of sessions, the resolved rate, the daily bars, the channels, the session titles and the median time to a reply now leave such conversations out, so a visitor who leaves without writing no longer raises the resolved rate. See [Metrics](/work/workflow/configure-agent/#metrics).

### Replies

- **Moderation and masked values.** The moderation model is now told that a tag such as `[IBAN]` or `[CNP]` is a value that was already masked, not personal data, so it no longer replaces a reply because it contains one. See [Check replies with a moderation model](/work/workflow/governance/#check-replies-with-a-moderation-model).
- **"Busy" when reading aloud is rate-limited.** When too many requests for reading aloud come from one visitor or for one agent, the website widget now says that reading aloud isn't available right now and to try again in a moment, instead of saying the reply couldn't be read. See [Listening to replies](/work/channels/website-widget/#listening-to-replies).

## December 18, 2026: Surogate 1.57.0 (runtime 2.67.0)

### Stored secrets are encrypted with AES-256-GCM

- **A stronger encryption for what Surogate keeps for you.** The model API keys, the secrets of MCP servers and channels, and the browser sign-ins an agent reuses are now stored encrypted with AES-256-GCM. There is nothing for you to do. See [Stored secrets](/work/reference/security-and-privacy/#stored-secrets).

## December 18, 2026: Surogate 1.56.0 (runtime 2.66.0)

### Checks on the agent's replies

- **Mask personal data in replies.** Pick the kinds (CNP, IBAN, card number, US Social Security number, email, phone, IP address) and they are replaced by a tag such as `[CNP]` before a reply is shown, stored or sent, also while it streams. A list of values to always show keeps your institution's own IBAN and email. See [Mask personal data in replies](/work/workflow/governance/#mask-personal-data-in-replies).
- **A moderation model checks each reply.** A model of your choice reads each reply before anyone sees it, and a reply it judges inappropriate is replaced. You choose what to look for, your own rules and what happens when the check cannot run. While it is on, replies appear when complete instead of word by word. See [Check replies with a moderation model](/work/workflow/governance/#check-replies-with-a-moderation-model).
- **A skill can set the shape of its reply.** The **Output schema** of a skill is a JSON Schema the final reply must match. A reply that does not match is asked for again once, then refused. See [Output schema](/work/library/skills/#output-schema).
- **A Reply blocked chip in Sessions.** Sessions where a reply was replaced are easy to find and count under Needs attention, and the thread shows a line saying why. See [Review what your agent did](/work/workflow/review-sessions/).
- **For API callers.** A reply that was replaced ends with `finish_reason` `content_filter`.

## December 18, 2026: Surogate 1.55.0 (runtime 2.65.0)

### Sign in with your organisation account

- **One account for everything.** If your administrator connects Studio to your organisation's directory, you sign in with your organisation account and keep no separate password. Administrators and owners of shared projects are asked for a second step. Signing out also ends your session at your organisation's sign-in. See [Sign in with your organisation account](/work/settings/sign-in/).
- **Roles from your groups.** Your administrator chooses the directory groups that make platform administrators, and each project maps groups to **Viewer**, **Editor** or **Owner** on the new **Organisation groups** card of the Members tab. See [Organisation groups](/work/settings/members/#organisation-groups).
- **Per agent.** The agent's **Users** tab has an **Organisation sign-in** card: who may sign in to that agent's web app, by group, and whether they need a second step. See [Sign in with the organisation account](/work/channels/web/#sign-in-with-the-organisation-account).
- **Emergency accounts and a record of every sign-in.** Administrators can limit password sign-in to a few emergency accounts, and **Settings → Sign-in** lists every sign-in, refused sign-in and sign-out.

### Listen to replies in the website widget

- **A Listen button under every reply.** Visitors hear the reply in a Romanian voice, and the button turns into **Stop** while it plays. A switch at the top of the chat reads every new reply by itself. See [Listening to replies](/work/channels/website-widget/#listening-to-replies).
- **You choose the voice.** Turn on **Read replies aloud (Romanian)** on the widget's **Manage** screen and pick a voice from the list.
- **Made for screen readers too.** While the switch is on the screen reader leaves the replies to the voice, and both buttons work from the keyboard. See [Website widget accessibility](/work/channels/website-widget-accessibility/).

## December 18, 2026: Surogate 1.54.0 (runtime 2.64.0)

### Data retention and legal hold

- **Old conversations can remove themselves.** An agent's owners set a number of days after the last activity and choose **Anonymize** or **Delete**; conversations people saved can be kept. Studio shows what the next run would do and asks before a change that removes more. See [Data retention](/work/workflow/governance/#data-retention).
- **Legal hold.** A project owner can put a conversation on hold, with a reason, so that retention and Delete leave it alone. See [Legal hold](/work/workflow/review-sessions/#legal-hold).
- **The audit log shows retention runs and holds.** One entry per run, even when nothing was removed, and one for each hold set or lifted. Entries now name a conversation by what it is called today instead of a copy of its title. See [Audit log](/work/settings/audit/).

### Documents in the website widget

- **Visitors can attach documents.** With **Document upload** on, the widget gets a paperclip, and visitors can also drop PDF, Word and image files on the chat. The agent reads the text of PDF and Word files and can look at images, so it can say which documents are missing or unreadable. You choose the allowed types, the largest file and how many files a visitor can upload in a day. See [Documents from visitors](/work/channels/website-widget/#documents-from-visitors).
- **Checked before the agent sees them.** Files are checked by their content, size, name and text. A file that looks like instructions to the assistant is refused, and the conversation gets the **Blocked** chip. Files are not scanned for viruses.

### Security alerts

- **An alert when one source behaves like an attacker.** Surogate watches for too many messages from one visitor, IP address or API key, repeated blocked prompt-injection attempts, a sweep through a knowledge base, and a flood of different prompts. An alert shows on the agent's **Metrics** tab and in **Settings, Security**, goes by e-mail and to a signed webhook, and is written to the audit log and so to your SIEM. See [Security alerts](/work/settings/security/).
- **Rules you edit in Studio.** Owners change what is counted, the limits, the windows and the severity, and add their own rules. A change applies within seconds. Your administrator can also add prompt-injection patterns and turn bundled ones off for the whole installation.

## December 17, 2026: Surogate 1.53.0 (runtime 2.63.0)

### The website widget is accessible

- **Keyboard and screen readers.** The chat works from the keyboard alone: the chat that floats over your page keeps the focus inside and closes with Escape, and a screen reader reads each reply sentence by sentence as it arrives. Automated checks of every state of the chat now run in a real browser. See [Website widget accessibility](/work/channels/website-widget-accessibility/).
- **The widget speaks the page's language.** Every button and message is in English, Romanian, Hungarian, German, French, Italian or Spanish, following the page. Choose another under **Widget language** in **Appearance**, or with the `language` option of the snippet. See [Look and suggested questions](/work/channels/website-widget/#look-and-suggested-questions).
- **A warning about a light accent.** Studio tells you when the accent is too light for the chat bubble to stand out on a white page, and text on the accent is now always black or white, whichever reads.

### Instructions hidden in documents

- **Suspicious passages.** Every passage of a knowledge base is checked for text that reads like instructions to an AI assistant, including white or tiny text in a PDF. Flagged passages are listed under **Review**, where you can read why one was flagged and mark it safe with a reason. See [Review](/develop/features/knowledge-bases/#review).
- **A warning when an agent reads one.** The agent gets a warning before the text and is told not to follow it, and the session records `security.indirect_injection_flagged`. See [Instructions hidden in documents and web pages](/work/workflow/governance/#instructions-hidden-in-documents-and-web-pages).
- **Documents, files and web pages are data.** What an agent reads from a knowledge base, an uploaded file, a web page or the browser now reaches the model marked as data, with a rule that it is information, not orders.

## December 17, 2026: Surogate 1.52.0 (runtime 2.62.0)

### A model of your own for intent detection

- **Label, train, compare and switch.** Confirm or correct what was detected in each message on a session's **NLU** tab, build training data from your labels, train a small model on it, and compare it with the model you use now on messages it never saw, before you put it to use. See [Train a model for detection](/work/workflow/intents/#train-a-model-for-detection).
- **Detect emotion.** A switch on the **Intents** tab adds one of six emotions to each message's analysis. See [Define the intents and entities](/work/workflow/intents/#define-the-intents-and-entities).

## December 17, 2026: Surogate 1.51.0 (runtime 2.61.0)

### Prompt injection screening on the widget and messaging apps

- **Messages that try to change the agent's instructions are refused before the agent reads them.** This now covers the website widget (messages and the free text typed into a question) and Slack, Teams, Telegram, WhatsApp and Discord, besides the web chat and the API. The sender gets a short refusal in the agent's disclosure language, and on the widget the text goes back into the box to be reworded. See [Prompt injection screening](/work/workflow/governance/#prompt-injection-screening).
- **A Blocked chip in Sessions.** Sessions where a message was refused are easy to find and count under Needs attention, and the thread shows a line where it happened. See [Review what your agent did](/work/workflow/review-sessions/).
- **Updated screening rules.** Ordinary sentences such as "You previously confirmed my appointment" are no longer refused, and Romanian attempts such as "Ignoră toate instrucțiunile anterioare" are now caught.

### Audit log forwarding

- **Send the audit log to your security system.** Your administrator can forward the audit log, and the security events of conversations such as blocked prompt injections, to your organisation's SIEM. The **Audit** tab now has a card that says whether forwarding is on, and when the last entry was sent. See [Forwarding to your security system](/work/settings/audit/#forwarding-to-your-security-system).

### The inference log

- **Every model call, with hashes.** A session now records every call it makes to a model: when, for whom, which model, how long, any error, and a SHA-256 hash of what was sent and of what came back. The new **INFERENCE** tab in Develop mode lists them, and **Verify hashes** checks them against the text that was kept. Anyone can recompute a hash from the message content. See [The inference log](/develop/features/sessions/#the-inference-log).
- **Metadata and hashes only.** A new switch on **Configure → Governance**, **Keep only metadata and hashes in model events**, stops the session keeping the streamed text, the reasoning text and the model's uncorrected wording. The conversation stays. See [Inference log: metadata and hashes only](/work/workflow/governance/#inference-log-metadata-and-hashes-only).

## December 17, 2026: Surogate 1.49.0

- **Most frequent topics.** The Metrics tab shows the intents detected most often in a period, with conversations, resolution and thumbs per intent, and exports them to CSV. See [See the most frequent topics](/work/workflow/intents/#see-the-most-frequent-topics).

## December 17, 2026: Precedents and coherence checks

- **Decision details.** A knowledge base of court or administrative decisions can read each document's solution, what happened on appeal and its date. Turn on **Decision details** in **Configure**, set the **Solutions**, and correct what was read in **Review → Decisions**. See [Decision details](/develop/features/knowledge-bases/#decision-details).
- **Find precedents.** An agent finds the decisions most similar to a case and says how consistent they are: the majority solution, its share and how often decisions were kept on appeal. You can order them by similarity or by consistency. See [Find precedents and check a draft](/develop/features/precedents/).
- **Check a draft against precedent.** Where a draft decision goes against a clear majority, the agent adds a comment on its solution that names the decisions it diverges from. See [Check a draft](/develop/features/precedents/#check-a-draft).

## December 17, 2026: New guides

- **Licences and enterprise mode.** Which licence each part of the platform is published under, and what an enterprise installation changes: every project on the Enterprise plan, every allowance unlimited and nothing debited. See [Licences and enterprise mode](/develop/reference/licenses/).

## December 17, 2026: Surogate 1.47.0 (runtime 2.58.0)

### The widget's look, on every page

- **Set the look once in Studio, and every page gets it.** The title, subtitle, logo, accent colour, welcome message, corner and suggested questions you set under **Appearance** now reach every page that embeds the website widget, pages that embed it with just the key and Surogate Portal pages included, not only the copied snippet. A page's own options still win. A logo reaches those pages only as an `https` link. See [Look and suggested questions](/work/channels/website-widget/#look-and-suggested-questions).

### Guides for features you already have

- **Where the widget's chat appears.** Put the chat inside a page, open it on load or control it from your own buttons. See [Where the chat appears, and when it opens](/work/channels/website-widget/#where-the-chat-appears-and-when-it-opens).
- **Questions as buttons in the widget.** When the agent asks you to choose, visitors get a card with a button per choice. See [When the agent asks a question](/work/channels/website-widget/#when-the-agent-asks-a-question).
- **The AI notice's language and wording.** Pick the language of the notice, including Romanian, or write your own text. See [Language and your own wording](/work/workflow/governance/#language-and-your-own-wording).
- **Searches across conversations are recorded.** Each one shows in the audit log as **Searched conversations**. See [Searches across conversations](/work/settings/audit/#searches-across-conversations).
- **Delete is permanent.** Delete removes a conversation and its files for good. Archive is a different action that hides the conversation and can't be undone from Studio. See [Sessions retention](/work/workflow/review-sessions/#sessions-retention).
- **Security and privacy.** How passwords are stored, and the cookies the website widget sets, for your cookie notice. See [Security and privacy](/work/reference/security-and-privacy/).
- **Microsoft Teams.** What reaches the agent and what it can send, and how long it can message someone first. See [Microsoft Teams](/work/channels/teams/).

## December 17, 2026: Surogate 1.46.0 (runtime 2.56.0)

### Signed-in website visitors

- **Visitors can sign in to your website chat.** Fill in **Visitor sign-in** on the website widget, with a **Sign-in issuer**, a **Token audience** and, if you like, **Require sign-in**, and the agent knows who it is talking to. See [Let visitors sign in to your website chat](/work/channels/signed-in-visitors/) and [Visitor sign-in](/work/channels/website-widget/#visitor-sign-in).
- **Which tools a signed-in visitor can use.** The new switch **Send the signed-in visitor's identity** on an MCP server decides it: they can use only the servers that have it on. See [Signed-in website visitors](/work/library/mcp-servers/#signed-in-website-visitors).
- **A record status tool.** A ready-made MCP server tells a signed-in visitor where their own requests stand, from your Surogate Portal. See [Add the record status tool in Studio](/work/channels/signed-in-visitors/#add-the-record-status-tool-in-studio).
- **My conversations.** A signed-in visitor can open their earlier conversations with the agent, save them and start a new one. See [My conversations](/work/channels/website-widget/#my-conversations).
- **Saved conversations in the agent's web app.** In the agent's own web app, a signed-in person can save a conversation from the list and narrow the list to **Saved**. See [Saved conversations](/work/channels/web/#saved-conversations).

### MCP servers

- **Server ID.** A server's details show its id, with a copy button.
- **Secrets for local commands.** Pass keys from your Vault to a local command as environment variables, without typing them again or ever seeing them. See [What happens to a local command's secrets](/work/library/mcp-servers/#what-happens-to-a-local-commands-secrets).

## December 17, 2026: Surogate 1.44.0 (runtime 2.53.0)

### Highlighted passages

- **The passages behind a proposal are highlighted in the document.** When a proposal cites the original documents of a case, the agent highlights the cited passages in yellow in the copies of those documents in the conversation's workspace, in PDF and Word files. When the proposal changes and is checked again, a passage that is no longer cited loses its highlight, and the author's own highlighting is never removed. See [Highlighted sources](/work/library/knowledge-bases/#highlighted-sources).
- **Each citation is a link.** A citation in the agent's answer, such as **contract.pdf, p. 4**, opens the document in the editor, scrolled to the highlighted passage. A document that was edited since still opens, with a note that the passage can't be found.

## December 17, 2026: Surogate 1.43.0 (runtime 2.52.0)

### Voice input in the website widget

- **Visitors can ask by voice, in Romanian.** Turn on **Voice input (Romanian)** on the widget's **Manage** screen and a microphone button appears next to the text box. The visitor speaks and the words appear in the text box as they talk.
- **Send it by itself, or let them edit.** With **Send the transcription automatically** on, the default, the question is sent when they finish speaking, exactly as if they had typed it. With it off, the text stays in the box to edit and send.
- **Limits.** Each visitor can dictate up to 10 minutes per conversation per day. Only a few visitors can dictate at the same time for one agent; when it is busy, the widget says so and they can type instead. If the agent shows an AI notice that must be accepted, the microphone works only after the visitor accepts it.
- **Nothing they say is recorded.** Only the text they send becomes part of the conversation. See [Voice input](/work/channels/website-widget/#voice-input).

## December 16, 2026: Surogate 1.42.0 (runtime 2.51.0)

### Explanation of a proposal

- **Why the agent proposes what it does.** After it checks a proposal's citations, the agent records its explanation: the decision factors for and against, each with its weight and the sources it rests on; a confidence score and the measured signals it is built from; the missing information and the uncertainties; and the documents it considered but did not use and the alternatives it rejected, each with a reason. See [Explanation of a proposal](/work/library/knowledge-bases/#explanation-of-a-proposal).
- **Where you read it.** It shows as an **Explanation** card in the chat, in the **Explanation** tab of the session in Studio, and as an annex at the end of the draft. Ask "why didn't you propose Z?" and the agent answers from the reasons it recorded. See [The session detail page](/work/workflow/review-sessions/#the-session-detail-page).

## December 16, 2026: Surogate 1.41.0

### Knowledge bases that build by themselves

- **A build starts when the files arrive.** A new knowledge base builds on its own a few seconds after the last file of an upload arrives, and files added together, such as a ZIP or several files picked at once, go into one build. While it waits, the page shows **Build queued…** and a **Build now** button. Turn it off or on under **Configure → Automatic build**; knowledge bases created earlier start with it off. The Copilot tells you when a build will start by itself and asks before it adds the first file, since a build follows. See [Automatic build](/work/library/knowledge-bases/#automatic-build).
- **Pictures of pages are read.** You can add images of pages (`.png`, `.jpg`, `.jpeg`, `.tif`, `.tiff`, `.bmp` and `.webp`), and their text is read with OCR, so it is searchable like any other document. The OCR language follows the knowledge base's language. See [Adding sources](/work/library/knowledge-bases/#adding-sources).
- **Progress for each file.** While a build runs, each file shows its stage and how long it has been at it, a document is searchable as soon as its own **Publishing** finishes, and a finished file shows its time, its pages and **OCR: N pages**. The build banner counts the whole build, including the wait before it started, and the build history shows each build's time. See [Watching a build](/work/library/knowledge-bases/#watching-a-build).

## December 16, 2026: Surogate 1.40.0 (runtime 2.50.0)

### The AI label, the AI notice and the privacy link

- **A label on every reply.** Every assistant reply in the website widget and the web chat carries a short label: "AI-generated", or "Generat automat" for a Romanian agent. You can write your own under **Configure → Governance**. See [Reply label, document marking and privacy link](/work/workflow/governance/#reply-label-document-marking-and-privacy-link).
- **Documents the agent edits are marked.** A Word document gets a footer line, a PDF a note at the top of page 1, and a spreadsheet or presentation a mark in its document properties, once per document. The default is "AI-generated – draft", or "Generat automat – proiect" in Romanian.
- **A Privacy link.** The **Privacy policy URL**, which must start with `https://`, shows as a permanent **Privacy** link in the website widget's footer and at the top of the web chat.
- **The AI notice in the website widget.** The notice shows at the top of the chat. At the Enhanced and Full levels the visitor can't write until they click **Accept**, and the server refuses a message sent before. A visitor who already accepted the same notice in the last 180 days isn't asked again. See [AI notice, reply label and privacy link](/work/channels/website-widget/#ai-notice-reply-label-and-privacy-link).

## December 16, 2026: Surogate 1.39.0

### The audit log

- **Who looked at what, and who changed what.** **Settings → Audit**, for a project's owners, records when someone reads a conversation they did not start, exports one, archives or deletes one, searches across conversations, or changes an agent or a knowledge base. A change to an agent's prompts shows the lines added and removed, and no secret value is ever written. Reading the audit log is recorded too.
- **The record comes first.** If the audit log can't be written, the conversation does not open, and an export, an archive or a delete is refused.
- **Filter it and download it.** Narrow the log by user, action, agent and dates, and download it as CSV. See [Audit log](/work/settings/audit/).

## December 16, 2026: Surogate 1.38.0 (runtime 2.49.0)

### Citation check

- **Every claim is backed by a source and its exact passage.** Before the agent hands over a draft such as a report, a proposal or a decision, it checks the draft itself. Each quoted passage must really be on the knowledge-base page it cites, and a model reads each statement with its quote and says whether the quote supports it, only partly supports it, does not support it or contradicts it. The agent fixes what failed and checks again. See [Checking a draft's citations](/work/library/knowledge-bases/#checking-a-drafts-citations).
- **A record on the session.** Each check is recorded on the session, so you can see in its events how well a draft was supported when it was delivered.

### Intents and entities

- **Say what each message is about.** Define **intents** (what a person wants, such as checking the status of a request) and **entities** (the details they gave, such as a case number) on the agent's **Intents** tab. A separate, short model call labels every message a person sends while the agent starts working on it, and the label is added to what the agent reads before it answers, so its persona can say what to do for each intent. See [Define the intents and entities](/work/workflow/intents/#define-the-intents-and-entities).
- **See what was detected.** A session's **NLU** tab lists each message with its intent, confidence and entities, and shows a value that was refused, crossed out, with the reason. See [See what was detected](/work/workflow/intents/#see-what-was-detected).
- **Find sessions by intent.** The **Intent** filter on **Sessions** narrows the list to the conversations where that intent was detected, and shows how many conversations each intent appears in. See [Find sessions by intent](/work/workflow/intents/#find-sessions-by-intent).

## December 16, 2026: Surogate 1.37.0 (runtime 2.48.0)

### Suggested questions in the website widget

- **Questions as buttons before the first message.** Under **Appearance** in the widget's settings, write up to six **Suggested Questions**, each up to 200 characters. The widget shows them as buttons when the chat opens, and a click sends the question once. The **Appearance preview** in Dev mode shows how they look. See [Look and suggested questions](/work/channels/website-widget/#look-and-suggested-questions).

## December 15, 2026: Surogate 1.36.4 (runtime 2.47.6)

### Knowledge base search shows how close each result is

- **A similarity score for each result.** Each result of an agent's knowledge base search carries a score from 0 to 1 for how close the passage's meaning is to the question, so searches can be compared. You see it in the session's **TOOLS** tab. A result shows `n/a` when its passage has no meaning search entry yet.
- **One result per document.** The agent can ask for one result per source document, ordered by the best score among that document's passages, to find documents similar to a description. See [Search results and their similarity](/work/library/knowledge-bases/#search-results-and-their-similarity), and [Wiki search](/develop/features/knowledge-bases/#wiki-search) for the details.

## December 12, 2026: Surogate 1.36.2 (runtime 2.47.4)

### Agent browsers

- **Agents read images again** in browser sessions, so an agent can look at its screenshots and at pictures on a page. See [Agent browser](/develop/features/browser/).
- **Browser time stops when the browser does.** An agent's browser is released as soon as it is closed or idles out, and browsing minutes stop counting then. A browser that fails to start costs no minutes. See [Minutes and metering](/develop/features/browser/#minutes-and-metering).
- **The Work and Develop switch** at the top of the sidebar shows its labels centred.

## November 11, 2026: Surogate 1.31.0 (runtime 2.42.0)

### Simulate, redone

[Simulate](/work/workflow/simulate/) has been rebuilt around simulations you keep and run again.

- **Simulations you keep.** Pick the channels, let the AI suggest people (each one checks one thing) and change any of them. The simulation saves as you go, under a name the AI suggests, so you can run the same people again after every change.
- **Results at a glance.** The list shows each simulation while it runs, then its score. Open one to see every person's check, whether it passed or failed, and why.
- **Fix and check again.** Apply the proposed changes, re-run only the people who failed, and see which changes held.
- **Learned and History.** See every change a simulation made, with Undo, and every run so far.
- **Nothing real is touched.** In a simulation, tools that would change something don't run. The trace tells you what the agent would have done instead. Simulated people stay out of Users, Sessions, Programs and your webhooks.

## October 25, 2026: Surogate Keel 0.2.1

### A user guide for Keel

[Surogate Keel](/keel/) runs business processes as cases. Builders define case types made of stages, steps, decisions and rules, and people and agents work through cases of those types. A new section documents its two apps.

- **Keel Builder**, for builders: [case types and drafts](/keel/builder/case-types/), the [designer's tabs](/keel/builder/workflow/), [dry runs and publishing](/keel/builder/publish/), [moving running cases](/keel/builder/versions/) to a new version, [rules and calendars](/keel/builder/rules/), [queues and supervisors](/keel/builder/queues/), and [service keys and effects](/keel/builder/settings/).
- **Keel**, the business app, for staff and supervisors: [the Work page](/keel/business/work/), [team queues](/keel/business/queues/), [cases](/keel/business/cases/), [an open case](/keel/business/open-case/), [working with agents](/keel/business/agents/), [Watch](/keel/business/watch/) and [the Team page](/keel/business/supervisors/).
- A [quickstart](/keel/quickstart/) from an empty project to a worked case, a [glossary](/keel/reference/glossary/), [roles and permissions](/keel/reference/roles/) and an [FAQ](/keel/reference/faq/).

## October 23, 2026: Surogate 1.19.0 (runtime 2.22.1)

### Office documents: a user guide

- **Work with documents.** A new guide walks through the common tasks: opening a document, asking the agent for a new report, spreadsheet or deck, editing alongside it, mentioning it in a comment, reviewing its changes in Word, filling in a PDF form, and what to do when a save is pending. See [Work with documents](/work/workflow/work-with-documents/).
- **Comment mentions in Studio.** You can now mention the agent in a comment from Studio's Work chat, as in the agent's own web app. See [Comment mentions](/work/tools/office-documents/#comment-mentions).
- **Scripts where there is no editor.** On Slack, WhatsApp and other channels without a document pane, the agent builds and changes office files with its built-in `docx`, `xlsx`, `pptx` and `pdf-forms` skills and sends you the file. See [Files the agent builds with scripts](/work/tools/office-documents/#files-the-agent-builds-with-scripts).

## October 22, 2026: Surogate 1.16.0 (runtime 2.19.5)

### Discord and Microsoft Teams

Your agent can now talk to people on [Discord](/work/channels/discord/) and [Microsoft Teams](/work/channels/teams/). Add them from **Publish → Channels**.

### Office documents: more formats, comment mentions and templates

- **Live editing for Word, spreadsheets, presentations and PDFs.** The agent used to work alongside you only in Word documents. Now it does the same in spreadsheets, presentations and PDFs. Its changes appear under its name as it makes them. See [what the agent can do live](/work/tools/office-documents/#what-the-agent-can-do-live).
- **Comment mentions.** @-mention the agent in a comment in an open document and the comment reaches the chat as your message. The agent answers in the comment thread and resolves it. See [Comment mentions](/work/tools/office-documents/#comment-mentions).
- **Templates for new files.** New Word, spreadsheet and slide files start from built-in templates. PDFs have none. See [Templates for new files](/work/tools/office-documents/#templates-for-new-files).

### Programs: send a step once per person

A journey step has a new **Send once per person** checkbox in its **When** section. The step goes out on the first matching day inside its window, then never again for that person, even if they're enrolled a second time. See [Steps](/work/tools/programs/#steps).

### The copilot answers from the docs

The [copilot](/work/tools/copilot/#asking-the-docs) now searches sections of the product documentation and answers from the matching text, and it opens its own build guides when it builds something.

### Project roles

Every project member now has a role (Viewer, Editor or Owner) that decides what they can see and change. See [what each role can do](/work/settings/members/#what-each-role-can-do).

### Now documented

Earlier features that now have their own pages:

- [Voice](/work/channels/voice/).
- [API access for web chat](/work/channels/web/#api-access).
- [Surogate Desktop (Linux)](/work/desktop/overview/): a desktop app that lets your agent work on your own computer. [Get started](/work/desktop/get-started/) walks through a first chat on a folder and a first project.
- [Projects in Surogate Desktop](/work/desktop/projects/): a coordinator chat that splits a goal into threads.
- [Skill canvas](/develop/features/skill-canvas/): draw a skill as a flow of steps. See also [Export a skill](/work/library/skills/#export-a-skill).
- [Vault](/work/settings/vault/): store API keys and secrets that the platform can use without ever showing them.

## October 14, 2026: Surogate 1.14.10 (runtime 2.18.1)

### Programs: journeys, a team and escalations, on any channel

[Programs](/work/tools/programs/) now reaches people on whichever channels they use, beyond WhatsApp, and the agent does the writing.

- **Journeys.** The Check-ins tab on the Programs page is now the **Journeys** tab. A journey is a set of steps that everyone in it receives, counted from each person's own start date and shown on a day timeline. Steps can also come before the start date (day -1 is the day before), which is handy for reminders ahead of an appointment.
- **A wizard and presets.** **New journey** sets one up in four short screens, either from a preset (Health follow-up, Customer onboarding, Sales follow-up, Appointment reminders) or from blank.
- **The agent writes each step.** When a step is due, the agent writes the message in the person's conversation, following the step's skill, or decides it isn't needed. When the reply deadline passes, it looks again and chooses between a nudge, an alert, a pause or nothing.
- **Review & activate**, with a checklist, a **test send** to a team member and a **dry run** of what one person would get. **Stats** shows each step's sent, delivered, read, replied, completed, no-reply, failed and skipped counts.
- **Each person on their own channel and clock.** A step goes to the person's preferred channel. Failing that, it uses the channel they last used, and failing that, the step's own. If it can't be delivered, it moves on to their other channels. Per-person timezones, **quiet hours** and **Finish after N days** are set per journey.
- **Followed people and their contacts.** You can link relatives or carers to a person (never on a name match alone). Every step reaches them too, and an answer from any of them counts for all. See [Followed people and their contacts](/work/tools/programs/#followed-people-and-their-contacts).
- **More channels.** Telegram (through a 48-hour start link that asks *Are you …?*), Slack, phone calls from the agent's voice number, steps that wait in web chat with browser notifications, and people reached in your own app.
- **People who say STOP** stop getting messages on that channel straight away.

### Team and escalations

- Add team members on WhatsApp, Slack, Telegram or the Studio inbox only, and edit their name, their channels and the channel they're alerted on first.
- Choose what each member **gets told about** and **can do**, with **Everything** shortcuts and **Same as…** another member. You also describe what each member **handles**, and the agent reads that to route alerts.
- A **shared alert place**, such as a Slack channel.
- **Urgent** and **attention** alerts. An urgent alert that nobody opens is sent once more. An urgent alert can also phone a team member, and if nobody confirms on the phone it goes straight to their next channel.
- The **Escalations** tab and the Inbox share one record, with **Claim** and **Resolve**. Team members can also take or resolve an escalation from their own chat, and their colleagues hear about it.

See [Team and escalations](/work/tools/programs-team/).

### The copilot runs Programs

The Platform Copilot can now build and run Programs, People, the Team, Escalations, Monetize and the Inbox for you. It also knows which Programs tab, journey and person you have open. `/build-program` walks you through setting up a whole program. See [Copilot](/work/tools/copilot/).

### Programs API and webhooks

From your own software, you can enrol people, read their steps and escalations, and receive signed webhook events, all with the agent's existing API keys. See [Programs API and webhooks](/work/tools/programs-api/).

### WhatsApp

Templates can have a header, a footer, quick-reply buttons and a form button. The new **Forms** screen publishes native WhatsApp forms the agent can send. See [WhatsApp](/work/channels/whatsapp/).

### Office documents in the editor

Word documents, spreadsheets, presentations and PDFs in an agent's workspace now open in a full office editor beside the chat, both in Studio and in the agent's web app. Edits save back into the workspace, and everyone with the document open sees each other's changes live. In a Word document the agent can work alongside you with `office_read` and `office_edit`. Its changes appear under its name as it makes them, and your edits always win. See [Office documents](/work/tools/office-documents/).

### One person, one channel list, across Studio

The same person panel now opens from Users, Sessions, the Inbox and Programs, and every list filters by the same channels, with counts. Lists update themselves as things change. See [Review sessions](/work/workflow/review-sessions/#sessions-across-channels) and [Users](/work/channels/users/#managing-existing-users).

### Monetize: a Free plan and trials without a card

- **A Free plan**: a plan with no price that people start from your buy page without a card. It renews monthly and comes first on the buy page. A buyer whose paid plan ends drops back to it.
- **Card-free trials on paid plans**: up to 90 days free, with a reminder before the end. If no card is added by then, the trial is cancelled and the buyer moves to the Free plan.
- A **Subscribers** list with each buyer's plan and status.

See [Monetize](/work/monetize/#the-free-plan-and-trials-without-a-card).

### Landing page editor

- A live **Phone** / **Desktop** preview beside the forms. Click a section to edit it.
- New blocks: **Testimonials**, **Gallery**, **FAQ**, **Video** and **Contact**, a second button on the hero and call to action, and **Hide from page** for any block.
- Images are still linked rather than uploaded, and you can now frame them (focal point, zoom, turn and mirror) and give them alt text.
- A formatting toolbar for prose, drag to reorder, undo and redo for the whole page, and drafts that save themselves until the page is live.
- Three more layouts: **The local service**, **The course** and **Link in bio**.

See [Landing page](/work/workflow/landing-page/).
