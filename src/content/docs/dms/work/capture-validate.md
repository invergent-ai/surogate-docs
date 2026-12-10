---
title: Checking the data read from forms
sidebar:
  label: To validate
---

For staff who check what the DMS read from a filled-in form: how to correct a value, what to do with handwriting, and how to file a part that fails a check.

## The list

**Capture** › **To validate** lists the captures waiting for a person to look at the data read from a form. Each one needs attention for one of these reasons: **Data to check**, **Template not settled**, **Handwriting, reading off**, **Handwriting not read** or **Daily handwriting limit**. The columns and buttons are the same as in [To process](/dms/work/capture-inbox/#the-list).

![To validate with two captures whose data read from a form waits to be checked](../../../../assets/screenshots/dms-capture-validate-list.png)

Choose **Open** on a row. The sentence at the top tells you which part to look at, for example "Check the data read from part 1."

## The data read from a part

A part read with a template shows the template, such as **Template: Building permit application, version 4**, and under it the fields read from the form. Each field shows its label and the text that was read. When a check fails, a red sentence explains it, such as "The control digit of the CNP does not match."

![The data read from an application form: the personal numeric code fails its control digit and the handwritten date was read by machine](../../../../assets/screenshots/dms-capture-validate-part.png)

- **Show the zone** opens the page below the card and outlines the spot the value was read from. The sentence under the page names the zone.
- To correct a value, type the right one in the box, then leave the box or press Enter. The checks run again straight away. A field that fills a text field of the metadata lists the values already used, most used first, when you click in it, and a screen reader announces the list as "Values already used". Choosing one puts it in the box and sends it, so "Alfa SRL" is not filed a third way as "ALFA S.R.L.".
- You can also take the value from the page: choose **Select text** on the page, drag over the words, and drop them on the field. The field reads them according to its kind, so a date becomes a date and a number a number.
- Below the title, type and folder, the card shows the fields of the document type. Values the template found are already filled in; fill in the rest.
- When several templates fit the part, choose **Choose the template**, then **Try again**.
- A field may have been **looked up** in an outside source, and other fields **filled from what it found**. A filled field has no zone on the page, and says where its value came from: **Filled from the row found by “{field}”.** under it, with the name of the field that was looked up. A value that a flow's service answered says **Answered by the service.** Under the field that was looked up, when nothing was filled, the form says **The source found no row; nothing was filled.**, **The source gave several rows; nothing was filled.** or that the source did not answer. In these cases type the fields yourself.
- A field read with a pattern that the text does not hold stays empty and says "The text read does not match." Type the value yourself, as it is: what you type is kept as the value.
- If a check says **The value is not found in the outside source.**, the source has no such value. Check the value read, correct it if it was misread, or file the part as not conforming or confirm it with a reason. If it says **The outside source did not answer; check the value yourself.**, the source could not be asked, so nothing was filled: check the value yourself and type what the filled fields should hold. If it says **The value changed after it was looked up in the outside source.**, you changed the value after it was looked up. The filled fields still hold what the old value found, so check them against the new one.

![The page of part 3 with the zone of the handwritten date marked](../../../../assets/screenshots/dms-capture-ex-handwriting.png)

## Handwriting

If your institution has this feature, a model reads handwritten fields. Only the picture of that zone is sent, nothing else from the page. The value shows "read by machine" until you type it yourself, and a person always checks it. If the machine got it right, retype it in a different form, such as 05.11.2026 for 5.11.2026. Typing exactly the text already there sends nothing, and the field stays "read by machine". If reading is switched off, fails or has hit its daily limit, the capture says so and you fill in the field yourself. The reasons are listed in [Processing captures](/dms/work/capture-inbox/#when-a-capture-waits).

## File the part

- **File** files the part when every check passes.
- **File as non-conforming** files it even though a check fails. The document carries a mark saying so, with the checks it failed.
- **Confirm** is for a part you have checked whose failing check you know is wrong. It asks for a **Reason** of 3 to 500 characters and files the part as checked. The reason stays with the document.

If you choose plain **File** on a part that fails, it is refused with: "Part 1 does not satisfy the template's keys. File it as non-conforming or confirm it." Use **File as non-conforming** when the data is wrong and someone needs to fix it later. Use **Confirm** when the data is right and the check is too strict.

## The document afterwards

A document filed from a capture says in its header "Captured through Registry Office scanner on" followed by the date. A document filed as non-conforming shows **Not conforming at capture** and the checks it failed. Once someone has looked at it, they can choose **Mark as checked** and give a reason; the mark then reads "Checked at capture by" the person "on" the date.

![A document filed not conforming at capture: the mark, the check it failed and Mark as checked](../../../../assets/screenshots/dms-capture-doc-mark.png)

To find these documents, open **Search**, choose **Filters**, then **Capture**, then **Not conforming at capture**, or type `preluare:neconform` in the search box. See [Search](/dms/work/search/). Documents marked as checked drop out of that list. With **Download as** you can download the document as a PDF, a searchable PDF/A, a Word file or JSON; see [Versions](/dms/work/versions/).
