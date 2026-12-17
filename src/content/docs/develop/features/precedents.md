---
title: Find precedents and check a draft
---

For a knowledge base of court or administrative decisions, an agent can find the decisions most similar to a case, say how consistent they are, and check a draft decision against them. This page covers what the agent shows you and what it does with a draft.

You need a knowledge base with **Decision details** turned on and built, and an agent that has it attached. To check a draft, the agent must also be able to edit documents live, in a chat with the file pane. See [Decision details](/develop/features/knowledge-bases/#decision-details) to set the knowledge base up.

## Find precedents

Describe the case to the agent and ask for precedents, for example: "Find precedents for a complaint against a parking fine, ordered by consistency." The agent searches the decisions of its knowledge bases that have decision details on and answers with:

- **The solutions** these knowledge bases use.
- **How consistent the decisions are**: the majority solution, how many of the decisions that have a solution it covers (as a count and a percentage), and how many of the decisions that were appealed were kept.
- **Each decision**, with its similarity, solution, what happened on appeal, its date, whether it follows the majority, and the passage that matched.

**Similarity** is a number from 0 to 1 for how close the decision's meaning is to your case. A decision shows `n/a` when it has no search embedding yet, or when meaning search was not available; the answer is then ordered by keyword match.

The majority is **clear** when at least three decisions have a solution and the majority solution covers at least 60% of them. Below that, the agent still shows the numbers but says the majority is not clear.

### Two orders

- **By similarity**, the default: the closest decisions first.
- **By consistency**: decisions that follow the majority solution come first, and among them the ones that were kept on appeal, then the ones whose appeal outcome is unknown, then modified, then annulled. Within each group the closest comes first. The decisions that went the other way come last, in the same order. Every position has one reason, and there is no blended score.

Ask for either order by name. The numbers are the same in both, and they cover the same decisions.

By default the agent compares the 10 most similar decisions. You can ask for fewer or more, from 3 to 25. A document that is not a decision is left out, so the answer can hold fewer decisions than the most similar documents it looked at, and says so.

## Check a draft

Open a draft decision in the file pane and ask the agent to check it against the practice, for example: "Check that the draft is coherent with the practice." The agent:

1. Reads the draft and describes the case from its facts and legal question, not from the solution it proposes.
2. Finds which of the knowledge base's solutions the draft's operative part orders.
3. Finds the similar decisions, ordered by consistency, and compares the draft's solution with the majority.

If the draft goes against a **clear** majority, the agent adds **one comment** on the sentence of the draft that orders the solution. The comment is in the language of the draft and holds the draft's solution and the majority solution with their counts, how often those decisions were kept on appeal, up to five of the decisions the draft diverges from (each with its title or file name, date, solution, what happened on appeal and similarity) and the decisions that support the draft, when there are any. The comment appears under the agent's name. The agent never changes the text of the draft.

The agent adds no comment when the draft follows the majority, when the majority is not clear, or when the draft's solution fits none of the knowledge base's solutions. In each case its closing line in the chat says which it was, with the numbers.

If the agent does not offer this check, ask your administrator: it needs a knowledge base with decision details attached, and live document editing in the chat.

## Limits

- **Appeal outcomes are read from the documents.** When a decision's text does not say what happened on appeal, it is counted as unknown. Correct it in **Review → Decisions**, or add the appeal decisions to the knowledge base.
- **Solutions are the knowledge base's own.** If an agent searches two knowledge bases with different lists, it counts labels as they are written and lists all of them. Use one list for one collection of decisions.
- **Only the start and the end of a long document are read** for its details. An operative part in the middle of a very long document can be missed. Correct it in Review.
- **It compares, it does not decide.** Look at the decisions the agent cites before you rely on a comment, and open them with **Read source** or ask the agent for their reasoning.
