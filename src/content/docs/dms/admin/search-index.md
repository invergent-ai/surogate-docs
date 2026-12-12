---
title: How search stays up to date
sidebar:
  label: Search index
---

For administrators and IT teams: what the search index holds, how a change reaches it, what the notice on the search page means, and what to do when the index is behind, empty or lost.

Search does not read the documents themselves. It reads a **search index**, a separate store kept by a search service that runs next to the DMS. The database stays the source of truth: nothing is kept only in the index, so the index can always be made again.

## What the index holds

The index has one entry for each version of each document: its title, file name, type, state, folder, the values of its metadata fields, its comments, and the text of its file. For a scan, the text is what character recognition read. Search is off while no search service is set up; the rest of the DMS (the library, uploads, downloads) does not depend on it.

Every hit is looked up again in the database, and the person's right to read the document is checked again, before it is shown. A document that was moved out of a person's unit seconds ago may still count in the total, but its title and passages are never shown to them.

## How a change reaches the index

Whenever something the index shows changes (a document, a version, a folder, a collection, a derived file), the database writes a note about it in the same transaction as the change. A change that is saved is always noted, and one that is rolled back never is. A background service of the DMS then takes the notes in batches, builds the whole index entry of each version from the database and the extracted text, and sends them to the search service in bulk.

Each entry carries the sequence number of its note as its version, and the search service refuses a write that is older than what it holds, so a late retry can never undo a newer change. A service that crashed while it held a batch loses nothing: the notes are leased for two minutes and then taken by another.

A new document can be found by its title and file name within seconds. Its content can be found once its text has been read and that update has been sent too; that is when the processing mark next to the version clears. The last batch is searchable up to a second later.

## The notice on the search page

While the index may lack documents, the search page and the virtual folders show a warning above the results ("The search index is being rebuilt, so the results may be incomplete…"). The export and the download of files say so too, and a zip made then is marked as possibly incomplete. There are two states:

- **Rebuilding**: every version is being sent again (after the index was made anew). The notice says how many are left.
- **Behind**: the oldest note has waited more than 30 seconds, which means the background service is slower than the changes or is not running. The notice says how many notes have waited that long.

The counts stop at 10,000 ("more than 10,000"). The notice disappears by itself when the queue is empty.

## Shards and replicas

The index is made with one shard and no replica. Your IT team can choose other numbers before the index is made; they are read only at that moment, and a change needs the index to be made again. One search node cannot hold a replica. How many search nodes there are, and where they run, belongs to the platform your DMS is installed on, not to the DMS. Plan on about 17 KB of disk for each version, with no replica; the figure was measured on a mixed set of files.

## Losing the index

If the volume of the search service is lost or the index is deleted:

1. Check that the search service is running and that the DMS knows its address.
2. The DMS makes the index and queues every version when it next starts. Your IT team can also ask for it by hand with the commands of the installation guide.
3. Until the index is current, searches work on what is indexed so far and carry the notice.

Refilling takes as long as reading the text of every version from the file store and indexing it: minutes for thousands of versions, hours for millions. A release that changes the structure of the index gives it a new name, and the deploy rebuilds it by itself.

## Everything is recorded

Searches are written in the audit log, with the text searched, for 12 months ([The audit log](/dms/admin/audit-log/)). What people can type is on [Search](/dms/work/search/).
