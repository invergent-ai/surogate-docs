---
title: Authentication
---

The **Authentication** tab is where you set up how end users sign in to your project's agents. It lives at `/work/settings/authentication`, and Dev mode shares it at `/studio/settings/authentication`.

The tab always works on the active project. To change project, use the [project switcher](/work/settings/members/#the-project-switcher). If no project is active, it shows "No active project. Pick a project from the navbar to manage its settings." For now the only setting is **BYO Firebase auth**. More per-project authentication settings will appear here over time.

## BYO Firebase auth

![The Firebase Auth card: web config fields and the sign-in provider switches](../../../../assets/screenshots/work-settings-authentication.png)

Bring your own Firebase project and end users can register themselves for the agents in this project. Every value on this form is **public** Firebase web config, which is sent to each agent's web app when it loads. Surogate never sees your end users' passwords or OAuth client secrets.

BYO Firebase is a **paid feature**. On a Free-tier project you can see the form, but it's locked (read-only), with an upgrade prompt that links to Billing. The server enforces this too, so calling the API directly doesn't get around it: saving *or removing* a config on a Free-tier project fails with an "upgrade to configure end-user sign-in" error.

### Config fields

| Field | Required | Notes |
|---|---|---|
| **Firebase project ID** | Yes | Maps to Firebase config `projectId`. |
| **Auth domain** | Yes | Maps to `authDomain`. |
| **API key** | Yes | Maps to `apiKey` (public web API key). |
| **App ID** | Optional | Maps to `appId`. |
| **Messaging sender ID** | Optional | Maps to `messagingSenderId`. |

The three required fields can't be blank. If one is, saving fails, so you never end up with a broken login config stored by accident.

When a configuration is saved, a **configured** badge appears on the section header.

### Providers

You can turn on three sign-in providers: **Google**, **GitHub** and **Email/Password**. These switches only control which buttons appear on the agent's login page. Each provider must **also** be enabled in the Firebase Console under **Authentication → Sign-in method**.

### Actions

- **Save Firebase** saves the form to the active project.
- **Remove Firebase** appears only once a config exists. It asks you to confirm, and warns that self-registered users won't be able to log in until you set Firebase up again or give them local credentials.

## Setting up your Firebase project

The tab includes a step-by-step setup guide. In short:

1. **Create a Firebase project** in the [Firebase Console](https://console.firebase.google.com/). Name it after the people who will use your agents.
2. **Enable/disable Gemini or Google Analytics**, as you prefer.
3. **Register a Web app** inside the project and copy its config snippet into the form above (`projectId`, `apiKey`, `authDomain`, `appId`, `messagingSenderId`).
4. **Enable sign-in providers** in **Authentication → Sign-in method**, then turn on the matching switches here. Google works straight away. GitHub needs an OAuth App registered on GitHub, with its Client ID and secret pasted into Firebase. Email/Password only needs turning on.
5. **Authorize your agents' domains** under **Security → Authentication → Settings → Authorized domains** (for example the `*.cloud.surogate.ai` host your agent is served from).
6. **Save the form.** Running agents pick up the change within a minute, with no restart or redeploy.
