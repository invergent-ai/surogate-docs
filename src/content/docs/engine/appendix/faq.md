---
title: "FAQ"
lastUpdated: 2026-12-03
editUrl: "https://github.com/invergent-ai/surogate/edit/main/docs/appendix/faq.md"
sidebar:
  order: 99
---
## Where do I start?

Install Surogate, then run your first fine-tune:

- [Installation](/engine/getting-started/installation/)
- [Quickstart: SFT](/engine/getting-started/quickstart-sft/)

Not sure which kind of training you need? [Training Modes](/engine/getting-started/training-modes/) compares them.

## My run OOMs. What should I try first?

Work through these in order:

- Read [Memory](/engine/guides/memory/) to see where the memory goes.
- Move state off the GPU with [Offloading](/engine/guides/offloading/).
- Switch to a lower-precision recipe or QLoRA ([Precision & recipes](/engine/guides/precision-and-recipes/), [QLoRA](/engine/guides/qlora/)).

If the run still fails, [Debugging Training Issues](/engine/guides/debugging/) covers other common problems, and the [Glossary](/engine/appendix/glossary/) explains unfamiliar terms.

