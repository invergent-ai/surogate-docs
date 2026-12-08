---
title: Profile
---

![Settings → Profile: account details, with the username locked](../../../../assets/screenshots/work-settings-profile.png)

The Profile tab is where you keep your own account up to date. Its subtitle reads "Your account details, avatar, and connected tools." The account fields sit in an **Account details** card, with the buttons (**Save changes** / **Reset** / **Change Password**) at the bottom of the card.

| Field | Notes |
|---|---|
| **Full name** | Your display name. You can edit it. |
| **Username** | Locked. You can't change it. |
| **Email** | What you sign in with. If you change it, you'll need to verify it again. |
| **Role** | Anything you like. It shows next to your avatar in the platform header. |
| **Bio** | A short description of yourself, up to 180 characters. |
| **Company** | Optional. |
| **Avatar** | Upload a new photo, choose a preset avatar, or remove the current one. |
| **Change Password** | Emails you a reset link. Once you've set a new password, you're signed out and need to sign in again. |

The **USERNAME** field is locked and shows "Cannot be changed." next to it. You can edit everything else (full name, email, role, bio, company) in place. Click **Save changes** to keep your edits.

The same tab has two more sections. In **Coding Agents** you connect your own Claude Code or Codex plan (see [`/code`](/work/tools/code/)). In **Browser Profiles** you save a profile that keeps browser state and logins from one task to the next.

![Browser Profiles: a saved profile with its authentication setup](../../../../assets/screenshots/work-settings-browser-profiles.png)

## Browser profiles

Each saved profile in **Browser Profiles** has these controls:

- **Copy ID** copies the profile's ID, for places that name a login by its ID, such as a schedule set up through the API.
- **Let agents use this login** lends the login to agents in the project. Turn it on, tick at least one agent (or click **Select all**), then click **Save**. **Select all** ticks the agents the project has today. An agent added later isn't included.
- **Change agents** appears once the login is shared, next to a **Used by N agents** line. Use it to change which agents can use the login.

Any run of a ticked agent can use the login, whoever starts the run. That includes [scheduled work](/work/tools/scheduled-work/): a schedule can run with a login shared with its agent. Turning sharing off applies from each agent's next browser start. A browser already running keeps the login until it ends. Only editors see the sharing controls.
