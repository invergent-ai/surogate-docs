---
title: Capture templates
sidebar:
  label: Capture templates
---

A capture template teaches the DMS to read one kind of form and fill in the document's data for you. This page shows administrators how to draw one, try it and publish it.

## What a template does

A **capture template** describes one kind of form: where each value sits on the page, how the text there is read and interpreted, which document field it fills, and which checks it must pass. A capture read with a template takes its title and metadata from the form. Anything that does not conform is checked by a person before the document is filed; see [Checking the data read from forms](/dms/work/capture-validate/).

You make templates in **Administration** › **Capture templates**, which needs **Manage capture** for the whole institution. The list shows each template's **Name**, **Document type**, **Version** and **Active** state. A template that has never been published says "Not published".

## Make a template

1. Choose **New template**.
2. Write the **Name** and a **Description**, and choose the **Document type** whose fields the form's values will fill. The name must differ from every other template's, ignoring case and accents. The description and the type are optional.
3. Choose **Create**. The template's page opens.

On that page, **Save** keeps your changes as the **draft**. **Active (offered when a template is chosen)** switches the template on and off; a template that is off is never offered, and no capture is read with it. If someone else saved first, **Save** is refused and the page offers **Read the template again**, which discards what you typed.

Once a template has been published, its type cannot be changed.

## The sample and the zones

The template page shows the **Sample** on the left and the settings on the right. Choose **Upload the sample** and send a **blank** form, as a PDF or a picture. The page says "Upload a blank form, a PDF or a picture, at most 20 MB and 10 pages. A filled form would keep personal data in the template." Never send a filled form, because the sample is kept along with the template.

Until the sample's words are ready, the page says "The sample is still being read."

![The template Building permit application: the blank form with the zones of its fields, and the field Personal numeric code with its reading, interpretation and target](../../../../assets/screenshots/dms-capture-template-editor.png)

To place a zone, choose a field or a recognition text in the list on the right, then draw a rectangle on the page with the pointer. The page reminds you: "Choose a field or a recognition text, then draw its zone on the page." With a zone selected, the arrow keys move it, Shift makes each move ten times larger, and Alt with the arrows resizes it. Under the page, **The words in the zone:** lists the words the DMS read there. An empty zone, as on a blank sample, shows "The zone holds no word."

## The form, recognition texts and the code

