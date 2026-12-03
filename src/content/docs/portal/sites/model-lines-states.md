---
title: Lines, values from other records and states
description: A record with lines saved together, a value taken from last month, states with moves and a log, and figures worked out over a whole year.
---

This page carries on from [Calculated fields and checks](/portal/sites/model-logic/). It covers records made of a header and lines, values taken from other records, the states a record goes through, and figures worked out over many records. You set everything in the model editor, under **Data**.

## Lines

A report with one row for each kind of waste is a record with **lines**. The header is one model and the lines are another, and the lines belong to the header. A line cannot exist without its header, deleting the header deletes its lines, and a line has the rights and the lock of its header.

To set it up:

1. In the model of the lines, on the field that links to the header, tick **The records of this model are lines of the model it links to**.
2. In the model of the header, open the **Lines** tab, tick **This model has lines**, and choose the model of the lines.
3. Choose where the rows come from:
   - **Fixed**: one line for each record of a list, such as the active waste codes, in the list's order. The portal makes the lines when the header is made. People can't add or remove them, and can't change a line's code. A code switched off later is not added to new records, and records that already have it keep it.
   - **Free**: people add and remove the rows, with an optional minimum and maximum number.

![The Lines tab of the report: its lines are the records of the model of lines, one for each active waste code, in the order of the codes.](../../../../assets/screenshots/portal-model-logic-lines.png)

A person who may change only their own reports can add, change and remove the lines of their own reports, and nobody else's. A line's history and archive are its header's. Whoever may see the header's history sees its lines' history too, and a header archived with its lines brings all of them back when it is restored. A line that was removed on its own before stays removed.

A header's calculations can read its lines (`sum(lines.map(l, l.cant_g))`), and a line's calculations and rules can read their header (`parent.luna`). Writing one line works out the header again in the same go. The header and all its lines are saved together or not at all. If one line is refused, nothing is written, and each problem names the line and the field.

Over the API, you send a header with its lines in one call. See [Developer: Data models](/portal/developer/data-models/#logic-in-a-models-file).

## A value taken from another record

A field can take its value from another record when the record is opened or saved: an opening stock from last month's closing stock, say, or a name from the first report of the year. Tick **Take its value from another record** in the field's **Behaviour**, and set:

- **Take it from the model**, and how records match: pairs of a field of that model and an expression of this record it must equal, such as `fisa.luna` equal to the month before;
- the **field to take**, or an expression over `source`;
- the **value and words when there is no such record**, which a form shows, such as "No report for the previous month. Opening stock = 0";
- the **states** in which it follows its source. If you leave this empty, it follows until the record is checked;
- a yes-or-no field that records that the value was **written by hand**.

![A field that takes last month's closing stock: the model, how the records match, the field taken and what is said when there is none.](../../../../assets/screenshots/portal-model-logic-prefill.png)

The people who write the record cannot change a value taken from another record, in any state, even when there is no record to take it from. A person named in **Who may change it** can write over it. The value they write is kept, the flag records it, and later changes to last month no longer replace it. Writing the taken value back in makes the field follow its source again.

Once a record is checked, its value stops following, and a change to last month leaves it as it was. The record is still told about it, though. If last month changes after this month was submitted, the portal works out the submitted record again straight away and adds a warning to its count of problems (where the model keeps one), saying the value no longer matches last month. The value itself stays as it was submitted.

## States and moves

A record can go through **states**: a draft, submitted, accepted, to be corrected. You set them on the **States** tab.

![The States tab: the states of a report, who may change it in each, the ones that are checked, and a move with its button, the states it leaves and who may make it.](../../../../assets/screenshots/portal-model-logic-states.png)

- **Field that holds the state**: a text field. Only the portal writes it, and every record starts in the **initial state**. Optional fields keep **when it was submitted** and **who submitted it** each time the record enters a checked state.
- Each state has a name in each language, **who may change the record in this state**, and whether it is **checked**. Where nobody is named, nobody changes the record except through the moves. In a checked state, only the people named may delete it.
- Each **move** is a button for whoever may make it. It says where it goes, the states it leaves, **who may make it**, an optional condition, and whether it **asks for a comment**.

Entering a checked state counts as submitting. The portal then applies every check set to count on submission, and every required field of that kind. If one fails, the move is refused with the full list of problems, and the record stays where it was. A draft that lacks them can still be saved.

A move can go together with changes. **Submit** saves the values and moves the record in one go, or does neither. The state cannot be written any other way. The lock applies to moves too: once it holds, only the people it lets through can move a record.

Going back to an older version of a record, and bringing an archived record back, are changes like any other, so the lock and the state apply. A submitted record cannot be taken back to its draft by going back to an old version, because only a move changes its state. What the portal works out itself, such as the calculated fields and the state, is not copied from the old version. A record is brought back from the archive only where a delete would have been allowed.

Every move goes into a **log**: who made it, when, from which state to which, and the comment. Where the model also keeps the history of its records, each of these writes makes a version (a header's version includes its lines), a delete archives the record and its lines, and the version made by a move into a checked state is sealed, so it can no longer change.

![The log of a report: submitted by a person, then the correction asked for by someone else, with the comment.](../../../../assets/screenshots/portal-model-logic-transitions.png)

A form's, flow's or job's action list can make moves with the action **Change the state of a record**, with the rights of the person it runs as. Developers: see [Developer: Data models](/portal/developer/data-models/#logic-in-a-models-file).

## Figures over many records

A calculated field can be worked out over other records, such as the twelve months of a year or the reports of a unit. In **Calculated value**, tick **Calculate over other records**, choose the model and how its records match this one (the same unit and the same year, say), and write the calculation over `set`, the records found:

```text
avg(set.map(r, r.kg_pat_luna))
```

Use **Calculate only when** for what must be true first, for example that all twelve months are there and submitted. Until it is, the field is empty. To look a value up in a list of thresholds, use `records.list(…)` and `between(…)`. That way the thresholds are written once, in their own model, and every model that needs them reads them from there.

![A yearly average worked out over the twelve reports of the unit's year, only once all twelve are submitted.](../../../../assets/screenshots/portal-model-logic-rollup.png)

The portal works such a field out again whenever one of the records it reads is written, deleted or moved to another state. When a month goes back to be corrected, the yearly figure is emptied, and it returns once the month is submitted again. Deleting a report also works out again the figures that added up its lines. The portal writes these fields even on checked or locked records, but on a checked record it writes only these figures and the fields worked out from them. The rest of a submitted record stays as it was submitted.

One change works out only so many other records at once. When it reaches more, the rest wait for **Recalculate**, and the [Log tab](/portal/sites/model-logic/#the-log-of-a-model) notes that some were left.

Changing a list of thresholds does not change any figure on its own. **Recalculate** in the model editor works them all out again, for every record or for those with one value in a field. It goes through a thousand records at a time until none are left, then tells you how many it worked out and how many it could not. The ones it could not are in the Log tab.

![The Recalculate section of the model editor: a field and a value to limit it, and the button.](../../../../assets/screenshots/portal-model-logic-recalculate.png)

The action **Recalculate records** does the same from an action list, so a [scheduled job](/portal/sites/jobs/) can run it every night.
