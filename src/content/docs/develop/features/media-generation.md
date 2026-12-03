---
title: Media generation
---

Your agents can make images and videos with two built-in tools:

| Tool | What it does |
|---|---|
| `generate_image` | Makes an image from a text prompt, or from another image. The result is saved to the session workspace and shown inline. |
| `generate_video` | Makes a video from a text prompt, or from an image used as the first frame. It waits until the video is rendered (polling, ~10-minute cap) and saves it to the workspace. |

## Wiring a model

Each tool needs a model for its role. Set it under **Configure → Model**:

- **Image model** / **Video model**: pick your own (BYO), or leave **Platform default** to use the platform preset.
- If there's neither a per-agent pick nor a platform preset, the matching tool is **dropped from the agent's toolset entirely**, so the LLM never sees a tool it can't use.

You also need a wired image or video model before you can sell **media credits** on the agent's offers. See [Monetize](/work/monetize#browsing-time-and-media-credits).

## How it's billed

Media generation has its own prepaid wallet of **media credits**, counted in dollars of provider spend. Keeping it separate means a video can never quietly drain your chat-token grant, and an empty media wallet never stops the agent from chatting.

- **Images** (platform model): a flat few cents per image (default $0.04), checked and debited on generation. A failed upstream request debits nothing.
- **Videos** (platform model): on submit, the platform checks that you have about $1 of headroom. The completed job debits the actual cost the provider reports, exactly once.
- **BYO image/video models are not metered by Surogate**. You pay your provider directly.

Your plan grants media credits every month, from $1 on Free up to $25 on Max. A dollar buys roughly 25 images or 2 short videos. You can top up under **Settings → Billing** (Media chips, $2.00 per $1 of generation), and your balance shows as the **Media** meter under **Settings → Usage**.

On monetized agents that sell media credits, each buyer's generations are also metered against **their** purchased credits. The platform holds credits before generating, settles at the actual price, and releases the hold if generation fails. See [Monetize](/work/monetize#browsing-time-and-media-credits).

## Troubleshooting

| Symptom | Meaning |
|---|---|
| The agent says it can't generate images/videos and the tool is absent | No model is wired for that role. Pick one under Configure → Model, or ask the platform operator about presets |
| `media_budget_exhausted` | The **project's** media wallet is empty. Top up under Settings → Billing or wait for the monthly reset. Nothing was generated or charged |
| `media_credits_exhausted` | The **buyer's** media credits are spent, so the agent shares the buy link with them. Nothing was generated or charged |
| `media budget check unavailable` | The metering service was unreachable, so the tool failed closed. Try again shortly. Nothing was charged |
