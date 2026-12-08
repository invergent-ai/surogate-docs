---
title: Let end users sign up for your agent
sidebar:
  label: Self-registration
---

By default, only users you create by hand under [Users](/work/channels/users/) can sign in to your agents. Self-registration opens the door: visitors land on the agent's login page, click *"Continue with Google"* (or sign up with an email and password), verify their email, and walk straight in.

Surogate doesn't run the sign-up system itself. You bring your own [Firebase Authentication](https://firebase.google.com/products/auth) project and point Surogate at it. Firebase then handles passwords, OAuth handshakes, password resets and verification emails. Your end users' credentials live in your Firebase project, and Surogate never sees them.

You set this up **once per project**. After that, you can turn it on or off for each agent in the project.

## Who can use it

Self-registration is **available on the Standard plan and above**. Projects on the Free plan can see the configuration screen but can't edit it, and the Authentication tab shows an upgrade prompt.

You need to be the [**project owner**](/work/settings/members/#what-each-role-can-do) to configure Firebase. Editors and viewers can see whether self-registration is on for an agent but can't change the project-level Firebase settings.

## The big picture

Setup comes down to three things, done in this order:

1. **Create a Firebase project** in the Firebase Console and note down a few public config values.
2. **Paste those values into Surogate** under **Settings → Authentication tab → BYO Firebase auth**. Pick which sign-in methods to offer (Google, GitHub, Email/Password).
3. **Flip the toggle on each agent** under **Publish → Users tab → Let anyone sign up**. No restart is needed.

## Step 1 — Create a Firebase project

1. Sign in to the [Firebase Console](https://console.firebase.google.com).
2. Click **Create a new Firebase project** and pick a name that suits the audience for your agents (e.g. `acme-agents`).
3. Turn Gemini and Google Analytics on or off as you like. Neither affects self-registration.
4. Once the project is created, click the gear icon → **Project settings** → scroll to **Your apps** → click the **`</>` Web** button.
5. Give the web app a nickname, skip the Firebase Hosting offer, and register. Firebase shows you a config snippet that looks like this:

   ```js
   const firebaseConfig = {
     apiKey: "AIza...",
     authDomain: "acme-agents.firebaseapp.com",
     projectId: "acme-agents",
     appId: "1:1234567890:web:abcdef...",
     messagingSenderId: "1234567890"
   };
   ```

   Leave this tab open. You'll copy these values in the next step.

:::note
These values are **not secret**. Firebase web config is designed to ship in client code. Security comes from Firebase's sign-in providers and authorized-domain list, so there's no need to hide the `apiKey`. Pasting these values into Surogate is safe.
:::

## Step 2 — Tell Surogate about your Firebase project

![Settings → Authentication: the Firebase web config and the sign-in provider switches](../../../../assets/screenshots/work-settings-authentication.png)

1. Open **Settings → Authentication tab → BYO Firebase auth** (the card sits on the Authentication tab; if it's missing, you're on the Free plan and need to upgrade first).
2. Fill in:

   | Surogate field | Firebase value |
   |---|---|
   | Firebase project ID | `projectId` |
   | Auth domain | `authDomain` |
   | API key | `apiKey` |
   | App ID *(optional)* | `appId` |
   | Messaging sender ID *(optional)* | `messagingSenderId` |

3. Click **Save Firebase**. A green *configured* badge appears once the values are saved.

The card stays editable, so you can change a value and click *Save Firebase* again at any time. Click *Remove Firebase* to disconnect. Existing self-registered users keep their database rows, but they can't sign in until you add the config back or give them local credentials.

## Step 3 — Choose sign-in methods

Firebase has dozens of sign-in providers. Surogate offers three of them:

| Provider | What your user does | What you need to do |
|---|---|---|
| **Google** | Clicks *"Continue with Google"*, picks an account, done. | Nothing extra. Just enable Google in the Firebase Console. |
| **GitHub** | Clicks *"Continue with GitHub"*, authorizes the OAuth app, done. | Register a GitHub OAuth App and paste its Client ID and Secret into Firebase. See *Wiring GitHub* below. |
| **Email/Password** | Types an email and password into the existing login form. | Toggle it on in the Firebase Console. Firebase manages the passwords. |

Switch on the providers you want in the *Providers* row of the Authentication tab.

:::caution
The Surogate toggles only decide which buttons appear on your agent's login page. Each provider also has to be **enabled in the Firebase Console** under **Authentication → Sign-in method**. If a user clicks *Continue with Google* and you forgot the Console step, Firebase rejects the request with `auth/operation-not-allowed`.
:::

### Wiring GitHub (optional)

1. Go to [github.com/settings/developers](https://github.com/settings/developers) → **New OAuth App**.
2. Fill in:
   - **Application name**: what your users will see on the GitHub consent screen (e.g. *Acme Agents*).
   - **Homepage URL**: your agent's URL.
   - **Authorization callback URL**: Firebase shows this when you enable the GitHub provider. It looks like `https://<your-auth-domain>/__/auth/handler`.
3. Click **Register application**, then copy the Client ID and generate a Client secret.
4. Back in the Firebase Console, go to **Authentication → Sign-in method → GitHub**, paste the Client ID and Secret, and click **Save**.
5. Turn on the GitHub switch in Surogate.

## Step 4 — Authorize your agents' domains

Firebase only allows sign-ins from domains it knows about. By default it allows `localhost` and your Firebase project's own `*.firebaseapp.com` domain, which is enough for the Console preview but **not** for your real agent.

1. In the Firebase Console, open **Authentication → Settings → Authorized domains**.
2. Add the public hostname where your agent's web app is served (e.g. `support.acme.com` or `agent-smith.cloud.surogate.ai`).

If you skip this step, your users see *"This domain is not authorized."* as soon as they click any sign-in button.

## Step 5 — Turn the switch on for an agent

![The Users tab, where Let anyone sign up turns self-registration on for one agent](../../../../assets/screenshots/work-publish-users.png)

1. Open the agent you want self-registration enabled for.
2. Click **Publish** in the left nav, then the **Users** tab.
3. Turn on **Let anyone sign up**.

The switch is disabled until your project has a Firebase config saved. While it's disabled, a small **Set up in Settings** link sits next to it. Click it to jump straight to Settings → Authentication.

No restart is needed. Agents run on the shared runtime, which reads the project's Firebase config through a cache that refreshes within a minute of a change.

:::tip
All the agents in a project share one Firebase project. In the current runtime, an agent's web app shows the Firebase sign-in whenever the project has a Firebase config saved. The runtime doesn't read the per-agent switch yet, so you can't keep one agent admin-only while another allows sign-up.
:::

## What end users see

When self-registration is on, the agent login page shows:

- The familiar email and password form, with a **Sign in** button.
- Buttons for any social providers you enabled (Google, GitHub).
- A small **"New here? Create an account"** link below the form if you enabled Email/Password.

A first-time user can either click a social provider (one tap, no password) or switch to create-account mode, type an email and password, and click **Create account**.

### Email verification

When a user creates an account with Email/Password, Firebase sends them a verification email. They can't sign in until they click the link in that email. Until then, the login page shows *"Check your inbox (and spam folder) for a verification email, then sign in again."* with a **Resend verification email** button next to it.

Once they verify, they sign in normally and land in the agent. Google and GitHub have already verified their users' emails, so people who sign in that way skip this step entirely.

### After sign-in: what they can change

Signed-in users manage their account under the agent app's **Settings → Profile**. They can edit their display name but not their sign-in email. The password controls depend on how they sign in (Surogate records this on the server, so the right control shows even after an SSO session expires):

- **Email/password** users get a **Send reset email** button. The confirmation message is deliberately neutral, so it never reveals whether an address is registered.
- **Google / GitHub** users see **no password UI**, because their provider holds the credential. That's the reason if one of them reports "I can't change my password".
- Accounts you created manually on the Users tab get an in-app change-password form instead.

See [Web](/work/channels/web/#the-users-settings-page) for the full Settings page.

### Manual users still work

If you've created users by hand under [Users](/work/channels/users/), they keep signing in with their local password as before. Self-registration adds options on top and doesn't replace anything.

## Troubleshooting

### Verification emails go to spam

Firebase sends from `noreply@<your-project>.firebaseapp.com`, a shared sender domain that Gmail and Outlook often flag as spam.

You can fix this for good in the Firebase Console:

1. **Authentication → Settings → Public-facing name**: set this to a real name (e.g. *Acme Agents*).
2. **Authentication → Templates → Email address verification → ✏️ → Customize domain**: verify a subdomain you own (e.g. `auth.acme.com`). Firebase walks you through the DNS records to add.

Once the domain is verified, emails come from `noreply@auth.acme.com`, signed with DKIM aligned to your domain, and they land in the inbox instead of spam.

For full control over email, set up an SMTP sender like SendGrid, Postmark, AWS SES, or Mailgun, and point Firebase at it under **Authentication → Templates → SMTP settings**.

### "Continue with Google" fails with `auth/operation-not-allowed`

You enabled the Google toggle in Surogate but not in the Firebase Console. Open **Authentication → Sign-in method → Google** in the Firebase Console, turn on **Enable**, set a project support email and save. The Surogate toggle only decides whether the button appears. Firebase still needs to know the provider is allowed.

### "This domain is not authorized"

The hostname your agent's web app runs on isn't in Firebase's authorized-domains list. Add it under **Authentication → Settings → Authorized domains**.

### The toggle stays disabled even though I configured Firebase

Check these three things, in order:

1. **You're on the Free plan.** Self-registration requires Standard or above, and the Authentication tab shows an upgrade banner. Once you upgrade, the toggle becomes editable.
2. **You're not the project [owner](/work/settings/members/#what-each-role-can-do).** Only owners can turn on **Let anyone sign up**, because the switch first checks the project's Firebase settings, which only owners can read. Ask the project owner.
3. **You configured Firebase but didn't save it.** Reopen **Settings → Authentication tab → BYO Firebase auth** and check that the green *configured* badge is showing. If not, click **Save Firebase**.

### Self-registered users were locked out after I removed Firebase

Removing the project's Firebase config also turns off Firebase login. The users' database rows still exist, so you can go to **Publish → Users tab → + ADD USER** and issue local credentials by entering the same email. Or restore the Firebase config.

### A user complains they never got the verification email

On the login page, switch to create-account mode (you might already be seeing the notice from a recent attempt), then click **Resend verification email**. If that returns *"Too many attempts. Please wait a moment and try again."*, Firebase is rate-limiting the requests. Wait a few minutes.

Ask them to check their spam folder too, especially if you haven't set up a custom auth domain yet (see above).

## Removing self-registration later

You can remove it in two ways:

- **Stop offering it on one specific agent**: turn off **Let anyone sign up** on the agent's Publish → Users tab. No restart is needed. People who already signed up for that agent can still use it. The runtime doesn't read this switch yet, though, so the Firebase sign-in stays on the agent's web app while the project has a Firebase config.
- **Stop offering it across the whole project**: click **Remove Firebase** on the Settings page. Every agent in the project goes back to admin-only login, and users who signed up themselves can't sign in through Firebase until you restore the config. Their rows are kept, and you can give them local credentials in the meantime.

The Firebase project itself is yours, and Surogate doesn't touch it. If you delete your Firebase project, all your users go with it. The same applies if you cancel Firebase billing.

## A word on security

- The Firebase web config you paste into Surogate is **public client config**, by design. Anyone who inspects your agent's web app can see it. The protection comes from:
  - Firebase Authorized Domains restricting where sign-ins can happen
  - Provider-level OAuth client secrets that never leave Firebase
  - Surogate's own server-side check of every Firebase ID token before creating a session
- **Email verification is required** for every new email/password account. Surogate won't sign in unverified users, so a typo in the email field can't grant access to a stranger's inbox.
- **Manually-created users are isolated from Firebase users**, even when their emails match. To create a manual user whose email is already linked to a Firebase account, you have to explicitly override a warning. This stops admins from accidentally shadowing a real signed-up user.

## What's next

To charge your self-registered users for using the agent, see [Monetize your agents](/work/monetize/). Otherwise, head back to [Improve your agent](/work/workflow/improve-agent/).
