---
title: Cases
---

The **Cases** page is where you find any case in the project, open or closed, and start new ones. Its header says how many are open, such as `128 open across 3 case types`, and offers **New case** and **Get next case**. Every member of staff sees every case in the project, and the page updates itself as work moves.

## Finding a case

The tabs sort cases by who they are waiting on, each with its count.

| Tab | What it lists |
|---|---|
| **All** | Every open case. |
| **Waiting on people** | Open cases where a person or a queue holds a step, or an agent's question waits for an answer. |
| **Agents working** | Open cases where an agent is working a step. |
| **Waiting on client** | Open cases waiting on the client. |
| **Past deadline** | Open cases past a deadline. |
| **Closed** | Closed cases. |

While any cases are open, **Who the open cases wait on** heads the list. It shows a bar split between people, agents and the client, and a line such as "4 waiting on people, 2 with agents, 1 waiting on the client. 1 past deadline."

The filters narrow both the list and the tabs' counts:

- **Search by number, title or file name** matches the case number, its title, its summary values and the names of its files. It searches once you have typed two characters and paused.
- **All case types**, or one case type.
- **All stages**, or one stage of the picked case type.
- **Only mine and my queues** shows cases with a step you hold, or a step you may take from one of your queues.

The page address remembers the tab, the filters and the case you are previewing, so you can share a link to exactly that view.

### What a row shows

| Column | What it shows |
|---|---|
| **Case** | The case number and its title. A case that a step's rejecting outcome marked wears a red **Rejected** label. The case's page and its preview say which step and outcome, such as "Rejected: Approve ended with More info". It goes when that step is taken up again. |
| **Summary** | The first of the case type's summary values, such as the amount. |
| **Stage** | The case's stages as a bar, with the current one named. |
| **Now** | Each open step and who holds it. That can be a person (you appear as **You**), an agent that holds it, or a queue. It can be an agent at work, with what it is doing, such as `Document checker · working`, or the client, with the day of the wait, such as `day 2 of 7`. It can also be a third party, a system, or the process a case waits on, such as `Know your customer · KYC check`, which reads **A process** until Keel has tried to start it. A step no one holds reads **Unassigned**. |
| **Service level** | **Past deadline**, with how long ago, such as **Past deadline · 2 h**; **Past goal**; **Due today**; the time left to the deadline, such as **3 d left**; or **On time** when there is no deadline. While the case waits on the client, it reads **Waiting on the client**. |
| **Updated** | When the case last changed. |

Under the list, a count such as `20 of 128` tells you how many are showing, and **Show more** loads more.

### Export the list (supervisors)

A supervisor sees **Export** in the header, beside **New case**. It offers **CSV file** and **Excel file**. The file holds every case the list shows with the tab and the filters on screen, not only the rows loaded so far, one row each in the order of the list. Its columns are the list's facts: the case number, title, case type, version, stage and where it stands among the stages (such as `2 of 4`), status, resolution, the step it was rejected at, each open step with who holds it (a person, an agent, a queue, a process, the client, or **Unassigned**), the goal and the deadline, the service level, whether it is paused, the summary values, the file names and when it last moved. Times are in UTC.

The button reads **Exporting…** while the file is made, and the browser then saves it as `cases-` and the day, such as `cases-20261207.xlsx`. A list of more than 50,000 cases is refused with "The export holds more than 50,000 rows; narrow the filters." If Excel opens the CSV file in a single column, take the **Excel file**, or open the CSV with **Data**, **From Text/CSV**. Other members of staff do not see **Export**. Keel records each case in the file as exported by you, every time.

## The preview

Press a row to preview the case beside the list (or in a sheet on a phone) without leaving the page:

- Its title and summary, and its stages with their dates.
- **Now**: what the case is waiting on, with **Open case** and **Ask the case agent**, which opens the case on its [Case agent](/keel/business/case-agent/) tab. A closed case says **Closed**, and an open case with nothing pending says **Nothing waits now**.
- **Files**: the case's files, each with who added it and when. Press one to open the case on that file.
- **Latest activity**: what happened most recently, in plain sentences, newest first, and **Full history**, which opens the case's history.

![The Closed tab of the Cases page, with case MPA-000003 previewed on the right: its stages, Now with Open case and Ask the case agent, its Files and its Latest activity.](../../../../assets/screenshots/keel-business-cases.png)

## Starting a case

1. Press **New case**. The page asks you to "Choose the case type to start."

   ![The New case page: "Choose the case type to start.", with the case type Mortgage pre-approval.](../../../../assets/screenshots/keel-business-new-case.png)

2. Pick a case type, such as a loan request. Its start form opens, with the case type's required fields and any others its builders added.
3. Fill in the form and press **Start**. **Cancel** takes you back to the cases. A field its builders gave a default value opens filled in for you, such as your name; change it if it is not right.

The new case opens. The list offers every case type the project has published, except retired ones. If there are none, the page says **No case type to start**: "Cases start once the project's builders publish a case type." If every case type is retired, it says "Every case type of this project is retired."

A field that asks for a person or a queue shows a list to pick from: the people by name, in the queue its builders chose or on the whole staff, or the project's queues. The person or queue you pick decides, in some case types, who gets the step that follows.

If Keel refuses the form, the reason shows beside the field it concerns, or above the form. Don't worry about double clicks: pressing **Start** twice, or again after an error, never starts two cases from the same form.

Cases can also start without you. An [intake agent](/keel/builder/case-type-settings/#intake-agents) can start them, and so can another system your project's builders connect to Keel.

If your project uses the DMS, a case's page also lists the DMS documents linked to the case, and the people who work it can link more. See [DMS documents](/keel/business/open-case/#dms-documents).

## Get next case

**Get next case** hands you your next piece of work, just like **Get next** on the Work page, and opens its case. If nothing is waiting, it says **Nothing is waiting for you.** See [Get next](/keel/business/work/#get-next).
