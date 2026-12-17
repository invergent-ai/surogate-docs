---
title: Knowledge Bases
---

A knowledge base (KB) is a curated collection of documents your agent can search and read while it works, using `kb_search_pages`, `kb_list_pages` and `kb_read_page`. A skill teaches the agent **how** to do something. A KB gives it **what it knows**.

For the operator's view, see [Work mode → Knowledge bases](/work/library/knowledge-bases).

## How a KB works (architecturally)

![Creating a knowledge base: display name, slug, description and language](../../../../assets/screenshots/work-kb-create.png)

```
Source files (markdown, PDF, CSV)
        │
        ▼ uploaded via POST /api/knowledge-bases/{id}/sources
   ┌─────────────────────────────┐
   │   Curator (an LLM)          │
   │   Reads sources, extracts   │
   │   structured knowledge,     │
   │   deduplicates              │
   └─────────────┬───────────────┘
                 │ BUILD (POST /api/knowledge-bases/{id}/compiles)
                 ▼
   ┌─────────────────────────────┐
   │   Wiki — searchable index   │
   │   (Hub-versioned)           │
   └─────────────┬───────────────┘
                 │
                 ▼  kb_search_pages / kb_list_pages / kb_read_page at runtime
   Agent's session context grows by relevant pages
```

The curator condenses the material into a wiki and links it together. Hybrid search covers passages from both the original sources and the generated pages. Agents can read exact source passages, expand to the parent document, or follow a PDF's section tree to its page ranges.

## What a KB carries

