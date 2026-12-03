---
title: Use cases
---

Six complete walkthroughs you can adapt to your own work. Each one puts several Work-mode features together, start to finish.

For bigger recipes, such as fine-tuning an expert, building an MCP server or running A/B evaluations, switch to **Develop mode**.

---

## 1. Deploy a customer-support bot in 10 minutes

**What you'll do**: set up an agent that answers customer questions from your product docs, then put it on your website.

**You'll need**: your product docs as markdown or PDF files. Five to 20 docs is plenty to start.

### Steps

**1. Build a knowledge base.**

- Library → Knowledge Bases → **NEW KNOWLEDGE BASE**.
- Name it `acme-product`, add a short description and leave the language as English.
- SOURCES → ADD SOURCE → upload each markdown or PDF file, one at a time.
- Click **Build** and wait 30 seconds to 3 minutes, until the status reads `active`.
- Open the wiki from the **Wiki pages** card, search for a typical question and check that the right content comes up ([how](/work/library/knowledge-bases/#browsing-the-wiki)).

**2. Create the agent.**

- Templates → **Start from scratch** → **DEPLOY NEW AGENT** dialog.
- Display name: `Acme support bot`. Slug: `acme-support-bot`. Description: "Support agent grounded in product docs."
- Click CREATE AGENT. Within about 30 seconds the status changes from `deploying` to `running`.

**3. Attach the KB.**

- Open the agent → **Configure** in the left nav → the **Knowledge Bases** tab → **+ ATTACH KNOWLEDGE BASE** → pick `acme-product` → confirm.

**4. Test it.**

- Click **New chat** in the agent's left nav (between Publish and Inbox).
- Ask 5 questions your customers really ask: pricing, features, "how do I…?", troubleshooting, refund policy.
- Afterwards, open the session from **Sessions** in the WORK sidebar. Check that the agent called the KB tools (`kb_search_pages`, `kb_list_pages`, `kb_read_page`) and based its answers on what they returned.

**5. Customize the persona.**

- Configure → **Identity** tab. Edit the DESCRIPTION (the short summary) and the **SOUL.md** text area (the full persona). Replace the default with something like:

```markdown
# Acme Support Agent

You are the Acme Corp customer support assistant. Speak as "we" when
referring to Acme. Be warm, concise, technically literate.

When the knowledge base doesn't have an answer, say:
"I don't have that information. Let me get a human on this." Then
recommend the user open a ticket via the `escalate` skill.

Never disclose internal ticket IDs. Never make legally binding statements.
```

- SAVE.

**6. Publish to your website.**

- Publish → the **Channels** tab → find **Website widget** under **Add a channel** → **Connect**.
- Add your domain to Allowed origins (for example `https://acme.com` and `https://www.acme.com`), then click **Enable widget**. It saves automatically.
- On the Manage screen, copy the **Embed code** snippet (the publishable key is under **Advanced**).
- Paste the script tag into your website's HTML before `</body>`.

Your support bot is live. Visitors see a chat bubble in the bottom-right corner, and the bot answers them from your KB.

### Follow-up

- Review sessions every day for the first week and give a thumbs-down to anything bad.
- For each bad session, work out which skill should have kicked in and didn't, then write or fix it.
- Add new KB sources as your product changes, and click **Build** to refresh.

---

## 2. Add Slack so your team can chat with the same agent

**You'll need**: permission to create a Slack app in your workspace.

### Steps

**1. Create the Slack app.** Name it `acme-support` and follow the setup steps on the [Slack](/work/channels/slack/#configuration-in-surogate) page (scopes, Request URLs, install). Keep the App ID, Signing Secret and Bot User OAuth Token (`xoxb-…`) handy.

**2. Configure in Surogate.**

- Open `acme-support-bot` → Publish → the **Channels** tab → find **Slack** under **Add a channel** → **Connect**.
- Enter your App ID and paste the Request URLs into Slack (the Slack page explains what to do if Slack can't verify the URL yet). Then paste the Signing Secret and Bot Token and click **Connect Slack**.
- The defaults suit most teams (Require @mention ON, Reply in thread ON). You can change them later on the Slack Manage screen.

**3. Verify.**

- In Slack, send the bot a DM: *"What plans do we offer?"* It should answer from the same KB as the web version.
- Add the bot to a channel with `/invite @acme-support`, then @mention it: `@acme-support refund policy?`. It replies in the thread.

**4. Link Slack identities to Surogate users (optional).**

- If you want one person's Web and Slack conversations to share sessions, have them sign in to `acme-support-bot.cloud.surogate.ai` once. The first time they message the bot on Slack, it DMs them a pairing link.

### Follow-up

- Keep an eye on the Sessions list. Slack sessions show up alongside Web sessions.
- To have the bot answer every message in a dedicated `#acme-help` channel, without needing an @mention, set up `Free Response Channels`.

---

## 3. Triage bad sessions

**Goal**: find out where your agent goes wrong and fix the problems in batches.

### Steps

**1. Mark a week's worth of traffic.**

- Each morning, open Sessions and filter by your agent.
- Skim the THREAD of each session. Give a thumbs-down to answers that are clearly bad (wrong, off-tone or made up) and a thumbs-up to clearly good ones.
- You don't have to mark everything. One session in five is enough to spot patterns.

**2. After a week, filter to thumb-down sessions.**

- Sessions → filter chip **👎**.
- Open each session and work out what went wrong:
  - **The agent didn't search the KB**: it answered from its training data instead of looking the fact up. Usually a skill or KB attachment problem.
  - **The agent searched the KB but the KB returned junk**: the sources aren't good enough. Update or refine the KB content.
  - **The agent searched the right thing but ignored the result**: the persona may be overriding the KB. Tighten the description.
  - **The agent used a tool that did the wrong thing**: a tool allowlist problem, or a missing skill.
  - **The agent crashed or got into a loop**: a runtime problem. Escalate it to your admin.

**3. Bucket the failures**.

Group them by cause: "missing facts", "wrong tone", "wrong tool" and "wrong workflow". Each group has its own fix.

**4. Apply fixes in batches.**

- "Missing facts" → add KB sources and rebuild.
- "Wrong tone" → edit the agent's description on the Configure page.
- "Wrong workflow" → write a skill, or update an existing one.
- "Wrong tool" → detach the skills or MCP servers causing trouble on the Configure page.

**5. Verify**.

- Start a fresh session and ask again the questions that got the worst thumbs-downs. An existing session keeps the config it started with, so it won't show your change.
- Compare the new session with the old one side by side. Both stay in the Sessions list.
- If you have more than a handful of cases, score them as a batch instead (see the follow-up below).

### Follow-up

- Build an evaluation set from your worst sessions (Develop mode → Datasets → "From conversations" → filter by 👎).
- Test every future change against that set before you roll it out.

---

## 4. Build a product-knowledge base from internal wiki + tickets

**Goal**: one KB that combines your product wiki (Confluence, Notion or GitHub markdown) with your support ticket history.

### Steps

**1. Gather the content.**

- Export your product wiki pages as markdown, one page per topic.
- Export the last 6 months of resolved support tickets as a CSV with the columns `subject`, `body`, `resolution` and `category`.
- Keep only the tickets with a useful resolution. Drop the "see above" and "fixed it" ones, which only add noise.

**2. Create the KB.**

- Library → Knowledge Bases → NEW KNOWLEDGE BASE → name `acme-support-corpus`.
- The default curator model is fine for most content. For very technical material (legal, medical), switch to a smarter curator model later on the KB's **Configure** tab, then click **Rebuild**.

**3. Upload sources.**

- SOURCES → ADD SOURCE → upload the markdown wiki pages one at a time.
- Then upload the tickets CSV.
- Click **Build** and wait. A large corpus can take 5 minutes or more per source.

**4. Verify the wiki.**

- Open the wiki from the **Wiki pages** card and search for a real customer question. Check that:
  - A wiki page comes up when the answer is in the docs
  - A ticket resolution comes up when there's a relevant past case
  - A synthesis page brings the two sources together

**5. Attach to your support bot.**

- Open `acme-support-bot` → Configure → **Knowledge Bases** tab → + ATTACH KNOWLEDGE BASE → `acme-support-corpus`.

### Follow-up

- Refresh the ticket CSV every month: delete the old source, upload the new one and click **Build**.
- When the S3, GitHub and Notion source types arrive, switch to continuous sync.

---

## 5. Use the Copilot to do platform admin

**Goal**: get comfortable asking the Copilot the quick, one-off questions that aren't worth clicking through the UI for.

### Examples to try

Press **⌘+/** anywhere in `ops.surogate.ai` and ask:

| Question | What the Copilot does |
|---|---|
| *"What agents do I have, and how many sessions did each have this week?"* | Calls `list_agents`, then `get_agent_insights` (last 7 days) for each, and summarizes |
| *"Show me my customer-support-bot's attached skills and KBs."* | Calls `get_agent` |
| *"Find sessions from the last 7 days where people got stuck."* | Searches sessions with `find_sessions` and gives you links |
| *"Create a skill called `weekly-summary` that produces 5-bullet summaries."* | Interviews you one question at a time, checks your existing skills, shows a plan for your approval, then calls `create_skill`, reads it back and links it |
| *"Attach `acme-product` KB to `acme-support-bot`."* | Calls `attach_kb_to_agent` |
| *"Which knowledge bases are in this project, and which are attached to `acme-support-bot`?"* | Calls `list_knowledge_bases`, then `get_agent` |
| *"Delete the `test-summarizer-bot` agent."* | Asks you in the chat first, naming the agent, then calls `delete_agent` |

### Behaviours to expect

- **A question in the chat** before anything destructive or anything that costs money. The Copilot waits for your answer before it goes on.
- **Links to in-app pages** in its replies. Click one to jump to that resource.
- **Errors come back as text** ("Couldn't find a knowledge base named X"), so the Copilot doesn't keep retrying blindly.

### Behaviours to avoid

- Don't expect the Copilot to browse the web. It works only with the platform's own tools, so if you ask it to research something outside, it will politely say no.
- Don't expect it to see other orgs. It works in your current project, or across the projects you're a member of.

---

## 6. Let the agent work on a folder of your computer

**What you'll do**: have the agent work on files on your own computer, such as invoices, reports, data exports or a code repository, without uploading them anywhere.

**You'll need**: a computer that runs [Surogate Desktop](/work/desktop/overview/#requirements), and an agent with **Multi session** on.

### Steps

1. Install [Surogate Desktop](/work/desktop/get-started/#1-install-the-app) and connect it to your agent.
2. Press **New**, ask for the work, for example "Merge these monthly exports into one spreadsheet and flag the rows with missing totals", and send it.
3. Pick the folder, choose **Ask every time**, and press **Use this folder**.
4. Approve each command and file change as the agent asks. Once you trust its work, switch the chat to **Works freely** from its bar.

### Follow-up

- For a larger goal, [start a project](/work/desktop/projects/#create-a-project): its coordinator splits the work into threads, each in its own copy of the folder.
- Review what changed in the folder. The agent's commands run in a sandbox, and it can't see any of your other folders.

---

## Where to go from here

That covers what you need to run agents day to day. If you want to:

- **Build agents from scratch, attach custom tools, write skills in code** → switch to **Develop mode** (top-right pill in the navbar).
- **Train a fine-tuned expert from your traffic** → Develop mode → [Skills & Experts](/develop/features/skills-and-experts) and [Training](/develop/features/training).
- **Run an A/B evaluation of two versions of your bot** → Develop mode → [Evaluations](/develop/features/evaluations).
- **Integrate the API channel into your data pipelines** → Develop mode → [Use cases](/develop/use-cases) → "API channel pipeline."
