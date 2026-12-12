---
title: Agent browser
---

You can give an agent its own Chromium browser for the session. It can navigate, read the page, click, type, scroll and take screenshots, while you watch live and step in whenever a human is needed.

Use the browser when a task needs an *interactive* web page and reading the text isn't enough: filling in forms, working through multi-step flows, checking rendered UI, or signing in to a site the agent will keep using. For plain research or fetching page text, the `web_search` / `web_extract` tools are cheaper because they don't start a browser.

## Turning it on

Each agent has a capability toggle for the browser, LIVE BROWSER SUPPORT, on its CAPABILITIES tab.

| State | Effect |
|---|---|
| On (`browser_enabled = true`) | The runtime includes the agent's `browser_*` tools. |
| Off | The `browser_*` tools are removed from the agent's toolset. |

You also need this capability on before you can **sell browsing time** on a monetized agent's offers. See [Monetize](/work/monetize#browsing-time-and-media-credits).

## Browser tools

![A browsing turn: the agent navigates, the pane reports ready, and it answers from the page](../../../../assets/screenshots/work-chat-browser-thread.png)

Browser tools belong to the `browser` toolset. Every call passes through governance before it runs, including URL checks on navigation.

| Tool | Purpose |
|---|---|
| `browser_navigate` | Navigate to a URL; returns the final URL and page title. |
| `browser_get_state` | Return the rendered page as a markdown outline with stable `@eN` element refs (`format: "json"` for the raw node tree with viewport coordinates). |
| `browser_evaluate` | Run a JavaScript function body in the page and return its JSON-serializable value. |
| `browser_click` | Click an `@eN` ref or viewport coordinates. |
| `browser_type` | Type text at the current focus or into an `@eN` ref. |
| `browser_press_key` | Press a key or chord such as `Enter`, `Tab`, or `Control+a`. |
| `browser_scroll` | Scroll at viewport coordinates; reports the new position and whether the page is at the bottom. |
| `browser_drag` | Drag along a path of viewport coordinates. |
| `browser_wait` | Wait a bounded number of milliseconds (up to 30 s) for page transitions. |
| `browser_screenshot` | Capture a PNG screenshot into the session workspace. |
| `browser_close` | Close the browser for the current session. |

`browser_get_state` is how the agent mainly sees a page. It returns a Markdown outline, with headings for structure, `- role @eN "name"` lines for anything clickable or typeable, and plain lines for text. It also caches element refs such as `@e3` that `browser_click` and `browser_type` can then target. After navigating or a big page change, the agent reads the state again to refresh those refs. `format: "json"` returns the raw node tree instead, which you only need when clicking by viewport coordinate rather than by ref.

A Markdown snapshot is capped at **500 nodes**. Past that, the result ends with a truncation line saying how many nodes were shown out of how many (the `format: "json"` tree has no cap). You can't change the cap, but you can narrow the snapshot. `selector`, a CSS selector that limits the snapshot to one subtree, works best. You can also use `interactive_only: true` (drops page text and keeps only clickable and typeable elements) or `max_depth`, or read the rest with `browser_evaluate`.

`browser_evaluate` reads anything the outline leaves out, such as a full results table, a hidden input's value, or every option of a `<select>`. The code runs in the page (`document` and `window` exist, Playwright's `page` doesn't) and must `return` a JSON-serializable value (`await` is allowed). The result is truncated at 20,000 characters, so return only the fields you need rather than whole `innerHTML`. DOM nodes can't be serialized, so return their properties instead. Cached `@eN` refs are dropped after every evaluate, because JavaScript can move the nodes they pointed at. The agent reads `browser_get_state` again before using a ref.

`browser_screenshot` saves each PNG under `browser-screenshots/` in the [session](/develop/features/sessions) workspace and returns a `path` and a workspace-relative `relative_path`. It never returns inline image data. When the agent needs to look at the image, it reads it back with a file or vision tool.

## Lifecycle

Each session gets at most one browser. It's created the first time it's needed, then reused:

