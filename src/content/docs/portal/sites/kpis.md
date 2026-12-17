---
title: KPIs
description: Figures over a data model's records, as tiles and bars on a page, each person seeing the records they may see.
---

A [data model](/portal/sites/data-models/) can declare its KPIs: how many records there are, what they add up to, how they split by a field and how they move month by month. The portal shows them on a page as tiles and bars.

## What people see

A page of figures shows each of the model's KPIs as a tile when it is a single number, or as bars when it splits by a field or by a period:

![A page titled Request figures: the tiles Requests filed, 4, and Fees assessed, 6,239.00, then bars for the requests by status and by month.](../../../../assets/screenshots/portal-kpis-dashboard.png)

Screen readers get every figure as text: the bars are only decoration. See [Figures read as text](/portal/sites/accessibility/#figures-read-as-text).

## Declare them

You declare KPIs on the model. A KPI either counts the records or works out a sum, an average, a least or a most. It can also keep only some of the records, split them by a field, or follow them over time. A model has at most 12 KPIs, and each has an id of its own.

- A sum, average, least or most names a field that holds a number or an amount.
- A KPI can keep only the records whose filterable fields have given values, with at most 5 of these conditions.
- When you split by a filterable text or yes-or-no field, the KPI makes one bar for each value. The 10 largest are shown. Records with no value get a bar of their own, labelled with a dash.
- When you follow a KPI over time, it makes bars for the last 12 days, weeks, months or years, up to the current one. Weeks start on Monday, and periods follow UTC. The bars count by a date field, a date and time field, or when the record was made, which is the default.

You declare them on the model's **Figures** tab, under **Data**. Choose **Add figure**, then give its id, its label in each language and its **Measure**. **Bars** picks one figure, one bar per value of a field, or one bar per period, with the date it goes by. **Add condition** keeps only the records whose field has a given value. The editor offers only the fields that suit each choice.

![The Figures tab: the figures of the model cereri, each with its id, label, measure and bars.](../../../../assets/screenshots/portal-model-edit-figures.png)

Developers: see [Developer: KPIs](/portal/developer/kpis/#kpis-in-a-models-file).

## Show them

The portal's KPIs widget shows a model's KPIs, either all of them or the ones you name. A model can also make its own page of KPIs on a site, the same way it makes [its own pages](/portal/sites/listings/#a-models-own-pages-and-form).

On [Pages](/portal/console/pages/#the-portals-widgets), add **Figures** (the console's name for this widget) with **Add a widget…**, then fill in its settings in its row:

- **Data model**: the model whose KPIs it shows. It is required, and the list offers only models that declare KPIs.
- **Figures shown**: the KPIs to show. Leave them all unticked to show every one.

Developers: see [Developer: KPIs](/portal/developer/kpis/).

## What each person sees

Each person sees figures over the records they may see. Someone who may see every record sees totals over all of them. Someone who may see only their own records sees totals over their own. Where only owners see their records, a visitor sees nothing.

Amounts are shown with two decimals, and numbers are written the way the page's language writes them. A count with no records is 0. A sum, average, least or most over no records shows a dash, and an empty period shows no bar for an average, least or most.

Figures over every record are kept for a minute, so they can be up to a minute behind.
