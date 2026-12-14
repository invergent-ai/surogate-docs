---
title: Browser profiles
---

A browser profile is a saved, encrypted browser login that an agent can reuse. With one, the agent stays signed in to a site from session to session instead of logging in every time.

Profiles build on the [Agent browser](/develop/features/browser). A profile captures the cookies and storage that a real login produced. Attach it to a session and the agent's browser starts already signed in.

## What a profile stores

Each profile is one row owned by exactly one principal: either a human user or a service account, never both.

| Field | Meaning |
|---|---|
| `name` | Human-readable label, unique per owner within an org. |
| `source` | How the state was captured (default `manual_vnc`, meaning a human logged in). |
| storage state | The encrypted browser storage state: cookies plus local/session storage from the logged-in session. Stored encrypted at rest and never returned to the client. |
| `cookie_domains` | The domains the saved cookies belong to. It's a non-secret summary, so the UI can show what a profile covers. |
| `created_at` / `last_used_at` | Creation time and the last time the profile was injected into a browser. |

The login state itself (`storage_state`) is encrypted before it's written and decrypted only when it's injected into a browser. Only the `cookie_domains` list and the metadata are stored in the clear.

## How a profile is created

![Browser Profiles under Settings → Profile, each with its own authentication setup](../../../../assets/screenshots/work-settings-browser-profiles.png)

You create a profile in three interactive steps. You log in by hand once, and the profile keeps that login:

1. CREATE: an empty named profile is created for your principal.
2. SETUP SESSION: a dedicated browser-setup session starts, and its browser opens for you in the [live view](/develop/features/browser#live-view) with control already granted. Go to the site and sign in by hand, including any MFA or CAPTCHA. The session is short-lived. It ends itself after 15 minutes, and nothing is saved unless you capture it. On monetized agents, setup sessions don't count toward per-buyer browsing time, so capturing never spends a buyer's minutes.
3. CAPTURE: while you still hold control, the cookies and storage from your login are exported and saved, encrypted, onto the profile. Then the setup browser is torn down.

Capture is narrow on purpose. It can only export from the setup session bound to that profile, and only for the person who holds control of it. It can't pull login state out of an ordinary agent session.

## How a profile is attached

![Picking the profile a session drives the browser with](../../../../assets/screenshots/work-chat-composer-tools.png)

To use a profile, you bind a session to it (its `profile_id` travels in the session config). On the first `browser_*` tool call, the runtime looks up the profile for the session's principal, decrypts its storage state and injects it into the fresh browser, so the browser starts logged in. Each load updates the profile's `last_used_at`.

If the profile can't be loaded (nothing saved yet, a principal mismatch, or a decryption failure), the browser still starts, just without a login. It "fails open" to a fresh browser instead of breaking the tool. To the agent, this looks the same as having no profile.

## Security model

- **Encrypted at rest.** The stored login state is encrypted, so reading the database alone doesn't reveal cookies or session tokens.
- **Principal-scoped.** Every profile operation filters on the exact owning principal, so no other user or service account can read a profile, even if they guess its id. A database constraint makes sure each profile has exactly one owner.
- **Capture is bounded.** Login state can only be captured through that profile's setup session, by whoever holds control. It can't be pulled from other sessions.
- **Fail-safe.** A profile that can't be decrypted (after a key rotation, say) falls back to a browser with no login instead of failing the session.

An outside app can list an agent's profiles with an [app token](/develop/reference/app-tokens/) that holds the `browser-profiles:read` scope. It sees the list only, never the stored login state.
