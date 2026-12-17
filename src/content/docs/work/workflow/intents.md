---
title: Intents and entities
---

An agent can label every message a person sends with an **intent** (what they want, such as checking the status of a request) and pull out **entities** (the details they gave, such as a case number). You define both. The labels show on each message in the session view, you can filter sessions by intent, and the agent sees them while it answers, so its persona can say what to do for each intent.

Detection runs on the side: a separate, short call to the model reads each message while the agent starts working on it, so the agent does not answer later because of it.

## Define the intents and entities

Open the agent → **Configure** → **Intents**. In Studio the same editor is on the agent's **Intents** tab.

- **Detect intents and entities** turns detection on or off. It switches on by itself when you add the first intent. Turned off, nothing is detected, and the tab says so.
- **Model used for detection**: **Main model** (the agent's own model, the most accurate), **Summary model** (the agent's summary model from the **Model** tab, cheaper) or **Fine-tuned model**, a model trained on your own labelled messages. With **Fine-tuned model**, a list appears under it: choose the model there. [Train a model for detection](#train-a-model-for-detection) shows how to make one.
- **Detect emotion** also reads the emotion each message shows: one of neutral, satisfied, confused, worried, frustrated or angry. The list is fixed, so what you measure for one agent can be compared with another's. It's off until you turn it on.
- **Intents**: each one has a **Name** (lowercase letters, digits and underscores, starting with a letter, such as `check_case_status`), a **Description** that tells the model when it applies, and **Examples**, one per line. Examples in the language your users write in work best.
- **Entities**: each one has a **Name**, a **Type** (**Text**, **Number**, or **Date** as `YYYY-MM-DD`), a **Description**, and an optional **Pattern**. A pattern uses Python regular-expression syntax, and a value is kept only when the whole value matches it. For a case number like `1234/2026`, use `\d{1,6}/\d{4}`.

Click **Save**. The next message in any session uses the new definitions, with no redeploy.

![The Intents tab: detection turned on with the main model, three intents (check_request_status, opening_hours and file_request) each with a description and examples, and the entity request_number with a pattern.](../../../../assets/screenshots/work-agent-intents-editor.png)

Limits: up to 100 intents with 20 examples each, and up to 50 entities. Descriptions and examples together can be at most 32,000 characters. A pattern can't contain a repeat inside a repeat, such as `(\d+)+`, because that can make checking a value very slow, and a value longer than 64 characters is never kept for an entity that has a pattern.

## What happens on each message

For every message a person sends, the model picks one of your intents, or **No intent** when none fits, gives its confidence, and lists the entities it found. With **Detect emotion** on, it also picks the emotion the message shows.

- A value that doesn't match its entity's pattern, isn't a number for a **Number** entity, or isn't a real date for a **Date** entity is not kept. It's shown crossed out, with the reason.
- If the result is ready within a moment and contains something useful, it's added to what the agent reads before it answers, as a short note (for example `[Message analysis] intent: check_case_status (confidence 86%); entities: case_number=1234/2026`). Your persona can then say how to handle each intent.
- If detection takes longer, the result is still recorded, but the agent answers without it. On phone calls the agent never waits for it.
- If the model can't give a usable answer, the message is marked **Not classified**.

Only messages people write are labelled. Messages from other agents, scheduled runs and the platform's own notes are not.

## See what was detected

Open a session and pick the **NLU** tab. Each message a person sent is listed with its text, the intent, the confidence, the emotion when the agent reads it, and the entities, plus any rejected values with the reason. The name of the model that read the message is shown beside it, so you can see when detection moved to another model. A message whose result reached the agent before it answered is marked **Added to the agent's context**.

You can also say what each message really means: [label the messages](#label-messages).

![A session's NLU tab: four messages from a visitor, each with its intent and confidence, and the request number found in the first one.](../../../../assets/screenshots/work-session-nlu-tab.png)

## Find sessions by intent

On **Sessions**, the **Intent** filter lists the intents found in your conversations, with how many conversations each one appears in. Pick one to see only those conversations. The filter appears once at least one intent has been detected, and it works together with the other filters.

![The Sessions filters with the Intent list open: each intent found in the conversations and the number of conversations it appears in.](../../../../assets/screenshots/work-sessions-intent-filter.png)

## See the most frequent topics

Open the agent → **Configure** → **Metrics** and scroll to the **Topics** card. In Studio it is at the bottom of the agent's **Overview** tab. It shows what people ask about, from the intents detected in their messages. It is not shown for the platform's own agents, such as the Copilot.

![The Topics card on the Metrics tab: the period list set to Last 30 days, a table of three intents with their conversations, share and resolution, and below it the entity request_number with its value.](../../../../assets/screenshots/work-agent-metrics-topics.png)

Pick the period at the top right of the card: **Last 7 days**, **Last 30 days** (the default), **Last 90 days** or **Custom**. For **Custom**, fill in **From** and **To** and click **Apply**. Both days are included, days run on UTC time, and a period can cover at most 366 days.

The table has one row per intent, the most frequent first. **No intent** (messages where no intent fitted) is always the last row.

- **Conversations**: how many conversations had a message with this intent in the period. A conversation counts once for an intent, however many of its messages had it.
- **Share**: that number as a share of all conversations that had an intent detected in the period. One conversation can have several intents, so the shares can add up to more than 100%.
- **Resolved**: the share of those conversations whose last answer ended normally and in which the agent did not hand the person to your team. The **Resolved** figure in **Conversations, last 7 days** only checks that the last answer ended normally, so the two differ for an agent that hands conversations to your team.
- **Thumbs up** and **thumbs down**: the ratings on the answers to messages with this intent. A rating counts for the intent of the message that answer replied to, so a thumbs-down on the answer to one question does not count against an intent asked about later in the same conversation.

Under the table, **Entities** lists each entity the agent found, the number of conversations it appeared in, and its most frequent values, up to ten, with the number of conversations for each. Values that differ only in capital letters or spaces are counted together.

**Export CSV** at the top of the card saves the intents table as a file for a spreadsheet, for the period you picked. **Export CSV** under **Entities** saves the entities and their values the same way.

The card says so when there is nothing to show. If intent detection is off for the agent, it says that, and in Work (**Configure** → **Metrics**) it also offers **Open Intents**, which takes you to the **Intents** tab to turn it on. If detection is on but no message was labelled in the period, it says that.

## Train a model for detection

A general model reads your messages well. A small model trained on messages your own team has checked can read them better still. You check what detection found, build training data from your checks, train a model, and compare it with the one you use now on messages it has never seen. You switch only when the comparison says it is better.

Training and deploying a model need compute that your administrator provides. If **Train** or the model list does nothing, ask them. You need the editor role in the project to label messages, create data and start benchmarks. A viewer can see the **Intents** tab, the datasets and the benchmark results.

### Label messages

Open a session, pick its **NLU** tab, and go through the messages. For each one:

- **Confirm** says the detection was right. It saves exactly what was detected.
- **Edit** opens a form where you say what the message means: pick the **Intent** (or **No intent**), add the entities with their values (**Add entity**, and the remove button on each row), and pick the **Emotion** if the agent reads emotions. **Save** keeps it.

A saved message shows what you said, with who said it: **Corrected by** your name when you changed it, **Confirmed by** when you agreed. What the model had detected stays under it in grey. **Use detection** in the form takes your label back, and the message returns to what was detected.

What you save has to be something detection could have answered, so an intent must be one of yours, and a value must match its entity's type and pattern. If it doesn't, the form says why and keeps what you typed. Only the conversation itself is labelled: the messages a sub-task of the agent received are not.

### Create the training data

Go to the agent's **Intents** tab and scroll below the intents. **Labelled messages** says how many messages are labelled, how many of them you corrected, and how many confident detections nobody has checked yet.

In **Training data**, click **Create dataset**:

- **Name**: leave it empty to name the dataset after the agent and the date.
- **Also use detections the model was sure of**: adds the messages nobody checked, with the answer the model gave, when its confidence is at least **Minimum confidence**. They are used for training only, never for testing.
- **Test share**: how much of your conversations is set aside to test the model on, 10 to 40%. The choice is made by conversation, so one conversation is never both in training and in the test. Only messages you labelled are tested.
- **Scrub PII**: on by default. It replaces personal information in what people wrote, such as e-mail addresses and phone numbers. An entity value is scrubbed together with the message it was taken from: a number that was found in the message is replaced in the entity too, even when the word that gave it away, such as "tel", is not part of the value. A model trained on it doesn't learn those entities, and the replaced values no longer match their pattern. Turn it off only when you need the model to learn them and the data may be used that way.

The dataset needs at least 10 messages to train on and 5 to test on. If you have fewer, the dialog says how many you have, and you label more. The new dataset appears in the list with its training and test counts. You can open it from there.

### Train the model

Click **Train** on the dataset. Studio opens a new training run with the dataset chosen and settings that suit a small model that reads intents: a small base model, a few epochs, one example to a sequence and a merge at the end. Change what you like, give the run a name, and save it, then start it from the run's page as for any training run. The steps and fields are in [Training](/develop/features/training/).

### Make the model and deploy it

When the run has finished, open it and click **Publish to Hub**, then **Promote** (or **Merge**, when that is what the run offers), to make the model from the training. Then add it in **Models** from the Local Hub and start it, as in [Models](/develop/features/models/#local-hub). Wait until it is running.

### Compare the two models

Back on the agent's **Intents** tab, click **Benchmark** on the dataset. **Before** is the model your agent reads with now, chosen for you. **After** is the model you made. Click **Start**.

Both models read the same messages, the ones set aside for testing. It takes a few minutes, shows **Running** with a **Cancel** button, and the result appears under **Benchmarks** when it is done:

| Measure | What it says |
|---|---|
| **Intent accuracy** | The share of test messages where the model picked the intent you labelled. **No intent** counts like any other. An answer that couldn't be read counts as wrong. |
| **Entity precision** | Of the entities the model found, the share you also labelled. |
| **Entity recall** | Of the entities you labelled, the share the model found. |
| **Entity F1** | One figure for the two together. It is 0% when no entity was found right. |
| **Emotion accuracy** | The share of messages given the emotion you labelled. Shown only when the agent reads emotions. |
| **Failed answers** | How many messages the model gave no usable answer for. |
| **Test messages** | How many messages were read. The same for both. |

**Change** is the step from **Before** to **After**, in percentage points. A dash means there was nothing to measure, for example no entity in any test message. Values are compared without regard to capital letters or extra spaces. **By intent** lists, for each intent, how many messages each model got right.

If a model gave no usable answer to any message, the benchmark stops and says so: check that the model is running. An agent runs one benchmark at a time, and the server runs only a few at once: if you're told to try again, wait for another to finish.

### Use it for detection

On a finished benchmark, click **Use for detection** and confirm. **Model used for detection** now says **Fine-tuned model** with your model chosen, and the next message is read by it. To go back, choose another model there and save.

The tab warns when you change the intents after the model's data was built, because the model learned the old ones: create the dataset again and train again. If you delete a model that detection uses, detection goes back to the agent's main model, and the delete dialog lists the agent as using it for intent detection.