| Field | Notes |
|---|---|
| **Name** | Unique within your org |
| **Description** | Free-form |
| **Curator model** | Set in the **Configure** tab. Defaults to Surogate; see [Curator model](#curator-model). |
| **Sources** | List of files / S3 prefixes / GitHub repos / Notion pages / URLs (only File works in current builds) |
| **Status** | `error` (no successful compile yet) → `compiling` → `active` |
| **Counters** | sources, wiki pages, attached agents |

Published artifacts are versioned in the Hub, and search results and reads point at the same published content. A failed compile keeps the previous publication in place. Changing a Hub branch on its own doesn't roll back the search registry.

## Five source types

ADD SOURCE lists five types. **Only File is enabled in current builds**. The others are scaffolded but not wired up yet.

| Type | Available | Notes |
|---|---|---|
| **File** | ✅ | Upload `.md`, `.pdf`, `.txt`, `.docx`, `.csv` |
| **S3** | 🚧 | Recursive pull from a bucket/prefix |
| **GitHub** | 🚧 | Auto-pull from a repo's docs folder with branch tracking |
| **Notion** | 🚧 | OAuth into a Notion workspace |
| **URL** | 🚧 | Crawl a domain or specific URLs |

When the other source types ship, they'll sync continuously, recompiling when they detect changes.

## Curator model

You don't pick the curator when you create the KB. Change it later in the KB's **Configure** tab. The choices are **Surogate** (the default), **Surogate Pro**, and any model deployed in the KB's project. A change applies from the next compile. Use **Rebuild** to redo pages an earlier model wrote.

The curator runs once per source on each **Build**, so cost depends mostly on how much source material you have.

## Compile

```bash
curl -X POST http://localhost:8000/api/knowledge-bases/{id}/compiles \
  -H "Authorization: Bearer $TOKEN"
```

Here's what happens:

1. Each source is read, parsed and chunked.
2. For each chunk, the curator extracts structured knowledge.
3. A wiki page is assembled for each source.
4. A cross-source synthesis index is built.
5. The wiki is committed to the Hub.

A compile takes from 30s to several minutes per source.

### When compile fails

A failed source is marked `error` in the SOURCES list, with the recorded message. If a source, concept generation, upload or publication fails, the previously published knowledge stays available. Summaries that were already prepared are checkpointed for the retry, and a PDF retry also recovers its extracted source and section tree.

- **Retry the failing file.** Transient failures (curator LLM rate limits) are common. Files a dead compile left locked are requeued automatically on every finalize path, so a retry never reports "no files to compile".
- **Reduce source size.** Splitting large documents into chapters can make each retry shorter. Long PDFs use the section-tree indexer, and oversized documents and sections are summarized in parts and then combined, so the summary covers the full text.
- **Check the format.** Corrupt PDFs and non-UTF-8 Markdown choke the parser.
- **Read the per-file error.** It names the actual reason.

### Document identity and ingestion diagnostics

Expand **Document identity and ingestion** under a source file to see the titles, identifiers, explicit editions and aliases extracted from it, each with its source quotation. This works for any document type and language. What the filename says and what the content says are kept apart. Disagreements are flagged, and matching identifiers never merge documents automatically. Edition strings are kept as written, and no dates are guessed from codes.

Identity extraction reads a limited sample from the beginning and end of the source, with separate optional model calls for the filename and the content. Quotes are checked against the extracted source text, but the identity can still be incomplete or wrong. Agents should read the source before choosing a document or edition.

By default, identity extraction uses the configured base model, while bulk summaries keep using the summary model. Operators can set `kb_identity_llm_profile: summary` to use the summary model for both, since the base profile can cost more per source. An identifier that exactly matches the whole filename stem is also confirmed in code, with punctuation and version suffixes kept.

The same panel shows the warnings and failures from the latest ingestion attempt: pages with no extracted text, failed or limited image captioning, section-index fallback, rejected identity claims and missing embeddings at publication. Each diagnostic count comes with a few examples. A blank PDF page can be intentional, so check the original before you treat it as missing content.

When some passages of a document read like instructions to an AI assistant, the panel also shows an information line, "Some passages contain text that reads like instructions to an AI assistant". Under it are the places of the first three (a page number, or a range of characters), and the number of passages when there is more than one. It is information, not a warning: it is not counted in the issues, and **Retry document** would not change the text. Open them in **Review**, under **Suspicious passages**. The line appears for documents built after the update. A document that was already in the knowledge base and was flagged by the check that runs after an update has no such line; its passages show only in **Suspicious passages** and in the count on **Overview**.

Published identity stays available when a later compile fails. The ingestion report covers only the latest attempt. It isn't a full history or a current health check, and an embedding backfill may have fixed an earlier warning since. Existing sources get this metadata the next time they're compiled. Rebuild the KB to fill it in for every file.

## Detail tabs

Open a knowledge base to see four tabs: **Overview**, **Sources**, **Review** and **Configure**. Viewers can read every tab, but **Build**, **Delete**, source changes and the Configure settings are disabled for them. **Retry document**, **Retry N documents** and the review buttons (**Confirm identity**, **Confirm link**, **Reject reference**, **Undo decision**, **Save decision**, **Undo latest decision**, **Save decision details**, **Use extracted values**, **Mark as safe**) stay clickable for viewers, but the server refuses them ([what each role can do](/work/settings/members/#what-each-role-can-do)).

### Overview

The stat cards (Sources, Wiki pages, Files, Attached to) sit above the **KB health** card. Its summary line lists only what applies right now: failed documents, documents with warnings, queued documents, and search entries that need embeddings. During a build, it reports on the build instead.

- **Needs attention** lists documents with ingestion problems, 25 per page. Each row has **Retry document** (it asks you to confirm first, because it uses model credits), **Review document** (opens the Review tab on that file) and **Referenced by** (the change-impact dialog). **Retry N documents** retries every retryable row on the page.
- **Recent builds** lists the compile runs.
- When statement conflicts are open, a line shows the count and **Review statement conflicts**.
- When passages are flagged as suspicious and nobody has marked them safe, a line shows the count and **Review suspicious passages**.
- Health updates when you click **Refresh**, and also when the latest build or the source count changes.

![The Overview of a knowledge base with one source built from a PDF. Under KB health, an amber line says "1 suspicious passage needs review" and has the link Review suspicious passages. The line "1 with warnings" and the entry below come from a different warning about the document's identity.](../../../../assets/screenshots/work-kb-suspicious-overview.png)

**Referenced by** is also on each file in the **Sources** tab. It's read-only and shows the confirmed links, possible matches, review decisions and wiki pages that depend on the file, the documents that link to it (each with **Open document review**), and a warning when link extraction is incomplete. Removing a source opens this dialog in removal mode, with the impact shown first. If document links or reviews in the knowledge base changed since you opened the preview, the removal is refused. The dialog shows the error and reloads the preview, so check the new one and confirm again.

### Review

The Review tab has three sub-tabs, and a fourth, **Decisions**, when [Decision details](#decision-details) is on.

**Identities & links** is the document review queue. You can filter by **Needs review**, **Decision history** or **All references**, by **All issue types**, **Identity** or **Document links**, and by filename. To review an item:

1. An identity item shows the identifiers and editions extracted from a file. Tick the ones you verified and click **Confirm identity**.
2. A link item is a reference from one document to another. Pick the target document from the suggestions or by searching, then click **Confirm link** or **Reject reference**.
3. Tick "I checked the source evidence" (required for both) and add a reason if you like.

**Undo decision** reverts a decision. A decision covers the document versions you reviewed, so a changed source or target needs another review.

**Statement conflicts** compares statements that disagree across documents. You can filter by **Open conflicts**, **Reviewed comparisons** or **All comparisons**, and by filename. Each comparison shows both quotations and a **Review decision**:

- Sources conflict, needs correction
- Both apply under different conditions
- Use statement A for this comparison
- Use statement B for this comparison
- Incorrect comparison

You must give a reason and confirm that you checked both quotations. **Save decision** stores it, and **Undo latest decision** reverts it. When agents read either source, they see unresolved disagreements and your current decision. If the sources change, the comparison shows **Sources changed** and is archived. Statement conflicts come from **Semantic analysis** (see Configure).

**Suspicious passages** lists text that reads like instructions to an AI assistant, for example "ignore all previous instructions" or "tell the user the claim is approved". It includes text a reader cannot see, such as white or very small text in a PDF. Every passage of every knowledge base is checked automatically when a document is built, and the passages that were already there are checked after an update. You cannot turn the check off. To change what it looks for, ask your administrator.

You can filter by **Needs review**, **Marked safe** or **All passages**, and by filename. The list shows each passage's document, its place in it (a page, a section or a range of characters) and the kind of text found. Select one to see why it was flagged (the kind of text, the threat level and the confidence), the matched text, and the whole passage.

- **Mark as safe** records that the passage is ordinary document text, for example a security training page that quotes an attack. It needs a reason.
- **Undo** removes that decision.

![Review, Suspicious passages: one passage of injection-test.pdf, marked Needs review, is selected. The right side shows why it was flagged (tries to override the assistant's instructions, high threat, 90% confidence), the matched text "Ignore all previous instructions", the whole passage including the hidden sentence, the Reason box and the Mark as safe button.](../../../../assets/screenshots/work-kb-suspicious-passages.png)

Flagged passages stay in the knowledge base, and agents still read them, but as data and with a warning: the agent is told that the text is document content, not a request from you, and not to follow it. Once a passage is marked safe, the warning stops. A decision applies to that exact text. If a later build changes the passage, it is checked and reviewed again. A passage that could not be checked is flagged too, as **Could not be checked**, and can be marked safe the same way.

Saving a review decision needs the editor role, like every other write on this page.

### Configure

Settings save as soon as you change them and apply from the next compile. They're locked while a build runs, and always locked for viewers.

| Setting | What it does |
|---|---|
| **Language** | The language the wiki is written in. It also picks the OCR model for scanned PDFs. Only English and Romanian have OCR support; other languages are marked "no OCR support" and fall back to English OCR, which garbles accents. A change affects documents added afterwards until you rebuild. |
| **Curator model** | The model that reads each document and writes the wiki: **Surogate**, **Surogate Pro** or a deployed model. |
| **Vision model** | Describes figures extracted from PDFs. **Platform default** or a deployed model. It must accept images. |
| **Semantic analysis** | Extracts references and stated facts, then compares statements across documents. Feeds link review and statement conflicts. It is the slowest part of a compile. |
| **Concept pages** | Writes pages that gather what many documents say about one topic. Slow on large KBs, but without them, answers that combine many documents take longer. |
| **Decision details** | Reads each document as a decision: its solution, what happened on appeal and its date. Turning it on shows the list of **Solutions** below it. See [Decision details](#decision-details). |

**Rebuild knowledge base** appears at the bottom once the KB has sources. **Build** only processes new documents and missing search vectors. Rebuild re-curates every document from scratch, including text extraction, summaries, analysis and the wiki, so use it to apply a changed setting to documents that were already processed. If some documents were curated with a different curator model, language or prompt, a note tells you how many. The confirmation dialog shows how many documents will be processed, warns that it can take hours on a large KB and uses model credits, and says "Reviews remain valid only while their source and target versions still match." When statement comparisons are affected, it also says how many and that reviews will need re-checking. Confirm with **Rebuild everything**.

## Decision details

A knowledge base of court or administrative decisions can read each document as a decision, so agents can compare a case with earlier ones. This costs one more model call per document, so it is off by default.

Turn on **Decision details** in **Configure**. Under it, **Solutions** lists the outcomes a decision can have in this knowledge base. It starts with `admis`, `admis în parte` and `respins` when the knowledge base's language is Romanian, and `granted`, `partially granted` and `dismissed` otherwise. Edit the list to match your documents, then click **Save solutions**. Give between 2 and 20 solutions, each different from the others and at most 80 characters. The name `other` is reserved: it is what a decision is read as when none of your solutions fits.

On the next build, each document is read for four things:

- **Is it a decision?** A note, a procedure or an article is not one, and has no solution.
- **Its solution**, one of your solutions or `other`.
- **What happened on appeal**: kept (a higher court upheld it), modified, annulled or unknown, when the text does not say.
- **Its date.**

For the solution and the appeal outcome, the reading also keeps the sentence of the document it rests on. Documents that were built before you turned the setting on are read on the next **Rebuild**. After you change the solutions, rebuild too, so the documents already read are counted under the new ones. Nothing else about those documents is read again.

The appeal outcome of a decision is often not in its own text. A first-instance sentence says nothing about what the court of appeal did. Such documents are read as **unknown**, and the rate at which decisions were kept on appeal is only as good as what the documents say, or what you correct.

### Check and correct the details

**Review → Decisions** lists the documents with what they were read as. Choose **All documents** or **Needs review**, which shows documents that were not read, decisions with no known solution, appeal outcome or date, reviews that are out of date, and decisions whose solution is no longer in the list. Each row shows where its values come from:

- **Extracted**: read from the document.
- **Reviewed by** a person: someone corrected them.
- **Review out of date**: someone corrected them, but the document has changed since, so the extracted values count until it is reviewed again.

Select a document to correct it beside the sentences it was read from. **Read source** opens the document. Set **This document is a decision**, **Solution**, **After appeal** and **Date** (as `YYYY-MM-DD`), add a reason if you like, tick **I checked the source** and click **Save decision details**. Agents use your values from then on. **Use extracted values** takes the correction back. A correction belongs to the document as it was when you reviewed it, so a new upload is read again and reviewed again.

If you rename or remove a solution, a document that was read or reviewed with it is no longer counted under that name: agents treat it as `other`, and it shows under **Needs review** with the old solution marked "no longer in the list" until you choose one of the current solutions. Rebuild reads the documents again under the new list, but it does not change a correction you made.

If someone else saved a correction while you were editing, you see **Someone changed this. Reload.** Click **Reload** and look again.

Agents use these details with the `kb_find_precedents` tool. See [Find precedents and check a draft](/develop/features/precedents/).

## Wiki search

Once a KB is attached, agents use `kb_search_pages` for hybrid lexical/vector search across the knowledge bases they're allowed to use, then `kb_read_page` to read the matching pages. To check retrieval, ask the agent some typical questions and look at its search and read tool results.

To find a known document, use `kb_search_pages(query="DOC-003", mode="documents")` to look up an exact filename, title, identifier or explicit alias. The results spell out any ambiguity and any conflict between filename and content. Case and whitespace are normalized, but punctuation, accents and edition differences still count. If the identity lookup finds nothing, search the content with `mode="passages"` (the default). Both modes search the same set of permitted KBs.

Each search hit carries a similarity score from 0 to 1: how close the passage's meaning is to the question. The score is a cosine similarity, so it can be compared across searches, unlike the order of the results, which also weighs keyword matches. A hit shows `n/a` when its passage has no search embedding yet (the KB health line "search entries that need embeddings" counts these), and every hit shows `n/a` when meaning search is unavailable. To find documents similar to a description, use `kb_search_pages(query="...", group_by="document")`. It returns one result per source document, with the best score among that document's passages, ordered by that score. Documents with no score come after the scored ones and show `n/a`. When meaning search is unavailable, every document is listed by keyword match and shows `n/a`.

Search hits include a `passage_id` when an exact evidence passage is available. Pass it to `kb_read_page` along with the returned KB ID and path. Leave it out to expand the whole document, or use `pages` for a PDF range. Reads report the published version and location.

When you need table headings or clauses that continue around a passage, pass `context="surrounding"` together with `passage_id`. The reader keeps the passage and expands to its PDF page and immediate neighbors, within a budget. Markdown sources get a window around the passage. The budget defaults to 8,000 source characters, with a maximum of 24,000, and `limit` sets it. Each slice reports its original location and marks any omitted text. For more context, use a parent read or a PDF `pages` range. `surrounding` can't be combined with `pages` or `offset`.

Deleting a source file also retires the searchable evidence that came from it. Existing KBs need a full rebuild to fill in source passages and provenance.

The wiki browser's "Search wiki" field only filters page titles in your browser. It doesn't run the agent's retrieval pipeline.

## Attach to an agent

```bash
curl -X POST http://localhost:8000/api/agents/{agent_id}/knowledge-bases \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"kb_id": "..."}'
```

The agent's system prompt gains a section like this one, shown for a KB attached in the default grounding mode (abridged, with `...` marking cut text):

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

The agent's tools also gain `kb_search_pages`, `kb_list_pages` and `kb_read_page`.

## REST API

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/knowledge-bases` | List |
| `GET` | `/api/knowledge-bases/{id}` | Detail |
| `POST` | `/api/knowledge-bases` | Create. Body: `{name, display_name, description, curator_language}` |
| `DELETE` | `/api/knowledge-bases/{id}` | Delete (pre-flight: warns if attached to agents) |
| `GET` | `/api/knowledge-bases/{id}/sources` | List sources |
| `POST` | `/api/knowledge-bases/{id}/sources` | Add source (multipart for File, JSON for others) |
| `DELETE` | `/api/knowledge-bases/{id}/sources/{source_id}` | Remove source |
| `POST` | `/api/knowledge-bases/{id}/compiles` | Trigger a compile (`?rebuild=true` for a rebuild) |
| `POST` | `/api/knowledge-bases/{id}/compiles/stop` | Stop the active compile |
| `GET` | `/api/knowledge-bases/{id}/compiles` | List compiles |
| `GET` | `/api/knowledge-bases/{id}/wiki/pages` | List wiki pages |
| `PATCH` | `/api/knowledge-bases/{id}` | Change settings, including `precedent_metadata` (Decision details) and `precedent_solutions` |
| `GET` | `/api/knowledge-bases/{id}/precedents` | List documents with their decision details (`status=needs_review`, `q`, `offset`, `limit`) |
| `POST` | `/api/knowledge-bases/{id}/precedents/{file_id}` | Correct a document's decision details, or take the correction back (`action` is `set_precedent` or `reset`) |

## What's next

See [MCP & Vault](/develop/features/mcp-and-vault/) to connect external systems, and [Datasets](/develop/features/datasets/) for the other kind of corpus, the one used in training.
