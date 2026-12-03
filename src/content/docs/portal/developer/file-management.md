---
title: File management actions
description: The settings of the actions that copy, move and rename files, read their details, resize images, make and unpack ZIP archives, and exchange files with a server.
---

This page is the configuration behind [File management actions](/portal/sites/file-management/). That page explains what each action does for people, who can use it, and its limits.

You use these actions in an action list: a form's `actions` (`forms/<id>.yaml`), a flow, an endpoint or a job.

## Copy, move and rename a file

| Type | What it does | Takes |
|---|---|---|
| `copyFile` | Writes a copy of a file, in the same folder or another | `folder`, `name`, `toFolder`, `toName`, `replace` |
| `moveFile` | Writes the copy, then removes the file it came from | `folder`, `name`, `toFolder`, `toName`, `replace` |
| `renameFile` | Gives a file another name in its folder | `folder`, `name`, `toName`, `replace` |

- `name` and `toName` are expressions. `folder` and `toFolder` name folders.
- A file always keeps its extension. Copying a PDF as `report.txt` fails with "A file keeps its extension: .pdf.".
- If a file called `toName` already exists, the action fails with "A file of that name is already there.", unless you set `replace: true`. Only someone who can edit the folder may replace a file.
- Copying a file onto itself, or renaming it to its current name, fails with "The file already has this name.".
- If a move writes the copy but can't remove the original, it fails and says so. You then have both files, so remove the old one by hand.

## A file moved where it belongs

```yaml
- type: moveFile
  folder: inbox
  name: '"cerere-" + submission.id + ".pdf"'
  toFolder: approved
  toName: '"cerere-" + submission.id + ".pdf"'
```

- `folder` and `name`: the file to move.
- `toFolder` and `toName`: where it goes, and its name there.

A file renamed in its folder, replacing one of that name:

```yaml
- type: renameFile
  folder: reports
  name: '"draft.pdf"'
  toName: '"final.pdf"'
  replace: true
```

- `replace: true`: if a file named `final.pdf` already exists, it is replaced.

## Read a file's details

