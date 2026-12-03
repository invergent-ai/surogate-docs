---
title: Flows
description: The logic flows, contracts and named values the portal runs, and running each flow's tests.
---

**Flows** shows administrators the [logic flows](/portal/sites/flows/), contracts and [named values](/portal/sites/values/) the portal is running now. From this page you can run their tests, and make or change each one: see [Make or change a flow](#make-or-change-a-flow), [Make or change a contract](#make-or-change-a-contract) and [Make or change a named value](#make-or-change-a-named-value). Developers can also write them in the site's configuration: see [Developer: Logic flows](/portal/developer/flows/).

## Logic flows

Each flow shows its name and id, the contract it implements, and its inputs and outputs written as `name: type`. A `?` marks an optional one.

## Run tests

**Run tests** runs the flow's tests one after another and marks each one **Passed** or **Failed**, with the reason it failed. **Open** shows the outputs a test produced and its log. A flow's tests stop after 30 seconds, and any left over are listed as not run. You can't run a flow that has no tests from here.

## Make or change a flow

Press **New flow** to make one, or **Edit** to open one. If a flow, contract or value has problems in its file, or was written by hand in a shape the console can't draw, it is listed under **Not running**, with **Edit**.

The editor has three tabs.

- **Settings:** the id (lower-case letters, digits and hyphens, which you can't change once saved), the name and description in each language, and **Follows a contract**, where you pick a contract's inputs and outputs or give the flow its own. The flow's own **Inputs** and **Outputs** are rows, each with a name written like a variable's, a type, whether it **May be left out**, and a note.
- **Steps:** **Starts at** names the first step. The map shows how the steps lead to one another, in columns from the start. A step that nothing leads to sits apart, under **Nothing leads here**. Click a step, on the map or in the list, to open it. Each step has:
  - a name. If you change it, every step that leads to it is updated too.
  - a type: **Actions**, **Decision** or **End**.
  - For **Actions**, an action list, built the same way as a form's [steps](/portal/console/forms/#steps), and **Then**, which names the next step.
  - For **Decision**, a set of ways, each with an **If** condition and the step to **go to**, plus **Otherwise** for when no condition holds. If there is no **Otherwise** and nothing matches, the flow fails.
  - For **End**, an expression for each output. A `*` marks an output it must give.

  **Add a step** adds a step of the type you choose. If you remove a step, every step that led to it now points at a step that's gone. The editor flags each one so you can choose again.
- **Tests:** the flow's tests. Press **Add a test** to add one, and click a test's name to open it:
  - its **Name**, and who it **Runs as**: a visitor, or a person with an id, a name, an email and roles.
  - **Inputs**: tick **Give** for each input the test provides, and write its value. An input marked `*` is required. If a value doesn't match its input's type, the editor tells you, because the run would refuse it.
  - **It expects**: either these exact outputs (`"5"` is not `5`), or that the flow fails.
  - **More**: the values it pins, its own records by model, its own files by folder, and the answers its web calls get, by connector, method and path.

  When you rename an input or an output, the new name is carried into the tests and the ends. Save the flow, then press **Run tests** here on the Flows page.

  ![The Tests tab of the flow Building permit fee: the test "locuință de 100 m² la tariful întreg" open, run as a visitor, with its inputs suprafata 100 and tip locuinta given, expecting these outputs, starting with total.](../../../../assets/screenshots/portal-flow-tests.png)

![The flow Building permit fee's Steps tab: Starts at verifica, and the map: the decision verifica leads to four action steps, invalid, standard, anexa and comercial, which all lead to calcul, then to the end final. Under the map, the steps listed one by one.](../../../../assets/screenshots/portal-flow-edit.png)

The editor checks each field as you type and shows any problem right there. **Save** waits until everything is fixed, and above the tabs the editor tells you what it still needs and which tabs have problems. A problem in another file, such as an endpoint that calls the flow without an input it now needs, is listed above the tabs with that file's name. **Remove** takes the flow away, after asking you.

## Contracts and values

**Contracts** lists each contract's inputs and outputs. **Named values** lists each value with what it is (an expression, a flow's outputs, a web call's answer or a collection's entries), who it is kept for, and for how long. Each one has **Edit**.

## Make or change a contract

Press **New contract** to make one, or **Edit** to open one. A contract has an id (lower-case letters, digits and hyphens, which you can't change once saved), a name and description in each language, and its **Inputs** and **Outputs**, written the same way as a flow's own.

Every flow that follows the contract takes these inputs and gives these outputs. So if a change would leave such a flow wrong, the console refuses it and lists the flow's problems above the form, with its file's name. **Remove** takes the contract away, after asking you.

## Make or change a named value

Press **New value** to make one, or **Edit** to open one:

- **Name:** how pages, forms and flows read it, as `values.<name>`. Use letters, digits and `_`, and start with a lower-case letter. You can't change it once saved, and a word such as `in`, `true` or `null` can't be a name.
- **Label** and **Description** in each language.
- **Kept for:** the whole portal, each site, each person, or not kept at all. Below it you see what its expressions may read. **For how long** is in seconds, from 1 to 86,400. Leave it empty for 300.
- **It is:** one of these.
  - **An expression**.
  - **A flow's outputs**: the flow, and an expression for each of its inputs. A `*` marks one you must give.
  - **A web call's answer**: a web connector, the path and the query. A connector that signs in as each person can only serve a value kept for each person.
  - **A collection's entries**: a collection anyone may read.

![The named value values.cotaTaxa: its label and description in each language, and Kept for the whole portal, with what its expressions may read: locale, now, values.](../../../../assets/screenshots/portal-value-edit.png)

If a value reads another value that is kept for fewer people, or uses a connector it isn't allowed to, the editor tells you before **Save**, and **Save** waits until you fix it. You can't remove a value that a page, form, flow or value reads. The console lists whatever reads it, with its file.
