---
title: Knowledge Bases
sidebar:
  label: Knowledge Bases
---

A **knowledge base** (KB) is your agent's searchable library. A skill teaches the agent *how* to do something; a KB gives it the facts it knows.

<!-- summary -->
- You add files, a curator LLM reads them and writes a structured wiki, and the agent searches that wiki at runtime.
- File upload takes `.pdf`, `.md`, `.markdown`, `.txt`, `.docx` and `.csv`.
- A compile takes 30 seconds to a few minutes per source.
- Attach the KB on the agent's **Configure → Knowledge Bases** tab. The agent gets three search tools.

## When to use a KB

| Good fits | Bad fits |
|---|---|
| Product documentation, user guides, FAQ articles | **Real-time data**, such as current weather or a current stock price. Use a tool or MCP server instead. |
| Internal wikis exported as files (Markdown, PDF, DOCX) | **Per-user history**. Session memory handles that. |
| Past customer-support tickets and their resolutions | **Behaviour rules**. Those belong in a skill. |
| Policy documents, SOPs, contracts | **The agent's identity**. That belongs in SOUL.md. |
| Domain reference material (legal, medical, regulatory) | |

## How a KB works

```
You add SOURCES (files, URLs, etc.)
              ↓
   ┌─────────────────────────────┐
   │   Curator (an LLM)          │
   │   reads every doc,          │
   │   extracts structured       │
   │   knowledge, deduplicates   │
   └─────────────┬───────────────┘
                 │ BUILD
                 ↓
   ┌─────────────────────────────┐
   │   WIKI — searchable index   │
   │   per-source pages + a      │
   │   cross-source synthesis    │
   └─────────────┬───────────────┘
                 │
                 ↓
   Agent calls kb_search_pages / kb_list_pages / kb_read_page at runtime
```

The **curator** is an LLM that reads your raw documents and writes a structured wiki from them. At runtime the agent searches that wiki instead of your raw documents, which gives cleaner answers than naive chunk-retrieval RAG.

## Creating a KB

![The create-knowledge-base form: display name, slug, description and language](../../../../assets/screenshots/work-kb-create.png)

Go to **Library → Knowledge Bases → NEW KNOWLEDGE BASE** and fill in:

| Field | Example or notes |
|---|---|
| **Display Name** | `Acme product docs` |
| **Slug** | `acme-product-docs`, filled in from the display name until you edit it. It can't be changed later. |
| **Description** | What's in the KB and who should use it |
| **Language** | The language the wiki is written in. It also decides the OCR model for scanned PDFs, so choose it now. |

Click **CREATE**. The KB starts in `idle` status, and it stays there until you add sources and compile.