1. The agent calls its first `browser_*` tool (for example `browser_navigate`).
2. The runtime provisions a browser through the configured backend (a dedicated Kubernetes pod in production). On a metered agent, a chunk of the sender's browsing minutes (default 10) is held **before** the pod is provisioned. This happens once per provision, so reusing the pod doesn't trigger another hold.
3. Every later browser call in the session reuses that browser.
4. The session keeps the same browser until it calls `browser_close`, the browser idles out or the session ends. Then the browser is torn down. A metered agent has one more way to end: when the buyer's balance can't cover the next chunk, the platform closes the browser within about half a minute and bills only the time that ran.

A browser pod also has a hard deadline. Kubernetes stops it about **an hour after the pod was created**, whether or not the session is still running. The clock starts when the pod is created, not when the session leases it, so a session served from the warm pool gets less. An hour is the most you get, not a promise. The next `browser_*` call provisions a fresh browser. A saved browser profile is applied again, but any login done interactively, by the agent or by an operator who took control, is gone. For long browsing work, use a saved profile.

The browser runs apart from the agent's execution sandbox but mounts the same session workspace, so the two can share files and screenshots.

## Minutes and metering

Two separate meters can apply to browser time:

- **The project's own web-browsing wallet** (always): every agent browser draws on the operator's prepaid browsing minutes. See [Usage](/work/settings/usage) and [Billing](/work/settings/billing).
- **The buyer's purchased browsing time** (monetized agents that sell minutes): each buyer's balance for that agent, held before provisioning and settled after teardown. See [Monetize](/work/monetize#browsing-time-and-media-credits).

Time is counted **on the wall clock while the browser is open**, not per tool call, rounded up to the minute with a 1-minute minimum per browser. An open browser costs minutes even when idle, so it pays to close it with `browser_close` when you're done. Counting stops as soon as the browser is closed or idles out, whichever worker serves the session. A browser that fails to start costs no minutes.

Some sessions skip the buyer meter and draw only on the project wallet: sessions run by the operator (Studio chat, API service accounts, scheduled runs) and [browser-profile](/develop/features/browser-profiles) capture sessions.

## Live view

![The live browser pane, mirroring the page the agent is on, with Take control and Close](../../../../assets/screenshots/work-chat-browser-pane.png)

Once a session has a browser, the web chat UI shows a live browser pane so you can watch the agent work as it happens. See the [Web channel](/work/channels/web) for where the pane appears.

Your browser never connects to the agent's browser directly. It talks to the API server, which authenticates the request, checks that you have access to the session, finds the browser, and relays the live view (a VNC stream over a WebSocket) back to you.

## Taking control

From the live view you can take manual control of the browser. That's how you handle logins, MFA, CAPTCHAs or any other step that needs a human. While you hold control:

- Only your input reaches the browser. The agent's input is blocked.
- Every `browser_*` tool the agent calls returns a `paused_by_user` result, and the agent is told to wait for you to finish.
- Only you, the current holder, can release control. If someone else tries to take a browser that's already held, they get a conflict.

Releasing control hands the browser back to the agent and wakes the session. The agent continues exactly where it paused, in the same browser, with anything you signed into still active.

To keep a login for future sessions as well as the current one, see [Browser profiles](/develop/features/browser-profiles).

## Security model

The browser is kept apart from the agent's sandbox on purpose:

- Browser pods receive no database, Redis, API, or LLM credentials, and their service account has no Kubernetes permissions.
- All live-view and control traffic is authenticated and authorized by the API server.
- Browser tool calls pass through governance, including URL checks on `browser_navigate`.
- If a browser can't be provided, the tools return a structured result instead of failing the session. There are three cases:

| Result | Meaning | Fix |
|---|---|---|
| `browser_unavailable` | The browser backend (or, on metered agents, the metering service) is unreachable | Try again shortly. Nothing was charged |
| `browser_credits_exhausted` | The **project's** web-browsing wallet is empty | Operator tops up under Settings → Billing |
| `browser_minutes_exhausted` | The **sender's** purchased browsing time is spent | Includes the agent's buy link. The agent is told not to retry and to carry on with non-browser tools |