`fileInfo` puts a file's details in `vars.<into>` as `{ folder, name, size, type }`: its size in bytes and the type it is served as, such as `application/pdf`. If there's no such file, it puts `null` there instead. That lets an action list check whether a file exists before it makes one (see [The details of a file](#the-details-of-a-file)).

## The details of a file

```yaml
- type: fileInfo
  folder: reports
  name: '"raport-" + vars.month + ".pdf"'
  into: report
- type: copyFile
  condition: vars.report != null
  folder: reports
  name: vars.report.name
  toFolder: archive
  toName: vars.report.name
```

- `into`: where the details go, or `null` if there is no such file.
- The copy is made only if the report exists.

## Images

`resizeImage` makes a resized copy of an image, such as a small preview of a photo someone uploaded (see [A thumbnail of an uploaded photo](#a-thumbnail-of-an-uploaded-photo)):

- `width` and `height`: whole numbers from 1 to 4000, as expressions. Give at least one of them.
- `fit`: `inside` (the default) keeps the proportions within the width and height. `cover` fills the box, cropping from the middle. `contain` fits the whole image and pads the rest, white for a JPEG and transparent for other formats.
- `toName`: its extension sets the format: `.jpg`, `.jpeg`, `.png`, `.webp` or `.avif`.
- The copy is never larger than the original, and it is turned the right way up. If the width and height make a box larger than the image, the box shrinks as a whole and keeps its shape.
- You can resize JPEG, PNG, WebP, AVIF and still GIF images. An animated image, an image over 40 million pixels (16 million for AVIF), or any other file fails with a message saying why.

`imageInfo` puts an image's `{ width, height, format }` in `vars.<into>`, measured the right way up. If the file isn't one of these images or doesn't exist, it puts `null`.

## A thumbnail of an uploaded photo

```yaml
- type: resizeImage
  folder: photos
  name: '"foto-" + submission.id + ".jpg"'
  toFolder: thumbnails
  toName: '"foto-" + submission.id + ".webp"'
  width: "320"
  height: "320"
  fit: cover
```

- `width` and `height`: the box, here a 320-pixel square.
- `fit: cover`: the photo fills the square, keeping its middle.
- `toName`: a `.webp` name makes a WebP image.

## Files on a server

These actions exchange files with an FTP, FTPS or SFTP server through a [file server connector](/portal/sites/connectors/#file-servers):

| Type | What it does | Takes |
|---|---|---|
| `ftpUpload` | Sends 1 to 20 files of a folder to the server, each under its own name | `connector`, `folder`, `names` (a list), `remoteDir`, `replace` |
| `ftpDownload` | Fetches one file into a folder | `connector`, `remotePath`, `toFolder`, `toName`, `replace` |
| `ftpList` | Lists a directory of the server | `connector`, `remoteDir`, `into` |
| `ftpDelete` | Removes a file on the server | `connector`, `remotePath` |

- `remoteDir` and `remotePath` are expressions, relative to the connector's directory: names separated by `/`, never `.` or `..`. A path that climbs above the directory fails before the server is contacted.
- If the server already has a file with one of the names, `ftpUpload` refuses before sending anything, unless you set `replace: true`. Each file is sent under a temporary name and renamed once complete, so anyone reading the server never sees half a file.
- `ftpList` returns a list of `{ name, size, directory, modified }`, at most 1,000 entries. `modified` is a date when the server gives one clearly, and `null` otherwise.
- `ftpDownload` of an empty file fails, because the portal never keeps empty files.
- `ftpDelete` of a file that isn't there is not an error.
- The server's own messages are never shown. A failure says what went wrong in the portal's words, such as "The server refused the username, password or key."

## Files sent to a server and fetched from it

```yaml
- type: ftpUpload
  connector: registry
  folder: approved
  names: '["cerere-" + submission.id + ".pdf"]'
  remoteDir: '"incoming"'
- type: ftpDownload
  connector: registry
  remotePath: '"answers/raspuns-" + submission.id + ".pdf"'
  toFolder: answers
  toName: '"raspuns-" + submission.id + ".pdf"'
```

- `connector`: a file server connector.
- `names`: the files of `folder` to send.
- `remoteDir`: where they go, under the connector's directory.
- `remotePath`: the file to fetch. `toFolder` and `toName`: where it is saved.

## ZIP archives

| Type | What it does | Takes |
|---|---|---|
| `zipFiles` | Packs files into a `.zip` | `folder`, `names` (a list; every file of the folder when left out), `toFolder`, `toName`, `replace` |
| `zipNames` | Lists the files in an archive | `folder`, `name`, `into` |
| `unzipFile` | Writes each file of an archive into a folder | `folder`, `name`, `toFolder`, `into` (optional), `replace` |

- An archive holds 1 to 100 files, and its name ends in `.zip`.
- `zipNames` returns a list of `{ name, size }`, with each name as it appears in the archive, folders included.
- `unzipFile` puts the names it wrote in `vars.<into>`, in the archive's order.
- Without `replace: true`, a single file that already exists makes the whole archive fail.

## An archive packed and unpacked

```yaml
- type: zipFiles
  folder: reports
  toFolder: archive
  toName: '"rapoarte-" + vars.month + ".zip"'
```

- `names` is left out, so every file in `reports` is packed.
- `toFolder` and `toName`: where the archive is saved.

```yaml
- type: unzipFile
  folder: uploads
  name: '"documente.zip"'
  toFolder: received
  into: received
```

- `folder` and `name`: the archive.
- `toFolder`: where its files are written.
- `into`: the names written, in the archive's order.

## Who may do what

An action that changes files changes the portal, so a GET or public [endpoint](/portal/sites/endpoints/) can't use it. `fileInfo`, `zipNames` and `imageInfo` only read, so you can use them anywhere. The server actions all reach another computer, so none of them works in a GET or public endpoint, not even `ftpList`.

## Limits

- Each file you send or fetch can be up to 10 MB. A single `ftpUpload` sends at most 50 MB.