- **Pages of the form** is the number of pages in the blank form. A part with fewer pages is never matched to this template automatically.
- **When a part does not conform** is **Waits for a person** or **Is filed with a mark**. It only matters where the channel or flow does not already ask a person; see [How a template is chosen](#how-a-template-is-chosen).
- **Recognition texts** are texts that always appear in the same place on the form. They tell a scan of this form apart from any other. Choose **Add a recognition text**, write the **Text**, choose its **Page of the text**, and draw its zone. **Use the text found** fills in the text with the words the DMS read in the zone. A scan matches when every recognition text is found in its zone, allowing for small reading mistakes.
- **The code on the first page starts with** is for forms that carry a bar code. Leave it empty if the form has no distinctive code.

## Fields

Choose **Add a field** for each value you want read. **Delete the field** removes one.

| Setting | What it does |
|---|---|
| **Label** | The name a person sees on the part. |
| **Key** | A short, unique name for the field: a lowercase letter, then lowercase letters, digits and underscores. Flows use the key to refer to the field. |
| **Page of the field** | The page of the form where the field sits. |
| **Reading** | **OCR**, for printed or typed text, or **Handwriting** (see [below](#handwriting)). |
| **Read the zone again** | For small print: the zone is cut out and read on its own, which takes longer. |
| **Interpretation** | How the text is interpreted; see the table below. |
| **Where the value goes** | **Nowhere**, **The document's title**, or a field of the document type. |

**Interpretation** has seven choices.

| Choice | Reads | Settings |
|---|---|---|
| **Text** | The text, with its spaces collapsed. | **Letters**: **Unchanged**, **Capitals** or **Small**; **Longest length**. |
| **Date** | A date written with dots, slashes or hyphens, such as 5.11.2026 or 2026-11-05, or a day, a Romanian month name (whole or short, such as noiembrie or noi) and a year. | None. The value is kept as year, month and day. |
| **Number** | Digits with a decimal sign and thousands separators. | **Decimals**. |
| **Amount** | A number and a currency word or sign. | The **Currency** to take when the text names none. |
| **Personal numeric code** | The 13 digits of a CNP. | None. |
| **Tax code** | The digits of a CUI, with or without the letters RO before them. | None. |
| **Value from a list** | The text, matched to the closest value of a list. | **List**: **The field's choices**, **The organisation's units** or **A list of my own**, with **The values, one per line**. |

When the text cannot be interpreted as asked, the part says so: "The text read is not a date.", "The text read is not a number." or "The text read does not match."

**Where the value goes** offers only document type fields that fit the interpretation: a date goes into a date or text field, a number into a number or text field, and so on. **The document's title** takes text only, up to 300 characters. A template with a field that does not fit its target cannot be published.

## Checks

To add a check to a field, choose **Add a check** and pick one of these.

| Check | Passes when | Message on the part when it fails |
|---|---|---|
| **Required** | The field has a value. | The field is required. |
| **Matches a pattern** | The whole text fits the **Pattern**. | The value does not have the required form. |
| **Length** | The length of the text is between **Least** and **Most**. | The value does not have the required length. |
| **Range** | A number, an amount or a date lies between **Least** and **Most**, both included. Dates are written yyyy-mm-dd. | The value is not in the required range. |
| **Control digit** | The control digit of a CNP or a CUI is right. | The control digit of the CNP does not match, or the control digit of the CUI does not match. |
| **Equal to another field** | The value equals that of the **Field** you choose. | The value is not the same as that of another field. |
| **One of the values** | The value is one of **The values, one per line**. | The value is not one of those allowed. |

Checks on an empty optional field are skipped. A part **conforms** when every check on every field passed, and does **not conform** when any one failed. A part read without a template is not judged. Patterns are matched against the whole text. Some kinds of pattern, such as a reference to an earlier group, are not accepted, and the page tells you when you save.

## Try

In the **Try** section, the page says "A try reads the saved draft and saves nothing." Under **Try it on**, choose **The sample**, or choose **A capture** and then the **Capture** and the **Part**. Then choose **Try**.

![A try of the template on part 3 of a capture: the recognition text found, and for each field the value, the text read and the checks](../../../../assets/screenshots/dms-capture-template-try.png)

The result says whether the part conforms: "Conforming: every check passes." or "Not conforming: at least one check fails." It shows how each recognition text matched, for example "The text “APPLICATION FOR A BUILDING PERMIT Example City Hall, Urban Planning Department” was found (100% alike).", and lists the **Value**, the **Text read** and the **Checks** for each field. A field read as handwriting, or read again from the zone, shows "The server reads it again when the capture is taken in.", because a try cannot run those readings. Before you publish, try the template on the blank sample and on a filled test form from your institution.

## Publish and versions

Choose **Publish** to make the saved draft the template's next version. Save first, because only the saved draft is published; otherwise the page says "Save the changes before publishing: the saved draft is what is published." If the draft has problems, **Problems with the draft** lists each one and where it is: a form with no field, a field on a page the form lacks, a target the type does not have, a value that does not fit its target, or a check that does not suit the interpretation.

**Versions** lists every version: "Version {n}, published by {name} on {date}. Fields: {fields}. Recognition texts: {anchors}." A version never changes and is never deleted. Each capture keeps the template and version it was read with, and a part read again with the same template keeps any values a person typed.

## How a template is chosen

For each part, the DMS goes down this list and uses the first template it finds:

1. The template the channel names in **Extraction** › **Template**, or the template the flow's **Extraction** step names. With **Automatic**, this step gives none.
2. The template the part's separator sheet profile names, or the one a person chose on the part.
3. A template whose **The code on the first page starts with** fits a code on the first page of the part.
4. An active template with recognition texts, all of which are found on the part's pages.

If two templates fit, the capture waits and names them both. Staff pick one on the part with **Choose the template**, then **Try again**. If none fits, the capture waits when **Required** is on; otherwise the part is read without a template. If the channel names a template that is off or has no version, the part waits regardless of what a person chose, until the channel names another template or that one is switched on again.

Two settings decide together whether a person is asked about a part that does not conform. The channel's or flow's **Validation by a person** decides first: **Always** asks about every part, and **When it does not conform** asks about the parts that fail. Only with **Never** does the template's **When a part does not conform** take over. A person is always asked about a part with a handwritten field.

## Handwriting

If your institution has this option, a field with **Handwriting** as its **Reading** is read by a model your institution connects. The model receives only a picture of the field's zone, never the rest of the page, the file name or the other fields. A person always checks the value, which shows "read by machine" until someone types it. Your institution sets a daily limit on these readings. If the reading is not set up, fails, or hits the limit, the capture waits and a person fills in the field; see [Processing captures](/dms/work/capture-inbox/#when-a-capture-waits). Try it on a filled test form from your institution before you rely on it. Models vary in how well they read handwriting, which is why a person always checks.
