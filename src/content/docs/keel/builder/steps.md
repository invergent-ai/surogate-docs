---
title: Steps and their contract
sidebar:
  label: Steps
---

A step is a piece of work that has to happen before the case moves on: checking a payslip, approving a loan, calling a credit bureau. An agent, a person, a queue or another system does it. Pick a step on the [board](/keel/builder/workflow/) or in a stage's flow, and its panel opens on the right.

The panel is the step's **contract**. It says who does the step, what they read, what they must hand back, what must be true when they finish, and where each outcome leads. People and agents work to the same contract.

## The panel

The panel's header shows the step's name, with a pencil to rename it, and these buttons:

- **Open agent**, for a step an agent works. It opens Studio's agents page in a new tab, where you change agents.
- **Test this step**, for a step an agent works, shown to editors and owners in a draft. See [Test an agent step](#test-an-agent-step).
- **Remove step**, the bin, for editors and owners. Keel asks **Remove *name*?** first, and tells you where the paths that led to the step will lead instead.
- The close button.

The step's card on the board names its kind: **Agent**, **Person**, **Agent with a person**, **System**, or **Vote** for a step decided by votes.

Under the header, the contract is split across four tabs:

| Tab | What it holds |
|---|---|
| **Who** | [Done by](#done-by), and for an optional action, **When it is offered** (see [Optional actions](/keel/builder/workflow/#optional-actions)). |
| **Fields** | [Receives](#receives), [May use](#may-use) for a step an agent works, and [Must return](#must-return). |
| **Outcomes** | [Allowed outcomes](#allowed-outcomes). |
| **Rules** | [Checks](#checks), [Maker-checker](#maker-checker), [Authority](#authority), [Service level](#service-level) and [Document template](#document-template). |

## Done by

On the **Who** tab, pick who performs the step: **An agent**, **A person or a queue**, **An agent with a person** or **A system**. If you change it later, Keel keeps the settings the new performer uses and drops the rest.

### An agent

- **Agent**: one of the project's agents, by name. You make and change agents in Studio; a new one shows up here when you come back to the window. The project's helpers, the case agent and the designer agent, are never offered (see [The project's helpers](/keel/builder/designer-agent/#the-projects-helpers)).
- **Raised hands go to**: the queue that gets the agent's questions when it needs a person.

![An agent step's Who tab: Done by An agent, Agent Payslip reader, Raised hands go to Intake.](../../../../assets/screenshots/keel-builder-step-agent.png)

The step needs both. Until you pick both, the panel says **Pick its agent to save it.** or **Pick where its raised hands go to save it.**, and nothing is saved.

The agent works the step in its own session. It gets the values of the fields the step reads, may use only what [May use](#may-use) allows, and must finish with one of the step's outcomes plus the fields that outcome requires. Keel also refuses an agent's result if it doesn't say where each value came from.

To see how the agent does on the step over time, open the [Agents page](/keel/builder/agents/#steps-it-works).

If the agent fails for good, people take over: the step opens as work in the **Raised hands go to** queue. The same happens to each of its steps that opens while a supervisor has the agent turned off.

### A person or a queue

- **A queue**: one of the project's queues. Its members see the step in the queue and claim it.
- **A person**: one person, found by name. Picking a person clears the queue.

When no person is picked, you can turn on **Decided by a vote**, which suits a committee. Set **Votes needed** and **Out of**, and the panel reads, for example, `2 of 3 votes decide`. Every member of the queue may vote once, choosing one of the step's outcomes. As soon as one outcome has enough votes, the step ends with it. A vote returns no fields.

![A vote's Who tab: Done by A person or a queue, A queue Committee, Decided by a vote on, Votes needed 2, Out of 2, and "2 of 2 votes decide".](../../../../assets/screenshots/keel-builder-step-vote.png)

Give every person step a queue or a person. A step with neither opens with nobody to work it: no one can take it in the business app, and a supervisor has to [move the case by hand](/keel/business/supervisors/#move-a-case-by-hand).

#### Taken from a field

A step can take its queue, its person, or both from the case when it opens, in place of a queue or a person you pick here.

- **Queue from a field**: one of the case type's **Queue** fields, then its text fields. The step opens in the queue the case holds in that field. Picking one clears **A queue**, and picking **A queue** clears it.
- **Person from a field**: one of the case type's **Person** fields, then its text fields. The step opens for that person alone, in the queue it names; the rest of the queue neither sees nor takes it. For each **Person** field it also offers **Manager of** it and **Head of the unit of** it, as the organisation chart of your DMS has them: the manager the chart names or, when it names none, the head of the person's unit (for the head of a unit, the head of the unit above). A step for "the initiator's manager" is **Manager of** a **Person** field the starter fills; Keel does not fill it, so the form must ask for it. With no chart, for someone the chart does not hold, and in a dry run or a scenario, which hold no chart, they name no one, and the step goes where it goes when it cannot be assigned.
- **Where it goes when it cannot be assigned**: a queue. It shows once either field is picked, and the panel says "Pick where it goes when it cannot be assigned." until you pick one. When the field is empty, holds a queue the project does not have, holds a person who is not on the staff, or names a person who could not complete the step (they made a step its maker-checker names, or their authority limit is below the amount), the step opens in this queue instead, for no one, and the case goes on. A supervisor, or a member of that queue, moves it on.

The step reads the field once, when it opens. Changing the field afterwards moves nothing. A step decided by a vote takes neither from a field: **Decided by a vote** is off while a field is picked, and picking a field turns it off. The same controls are on **Finished by** of an agent with a person.

### An agent with a person

The agent drafts the step and one person finishes it. The person sees the agent's draft in the step's form, changes what they need, and submits it. Keel checks the person, not the agent, against [maker-checker](#maker-checker) and [authority](#authority).

- **Agent** and **Raised hands go to** work as for an agent step.
- **Finished by**: the queue whose member finishes the step, or **A person**. It's never a vote.

![An agent with a person step's Who tab: Agent Underwriting agent, Raised hands go to Underwriting, Finished by Underwriting, and A person not picked.](../../../../assets/screenshots/keel-builder-step-agent-with-person.png)

If the agent fails, or is turned off when the step opens, the person works the step alone.

### A system

The step calls another system through one of the case type's [connections](/keel/builder/connections/), and copies values from the answer into fields. The quickest way to set one up is to describe the call to the [designer agent](/keel/builder/designer-agent/), for example "Look the client up in the DMS by their ID and keep the risk grade it returns", then check what it fills in. If you'd rather fill it in yourself, keep the other system's documentation handy:

1. **Connection**: pick the connection the call goes through. The other settings appear once you've picked one. If the list is empty, the panel says **The case type has no connections yet.** Add one on the **Connections** tab first.
2. **Method**: pick the kind of call the other system's documentation gives for what you want done.
3. **Path**: type where the call goes, after the connection's address, as the documentation gives it.
4. **Query**, **Headers** and **Body**: what the call sends, if the documentation asks for it. Type each as a JSON object of names and values, such as `{"channel": "web"}`, or leave the box empty. If the box can't read what you typed, it says **Write this as a JSON object.** and doesn't save it. To send the value of one of the case's fields, ask the designer agent to write it in.
5. **Outputs**: pick a field from **Add output**, then type beside it where its value sits in the other system's answer. The designer agent can fill this in too. Any field you add here is added to what the step returns.
6. **Accept statuses**: answer codes that don't mean success but that the step should still treat as an answer, such as `404, 409`. Type them as numbers, separated by commas.
7. **Timeout (seconds)**: how long one call may take, in whole seconds. Leave it blank to use the connection's timeout.
8. **When it fails for good**: **Fail the case**; **Send to a queue**, then pick the **Queue** whose people complete the step by hand; or **Go to**, then pick where the case **Goes to** in the flow.

Credentials never go in a step's call; they belong to the connection. Keel retries a failing call before it gives up for good, and the connection's **Idempotency-key header** lets the other system tell a repeated call from a new one.

## Receives

On the **Fields** tab, **Receives** shows the fields the step reads, as chips. A file field is marked `· file`. A chip's × removes it, and the **Add** menu adds another. With none, it says **It reads no fields.** An agent gets these values when it starts.

![A person step's Fields tab: Receives Applicant, Loan amount, Term and Property value; Must return four fields, each with its type, Required and its switch, and Edit form.](../../../../assets/screenshots/keel-builder-step-person-fields.png)

## May use

**May use** is on the **Fields** tab, for steps an agent works. It lets you keep an agent on a short leash for one step: a payslip reader doesn't need web search, for example. Each list starts with everything the agent has, such as **Everything Payslip reader has**:

- **Tools**: the agent's tools, as Studio lists them;
- **MCP servers**: the agent's MCP servers;
- **Knowledge**: the knowledge bases the case type grants on its [Settings tab](/keel/builder/case-type-settings/#knowledge), shown as **Everything the case type has**.

Press **Narrow** to keep only some, then add them one at a time from the **Add** menu. The list names what it leaves out as **Not allowed**. **Use everything** removes the narrowing. "A step can narrow these lists, never widen them."

For tools the agent reaches by a prefix, type the tool's name and press **Add**. Keel refuses a name that matches none of the agent's tools.

## Must return

**Must return**, on the **Fields** tab, lists the fields the step writes, one row each, with the field's type and whether it's required: **Required**, **Required for** some outcomes, or **Optional**. The row's switch makes a field required whatever the outcome, and its × removes it. The **Add** menu adds another. **Edit form** opens the step's form on the [Forms tab](/keel/builder/forms/).

A vote reads **A vote returns no fields.**

## Allowed outcomes

Outcomes live on the **Outcomes** tab. They're how a step finishes, and they decide where the case goes. Each outcome has a **Label**, the words people and agents see, and **Leads to**, where the case goes next:

| Choice | Where the case goes |
|---|---|
| A node's name | That node of the same stage. |
| **Next stage:** *name* | The next primary stage. |
| **Done** | Shown instead of Next stage after the last primary stage, and after an alternate stage: the case closes as `completed`. |
| **Stage:** or **Alternate stage:** *name* | The start of that stage. |
| **End of this path** | This path stops. The case goes on along its other paths. |
| **Action:** *name* | Starts that optional action. |
| **Closed:** *resolution* | The case closes with that resolution. |
| **Close as…** | Asks for a new **Resolution**, such as `Approved`, then **Close as**. |

When the step writes fields, each outcome also lists the fields it **Requires** beyond those that are always required, or **Nothing more.** Its **Add** menu adds one. For example, a **Decline** outcome might require a reason that **Approve** doesn't.

Each outcome also has a **Counts as rejection** switch. Switch it on for an outcome that turns something down, such as **Ask for more information** or **Decline**. A case that a step ended with such an outcome shows a red **Rejected** label in the [Cases](/keel/business/cases/#what-a-row-shows) list, in [Work](/keel/business/work/#what-a-row-shows), on the case's page and beside the case's DMS documents, until that step is taken up again. Taking it up again removes the label; a later rejecting outcome of another step replaces it. The switch applies to the cases that run on the version you publish it in, and to cases moved to that version: a case still on an earlier version shows no label. Viewers see the switch but cannot change it.

When a step in a stage has two or more outcomes, **Main path** picks the one the board follows: "The board follows this outcome to the next step."

To add an outcome, type a label in **Name an outcome** and press **Add outcome**. A step always keeps at least one outcome.

For a step an agent works, a box **If the agent needs a person** says where its questions go, such as **Raised hand goes to the Intake queue**: "Change it under Done by."

![An agent step's Outcomes tab: the outcome Extracted leading to Check affordability, Requires Nothing more., the box If the agent needs a person, and Name an outcome with Add outcome.](../../../../assets/screenshots/keel-builder-step-agent-outcomes.png)

## Checks

Checks, on the **Rules** tab, are conditions that must be true when the step completes. Each has a **Condition** and a **Message**. The condition is a short expression over the case type's field names, as they'll stand with the step's values included, such as `amount <= 250000.0`. The designer agent can write one for you from a sentence such as "the amount is at most 250,000". When a condition doesn't hold, Keel refuses to complete the step and shows the person your message.

Press **Add check** to add one. With none, it says **It has no checks.** The dry run reports any condition it can't read.

![A person step's Rules tab: a check with its Condition and Message and Add check; Maker-checker with Anyone may do it.; Authority with Amount field and Scope; and Service level.](../../../../assets/screenshots/keel-builder-step-person-rules.png)

## Maker-checker

Maker-checker, on the **Rules** tab, makes sure the person who checks the work isn't the person who did it. List the earlier steps whose doers may not do this one: "Someone other than whoever did" each of them. Pick them from the case type's other steps with the **Add** menu. With none, it reads **Anyone may do it.** For a vote, the voters count as its doers.

## Authority

An authority check, on the **Rules** tab, stops people from approving amounts above their limit. It needs both:

- **Amount field**: a whole number or decimal field of the case type;
- **Scope**: a name for the kind of authority, such as `lending`.

Until both are set, the panel says **An authority check needs its amount field and its scope.** Whoever completes the step, or votes on it, needs a limit in that scope at least as large as the amount, counting the step's own values. Someone with no limit in the scope is refused. Supervisors set limits on the business app's [Team page](/keel/business/supervisors/#authority-limits). **Clear** removes the check.

## Ruling

**Rules on the case**, on the **Rules** tab, marks a step whose completion rules on the case: "Whoever completes this step has ruled on the case: they cannot rule on another case of the same procedure." Only a step one person completes can be marked: an agent's, a system's or a vote's cannot.

A case type names its procedure under **Procedure field** in the [Allocation](/keel/builder/case-type-settings/#allocation) section: cases with the same value there are one procedure. When a ruling step opens on a case, Keel looks among the other cases of that procedure for the people who completed a ruling step on them. If one of them may take the new step, as its person or as a member of its queue, Keel warns on the step and on the case, and writes it to the case's history. Nothing stops them: the warning is for the people who decide. Keel notes it when the step opens, only for cases it allocated.

## Service level

The service level, on the **Rules** tab, sets how long the step should take: a **Goal** and a **Deadline**, each a number and **Minutes**, **Hours** or **Days**. A goal without a deadline isn't saved: "A service level needs a deadline."

Once there's a deadline:

- **Count business time**, when the case type has a calendar, counts only working time. It's on by default.
- **Past the deadline, escalate to** picks a queue. When the deadline passes, an escalation opens there, and the step stays with whoever is working it.

**Clear** removes the service level.

## Document template

A step can name the **Default template** its documents are made from: the name the DMS gives the template, such as `Notice of refusal`. "When a person generates a document on this step, this template is picked first. Leave it empty to pick from the DMS's library." A person who works the step and presses **Generate document** on the case page finds the template already picked, and may pick another. **Clear** takes the name away. Keel does not check the name against the DMS: a name the DMS lacks is simply not picked. See [Generate a document from a template](/keel/business/open-case/#generate-a-document-from-a-template).

## Test an agent step

**Test this step** runs the step's agent once on inputs you give, without a real case, so you can see how it behaves before you publish. Editors and owners find it in a draft, in the panel header of any step an agent works.

1. Press **Test this step**. The dialog **Test *step*** says: "Runs the agent as it is published now on this step as the draft has it, with the inputs you give. It touches no case. It runs without terminal, process or browser tools, and without MCP servers unless you let it use them."
2. Fill in the step's inputs, the fields it reads. Add files to its file fields.
3. Tick **Let it use its MCP servers** if the test needs them.
4. Press **Run the test**. While the agent works, the dialog says "The agent is at work on these inputs.", with **Stop**.

When the test ends, the dialog shows how it went: the outcome the agent finished with or the hand it raised, the results of the step's checks, anything Keel refused, how long it took, what it cost, and the agent's version, with the agent's session beside it. **Test again** takes you back to the inputs as you left them, except the files, which you add again. If you close the dialog while the test runs, Keel asks **Stop the test?**: "Closing stops the agent's run."
