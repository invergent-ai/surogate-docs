---
title: View, edit and keep versions
sidebar:
  label: Viewing, editing and versions
---

For staff who work on a document's file: viewing it, checking it out, adding versions, going back to an older version and comparing two.

## View a document

The viewer on the document page shows the file page by page. Use **Zoom in** and **Zoom out** or the zoom list to resize, the page box to jump to a page, and **Full screen** to fill the window. If you opened the document from a search result, the matches are highlighted and a bar counts them.

If your institution has an online editor for office files, **Edit online** opens the file in it, inside the DMS, and **Close the editor** takes you back to the document. Your administrator can tell you whether you have it.

## Check a document out

Check a document out when you want to work on it without anyone else changing it. **Check out** locks it, and the page shows "You have checked this document out…". **Return** releases the document, and **Cancel the check-out** releases it unchanged. If someone forgets to release a document, an administrator can unlock it.

![A document checked out by the person who works on it](../../../../assets/screenshots/dms-checkout-bar.png)

## Versions

The **Versions** tab lists every file of the document, newest first, with who saved it and their comment. **New version** adds one. For each version you can **View** it, **Download** it, press **OCR** to read its text again, **Add a label** such as "final" and **Add a signature file**. **Go back to this version** makes an older version the current one. A version made by **Anonymize** is listed as **Anonymized**, and the version before it stays the original, unchanged ([Anonymizing documents](/dms/work/anonymization/)).

Next to **Download**, in the viewer and on each version, **Download as** offers the file in other formats: a **PDF**; a **Searchable PDF/A** (created when you choose **Make the PDF/A copy**); a **Word (.docx)** file with the text in reading order; or **JSON** with the document, its text and the data read from it. If a format does not suit the version, the menu says why: a Word file needs text that has been read, and a signed PDF has no PDF/A copy. For a document that came from a capture, the Word and JSON files of its first version also include the data read at capture. See [Capturing documents](/dms/work/capture/).

![The Versions tab: three versions of a contract, the current one labelled final](../../../../assets/screenshots/dms-versions-tab.png)

## Compare two versions

On a version, **Compare with the previous version** shows what changed in the text read from the two files: additions in green, removals in red and struck through.

![Comparing versions 1 and 2 of a contract](../../../../assets/screenshots/dms-versions-compare.png)

You can edit a document and add new versions only while it is a draft or validated. An approved document takes one more kind of version, the signed scan ([below](#add-the-signed-scan)); it stays approved.

## Add the signed scan

A document that was approved and then signed by hand on paper, such as a contract with signatures and stamps, can be given the scan of the signed paper, so that the archive holds what was really signed. The scan is a new version, and the approved copy stays as it was.

1. Print the approved document and have it signed.
2. Scan it.
3. Open the document. It must be **Approved**, nobody else may have it checked out, it must not be open in the online editor, and you must be allowed to edit it.
4. Choose **Add the signed scan**, choose the file (one PDF, JPEG, PNG or TIFF), write a comment if you wish and choose **Add the scan**. The button stays grey until you choose a file.

The scan becomes the current version, and the document **stays Approved**: its state does not change, and the approved copy and the versions before it are kept. The Versions tab marks the scan **Signed by hand**. You may add a scan again, for example a better scan of the same paper. Any other state refuses with "A signed scan is added to an approved document only.", and a file of another kind with "The signed scan is a PDF or a JPEG, PNG or TIFF picture." Nothing is saved in either case.

A signed scan that arrives through a capture channel, such as a scanner or a mailbox, becomes a document of its own, as every capture does. It is not a version of the approved document and is not compared. To compare, add the scan on the document's own page.

### The comparison with the approved copy

Once the scan's text has been read, the DMS compares it with the approved copy, so that a swapped page or a changed figure does not pass unseen. Until it is done, the document page shows the pill **Being compared**. When the scan differs, the pill says **Differs from the approved copy** with two numbers, the words only the scan has and the words only the approved copy has, and **See the differences** opens the window with the two texts. A text that could not be compared shows **Not compared** and the reason: fewer than 20 words, or more than 20,000.

The comparison looks at words, not at lines or pages. It does **not** count line breaks, page breaks and the spaces between words, capital letters and accents, a letter that the reading got wrong in a word of five letters or more, a word split in two, fewer than six words added in one place (taken for a stamp, a footer or a registration stamp), and, for an approved Word file, the text of its headers and footers. It **counts** the words of the approved copy that the scan lacks and the words of the scan that the approved copy lacks. When the two numbers together reach 8 words, or the number your administrator set, the scan is a mismatch.

One figure changed by hand, such as 1.000 lei to 9.000 lei, is two words and stays below the limit. The pill is a help against a swapped or rewritten page, not a proof that two texts are the same. Each scan is compared with the approved copy, never with the scan before it. To compare a better scan, add it as a new scan.

When a scan differs, the person who added it and the person who made the document get a [notification](/dms/work/comments/#notifications), and every Keel case or process that holds the document is told ([Workflows and cases with Keel](/dms/work/workflows/#a-signed-scan-that-differs)).

## Approval mark versions

When a Keel flow puts a person's scanned signature or their unit's stamp on a document, the result is a new version labelled **Approval mark**, with the same file name. The version before it is kept. See [Approval marks and replies by e-mail](/dms/work/workflows/#approval-marks-and-replies-by-e-mail).
