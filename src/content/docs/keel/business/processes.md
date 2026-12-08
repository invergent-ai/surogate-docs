---
title: Processes
---

The **Processes** page is where you find and start runs of the project's [BPMN processes](/keel/processes/). It lists every instance, running and ended, and its header offers **New process**. All staff see all of the project's instances, and the page keeps itself up to date.

![The Processes page: the Running tab, the Figures card with one row per process, and the list of running instances.](../../../../assets/screenshots/keel-business-processes.png)

An instance is one run of a process, such as one loan review. Its number, such as `P-000002`, counts across the project's instances of every process. Supervisors see the processes' [figures](#figures-supervisors) above the list. The [Overview](/keel/business/overview/) never counts instances among the cases.

## Figures (supervisors)

If you are a supervisor, a **Figures** card above the list shows how the project's processes did. Other staff don't see it, and a supervisor who is demoted while the page is open loses it. The list below is the same for everyone.

**Period**, beside the card's heading, offers **Last 7 days**, **Last 30 days** and **Last 90 days**, and opens on 30 days. The page's address keeps the period and the process, so a link to the page opens the same view.

With **All processes** in the filters, the card shows a table labelled **Processes**: a row for each process the project has published, by name, with its current version muted after it, such as `Loan review v3`. Its columns are:

| Column | What it shows |
|---|---|
| **Running** | The instances running now. |
| **Needs a supervisor** | The instances with an incident or a timer that could not fire, now: the count of the **Needs a supervisor** tab. |
| **Started** | The instances that started in the period. |
| **Finished** | The instances that completed or ended in the period. |
| **Failed or cancelled** | The instances an error ended, or that were cancelled, in the period. |
| **Median to finish** | The median time from start to finish of the instances finished in the period, such as `4.2 d`. `—` when none finished. |

A count of zero reads **None**. Under the table: "Running and needs a supervisor are as of now. The other figures cover the last 30 days." With no process published, the card says "No process is published in this project yet."

Press a process's name to pick it. The filter and the list narrow to that process, and the card shows its six figures as tiles (screen readers hear them as *Figures of Loan review*), with the same caption. **Finished** adds `28 completed · 2 ended` when any ended, **Failed or cancelled** adds `1 failed · 3 cancelled` when any failed or was cancelled, and **Median to finish** adds `90% within 4.2 d`. Under them is **Tasks**, a table of the process's tasks over all its versions:

| Column | What it shows |
|---|---|
| **Task** | The task's name. |
| **Waits on** | What the task waits for: **A person**, **An agent**, **A system**, **A case**, **A called process**, **A message**, **A signal**, **A timer**, **The first of its events** or **Its own tasks**. |
| **Open** | The tasks waiting now, such as `4`, or `4 · 1 past deadline`. |
| **Done** | The tasks that left in the period by completing, or by ending in a BPMN error. |
| **Median time** | The median time the done tasks took, from their start to their end. |
| **Met deadline** | Of the done tasks, the share that were not past their deadline, for a task with a service level. `—` for others. |
| **Waited to be taken** | For a person's task, the median time from the opening of its work item until someone took it, or until it closed when nobody took it. An item handed to a person when it opened counts as no wait. `—` for others. |
| **Waited to start** | For a person's task, the median time from the opening of its work item until the holder marked that they began (**Start work** on [Work](/keel/business/work/#start-work)), so it includes the time waited to be taken. A task nobody marked as started has none. `—` for others. |
| **Worked for** | For a person's task, the median time from the holder beginning it to finishing it, over the tasks that were marked as started. `—` for others. |
| **Incidents** | The incidents raised on tasks that left in the period. |

Under it: "Open is as of now. The other figures cover the tasks done in the last 30 days. A task that runs for each item counts each of its instances." A process with no task to measure says "This process has no task to measure." [Figures](/keel/processes/#figures) says what each figure counts.

While another period or process loads, the card keeps its last answer, dimmed. When Keel can't read the figures, the card says **The figures could not be loaded** with the reason and **Try again**. A read that takes too long says "The figures took too long to read. Try a shorter period." If a period or process can't be read, the reason, in Keel's words, and **Try again** replace the figures, and **Period** stays. Changing the list doesn't reload the card. Changing **Period**, picking a process or pressing **Try again** does.

## Finding an instance

The tabs sort instances by status:

| Tab | What it lists |
|---|---|
| **Running** | Instances that are running. This tab opens first. |
| **Needs a supervisor** | Instances with a task that holds an incident, or a timer that could not fire. |
| **Completed** | Instances that reached their end. |
| **Ended** | Instances a terminate end event stopped. |
| **Failed** | Instances an error ended that no boundary event caught. |
| **Cancelled** | Instances a supervisor cancelled. |
| **All** | Every instance, whatever its status. |

The filters narrow the list:

- **Search by number**: matches the instance number, such as `00012` or `P-0000`. It searches once you have typed two characters and paused.
- **All processes**, or one process, by name.

The address keeps the tab, the process and the search, so you can share a link to exactly what you see. The **Running** tab is the default, so the address leaves it out.

### What a row shows

| Column | What it shows |
|---|---|
| **Process** | The instance number and the version it runs on over the process's name, such as `P-000002 · v1` over `Loan review`. The whole row opens the instance. |
| **Status** | **Running**, **Completed**, **Ended**, **Failed** or **Cancelled**. An instance that needs a supervisor also shows **Needs a supervisor**. An instance that a task's rejecting outcome marked also wears a red **Rejected** label; hold the pointer over it to read which task and outcome, such as "Rejected: Review the loan ended with Decline". It goes when that task is taken up again. |
| **Started** | The day the instance started. |
| **Updated** | How long ago it last changed, such as `2 h ago`. A phone does not show it. |

Under the list, `Showing 25 processes` counts the rows shown, and **Show more** loads the next ones.

### Export the list (supervisors)

A supervisor sees **Export** in the header, beside **New process**. It offers **CSV file** and **Excel file**. The file holds every instance the list shows with the tab, the process and the search on screen, not only the rows loaded so far, newest first. Its columns are the instance number, the process and its key, the version, the status (**Running**, **Completed**, **Ended**, **Failed** or **Cancelled**), the incidents, the stuck timers, when it started and when it last changed. Times are in UTC.

The button reads **Exporting…** while the file is made, and the browser then saves it as `processes-` and the day, such as `processes-20261207.csv`. A list of more than 50,000 instances is refused with "The export holds more than 50,000 rows; narrow the filters." If Excel opens the CSV file in a single column, take the **Excel file**, or open the CSV with **Data**, **From Text/CSV**. Other members of staff do not see **Export**. Keel records each instance in the file as exported by you, every time.

With no instance in a tab, the page says **No processes here**. When Keel can't read the list, it says **The processes could not be loaded** with the reason and **Try again**. When it can't read the processes to pick from, the filters say "The processes to start could not be loaded."

## Starting a process

1. Press **New process**. The page asks you to "Choose the process to start."

   ![The New process page: Choose the process to start, with three processes listed.](../../../../assets/screenshots/keel-business-new-process.png)

2. Pick a process. Its start form opens, with the variables the process requires.
3. Fill in the form and press **Start**. **Cancel** goes back to the instances. A field that holds a list of items with several parts each shows as rows you add, remove and move, as [Your task, and Now](/keel/business/open-process/#your-task-and-now) describes.

The instance opens on its page. The list shows every process the project has published whose current version can start. With none, the page says **No process to start**: "Processes start once the project's builders publish one."

A link to a process that is not among those you may start says **This process cannot be started**: "It is not among the processes that may start." **Choose a process** lists them. A process that requires nothing says "This process asks for nothing to start." and shows **Start** and **Cancel** without a form.

If Keel refuses the form, the reason shows beside the field it names, or above the form when it names none. An empty required field shows **Required.** beside it, and nothing is sent. You can't start two instances from the same form by accident: pressing **Start** twice, or again after an error, starts only one.

Instances also start without you. A case's [process node](/keel/builder/flow-nodes/#processes) can start one, and so can another system connected to the project.

## What the page does not offer

An instance is not a case, so some case features are missing here. The list has no **Get next**, because the Work page's [Get next](/keel/business/work/#get-next) serves process tasks as well. An instance has no files, no **Follow** and no re-run. See [An open process](/keel/business/open-process/).
