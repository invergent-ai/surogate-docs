---
title: Website widget
---

The Website widget puts your agent on your own site as a chat bubble. It works on a marketing site, inside a SaaS app or on a customer portal.

## What you need

No outside accounts. Surogate issues a **publishable key** (prefixed `surg_wk_…`) when you enable the channel.

## Configuration

![Connecting the website widget: the allowed origins the chat bubble may load on](../../../../assets/screenshots/work-channel-website-connect.png)

Open the agent → **Publish** in the left nav → the **Channels** tab → find **Website widget** under **Add a channel** → **Connect**. Enter your **Allowed origins** on the connect screen, then click **Enable widget**.

| Field | What it does |
|---|---|
| **Allowed origins** | The exact addresses where the widget will be embedded, in the form `scheme://host[:port]`. If you serve both `https://www.acme.com` and `https://acme.com`, add both. A bare domain gets `https://` added automatically. Wildcards aren't supported. |

Once enabled, the **Manage** screen shows:

- **Embed code**: the script snippet, with a **Copy** button.
- **Allowed origins**: the same editor. Adding or removing an origin saves right away.
- **Messages per chat**: the most messages a visitor can send in one chat. `0` means no limit. Handy for keeping costs in check on a public widget.
- **Voice input**, **Read replies aloud** and **Visitor sign-in**: see [Voice input](#voice-input), [Listening to replies](#listening-to-replies) and [Visitor sign-in](#visitor-sign-in).
- **Advanced → Publishable key**: the generated key (read-only).
- **Turn off**: removes the bubble from your site. Your key and settings stay in place.

Changes on the Manage screen save automatically. There is no save button.

## The embed code

Copy the snippet from the Manage screen and paste it before `</body>` on your site. It looks like this:

```html
<script src="https://cdn.jsdelivr.net/npm/@invergent/website-widget@2/dist/surogates-widget.global.js"></script>
<script>
  SurogatesWidget.mount({
    apiUrl: "https://acme-support-bot.cloud.surogate.ai",
    publishableKey: "surg_wk_...",
  });
</script>
```

`apiUrl` is the agent's endpoint and `publishableKey` is the key from the Advanced section. Drop the snippet into any page on an allowed origin and a chat bubble appears in the bottom-right corner. Clicking it opens the chat.

If you don't manage the site yourself, send the snippet to whoever does.

### Look and suggested questions

You choose how the widget looks once, in Studio, and every page that embeds the agent's key gets it: the page you copied the snippet to, a page that embeds the widget with just the key, and a [Surogate Portal](/portal/sites/assistants/#a-chat-for-visitors) page. A page that embeds with just the key needs no change when you change the look. Open the agent's **Channels** tab (**Website widget** → **Appearance**):

| Studio field | Snippet option | What it does |
|---|---|---|
| **Widget Title** | `title` | The header text, up to 100 characters. It defaults to the agent's name. |
| **Subtitle** | `subtitle` | A small line under the title, up to 200 characters. |
| **Logo** | `logoUrl` | The logo in the header and on the bubble. See [The logo](#the-logo). |
| **Accent** and **Accent hex** | `accentColor` | The colour of the bubble, the header, the visitor's messages and the send button, as `#rgb` or `#rrggbb`. |
| **Welcome Message** | `welcomeMessage` | A greeting shown before the visitor writes anything, up to 1,000 characters. It can use bold, lists and links. |
| **Position** | `position` | **Bottom right** (default) or **Bottom left**. |
| **Widget language** | `language` | The language of the widget's buttons and messages: English, Romanian, Hungarian, German, French, Italian or Spanish, each shown by its own name. **Page language (automatic)**, the default, follows the page the widget is on. See [Accessibility](/work/channels/website-widget-accessibility/#language). |
| **Suggested Questions** | `suggestedQuestions` | Up to 6 questions shown as buttons when the chat opens, each up to 200 characters. |

Studio stops you at these lengths. The widget draws the title, subtitle and questions as plain text, so markup in them shows as typed and is never run.

**A light accent gets a warning.** If the accent is so light that the chat bubble hardly stands out on a white page, Studio says so under the accent, with the contrast it measured and the 3:1 that the accessibility guidelines ask for. Text on the bubble, the header and the visitor's messages is drawn in black or white, whichever reads better on the accent, so a light accent never makes the words hard to read. Links and focus marks in the chat are darkened when the accent is too light for them. How the widget meets the guidelines is on [Website widget accessibility](/work/channels/website-widget-accessibility/).

![The Accent and Widget language fields of Appearance in Studio: the accent is set to a pale yellow, a line in amber under it says the accent is light and gives the contrast of 1.1 to 1 against the 3 to 1 asked, and Widget language reads Page language (automatic).](../../../../assets/screenshots/work-studio-widget-language-accent-warning.png)

**The page's own options win.** Anything a page sets in its own `mount()` call, such as `accentColor` or `position`, replaces Studio's value for that page, part by part. A page can also turn a part off: `suggestedQuestions: []` shows no questions. On a Surogate Portal page, the chat block's own title wins: see [Assistants](/portal/sites/assistants/#a-chat-for-visitors).

**The snippet you copy lists the look as it is today.** The snippet from **Embed code** carries the title, subtitle, logo, accent colour, welcome message, corner and questions you have set, as options of `mount()`. On that page they are the page's own options, so they win over later changes in Studio. To make a page follow Studio, delete the lines you want Studio to decide.

**Preview and snippet in Dev mode.** In Dev mode, open **Agents**, the agent, **Channels**, **Website**. Below the Appearance form, **Appearance preview** shows three sample chats that change as you type: a conversation, the agent working, and the suggested questions. It is a picture of the look and does not talk to your agent, so test the real chat on your site. **Embed code** holds the snippet, and **Copy snippet** copies it. If the key has not been saved yet, Studio asks you to save before it shows the snippet.

![Appearance preview in Dev mode: three sample chats with the title, subtitle and accent colour set in Appearance, one showing a conversation, one the agent working and one the suggested questions.](../../../../assets/screenshots/work-studio-widget-appearance-preview.png)

![Embed code in Dev mode: the snippet with the agent's address, the title, subtitle, accent colour, welcome message and suggested questions as options of mount(), and the Copy snippet button under it. The publishable key is hidden.](../../../../assets/screenshots/work-studio-widget-embed-code.png)

**When it shows up.** The look arrives when the visitor first opens the chat. A browser that has been here before remembers the look it last saw, so from the second visit the chat button already has the right colour, logo and corner, and the header, welcome message and questions are there before the server answers. On the very first visit, the button follows the page's own options, or the widget's defaults, until the chat opens.

A buyer's [embed of a monetized agent](#buyer-minted-embed-keys) gets none of this. The buyer's page dresses it.

Suggested questions appear under the welcome message while the chat is empty. A click sends that question as the visitor's first message, and the buttons disappear once the conversation has started. In Studio you add, reorder and remove them under **Appearance** (in Dev mode: **Agents**, the agent, **Channels**, **Website**), and the preview shows them.

![The Appearance section of the Website channel in Studio: the widget title, subtitle, accent colour, welcome message and three suggested questions that can be reordered or removed.](../../../../assets/screenshots/work-channel-website-appearance.png)

![The chat bubble opened on a site with the title, subtitle and accent colour set in Appearance, the welcome message and the three suggested questions as buttons under it.](../../../../assets/screenshots/work-website-widget-suggested-questions.png)

```html
<script>
  SurogatesWidget.mount({
    apiUrl: "https://acme-support-bot.cloud.surogate.ai",
    publishableKey: "surg_wk_...",
    welcomeMessage: "Hi! How can I help?",
    suggestedQuestions: ["How do I file a request?", "What is the status of my case?"],
  });
</script>
```

**A different look on each page.** Studio keeps one look per agent, and every page gets it. To make the widget differ between pages of the same site, copy the snippet and set `position`, `accentColor`, `welcomeMessage` or `suggestedQuestions` on each page, since the page's own options win: for example, questions about fees on the payments page and questions about deadlines on the procedures page.

#### The logo

Paste a link in **Logo**, or upload a small image (up to 32 KB).

- **An `https` link** reaches every page that embeds the widget, including pages that embed it with just the key. It can be up to 2,048 characters, with no user name or password.
- **An uploaded image** stays in the snippet you copy. Pages that embed with just the key don't show it. If you want your logo everywhere, host it and paste its `https` address.

### Embedding with the key alone

If you'd rather not hardcode the agent's URL, use the key-only form. That way, renaming or moving the agent never breaks a live page. The widget finds the agent from the publishable key when the page loads:

```html
<script src="https://cdn.jsdelivr.net/npm/@invergent/website-widget@2/dist/surogates-widget.global.js"></script>
<script>
  SurogatesWidget.mountWithPairing({
    publishableKey: "surg_wk_...",
  });
</script>
```

Everything else works the same, including the allowed-origins check. If you pass `apiUrl` as well, the lookup is skipped and it behaves exactly like `mount`. The snippet Studio generates uses `mount` with an explicit `apiUrl`, and both forms work.

### Where the chat appears, and when it opens

By default the chat is a bubble in a corner of the page, and it opens when the visitor clicks it. Three more options of `mount()` change that. Studio doesn't set them, so you add them to the snippet yourself.

| Option | What it does |
|---|---|
| `openByDefault` | `true` opens the chat as soon as the page loads. The bubble is only what shows after the visitor closes it. |
| `inline` | `true` draws the chat inside the page, with no bubble and no close button. It is always open and fills the element named in `target`, so give that element a height. |
| `target` | The page element to put the widget in. Without it the widget goes at the end of `<body>`. |

```html
<div id="help-chat" style="height: 600px"></div>
<script>
  SurogatesWidget.mount({
    apiUrl: "https://acme-support-bot.cloud.surogate.ai",
    publishableKey: "surg_wk_...",
    target: document.getElementById("help-chat"),
    inline: true,
  });
</script>
```

Put the script after the element, so the element exists when `mount` runs.

`mount` returns a handle your page can use to control the chat: `open()`, `close()` and `toggle()` show and hide it, `update({ ... })` changes the title, subtitle, logo, accent colour, welcome message, corner or questions without losing the conversation, and `destroy()` removes it. `mountWithPairing` returns the same handle, as a promise.

```html
<button id="help">Need help?</button>
<script>
  const chat = SurogatesWidget.mount({
    apiUrl: "https://acme-support-bot.cloud.surogate.ai",
    publishableKey: "surg_wk_...",
  });
  document.getElementById("help").addEventListener("click", () => chat.open());
</script>
```

## When the agent asks a question

An agent can stop and ask the visitor to choose before it goes on: which product, which office, yes or no. In the widget the question is a card in the chat with a button for each choice, so the visitor clicks instead of typing. This is how you guide someone through a task one step at a time.

- **One click answers.** With a single question, clicking a button sends its label as the visitor's answer. A choice can carry a short note under its label.
- **A question can allow another answer.** The card then also has a box, **Something else…** (or **Your answer…** when there are no buttons). The visitor types and clicks **Send**.
- **Up to five questions at once, four choices each.** With several questions on one card, **Send** stays off until every one has an answer.
- **After the answer** the buttons stay on the card, switched off, with the visitor's pick marked.
- **A question doesn't wait forever.** If nobody answers within 30 minutes, or the visitor answers a question that is no longer waiting, the card says *This question was already answered or has expired.*

![A question card in the chat: the question, three buttons with the choices, the box "Something else…" and the Send button.](../../../../assets/screenshots/work-website-widget-question-card.png)

The card's own words, *Send*, *Something else…* and *Your answer…*, are in the widget's language, like every other button and message. The agent writes the question and the choices, so it asks in the visitor's language.

There is nothing to set in Studio. The agent decides when to ask. To make it ask at a given point, say so in its instructions, for example: "Before you answer a question about prices, ask which plan the person has."

## AI notice, reply label and privacy link

The widget shows the agent's AI disclosure notice when the chat opens, labels every reply (for example "AI-generated"), and keeps a **Privacy** link in its footer. At the Enhanced and Full disclosure levels the visitor must click **Accept** before writing.

![The chat at the Enhanced disclosure level: the AI notice with its Accept button at the top, the text box asking the visitor to accept the notice, and the Privacy link in the footer.](../../../../assets/screenshots/work-website-widget-ai-notice.png)

![After the visitor accepted the notice and asked a question: the agent's reply carries the label "AI-generated", and the footer keeps the Privacy link.](../../../../assets/screenshots/work-website-widget-reply-label.png)

You set all of this per agent under **Configure → Governance**; see [Governance & AI disclosure](/work/workflow/governance/#reply-label-document-marking-and-privacy-link). The notice and the reply label are in the disclosure language, and the widget marks them with it, so a screen reader reads them in the right voice. The widget's own buttons and messages, such as **Accept** and **Privacy**, are in the [widget's language](/work/channels/website-widget-accessibility/#language): the page's, unless you choose another.

## When a message is refused

A message that matches a known prompt-injection pattern is refused before the agent reads it. The visitor sees the refusal just above the text box, in the agent's disclosure language, and their text goes back into the box so they can reword it; the message does not stay in the conversation. The same applies to free text typed into a question the agent asked: the question stays open. The session is marked **Blocked** in **Sessions**. For the patterns, what the other channels do, and how to find these sessions, see [Prompt injection screening](/work/workflow/governance/#prompt-injection-screening).

![The chat after a refused message: the conversation holds only the earlier question and its answer, a red line just above the text box says in Romanian that the message cannot be processed because it looks like an attempt to change the assistant's instructions and asks the visitor to rephrase, and the refused text is back in the box.](../../../../assets/screenshots/work-website-widget-message-refused.png)

Pages that still load an older copy of the widget show a generic "Send message failed" instead of the refusal, and keep the refused message in the conversation. The message is refused either way.

## Voice input

Visitors can ask by voice, in Romanian. Turn on **Voice input (Romanian)** on the widget's **Manage** screen.

![The two voice switches on the widget's Manage screen: Voice input (Romanian) and Send the transcription automatically, both turned on.](../../../../assets/screenshots/work-channel-website-voice-input.png)

A microphone button then appears next to the text box.

![The chat with the microphone button between the text box and the send button.](../../../../assets/screenshots/work-website-widget-voice-button.png)

The visitor clicks it, speaks, and the words appear in the text box as they talk. With **Send the transcription automatically** on (the default), the question is sent when they finish speaking, exactly as if they had typed it, so the answer is the same. With it off, the text stays in the box for them to edit and send.

![While the widget listens, the microphone button turns into a red stop button.](../../../../assets/screenshots/work-website-widget-voice-listening.png)

- The browser asks the visitor for permission to use the microphone the first time. The page must be served over HTTPS.
- Listening stops when the visitor clicks the button again, stops talking for a while, switches to another tab, or after two minutes.
- Each visitor can dictate up to 10 minutes per conversation per day. Only a few visitors can dictate at the same time for one agent; when it is busy, the widget says so and they can type instead.
- If the agent shows an AI notice that must be accepted, the microphone works only after the visitor accepts it.
- Nothing the visitor says is recorded: only the text they send becomes part of the conversation.
- Pages with a strict Content Security Policy must allow the widget's server in `connect-src` (`wss://…`); voice still works without `blob:` in `script-src`, just less efficiently.

## Documents from visitors

Visitors can attach documents to a message: a certificate, an application form, a photo of a damaged part. The agent reads them and answers, for example by saying which documents are still missing. A paperclip button appears next to the text box, and visitors can also drop files anywhere on the open chat. A message takes up to five files, and it can be only files, with no text.

![The chat with two files attached and not yet sent. The paperclip button is at the left of the text box, and above the text box two chips show land-title.pdf and site-plan.png, each with its size and an × to take it back. The words of the chat are in Romanian.](../../../../assets/screenshots/work-website-widget-attach-files.png)

### Turn it on

Open the widget's **Manage** screen (the same place as [Voice input](#voice-input)). It is off until you turn on **Document upload**. Then choose:

| Setting | What it does |
|---|---|
| **Document upload** | Lets visitors attach files. |
| **Allowed types** | **PDF**, **Word (.docx)** and **Images (JPG, PNG, WEBP)**. At least one stays on. Nothing else is accepted: not older `.doc` files, spreadsheets, text files, GIFs or phone-camera HEIC photos. |
| **Largest file (MB)** | From 1 to 20 MB. A file over it is refused. |
| **Files per visitor per day** | From 1 to 100. Counted for each visitor, and refused files count too. The visitors who share one network address, such as everyone in an office or a home, also share five times this number between them, so on a busy network some visitors reach the limit sooner. When a visitor reaches it, the widget tells them to try again tomorrow. |

Changes save automatically, like the rest of the Manage screen. If you resell the agent through buyers' own embeds, turning uploads off here turns them off for those embeds too.

![The Document upload settings on the widget's Manage screen in Studio: the switch is on, Allowed types has PDF and Images ticked and Word (.docx) left unticked, Largest file is 5 MB and Files per visitor per day is 10.](../../../../assets/screenshots/work-channel-website-document-upload.png)

### What the agent gets

- **PDF and Word files:** the agent reads their text as part of the message. If that text is not at hand when the message is sent, for example because reading the file took too long, the agent is told so and opens the file from the conversation's files instead.
- **Images:** the agent can look at them, if its model can see pictures. Check the agent's model on **Configure** when you count on this.
- **Every file** is also kept with the conversation's files, so the agent can open it again.
- **A file it cannot read**, such as a damaged file or a scan with no readable text, is reported to the agent, so it can tell the visitor.

The agent only says which documents are needed if you tell it. In its instructions, list the documents it should ask for, the formats it accepts and what to check on each. For example: "A building permit application needs the land title and the site plan, as PDF or photo. Ask for whichever is missing, and say so if a file is unreadable."

![After the visitor sent the two files with a question: their names show under the message, and the agent answers from what it read in them, giving the parcel number from the PDF and the size of the house from the picture.](../../../../assets/screenshots/work-website-widget-files-read.png)

### What a visitor sees when a file is refused

The refusal is one line above the text box, in the language of the widget, and the file does not stay in the list. A file is refused when:

- its type is not one of the allowed types, even if its name ends in `.pdf`: Surogate looks inside the file, not only at its name;
- it is over the largest size, or it is empty;
- the visitor has used up the day's files;
- its name or its text reads like instructions to the assistant (for example "Ignore all previous instructions");
- the checking is busy at that moment. The visitor tries again in a minute.

Visitors can take a file back with the **×** on its chip, until they send the message. Files that are sent show under the message.

![The chat after a file was refused: a red line above the text box says in Romanian that application-form.docx cannot be attached and lists the allowed types, PDF and images.](../../../../assets/screenshots/work-website-widget-file-refused.png)

### Security

- Files are checked by their content and size, and their names and text go through the same [prompt injection screening](/work/workflow/governance/#prompt-injection-screening) as messages. A refused file never reaches the agent. When the screening refuses a file, **Sessions** shows its conversation with the **Blocked** chip, and the thread names the file. A file refused for its type, its size or the day's limit is shown to the visitor only: it leaves no mark on the conversation.
- **Files are not scanned for viruses.** They are never sent back to visitors. If your organisation requires a virus scanner on uploads, ask your administrator. Treat a file you open from a conversation's files in Studio as you would an email attachment from a stranger.
- A picture is not read for text before the agent sees it, so a photo of written instructions reaches the agent as a picture.

![The top of a conversation in Sessions where a file was refused: the Blocked chip and the Legal hold button in the header, and a line at the top of the thread saying that the file's text looked like a prompt injection (direct override), that the visitor was told, and the file's name.](../../../../assets/screenshots/work-session-thread-file-refused.png)

### Where the files are

A visitor's files are in the conversation's files in Studio, with that conversation. They are deleted with it: when you delete the conversation, and when a [retention policy](/work/workflow/review-sessions/#sessions-retention) removes it.

### What the widget does not do

The widget does not decide whether a document is the right one, current or signed. Formal checks of that kind belong in your portal or document system. The widget only hands the files to the agent.

## Listening to replies

Visitors can hear the agent's replies, in Romanian. Turn on **Read replies aloud (Romanian)** on the widget's **Manage** screen, then pick a **Voice**.

![The Read replies aloud (Romanian) switch on the widget's Manage screen in Studio, turned on, with the Voice list under it set to female.](../../../../assets/screenshots/work-channel-website-read-aloud.png)

**What visitors see.** Every reply gets a **Listen** button under it. While a reply is being read, the same button says **Stop**. At the top of the chat there is also a **Read replies aloud** switch: while it is on, each new reply is read by itself, one after the other. The visitor's choice is remembered in their browser, so the chat is as they left it next time. Replies from an earlier visit, shown again in **My conversations**, have a Listen button but are never read by themselves.

![A reply in the chat with the Listen button under it, in Romanian, and the speaker switch at the top of the chat turned off.](../../../../assets/screenshots/work-website-widget-listen-button.png)

![The chat while a reply is read aloud: the speaker switch at the top is on, and the button under the reply now says Stop.](../../../../assets/screenshots/work-website-widget-listen-stop.png)

Reading stops when the visitor sends a message, starts the microphone, opens **My conversations**, closes the chat or turns the switch off. Only one reply is read at a time.

**The voice.** The **Voice** list shows the Romanian voices that are available to you. **Default voice** leaves the choice to the speech service. If a voice you chose is no longer offered, Studio keeps it and says so. Replies cannot be read in a voice the speech service no longer has, so pick another. If Studio cannot reach the speech service, the list says so and keeps what you had chosen.

- **Ask your administrator** if you turn the switch on and visitors still see no Listen button. Reading aloud has to be allowed for the whole installation as well.
- Replies are read in Romanian. Text in another language is read with Romanian pronunciation, so it sounds wrong. Code blocks, web addresses and pictures are skipped, and a link is read as its words. Inline code, the short pieces of code inside a sentence, is read as ordinary text. A table is read row by row.
- A very long reply is read up to a sentence boundary, about three minutes of speech at most.
- Each conversation has a daily allowance for reading aloud. When it is used up, the chat says so and stops reading new replies; the visitor can still read them. Only a few readings can run at once for one agent, and a busy phone line comes first. When it is busy, the chat says so and the visitor can press **Listen** again a little later.
- Browsers play sound only after the visitor has clicked or pressed a key on the page. A reply that arrives before that waits, and the chat tells the visitor to press **Listen**. After the first click or message, replies play by themselves while the switch is on.
- Nothing is recorded: the audio is made from the reply each time and is not kept.
- A buyer's own embed of the widget follows your setting. Turning it off turns it off for them too.

**Screen readers.** While the switch is on, the visitor's screen reader does not read out a reply that the voice is reading, because two voices at once would be unusable. A reply that nothing reads is read out by the screen reader as usual: when the reading fails or is refused, when the microphone is on, or when the browser has not yet allowed sound. It always reads out a question the agent asks. Listen and the switch are ordinary buttons: Tab reaches them, Enter or Space presses them, and the focus stays on the button while a reply is read. See [Website widget accessibility](/work/channels/website-widget-accessibility/).

## Visitor sign-in

By default a visitor is anonymous. With **Visitor sign-in**, your site signs visitors in with an OpenID Connect provider, such as Keycloak or Microsoft Entra ID, and the agent knows who it is talking to. You then use the chat for things that are personal, such as telling someone where their own request stands. [Let visitors sign in to your website chat](/work/channels/signed-in-visitors/) sets up the whole thing, from the provider to the tool that reads a person's records.

On the widget's **Manage** screen, under **Visitor sign-in**:

| Field | What it does |
|---|---|
| **Sign-in issuer** | The address of your provider, exactly as `issuer` appears in its `/.well-known/openid-configuration`. It must be an `https://` address with no user name, password, query or `#`. |
| **Token audience** | The audience your provider puts in the ID tokens it gives your site for this widget, such as `surogates-widget`. |
| **Require sign-in** | Visitors who are not signed in cannot chat. It stays off until both fields above are filled in, and turns off by itself if you clear them. |

![The website widget's Manage screen in Studio: Visitor sign-in with the Sign-in issuer, the Token audience surogates-widget and Require sign-in turned on.](../../../../assets/screenshots/work-channel-website-sign-in.png)

Leave both fields empty to keep the chat anonymous. The text fields save when you leave them. Studio refuses an issuer that is not a valid `https://` address, and says why.

**What changes for a signed-in visitor:**

- **The agent knows who they are.** It is told their name, and their email when the provider has confirmed it, and it does not ask who they are.
- **Their memory follows them.** What the agent remembers about a signed-in visitor stays with that person on this agent, in any browser. It is kept apart from every other visitor, and from anonymous chats.
- **They use only some tools.** A signed-in visitor can use only the [MCP servers](/work/library/mcp-servers/#signed-in-website-visitors) that have **Send the signed-in visitor's identity** on. Every other MCP server is closed to them, so attach to this agent only the servers you want them to reach.
- **They can come back to earlier conversations.** A **My conversations** button appears in the chat's header: see [My conversations](#my-conversations).
- **One person, one conversation.** When **Multi session** is off, a returning visitor resumes their conversation only when the same person signs in again. Someone else on the same browser, or nobody, starts a new one. A signed-in visitor's session cookie lasts an hour, and an anonymous visitor's lasts until they close the browser window.

A buyer's [embed of a monetized agent](#buyer-minted-embed-keys) is always anonymous, whatever you set here.

### Give the widget the visitor's sign-in

Your site signs the visitor in, and gives the widget the visitor's current ID token through two options:

| Option | What it does |
|---|---|
| `getIdToken` | A function that returns the visitor's ID token, or `null` when nobody is signed in. It may return a promise. The widget keeps the newest token in memory until a minute before it expires, and asks again then. |
| `signInUrl` | Where a visitor signs in: a path on your site or an `http(s)` address. The widget links to it from the **Sign in to continue** line. |

```html
<script>
  SurogatesWidget.mount({
    apiUrl: "https://acme-support-bot.cloud.surogate.ai",
    publishableKey: "surg_wk_...",
    getIdToken: async () => {
      const answer = await fetch("/api/id-token", { cache: "no-store" });
      return answer.ok ? (await answer.json()).idToken : null;
    },
    signInUrl: "/login",
  });
</script>
```

`/api/id-token` is yours: an address on your site that answers only to a signed-in visitor, with their current ID token. The token goes to the agent's address and nowhere else, and the widget keeps it in the page's memory only.

- **When sign-in is required** and the visitor is not signed in, the chat shows **Sign in to continue**, in the widget's language, with a link to `signInUrl`. The same happens when their token is no good.
- **If the visitor signs in or out without the page reloading**, call `destroy()` on what `mount` returned, then `mount` again. The widget then starts from the new state. A page that reloads on sign-in and sign-out needs nothing.
- **If their sign-in lapses mid-chat**, the widget drops that conversation and opens a new one, as whoever is signed in then.
- **If the provider is down**, the widget treats it as a connection problem and tries again, rather than asking the visitor to sign in.

On a Surogate Portal site you set none of this in code: the portal gives the chat the visitor's sign-in itself. See [A chat for visitors who sign in](/portal/sites/assistants/#a-chat-for-visitors-who-sign-in).

### My conversations

A signed-in visitor gets a **My conversations** button in the widget's header. It opens a panel with their earlier conversations with this agent, the most recent first, each with the time of its last message:

- **Open** one to read what was said. What they write next goes into that conversation.
- **Save** a conversation, or take it off the saved list, and narrow the list with **All** and **Saved**.
- **New conversation** leaves the one that is open. The next message starts a new one.

There is nothing to set in Studio or in the snippet. The panel appears for every signed-in visitor, in the widget's language: English, Romanian, Hungarian, German, French, Italian or Spanish. A visitor who is not signed in has no button, and their conversation goes with the browser window. Each visitor sees only their own conversations, and only those with this agent. The conversations stay in the agent's **Sessions** as usual.

Because the widget holds the visitor's sign-in in the page's memory, keep third-party scripts you don't trust off pages that show a signed-in chat, and have `getIdToken` hand out short-lived sign-ins only.

## Visitors are anonymous

Unless you turn on [visitor sign-in](#visitor-sign-in), the widget doesn't require your visitors to have Surogate accounts. The agent's server gives each visitor two cookies when the widget starts up:

- **A session cookie** that ties the browser to one conversation. It lasts until the visitor closes the browser window, or an hour for a signed-in visitor.
- **A visitor cookie** that holds a random id and lasts one year. What the agent remembers about an anonymous visitor, and an AI notice they already accepted, are tied to this id.

Both are HttpOnly, so only the agent's server reads them. The widget also keeps one thing in the browser's local storage: the look the agent last had, so the bubble is drawn right on the next page load. It holds nothing about the visitor. Someone who clears their cookies or opens a private window counts as a new visitor. [Security and privacy](/work/reference/security-and-privacy/#the-website-widgets-cookies) lists every cookie, for your cookie notice.

Whether a returning visitor picks up their previous conversation depends on the agent's **Multi session** capability, under Configure → Capabilities:

| Multi session | What a page reload does |
|---|---|
| **Off** | The visitor returns to the same conversation, as long as their cookie is still valid and the origin and key are unchanged. |
| **On** (default) | Every load starts a fresh conversation. The cookie survives but the history doesn't, and an anonymous visitor has no chat list to go back to. |

If people come back to your support bubble in the middle of a task, turn Multi session off for that agent.

Because anonymous visitors are not known, the agent can't message them first, and [Programs](/work/tools/programs/) never reach anyone through the widget. To follow up with people from your own site, reach them on a messaging channel, or from your app through the [Programs API](/work/tools/programs-api/#people-in-your-own-app).

## When the widget says "origin not allowed"

The page's origin isn't in your **Allowed origins** list as an exact match. Add it on the Manage screen (it saves right away) and reload the page.

Wildcards don't work, so `https://*.acme.com` won't match anything. Add each subdomain on its own.

## Monetized agents and the widget

Selling happens on the agent's hosted **buy page**, not in the widget itself (see [Monetize your agents](/work/monetize/)). Two things matter for the widget:

- **Website is a sellable channel.** A buyer's package can include or exclude it. A visitor on a plan that excludes it is refused with *"Your current plan doesn't include this channel."* and the buy link, before any usage is spent.
- **Your own widget is a free side door unless you gate it.** If a monetized agent keeps its free operator widget enabled, visitors there chat without paying, and the Monetize tab warns you about this. Either disable the Website channel and sell only through your buy link, or rely on trial and allowance limits.

## Buyer-minted embed keys

Buyers of a monetized agent can resell it on **their own** site. On the buy page, an **Embed on your website** panel lets a buyer with a **funded purchase** (active subscription or a positive pack balance) enter their own origins and mint a personal `surg_wk_…` key. The panel puts it this way: *"Put this agent on your own site so visitors' chats come out of your purchased usage."*

How it behaves:

- Their visitors are anonymous, and every chat draws from the **buyer's** purchased allowance. When it runs out, visitors see a paywall that points back to your buy page.
- Origins are comma-separated exact matches (no wildcards, no paths). The panel produces the standard `SurogatesWidget.mount` snippet with a Copy button, and the button changes to **Update embed code** on refresh.
- The buyer's widget inherits your **Messages per chat** cap.
- Requirements: your Website channel must be enabled (otherwise the buyer sees *website channel not enabled*), and the buyer needs a funded purchase. A free trial doesn't count (otherwise: *purchase required*). Minting the first key also requires your project to be on Pro+, but refreshing an existing embed still works after a downgrade.
- Turning your Website channel off deactivates buyers' embeds too. They aren't deleted, and a later refresh reactivates them.

## What's next

- To let visitors sign in so the agent knows who they are, see [Let visitors sign in to your website chat](/work/channels/signed-in-visitors/).
- If you need end-user accounts, see [Users](/work/channels/users/).
