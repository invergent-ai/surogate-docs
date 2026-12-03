---
title: Knowledge Bases
sidebar:
  label: Knowledge Bases
---

A **knowledge base** (KB) is your agent's searchable library. A skill teaches the agent *how* to do something; a KB gives it the facts it knows.

## When to use a KB

Good fits:

- Product documentation, user guides, FAQ articles
- Internal wikis (Notion, Confluence, GitHub markdown)
- Past customer-support tickets and their resolutions
- Policy documents, SOPs, contracts
- Domain reference material (legal, medical, regulatory)

Bad fits:

- **Real-time data**, such as current weather or a current stock price. Use a tool or MCP server instead.
- **Per-user history**. Session memory handles that.
- **Behaviour rules**. Those belong in a skill.
- **The agent's identity**. That belongs in SOUL.md.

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

**Library → Knowledge Bases → NEW KNOWLEDGE BASE**

Fields:

- **Display Name**: `Acme product docs`
- **Slug**: `acme-product-docs`, filled in from the display name until you edit it. It can't be changed later.
- **Description**: what's in the KB and who should use it
- **Language**: the language the wiki is written in. It also decides the OCR model for scanned PDFs, so choose it now.

Click **CREATE**. The KB starts in `error` status. That's normal, and it stays that way until you add sources and compile.

:::tip[Curator model]
You don't pick a curator model when you create the KB, and the default is fine for most uses. For highly technical content you may want a smarter model: change it later in the KB's **Configure** tab, then use **Rebuild knowledge base** to redo the pages already written. See [Develop mode](/develop/features/knowledge-bases/#configure) for the Configure tab.
:::

## Adding sources

Open the KB, go to the **SOURCES** tab and click **ADD SOURCE**.

The picker lists five source types, but **only File works in the current build**. The others (S3, GitHub, Notion, URL crawling) are coming soon.

So add your most important `.md`, `.pdf`, `.txt`, `.docx` or `.csv` files one at a time. Each one becomes a row in the SOURCES table with its own status.

:::tip[Smaller is more reliable]
Very large documents compile better in chapter-sized pieces. Big PDFs go through a long-document indexer. A very large *non-PDF* file (one huge Markdown file, say) is summarised from its beginning and end only, and the middle is skipped. Split it up to avoid that.
:::

## Compiling

Click **Build** at the top of the knowledge base's page. The same button is also on the Sources tab.

Here's what happens:

1. The curator job starts.
2. Each source is read, parsed, and analysed.
3. The curator extracts structured knowledge: facts, definitions, procedures.
4. Duplicates are merged.
5. A per-source wiki page is generated, plus a cross-source synthesis index.
6. KB status: `error` → `compiling` → `active`.

A compile takes 30 seconds to a few minutes per source.

### When compile fails

One bad file **doesn't take the whole compile down**. The healthy sources carry on and still produce a wiki, while each failing file shows **its own error message inline in the SOURCES list**, with a retry for that file.

Read the status carefully, though. The KB reports `error` when *any* file failed, so `error` means "at least one source failed". It doesn't mean nothing was built. Open the wiki from the **Wiki pages** card ([below](#browsing-the-wiki)); it's often already usable.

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

The page list highlights the selected page in amber, and the reader shows each page as a full-width document you can select text from. Use it to preview what the agent will see before you attach the KB: search for what a real user might ask. If the right page comes up for you, the agent will find it too.

On monetized agents, you can also include or exclude KBs in a package. A buyer whose package excludes a KB can't see or search it. See [Monetize](/work/monetize/#whats-included-packages).

## Attach a KB to an agent

Open the agent, click **Configure** in the left nav, open the **Knowledge Bases** tab, click **+ ATTACH KNOWLEDGE BASE** and pick the KB.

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

The agent also gets the `kb_search_pages`, `kb_list_pages` and `kb_read_page` tools. The LLM uses them on its own, so you don't need a skill to call them.

## Updating a KB

There are two ways to update a KB.

**Append a new source**: SOURCES → ADD SOURCE → upload → **Build**.

**Replace existing content**: delete the old source (row action → Delete), add the new file, then **Build**.

Sources don't sync from where they came from. For content that changes often, wait for the S3 / GitHub / Notion / URL source types to ship; they'll sync continuously.

## Detach and delete

- **Detach from an agent**: in the agent's Configure → Knowledge Bases tab, click DETACH. From the next session, the agent can no longer search this KB.
- **Delete the KB entirely**: on the KB's page, click DELETE. A check runs first and warns you if any agent has it attached.

## A worked example

Say you sell a product, `acme-shop`, and you want a customer-support agent that knows it inside out.

1. Create a KB `acme-product`.
2. Add sources: `getting-started.md`, `pricing.md`, `faq.md`, `known-issues.csv`.
3. **Build**. Wait. Status: `active`.
4. Open the wiki from the **Wiki pages** stat card and check that typical questions bring up the right content.
5. Deploy a new agent (Templates page → **Start from scratch** → fill in the dialog), or pick an existing one.
6. Open the agent → Configure → Knowledge Bases tab → attach `acme-product`.
7. Open a chat and ask: *"What's included in the Pro plan?"*
8. Watch the EVENTS tab. You'll see a `tool.call` for `kb_search_pages` (its tool description tells the agent to search first), then `kb_read_page` for each page it chose to read, then an answer grounded in those pages.

For the full recipe with screenshots, see [Use cases → Product-support agent with a KB](/work/use-cases/).

## What's next

If you have an external system that speaks MCP, read [MCP servers](/work/library/mcp-servers/) next. Otherwise jump to [Use cases](/work/use-cases/) for complete recipes.
