---
title: Viewing files and the formats the DMS reads
sidebar:
  label: Viewing files
---

For everyone who opens documents: what each kind of file shows in the page, which formats the DMS can read for search, and how the words of a search are marked in the file.

Files open in the page, next to the tabs of the document, without downloading them. Opening a file needs the same right as downloading it (**Reads documents**), and every opening is recorded in the audit log ([The audit log](/dms/admin/audit-log/)). Above the file, a bar shows its name, **Download**, **Full screen** and the controls of its kind.

## What each kind of file shows

| Kind | What you see |
| --- | --- |
| PDF | The pages, with text you can select. |
| Word, Excel, PowerPoint, OpenDocument and RTF files | The pages, as the document looks. PowerPoint files are shown as pages too. |
| Image (`.jpg`, `.jpeg`, `.png`, `.gif`, `.webp`, `.bmp`) | The picture as it was stored. |
| TIFF | Its pages, one under the other. |
| Video (`.mp4`, `.m4v`, `.webm`, `.ogv`, `.mov`) | A player with controls; you can skip to any point without waiting for the whole file. |
| Zip | The list of the files in it, each with its path, size and date. |
| Any other file the DMS could read text from (plain text, e-mail, XML, HTML and the like) | The text. |
| Anything else | The name, size and type of the file, and **Download**. |

### PDFs

The bar has **zoom out** and **zoom in**, a menu with **Fit width**, **Whole page** and 50% to 400%, and a page box: type a number and press Enter. A scanned PDF that has been read opens its copy with the text, so you can select and search the words; **Original file** shows the file as uploaded. A PDF protected by a password asks for it; the password stays in your browser.

### Word, Excel, PowerPoint and similar files

These files are shown as pages. The first time anyone opens a file, the pages have to be prepared, which can take a moment: the page says "The preview is being prepared." and checks again every few seconds. Meanwhile **Download** and **View the text** work. The pages are made once for each file, so the next person to open it sees them at once. When they cannot be made, the page says why (the file is protected by a password, it is too large, it cannot be read) and offers the download and the text. If your installation has no online editor, these files show **Download** and their text.

### Images and TIFF

The zoom goes up to 800%, and **Rotate** turns the pages by 90 degrees. A photo taken sideways stays sideways, so that the marks of a search sit on the words they belong to; use **Rotate** to read it. A TIFF shows its pages as they come into view.

### Zip files

**Download** next to an entry saves that file alone. An entry protected by a password, or a zip with more entries than your IT team allows to list (10,000 by default), cannot be downloaded singly: download the zip instead.

### Text

For files shown as text, the page shows the first 500,000 characters and says how many there are in all.

## Which formats the DMS reads for search

When a file is uploaded, the DMS reads its text so that you can search the content ([Search](/dms/work/search/)).

| Format | How the text is read |
| --- | --- |
| PDF | The text of the pages; a scan is read by character recognition. |
| Images: `.jpg`, `.jpeg`, `.png`, `.tif`, `.tiff`, `.bmp` | Character recognition. |
| Word `.docx`, `.doc`; Excel `.xlsx`, `.xlsm`, `.xls`; PowerPoint `.pptx`, `.ppt`; OpenDocument `.odt`, `.ods`, `.odp`; `.rtf` | The text of the document. |
| `.txt`, `.md`, `.csv`, `.tsv`, `.json`, `.log`, `.ini`, `.yaml`, `.yml`, `.html`, `.htm`, `.xml` | The text. |
| E-mail `.eml` | The headers and the body, and the files attached to the message and to the messages attached to it (two levels deep). |

Two things are not read: the text of a `.gif` picture is not indexed, and Outlook `.msg` messages are not supported (save them as `.eml`). A file whose text cannot be read is still stored and can be opened and downloaded; only its content is not searchable.

## Search words in the file

When you open a document from a search result, the words you searched for are marked in the file, whatever its kind, and a bar over the viewer says "1 of 3 matches". The arrows go to the previous and the next match, and **Hide the matches** removes the marks. Inflections and diacritics do not matter, as in the search itself. On a scanned page, the marks are boxes drawn where the word was read; a scan whose text is still being read says so, and the matches appear after that.

## A file in quarantine

A file that the monthly integrity check found damaged is not shown. The viewer says "The file is in quarantine", and only the people who investigate integrity incidents can open it until the incident is closed. The document itself is not deleted ([The document page](/dms/work/document-page/)).
