---
title: Troubleshooting & known issues
---

When something isn't working, look for it here. This page lists known platform bugs and failures whose cause isn't obvious. Questions about where things are or what a button does are answered in the relevant chapters.

<!-- faq -->

## Agents

**Stuck on `deploying` past 90s.** Look for the latest error message on the agent's Overview page. To force a restart, click STOP, then START.

**Develop mode shows "No agents" but they exist.** A known cache bug. Reload the page. Work mode isn't affected.

## Sessions

**Agent doesn't respond.** Check these in order: the agent is `running`; you haven't hit a rate limit (Settings → Usage); the session has no **Denied** or **Crashed** chip on **Sessions**; the prompt-injection guard isn't blocking the message (a **Blocked** chip, and a line in the THREAD). The events behind the chips, `policy.denied` and `harness.crash`, are in the session's EVENTS tab in Develop mode: see [Reading the events log](/develop/features/sessions/#reading-the-events-log).

**Response was wrong.** Give the turn a thumbs-down. Then open the session's TOOLS tab to see which tool calls ran (and which should have but didn't), and SKILLS to see which skills loaded. The model's own steps in between are in the EVENTS tab in Develop mode. Most wrong answers come from missing KB content or a skill that didn't trigger.

**Message rejected with `delimiter_attack`.** The prompt-injection guard found a chat-template control token in the message, such as `<|im_start|>`, `[INST]` or `END SYSTEM`. Pasted code in fenced blocks is no longer flagged. Remove the token, or put a character other than a space inside it (for example `END_SYSTEM`). A space is not enough for `END SYSTEM` and `BEGIN USER`, which match with any spacing.

## Skills

**Published a skill, agent isn't using it.** Skill changes apply to **new sessions only**, so start a new chat. If the skill still doesn't fire, its `trigger` keywords probably don't match the way people actually phrase the request. Make them more specific.

**REPOSITORY tab shows 0 files after publish.** A known cache issue. The files are there: navigate away and come back.

## Knowledge bases

**A build reports an error.** One bad file no longer fails the whole build. Healthy sources still produce a wiki, and each failing file shows its own error in the SOURCES list, with a retry button for that file. `error` on the KB means "at least one source failed", so open the wiki from the **Wiki pages** stat card before you assume nothing was built. If a file keeps failing, make it smaller (split large documents) and check that it isn't malformed.

**CSV upload shows 0 samples.** A known issue. As a workaround, convert the CSV to a markdown summary and upload that.

**Agent doesn't use the KB.** Check that the KB status is `active` (it compiled successfully). In the session's TOOLS tab, see whether the model called `kb_search_pages`, `kb_list_pages` or `kb_read_page`. If it didn't, it decided the KB wasn't relevant. Mentioning the KB by name in SOUL.md helps.

## Channels

**Slack bot is silent.** Check the bot scopes listed in [Slack](/work/channels/slack/), and reinstall the app after adding any. Then confirm that the Event Subscriptions Request URL shows **Verified** in Slack.

**Telegram bot replies once then stops.** Another instance is picking up the bot's Telegram updates. Telegram delivers each update only once, so stop the other instance.

**Website widget says "origin not allowed".** The page's URL isn't in the Allowed Origins list. Add the exact URL on the widget's Manage screen (it saves automatically). Wildcards aren't accepted.

**Can't find the publishable key.** It appears under **Advanced** on the Website widget's Manage screen, which opens once you click **Enable widget**.

## Surogate Desktop

**A chat shows "Waiting for" and your computer's name.** The chat needs a folder on that computer, and the computer is off, asleep or offline, or Surogate isn't running on it. The chat carries on when the computer is back. To keep it available, leave **Keep running when the window is closed** and **Start at login** turned on in Surogate's Settings. See [When the computer is away](/work/desktop/overview/#when-the-computer-is-away).

**A chat says "Local access revoked".** Someone revoked the computer under **Settings > Devices** in the agent's web app. Restore it in Surogate on that computer. See [Devices](/work/desktop/overview/#devices).

**The agent's commands are slow on Linux.** Surogate tells you it's running them emulated. That means the computer has no hardware virtualization, or it's turned off. Turn on Intel VT-x or AMD-V in the computer's firmware settings.

**Surogate refuses a folder.** It won't use your home folder, credentials folders, system folders and a few others, and its message tells you why. Pick another folder. See [Folders that are refused](/work/desktop/overview/#folders-that-are-refused).

**"An administrator needs to install this update."** Your account isn't allowed to install updates on this computer. An administrator of the computer has to approve or install the update. See [Updates](/work/desktop/overview/#updates).

**Quick entry's shortcut does nothing.** Either another app already uses the shortcut (Surogate's Settings will tell you), or you're on Linux with a Wayland session, which doesn't let apps register shortcuts. Open quick entry from Surogate's icon instead.

## Copilot

**401 "Invalid base LLM token".** A configuration problem on the admin side: the platform's default LLM credentials haven't been set up for your tenant.

## Billing

**Upgraded but limits didn't increase.** Stripe webhooks usually arrive instantly but can lag by 30-60s. Refresh the Billing tab.

**Top-up credits don't show in Usage.** They appear on a separate line, and they're used up before your plan tokens.

**BYO LLM enabled but agent still uses Surogate's model.** Each agent's CONFIG → Model setting overrides the global toggle, so update each agent.

**Agent says it's out of media credits.** Media has its own wallet. Top it up under Settings → Billing (the Media chips) or wait for the monthly reset. Chat keeps working, because each wallet runs out on its own.

## Agent commerce

**A buyer paid but has no access.** This is almost always the Connect webhook. If no Stripe endpoint points at `/api/commerce/stripe/connect/webhook`, checkouts succeed but access is never granted. The server warns about this at startup. See [Monetize](/work/monetize/#e-add-the-connected-account-webhook-endpoint).

**Sold the Pro model, buyer still gets Basic.** Older agents need one server restart after the platform upgrade (to backfill the tier slot). Agents on a BYO model don't support tier swaps.

**A buyer sees "Your current plan doesn't include this channel."** Their package leaves that channel out. Check the offer's What's included, or point them to an offer that has it.

**A slash command answers "disabled for this agent" for one user only.** It's probably excluded from their package. Excluded capabilities use the same wording as agent config, which makes the two easy to confuse.

**Second Subscribe click errors with "already subscribed".** That's intended. Plan changes go through **Manage subscription** (the Stripe portal), never through a second subscription.

**Free trial isn't showing on the buy page.** The trial toggle is off, its size is zero, or the deployment hasn't enabled per-user allowances.

**A user says they hit a usage limit.** Check these in order: their purchase or entitlement (Plan & Usage), your trial or per-user limit on the Monetize tab, and your own token wallet (Settings → Usage). Your wallet is the hard ceiling for every end-user turn.

**A user can't change their password.** They signed in with Google or GitHub, so the provider holds the password. Only email/password accounts and accounts you created for them have password controls. See [Web](/work/channels/web/#password-controls-by-account-type).
