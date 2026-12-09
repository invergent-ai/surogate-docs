---
title: Voice channel
sidebar:
  label: Voice
---

Give your agent a phone number and it answers calls. Each call becomes a conversation on the Voice channel. This page covers calls coming in.

<!-- summary -->
- You pick one of the numbers Surogate provides. An agent has one number, and a number belongs to one agent at a time.
- Surogate's own speech is included for Romanian. Any other language needs a speech provider on your own account.
- You can reword the fixed phone lines, add background sound, set call limits and teach pronunciations.
- **Recent calls** lists the last 50 calls with their outcome.

## What you need

- The project [**editor** role](/work/settings/members/#what-each-role-can-do). Viewers can see the settings but not change them. For a system agent you need to be an administrator.
- A free number. You pick one of the numbers Surogate provides; you can't bring your own. If none is free, the page says "No free numbers right now. An admin adds them under Settings → Phone numbers."
- For any language other than Romanian, a speech provider. A hosted provider needs your account's key saved in the project's Vault. For **Hugging Face or your own server**, a key is optional. See [Language and voice](#language-and-voice).

## Configuration in Surogate

Open the agent → [**Publish** → **Channels**](/work/workflow/publish-agent/#channels) → **Voice** under **Add a channel** → **Connect**.

<!-- steps -->

### Choose a number

Under **Number**, open **Phone number** and choose a number.

### Adjust the settings

Change the sections below, or leave the defaults.

### Save and connect

Click **Save and connect**. The status at the top changes from **Off** to **Active**, and calls to the number now reach this agent. Once connected, the button reads **Save**.

<!-- /steps -->

Choosing a different number and saving frees the old one.

## Language and voice

**Language** is the language the agent speaks on the call. Surogate's own speech is included, but only for Romanian. For any other language, connect a provider.

You set listening and speaking separately:

| Setting | What it does | Choices |
|---|---|---|
| **Hears callers with** | Turns speech into text | **Surogate, Romanian, included**, ElevenLabs, Cartesia, Deepgram, OpenAI, Gradium, and **Hugging Face or your own server** |
| **Speaks with** | Turns the agent's answers into speech | The same choices, plus Fish Audio |

With **Surogate, Romanian, included**, the only extra choice is **Voice**: **Female** or **Male**. Surogate won't save any other language with its own speech.

Any other provider runs on your own account: that provider bills you, and callers' audio goes to it. Each side shows:

| Field | Details |
|---|---|
| **Server URL** | For **Hugging Face or your own server** only: an OpenAI-compatible address such as `https://your-endpoint/v1`. |
| **Key** | Chosen from the project's Vault. Needed for every provider except **Hugging Face or your own server**, where it is optional. **Test** checks that the provider accepts the key and shows *Connected*, or the reason it failed. |
| **Model** | From a list, or typed in for **Hugging Face or your own server**. |
| Voice (**Speaks with** only) | **Choose a voice** opens a list of the account's voices, with a preview, a search and an **Any language** box. ElevenLabs, Cartesia, Gradium and Fish Audio also have a **Library** tab next to **My voices**. For **Hugging Face or your own server** you type the voice name your server uses. |

:::caution
You can't save a line whose key is missing from the Vault. If the key is removed later, callers hear two beeps and the call ends (**Provider unavailable**).
:::

## How it answers

**Greeting** is the first thing callers hear, up to 500 characters. Leave it empty to use the default for the language. If you write your own, have it say the caller is talking to an AI assistant, as the default does.

### Phone lines it says on its own

Open **Phone lines it says on its own** to reword the fixed sentences the agent says without waiting for its model. Each can be up to 300 characters, and an empty one plays the default for the language. If the language has no defaults, callers hear English unless you write the lines yourself.

| Line | When it is said |
|---|---|
| **While it looks something up** | When the agent starts a lookup without saying anything first. |
| **When the caller goes quiet** | Asked once, after the silence set in [Call limits](#call-limits). |
| **When the call ends on its own** | At the time limit, or after the caller stayed silent. |
| **When one answer fails** | The call goes on |
| **When the call cannot start** | Hangs up |
| **When every line is taken** | Hangs up (busy line) |
| **Reading out choices** | When the agent offers choices. Keep `{}` where the choices go. |
| **After an urgent alert on a call** | How to confirm an urgent alert phoned out (say yes or press 1). Not used on calls you receive. |

## Background sound

This is what callers hear around the agent's voice. The default is **Silent**, with nothing but the voice. You can also pick one of 13 places, each with a preview:

"Clinic front desk"; "Dental practice"; "Pharmacy counter"; "Restaurant reservations"; "Hotel reception"; "Beauty salon"; "Car service"; "Accounting or law office"; "Bank or insurance desk"; "Sales or support team"; "Delivery or taxi dispatch"; "School office"; "Small business, home office".

Once you choose a place, these settings appear:

| Setting | What it is | Choices | Default |
|---|---|---|---|
| **Room** | The quiet hum of the place under the call | **Off**, **Low**, **Normal** | **Normal** |
| **Background events** | Short sounds far away, such as a door or a phone in another room. **Rare** is about two a minute and **Normal** about four | **Off**, **Rare**, **Normal** | **Rare** |
| **Typing and writing** | Keys and clicks while the agent checks something, and a pen while the caller gives a name or a number | On or off | On |
| **Hold music** | Plays only when a lookup takes longer than about eight seconds, and stops the moment the agent answers | **Off**, **Soft piano**, **Acoustic guitar**, **Calm ambient** | **Off** |

If the sounds can't be loaded, Studio says so and the line works without them.

## Call limits

| Setting | What it does | Allowed | Default |
|---|---|---|---|
| **Longest call** | Ends the call politely after this. | 30 to 3600 seconds | 600 |
| **Silence before asking if they are still there** | Asked once, then it waits. | 5 to 300 seconds | 30 |
| **Then hang up after** | If the caller still says nothing. | 5 to 300 seconds | 15 |

Studio won't save a value outside the allowed range.

## Pronunciations

Teach the agent how names should sound.

1. Fill in **Written as** and **Said as** (each up to 64 characters), for example "Nvidia" said as "Envidia".
2. Click **Add pronunciation**.

You can add up to 100. The list shows the first 12 as chips and **Show all** opens the rest. Once there are more than 12, a search box appears. Click the cross on a chip to remove it.

## Callers

**Remember callers** is off by default. Turn it on and the agent remembers what a caller said the next time they call from the same number.

Calls from a hidden number are never remembered. Because a number can be faked, the agent never treats it as proof of who is calling.

## Try it

There is no **Try it** link here. Call the number from a phone. Until the first call, the screen says *No calls yet. Call* followed by the number *to try it.*

## Recent calls

Once a number is connected, **Recent calls** lists the latest calls, newest first, up to 50. It also lists calls the agent made, such as a [Programs](/work/tools/programs/) step or an urgent alert. For those, **Caller** shows the person who was called.

| Column | Shows |
|---|---|
| **When** | When the call ended, or *In progress*. |
| **Caller** | The caller's number, or *Hidden number*. |
| **Length** | Minutes and seconds. |
| **Outcome** | One of the four below. |

| Outcome | What happened |
|---|---|
| **Completed** | The call took place and ended. |
| **Lines busy** | Every line was taken, so the caller heard the busy line and the call ended. |
| **Error** | The call couldn't start. The caller hears the **When the call cannot start** line, or two beeps if speech setup failed. |
| **Provider unavailable** | Your provider's key is missing or unreadable, or the provider failed mid-call (for example a revoked key, no credits, or an outage). The caller hears two beeps. |

## Limits

The number of calls on the line at the same time is capped platform-wide. Anyone who calls past the cap hears the busy line (**Lines busy**).

## Reconnecting and disconnecting

- **Disconnect** asks you to confirm. The number goes back to the pool for other agents, and Recent calls is hidden.
- To connect again, open the Voice screen, choose a number and click **Save and connect**. Your earlier settings are still there.

## With the Copilot

The [Copilot](/work/tools/copilot/#phone-lines) can read a line, its recent calls and the free numbers, give an agent a number, change its settings and disconnect it. It asks you to confirm each change first.

It can't switch the line to another speech provider, because that needs your key.

## When calls go wrong

<!-- faq -->

### Surogate says the number was taken

Someone else took the number before you saved, or an admin retired it in the meantime. Surogate says *This number was just taken. Choose another one.* Choose another number and save.

### Callers hear two beeps and the call ends

Your provider's key is missing or unreadable, or the provider failed mid-call (**Provider unavailable**). Two beeps also mean speech setup failed on a call that couldn't start (**Error**). Check the key in the Vault and press **Test**.

### Callers hear the busy line

Every line was taken (**Lines busy**). The number of calls at the same time is capped platform-wide.

### The fixed lines play in English

The language has no default lines. Write the [phone lines](#phone-lines-it-says-on-its-own) yourself.

<!-- /faq -->
