---
title: Capturing documents
sidebar:
  label: Capture
---

For staff who bring paper and files into the DMS: how to send pages from a computer, a phone or your own printer, what a capture is, and what happens to it before it becomes documents.

## What a capture is

A **capture** is a batch of pages on its way to becoming documents. It holds the files that came in (a scanned stack, photographs, a PDF, the attachments of a message) and the **pages** in them. The DMS reads the pages, divides them into **parts** (a part is the pages of one future document) and files each part as a document. You check its work and file whatever it left.

A capture can reach the DMS in several ways:

- **New capture**, a DMS page where you choose files or photograph the pages. It works on a computer and on a phone.
- A unit's **scanner** that saves into a shared folder, a **mailbox** the unit reads, or a unit's **virtual printer**, if your institution has set them up. See [Capture channels](/dms/admin/capture-channels/).
- Your own **virtual printer**, which any program on your computer can print to. See [My captures and My printer](#my-captures-and-my-printer).

## Who sees the Capture section

| Entry of the **Capture** section | Who sees it |
|---|---|
| **New capture** and **My captures** | People who hold **Uploads documents** somewhere, and people who hold **Process captures**. |
| **To process**, **To validate** and **Separator sheets** | People who hold **Process captures**. They see the captures of the units where they also hold **Access to documents with personal data**. |
| **Capture channels**, **Capture flows**, **Separator sheets** and **Capture templates** in **Administration** | People who hold **Manage capture** for the whole institution. See [Roles and permissions](/dms/reference/roles/). |

## Send a capture

1. Open **Capture** › **New capture**.
2. In **Destination**, choose your own channel or a unit's channel, for example **Registry Office desk**. Anything you send to your own channel shows up in **My captures**. Pick the destination before adding files: as the page warns, "The destination cannot change once the first file is chosen."
3. Drop the files on the page or choose **Choose files**. On a phone you can also **Take a photo** of each page. Files upload straight away, and the **Files** list marks each one "Uploaded" when it is done.
4. Check the **Pages**. Each page has buttons to rotate it, move it one place earlier or later, or remove it. A photograph shows as its own picture. A PDF shows numbered tiles until you send it; its page images appear on the capture's page afterwards.
5. Use the **One document** switch to decide how the pages become documents. On: all pages make one document. Off: each file makes its own document. Some channels start with it off.
6. Add a **Title** if you like. It is optional.
7. Choose **Submit**.

![The New capture page with three photographs chosen: the files, a tile for each page with buttons to turn, move and remove it, and the switch for one document](../../../../assets/screenshots/dms-capture-new.png)

If you try to leave the page with files you have not sent, it asks "Leave the page?" and warns that the unsent capture will be deleted after 24 hours.

## Separator sheets and labels

When you scan a stack of different documents, sheets placed between them tell the DMS where to cut. In **Capture** › **Separator sheets**, the **Plain separator sheet** just cuts the stack, and the document after it is filed as usual. A **profile** sheet, such as Applications, also sets the type and folder of the document that follows. Choose **Print**, enter the **Number of copies** (1 to 100; each copy is one page) and print at full size. Don't write on the sheets.

![The Print separator sheets dialog for the Applications sheet, with the number of copies](../../../../assets/screenshots/dms-capture-sheets-print.png)

A registration's **label** does the same job for a letter that has been registered: stick it on the first page and the part is linked to that registration. See [Print labels](/dms/work/registry-lists/#print-labels). For the details of how the DMS cuts a batch, see [Separator sheets and registration labels](/dms/admin/separator-sheets/#how-a-batch-is-cut).

## What happens next

The capture's page tells you in words where it stands:

| State | What it says | What you can do |
|---|---|---|
| **Uploading** | The files are uploading; submit the capture when you are done. | Add files and **Submit**. |
| **Waiting** | The capture waits to be processed. It says how many captures are ahead of it. | Wait. |
| **In progress** | Working on the stage it names, such as Reading or OCR. | Wait. The page refreshes. |
| **Needs attention** | A sentence says what is wrong and which part. | See [Processing captures](/dms/work/capture-inbox/#when-a-capture-waits). |
| **Ready to file** | Everything is ready; check it and file it. | **File all**, or check the parts first. |
| **Filed** | Filed as the number of documents it made. | Open the documents. |
| **Discarded** | Who discarded it, when and why. | A person who processes captures may restore it. |

### When a flow registers or asks a service

A flow may register what it files and may ask a service of your institution about each part ([Capture flows](/dms/admin/capture-flows/)). A capture then waits for you in these cases, each naming the part:

- **Part {n} could not be registered: {why}. Register it by hand, or skip the step.** The registry refused and says why in its own words, for instance that the person the flow files as may not register in that register or unit. The parts before it are registered already. Ask for what is missing, then choose **Try again**.
- **Part {n} cannot be registered by itself: {what}. Register it by hand, or skip the step.** What is missing is **no correspondent is known for it** (for example because the message came with no sender name), **the document has no type** or **no unit is named for it**. Open the registry and register the document by hand, choosing the correspondent, then choose **Try again**: a document you registered in that register is not numbered again. Or choose **Continue without Registration**, and the capture goes on with the document left unregistered.
- **The service did not answer. Try again, or skip the step.** The service could not be reached, or was slow, after the DMS asked several times. Choose **Try again** when it is back, or **Continue without Service call**, and the capture goes on with the parts as they were read. The fields the service would have filled stay empty, and the checks of the template may ask you to type them.
- **The service refused part {n} (status {status}). Fix the service, or skip the step.** The service will not take the part. Tell the person who runs it.
- **The service's answer for part {n} is not valid at {path}. Fix the service, or skip the step.** The service answered with something the DMS cannot use. Tell your administrator; you can also continue without the step and fill the fields yourself.

A unit's processors see its captures in **To process**. Captures you sent to yourself or printed appear in your **My captures**. A processor's daily work is described in [Processing captures](/dms/work/capture-inbox/).

## My captures and My printer

**My captures** lists the captures you sent to your own channel and those you printed to your own printer, with the filters **State**, **Channel** and **Reason**. You check and file these captures yourself, right there.

**My printer** adds a printer to your computer that sends pages to the DMS.

1. In **My captures**, choose **Create the printer**.
2. The card shows two addresses, the **Printer address** and the **https address**, each with a **Copy** button. They are shown only once, so save them now.
3. Add the printer to your computer following the card's steps for **Windows**, **macOS** or **Linux**. On Windows, paste the https address. On a Mac, paste the address into the **Address** field. On Linux, run the command the card gives, with the address in place of `ADDRESS`.
4. Print a document to it. An untitled capture appears in **My captures**, and its page shows the print's **Job name**.

![My printer right after it was made: its two addresses, shown once, and how to add it on Windows, macOS and Linux](../../../../assets/screenshots/dms-capture-printer.png)

If you lose the address, choose **Renew the address**. The old address stops working immediately, and you need to add the printer again with the new one.

![My captures with a statement filed from photographs and a printed reply that waits to be filed, and the card My printer after its address was hidden](../../../../assets/screenshots/dms-capture-mine.png)

## How long a capture's files are kept

Your institution sets how long a capture's files are kept. The documents made from them stay. Once the period is over, the capture's page says "The files of the capture were deleted on" followed by the date, and its pages can no longer be shown.