:::tip[Curator model]
You don't pick a curator model when you create the KB, and the default is fine for most uses. For highly technical content you may want a smarter model: change it later in the KB's **Configure** tab, then use **Rebuild knowledge base** to redo the pages already written. See [Develop mode](/develop/features/knowledge-bases/#configure) for the Configure tab.
:::

## Adding sources

Open the KB, go to the **SOURCES** tab and click **ADD SOURCE**.

The picker shows three cards: **File upload**, **S3 / Object storage** and **URL list**. Only **File upload** is enabled. The other two are marked *Coming soon*.

**File upload** takes many files at once. It accepts `.pdf`, `.md`, `.markdown`, `.txt`, `.docx`, `.csv`, `.zip` archives (each file inside becomes a document) and images (`.png`, `.jpg`, `.jpeg`, `.tif`, `.tiff`, `.bmp`, `.webp`).

Scanned PDFs and images are read with OCR (text recognition), so their text is searchable like any other document. Text that appears inside pictures on an ordinary page is read too. The OCR language follows the knowledge base's language (English or Romanian).

| **Each file is a source** | Result |
|---|---|
| Ticked | One source per file, each named after its file. Failures and deletions stay per document. |
| Off | You give the source a **Title**, and all the files share one source with one status. |

Large documents compile better in chapter-sized pieces. Big PDFs go through a long-document indexer.

:::caution[Split huge files]
A huge *non-PDF* file (one big Markdown file, say) is summarised from its beginning and end only, and the middle is skipped. Split it up to avoid that.
:::

## Compiling

### Automatic build

New knowledge bases build by themselves when you add files: a few seconds after the last file of an upload arrives, the build starts on its own. Files added together (a ZIP, or several files picked at once) go into one build. While it waits, the page shows **Build queued…** and a **Build now** button. Turn it off or on under **Configure → Automatic build** (knowledge bases created earlier start with it off). If an automatic build can't start, the page says why.

![A knowledge base that has just received three files: Build queued… next to the Build now button, and the three files counted as queued.](../../../../assets/screenshots/work-kb-build-queued.png)

![The Configure tab with the Automatic build switch turned on and its description.](../../../../assets/screenshots/work-kb-automatic-build.png)

An automatic build only takes the new files. A file that failed stays failed until you retry it, so a broken file never starts builds over and over.

### Building by hand

Click **Build** at the top of the knowledge base's page. The same button is also on the Sources tab. Here's what happens:

1. The curator job starts.
2. Each source is read, parsed, and analysed.
3. The curator extracts structured knowledge: facts, definitions, procedures.
4. Duplicates are merged.
5. A per-source wiki page is generated, plus a cross-source synthesis index.
6. KB status: `idle` → `queued` → `compiling` → `active` (or `error` if the compile fails).

A compile takes 30 seconds to a few minutes per source.

### Watching a build

While a build runs, each file in **SOURCES** shows its stage (**Fetching**, **Waiting**, **Reading text**, **Summarising**, **Analysing**, **Publishing**) and how long it has been at it. A document is searchable as soon as its own **Publishing** finishes; you don't have to wait for the whole build. When a file is done it shows its total time, pages and characters, and **OCR: N pages** when text recognition had to read pages. Open its details for the time each stage took.

![A build in progress: the Sources tab with the files of one source, two already done with their time, pages and characters and one still Summarising with the seconds it has taken, and the Building button at the top.](../../../../assets/screenshots/work-kb-build-progress.png)

![A finished file's details: Done in 9s with its pages and characters, OCR: 1 page on the scanned image, and the time each stage took (Fetching, Reading text, Summarising, Analysing, Publishing).](../../../../assets/screenshots/work-kb-file-details.png)

The build banner counts the whole build, including the time it waited to start. When it finishes it reads, for example, "Last build finished in 2m 36s (2m 31s processing) · 10 files · OCR read 18 pages", and the build history shows the same time for each build. One bad file doesn't stop the rest.

![The knowledge base's Overview after three builds: the build history with the total time and the processing time of each, and under it the banner for the last build.](../../../../assets/screenshots/work-kb-build-history.png)

### When compile fails

One bad file **doesn't take the whole compile down**. The healthy sources carry on and still produce a wiki, while each failing file shows **its own error message inline in the SOURCES list**, with a retry for that file.

The KB reports `error` when *any* file failed, so `error` means "at least one source failed". It doesn't mean nothing was built. Open the wiki from the **Wiki pages** card ([below](#browsing-the-wiki)); it's often already usable.

If a file shows an error:

1. **Retry it**. Many failures are temporary. Files left locked by a dead compile are requeued automatically, so a retry never gets stuck.
2. **Reduce source size**. Split big documents.
3. **Check format**. Corrupt PDFs and non-UTF-8 markdown sometimes trip up the parser.
4. **Read the inline error**. It gives the actual reason for each file.

If failures keep happening, switch to **Develop mode** for deeper troubleshooting.

## Browsing the wiki

After a successful compile, the **Wiki pages** stat card on the KB's page becomes clickable (the whole card turns amber on hover) and opens the wiki. There you'll find:

- **Synthesis pages** that pull from every source ("Pricing across all products", "All known issues by severity")
- **Per-source pages**, organised by content rather than by the original files
- A **search box**, the same one the agent uses

The page list highlights the selected page in amber, and the reader shows each page as a full-width document you can select text from.

Use it to preview what the agent will see before you attach the KB: search for what a real user might ask. If the right page comes up for you, the agent will find it too.

On monetized agents, you can also include or exclude KBs in a package. A buyer whose package excludes a KB can't see or search it. See [Monetize](/work/monetize/#whats-included-packages).

## Attach a KB to an agent

Open the agent, click **Configure** in the left nav and open the **Knowledge Bases** tab. The **Attach a knowledge base** panel offers two routes:

- **Browse Library**: select the KB and click **Attach selected**.
- **Create a knowledge base**: make a new one from there.

The agent's system prompt gains a section like this one. It's abridged (`...` marks cut text) and shows a KB attached in the default grounding mode:

```
# Available Knowledge Bases

Retrieval is a loop, not a single step.
Search, then judge what came back ... Never guess a path; use one returned by search.
...
Pass the `id` value below as the `kb_id` argument.

## Authoritative (consult first)

These knowledge bases are your authoritative source for the topics they cover. ...

- **acme-product-docs** (id: `<kb id>`)
  Product documentation, runbooks, known-issues database.
  Contents:
  ...
```

The agent also gets the `kb_search_pages`, `kb_list_pages`, `kb_read_page` and `verify_citations` tools. The LLM uses them on its own, so you don't need a skill to call them.

## Search results and their similarity

Each result of the agent's search carries a **similarity** from 0 to 1: how close the passage's meaning is to the question. To see it, open a conversation in **Sessions** and its **TOOLS** tab, and open the agent's `kb_search_pages` call (see [the session detail page](/work/workflow/review-sessions/#the-session-detail-page)). Each result ends with its score, such as `similarity 0.67`.

![The TOOLS tab of a session with the agent's kb_search_pages call opened: the question it searched for and its results, each with its similarity, such as 0.67 and 0.68.](../../../../assets/screenshots/work-session-kb-search-similarity.png)

The score says how close the meaning is, whatever else the search weighed, so it can be compared across searches. The order of the results can't be: they are ranked by meaning and by the words that match, so a result with a lower score can come first. A result that shows `similarity n/a` has no score: its passage was found by words alone, because it has no search entry yet or because meaning search was unavailable. A line under the results says so.

**One result per document.** To find the documents closest to a description, ask the agent for them, one result per document. Each document then appears once, with the best score among its passages, and the documents with a score come first. In the call, the arguments show `"group_by": "document"`.

![The same call for a question asked as one result per document: group_by document in the arguments, and the Bike sizing guide first with a similarity of 0.54, then a repair booking page with 0.27.](../../../../assets/screenshots/work-session-kb-search-one-per-document.png)

For the details of the search, see [Wiki search](/develop/features/knowledge-bases/#wiki-search).

## Checking a draft's citations

In the default **Grounding** mode the agent backs each statement with the page it came from and the exact words it quotes, like `[summaries/01-intro.md] "quoted words from the page"`. Before it hands over a written draft (a report, a proposal, a decision), the agent runs `verify_citations` on it. The check is mechanical, not the model's own opinion:

- It splits the draft into statements and finds the citations in it. Headings, header lines such as a file number or a date, and lines the agent marks as not being statements (an article that only decides something, a signature) are left out.
- It reads each cited page again from the knowledge bases the agent may use, and checks that the quoted words really are on that page. Differences in formatting, line breaks, diacritics written with a cedilla or a comma, and `...` cuts don't count; a quote has to be at least three words.
- A model then reads each statement with its quote and says whether the quote supports it, only partly supports it, does not support it, or contradicts it. A statement whose quote does not support it, or contradicts it, is not counted as checked.

The agent gets back the share of statements that are checked, the statements without a citation, the citations that failed and why, and for each checked statement the page and, where one matches, the exact passage and page number. It fixes what failed and runs the check again. A Word draft in the workspace is checked by its path.

Each check is recorded on the session as a `citations.verified` event, so you can see in the session's events how well a draft was supported when it was delivered.

![A draft proposal opened from the chat: every statement is followed by the knowledge base page it rests on and the exact words it quotes.](../../../../assets/screenshots/work-chat-cited-draft.png)

![The citations.verified event in a session's events in Dev mode: nine claims, none uncited, coverage 1, and for each citation the page, the quoted words and the result of the check.](../../../../assets/screenshots/dev-session-citations-verified.png)


## Highlighted sources

When a proposal cites the original documents of a case (the knowledge base's source pages, not its summaries), the agent highlights the cited passages in the copies of those documents in the conversation's workspace: yellow highlights in PDF and Word files, exactly the passages that support the proposal. When the proposal changes and is checked again, passages that are no longer cited lose their highlight. The author's own highlighting is never removed.

Each citation in the agent's answer becomes a link such as **contract.pdf, p. 4**. Click it to open the document in the editor, scrolled to the highlighted passage. If the passage can't be found any more (for example the document was edited since), the document still opens and a short note says so.

![An answer in the chat in which each citation is a link to the document it comes from.](../../../../assets/screenshots/work-chat-citation-links.png)

![A cited PDF opened from its link in the editor beside the chat, scrolled to the passage the answer cites, highlighted in yellow.](../../../../assets/screenshots/work-chat-highlighted-source.png)

For this to work:

- the documents of the case must be in a knowledge base (add them with an [automatic build](#automatic-build)) and in the conversation's workspace;
- the agent must be allowed to edit documents (office editing on for the deployment);
- the agent should cite the source pages (`sources/…`), which it is asked to do for proposals.

A scanned PDF without a text layer in the workspace can't be highlighted; the agent says which citations it couldn't highlight and why.

## Explanation of a proposal

After checking a proposal's citations, the agent records why it proposes what it does with `record_rationale`. The record holds:

- the **decision factors**, each for or against the proposal, with its weight and the sources it rests on;
- a **confidence score** with its components (see below);
- the **missing information** and the **uncertainties**;
- the **documents considered but not used** and the **alternatives rejected**, each with a reason.

The explanation appears as an **Explanation** card in the chat, in the session's **Explanation** tab in Studio, and as an annex at the end of the draft ("Explanation of the proposal" / "Explicația propunerii"). Ask the agent "why didn't you use document Y?" or "why didn't you propose Z?" and it answers from the reasons it recorded.

![The Explanation card in the chat: the confidence score of 86% and the components it is built from, the decision factors with their direction and weight, the missing information and the uncertainties, and two folded lists for the documents not used and the alternatives rejected.](../../../../assets/screenshots/work-chat-explanation-card.png)

![The Explanation tab of the same session: the confidence score and its components, the decision factors with their sources, the missing information, the uncertainties, the documents considered but not used and the alternatives rejected, each with its reason.](../../../../assets/screenshots/work-session-explanation-tab.png)

### How the confidence score is built

The score is not just the model's opinion. It combines measured signals, each from 0 to 1:

| Component | Weight | What it measures |
|---|---|---|
| Citations | 0.35 | How well each claim of the checked draft is supported by its quote (supported 1, partly 0.5, not supported or contradicted 0). |
| Precedents | 0.20 | How similar the cited documents were to the agent's searches (the three best). |
| Conflicts | 0.15 | Whether the knowledge base lists unresolved disagreements between statements in the cited documents (three or more bring it to 0). |
| Completeness | 0.15 | Fewer missing items is better (five or more bring it to 0). |
| Self-assessment | 0.15 | The confidence the agent gives itself. |

The score is the weighted average of the components that could be measured. It is capped at 50% when fewer than half the claims are supported, at 60% when the citations were not checked, and at 80% when the support of some quotes was not checked. When neither citations, precedents nor conflicts could be measured, no score is shown. The weights are a first version and will be calibrated on real cases.

## Updating a KB

<!-- cards -->
- **Append a new source.** SOURCES → ADD SOURCE → upload → **Build**.
- **Replace existing content.** Delete the old source (row action → Delete), add the new file, then **Build**.

Sources don't sync from where they came from. When the content changes, upload the new files and build again.

## Detach and delete

| Action | How | Effect |
|---|---|---|
| **Detach from an agent** | In the agent's Configure → Knowledge Bases tab, click DETACH | From the next session, the agent can no longer search this KB |
| **Delete the KB entirely** | On the KB's page, click DELETE | Removes it from your Library and detaches it from every agent using it. It can't be undone, and it's refused while a compile is running |

## A worked example

Say you sell a product, `acme-shop`, and you want a customer-support agent that knows it inside out.

<!-- steps -->

### Create the KB

Create a KB `acme-product`.

### Add sources

Add `getting-started.md`, `pricing.md`, `faq.md`, `known-issues.csv`.

### Build

Click **Build** and wait until the status is `active`.

### Check the wiki

Open the wiki from the **Wiki pages** stat card and check that typical questions bring up the right content.

### Create or pick an agent

On the Templates page, the **Empty Agent** card opens the **Create agent** page. Fill in **Agent name**, **What does this agent do?**, **URL slug** and **Model**, then click **Create agent**. An existing agent works too.

### Attach the KB

Open the agent → Configure → Knowledge Bases tab → **Browse Library** → select `acme-product` → **Attach selected**.

### Ask a question

Open a chat and ask: *"What's included in the Pro plan?"*

### Watch the tool calls

Open the session and look at the THREAD or the TOOLS tab. You see a call to `kb_search_pages` (its tool description tells the agent to search first), then `kb_read_page` for each page it chose to read, then an answer grounded in those pages. The model's own steps between the calls are in the EVENTS tab in Develop mode: see [Reading the events log](/develop/features/sessions/#reading-the-events-log).

<!-- /steps -->

For the full recipe with screenshots, see [Use cases → Product-support agent with a KB](/work/use-cases/).

## What's next

If you have an external system that speaks MCP, read [MCP servers](/work/library/mcp-servers/) next. Otherwise jump to [Use cases](/work/use-cases/) for complete recipes.
