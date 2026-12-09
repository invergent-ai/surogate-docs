---
title: Whiteboard
---

The whiteboard is a chat view where you **write and draw instead of typing**, and the agent answers *on the board*. Use it when something is awkward to type: maths, diagrams, sketches, a form with blanks to fill, or anything where *where* the answer goes is part of the question.

<!-- summary -->
- Turn it on per agent in **Configure → Capabilities**, on the **Whiteboard** card. It is off by default.
- Draw or type on the board, then press **Answer**, **Continue**, **Explain** or **Hint** to send the turn.
- Place an **answer box** to say exactly where the agent writes its result.
- The agent reads your handwriting once and shows its **reading** under your ink. Correct a reading when an answer looks wrong.
- It is an ordinary session underneath: the same agent, model and history. The board only changes what you see and how you reply.

## Turning it on

The whiteboard is a **per-agent capability** and is off by default. Turn it on in the agent's **Configure → Capabilities** panel, on the card titled **Whiteboard**. While it is off, the agent has no board and no drawing tool.

Once it is on, a **Whiteboard** entry appears in the agent's navigation next to Chat and Inbox. That entry is the only way in: a board has to be *created* as a board, so you can't switch an ordinary chat into one.

- **New board** in the action bar starts a fresh board.
- The **Whiteboard** entry otherwise reopens your most recent board where you left it.

## Switching between the board and the transcript

Inside a board session, a view switcher sits at the bottom: **Simple**, **Advanced**, **Whiteboard**. It shows up after the agent has answered at least once, since before that there is no transcript to switch to.

**Switching views never loses work.** Your drawing is saved with the session, so you can flip to Simple to read a long answer as prose and come back to find every stroke where you left it.

Board sessions skip the per-turn summary card that ordinary chats show, because the board itself is the answer.

## The tool rail

The rail on the left of the canvas holds the tools:

| Tool | What it does |
| --- | --- |
| **Pen** | Draw. |
| **Eraser** | Rub out anything under it, including the agent's work. The ring under the cursor shows how much it erases: four times the selected width. You can undo it like any other stroke. |
| **Text** | Click to open a text box and type. **Ctrl/Cmd+Enter** or clicking elsewhere commits it; **Esc** discards it. The agent receives typed text as text, so unlike handwriting it can't be misread. Use it for anything fiddly. |
| **Answer box** | Reserve a space for the agent's answer. See [Telling the agent where to write](#telling-the-agent-where-to-write). |
| **Select** | Click an object to select it, drag to move it, or drag a corner handle to resize it. Drag across empty canvas to lasso several objects. |
| **Pan** | Drag to move around the board. |

Below the tools are five ink colours and four stroke widths, then **Fit to content**, **Undo** and **Redo**. Undo works one gesture at a time, so a whole drag comes back in a single step.

| To | Do this |
| --- | --- |
| Zoom | Mouse wheel. |
| Pan with any tool | Hold the **middle mouse button**. You don't need to switch to the Pan tool and back. |
| Undo | **Ctrl/Cmd+Z** |
| Redo | **Ctrl/Cmd+Shift+Z** |
| Remove the selection | **Delete** or **Backspace** |

The faint blue numbered grid under your ink isn't part of the drawing. It is the same grid the agent is told about, so you see the board the way the agent does.

## Asking

The bar under the canvas is how you hand the board to the agent. It has an optional question box (*Ask about the board*) and four buttons. Each button **sends the turn and tells the agent what you want**:

| Button | What you are asking for |
| --- | --- |
| **Answer** | Solve or complete what is on the board and write the result: into the answer box if you placed one, otherwise next to your ink. |
| **Continue** | Pick up where your drawing or text stops and extend it in the same style. |
| **Explain** | Explain what is on the board in words, without changing it. |
| **Hint** | Give a clue toward the answer, never the answer itself. |

**Answer** is the one you'll use most, and it is what **Enter** sends from the question box.

**The button settles what the picture can't.** From the picture alone, an agent has to guess where the result goes, what to do, and whether to *do* it or talk about it. Only maths has conventions strong enough to settle that: a trailing `=` is unambiguous, but a heading with a gap under it, or a half-drawn figure, is not.

