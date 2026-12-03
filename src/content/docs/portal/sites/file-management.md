---
title: File management actions
description: Copy, move and rename files, read a file's details, and make, list and unpack ZIP archives in the portal's folders, from forms, flows, endpoints and jobs.
---

File management actions copy, move and rename files in the portal's [folders](/portal/console/files/), read a file's details, and make, list and unpack ZIP archives. A form can file what was sent into the right folder, a job can pack a month's reports into one archive, and an endpoint can unpack an archive someone uploaded. They come with the portal's **Files** extension and, like every extension, are open to every tenant of the portal.

They are [actions](/portal/sites/actions/) like any other, so forms, flows, endpoints and jobs can use them in their action lists. People can also move, rename and copy a file by hand under [Files](/portal/console/files/#move-or-copy-a-file) in the console.

## What people get

File management actions have no screen of their own. They change the files in a folder, and people open those files wherever the folder allows: anyone can open a file in a public folder, and only the people the folder names can open one in a secure folder (see [Files](/portal/console/files/#folders)).

## Copy, move and rename a file

Three actions change where a file is and what it is called:

- Copy a file writes a copy of a file, in the same folder or another one.
- Move a file writes the copy, then removes the original.
- Rename a file gives a file a new name in its folder.

Each action names the file and its folder, and the names can be worked out while the action runs.

- A file keeps its extension. Copying a PDF as `report.txt` fails with "A file keeps its extension: .pdf.".
- If a file with the new name is already there, the action fails with "A file of that name is already there.", unless you set the action to replace it. Only someone who edits the folder may replace a file.
- Copying a file onto itself, or renaming it to the name it already has, fails with "The file already has this name.".
- If a move writes the copy but cannot remove the original, it fails and says so. Both files are then in place, so remove the old one by hand.

Build it in any action list, under **Files** in **Add an action**: see [Actions](/portal/sites/actions/). Developers: see [Developer: File management actions](/portal/developer/file-management/#copy-move-and-rename-a-file).

## Read a file's details

Reading a file's details gives you its folder, its name, its size in bytes and the type it is served as, such as `application/pdf`. If there is no such file it gives nothing, so an action list can check whether a file exists before making one.

Build it in any action list, under **Files** in **Add an action**: see [Actions](/portal/sites/actions/). Developers: see [Developer: File management actions](/portal/developer/file-management/#read-a-files-details).

## ZIP archives

Three actions work with ZIP archives:

- Make an archive packs files into a `.zip`. It packs the files you name, or every file in the folder if you name none.
- List an archive's files lists the files inside an archive.
- Unpack an archive writes each file of an archive into a folder.

An archive holds 1 to 100 files, and its name ends in `.zip`. Listing gives each file's name as the archive holds it (folders included) and its size. Unpacking gives the names it wrote, in the archive's order.

When you unpack an archive:
- Folders inside the archive are dropped, and each file takes the last part of its path.
- Names are cleaned up the same way as an upload's: `Rapoarte/Raport Final (1).PDF` becomes `raport-final-1.pdf`.
- Files a computer adds on its own, such as `__MACOSX`, `.DS_Store`, `Thumbs.db` and `desktop.ini`, are left out, and so are empty files.
- A file of a kind the portal does not accept, such as `setup.exe`, or two files that end up with the same name, make the whole archive fail, and the error names the file. Nothing is written.
- Unless the action is set to replace files, a file that is already there also makes the whole archive fail.

Build it in any action list, under **Files** in **Add an action**: see [Actions](/portal/sites/actions/). Developers: see [Developer: File management actions](/portal/developer/file-management/#zip-archives).

## Images

Resizing makes a resized copy of an image, such as a small preview of a photo someone uploaded:

- Give a width, a height or both, as whole numbers from 1 to 4000.
- By default, the copy keeps the image's proportions within the width and height. It can instead fill the box by cropping the middle, or fit the whole image and pad the rest: white for a JPEG, transparent for anything else.
- The new name's extension sets the format: `.jpg`, `.jpeg`, `.png`, `.webp` or `.avif`.
- A copy is never larger than the original, and it is turned the right way up. If the width and height make a box larger than the image, the box shrinks as a whole and keeps its shape.
- JPEG, PNG, WebP, AVIF and still GIF images can be resized. An animated image, an image of more than 40 million pixels (16 million for AVIF), or any other file fails, and the action says why.

Reading an image's details gives its width, height and format, the right way up. It gives nothing if the file is not such an image or is not there.

Build it in any action list, under **Files** in **Add an action**: see [Actions](/portal/sites/actions/). Developers: see [Developer: File management actions](/portal/developer/file-management/#images).

## Files on a server

These actions exchange files with an FTP, FTPS or SFTP server, through a [file server connector](/portal/sites/connectors/#file-servers):

- Send files sends 1 to 20 files from a folder to the server, each under its own name.
- Fetch a file fetches one file into a folder.
- List a directory lists a directory on the server.
- Remove a file removes a file on the server.

The directory and the path on the server sit under the connector's directory. They are names separated by `/`, never `.` or `..`. A path that tries to go above the connector's directory fails before the server is even contacted.

- Sending refuses a name the server already has, before anything is sent, unless the action is set to replace it. Each file is sent under a temporary name and renamed once it is complete, so whoever reads the server never sees half a file.
- Listing gives each entry's name, its size, whether it is a directory and when it was changed, for at most 1,000 entries. The date is filled in when the server gives it clearly, and left empty otherwise.
- Fetching an empty file fails, because the portal keeps no empty files.
- Removing a file that is not there is not an error.
- The server's own messages are never shown. A failure explains what went wrong in the portal's words, such as "The server refused the username, password or key."

Build it in any action list, under **Files** in **Add an action**: see [Actions](/portal/sites/actions/). Developers: see [Developer: File management actions](/portal/developer/file-management/#files-on-a-server).

## Who may do what

File management actions follow the folders' [permissions](/portal/sites/permissions/), just like the file actions. Someone who edits a folder can read its files, and make, replace and remove them. Anyone else, visitors included, can only make new files, and never in a public folder. So a form that a visitor sends can copy a file into a secure folder, but cannot read, move or unpack one. Every folder is checked before any work starts.

An action that changes files changes the portal, so a GET or public [endpoint](/portal/sites/endpoints/) cannot use it. Reading a file's details, listing an archive's files and reading an image's details only read, so you can use them anywhere. The server actions all reach another computer, so none of them can be used in a GET or public endpoint, not even listing a directory.

On the server, the server's own account decides what the portal may do. In the portal, a visitor's form can only send a file to a server from a folder the visitor may read (and there are none), and can only fetch one into a secure folder, as a new file.

## Limits

- A file can be at most 10 MB, and the files one action reads at most 50 MB together.
- An archive unpacks to at most 100 files, each at most 10 MB and 50 MB in all. These are counted as the files unpack, whatever the archive claims about itself.
- Only plain ZIP archives can be read. An encrypted archive, or a 64-bit one, fails with "The file is not a ZIP archive the portal can read.".
- A run can change at most 200 files, counting these actions and the file actions together.
- A run can use at most 20 extension actions, counting these and the [document actions](/portal/sites/document-actions/) together.
- Unpacking into a folder the portal keeps itself writes every file at once, or none. In a folder kept in a [bucket](/portal/console/files/#where-files-are-kept), files are written one after another, and if the bucket stops answering part way through, the action says how many were written.
- A run that is nearly out of time stops changing files. Pack or unpack many files in a [job](/portal/sites/jobs/), which has more time than a form.
- A file sent or fetched can be at most 10 MB, and one upload to a server can send at most 50 MB.
- A file server connector makes at most two calls at once. The others wait their turn, within the run's time.
- A flow's tests run no extension actions: a file management action fails the test.