### "Work it out"

The checkbox next to the buttons decides **how much work the agent may do before it draws**.

<!-- cards -->
- **Off (default).** The agent has one tool, the board, and answers your ink in a single pass. The response is almost as quick as writing on paper.
- **On.** The agent gets its whole toolkit (web search, the terminal, artifacts) and can take several passes before it draws. It is slower, and worth it for anything the board alone can't settle.

The checkbox doesn't change the model or make the agent reason harder. It changes what the agent is allowed to *do* first.

While a turn runs, a pill under the canvas shows progress: *Thinking…*, or *Working it out…* with the agent's own step-by-step notes.

:::note
**The canvas is locked while a turn runs.** Anything you drew mid-turn would be thrown away when the answer arrives, so the board refuses new strokes instead of silently losing them.
:::

## Telling the agent where to write

An **answer box** is an empty rectangle you reserve for the result. It means the same thing in every subject: the missing letter, the value after the `=`, the paragraph under a heading, the cat in the empty frame.

There are two ways to place one:

<!-- cards -->
- **Answer box tool.** **Click** to drop a default-sized box, or **drag** to size one yourself. A text box opens underneath for a **hint**, a line saying what belongs there. Leave it blank if the space speaks for itself.
- **Right-click.** Works anywhere on the canvas, whichever tool you are holding. It drops a box straight away with no hint prompt, so it is the quick option.

A box placed with a click starts at the click point and is centred vertically on it. Clicking right after an `=` puts the box exactly where the answer belongs.

Each box shows the Surogate rabbit, marking it as *the agent's space*. Boxes are labelled `S1`, `S2`, … so the agent can refer to them.

The agent fits its answer into the box (text shrinks to fit, a sketch scales down) and **the box disappears**, replaced by the answer. If a turn would leave a box empty, it is rejected before it reaches your board, so the agent can't answer beside the space you set aside.

## What the labels on the board mean

When you send a turn, the board gives the agent a picture of itself with labels drawn on it. The agent's instructions use the same labels, and you see them too:

| Label | What it marks |
| --- | --- |
| **`A1`, `A2`, …** | Clusters of **your** ink. Strokes that sit together count as one mark, so `A1` is a whole expression, one mark instead of a single pen stroke. |
| **`B1`, `B2`, …** | Things the **agent** drew. |
| **`S1`, `S2`, …** | Answer boxes you placed. |

The labels let the agent say *"to the right of A1"* or *"replace B1"* instead of working out pixel coordinates. It is bad at coordinates, and they used to cause misplaced answers.

The labels are matched against the board as it is when the answer is added. Moving something mid-turn doesn't break the placement: "after the equals sign" follows the equals sign.

### Readings, and correcting them

Under a cluster of your ink you may see a small italic line. That is the agent's **reading** of it, its transcription of your handwriting (`∫(1/x)dx =`).

The reading is stored against exactly the strokes it covers and passed back on every later turn. The agent reads your handwriting once instead of guessing again each time. If you add a stroke to the cluster, it counts as new writing and is read again.

The colour tells you where a reading came from: **grey** is the agent's reading, **green** is one you corrected.

To fix a wrong reading:

<!-- steps -->

### Pick the Select tool

### Click the reading text

A box opens with the current reading in it.

### Type the correction and submit it

**Your correction outranks anything the agent reads later**, so it won't quietly change back. Submitting an empty box clears the reading, and the ink is treated as unread.

<!-- /steps -->

:::tip
When an answer is wrong in a strange way, check the reading first. Correcting it is usually the fastest fix: an agent that read `∫` as `S` was answering the question it saw.
:::

## Practical notes

- **Handwriting is read once and reused.** If the agent misreads something, correcting the reading works better than redrawing it.
- **If placement matters, place a box.** A box tells the agent exactly where to write instead of leaving it to guess.
- **A long or awkward prompt can be typed** in the question box. The board and the question go to the agent in the same turn.
- **Everything is saved with the session** and reloads with it, including the labels and the readings.
