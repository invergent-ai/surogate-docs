---
title: Scanned signatures and stamps
sidebar:
  label: Signatures and stamps
---

This page is for administrators who manage signatures: the pictures of signatures and stamps that Keel flows and internal signatures lay on documents.

A picture of a handwritten signature or of a unit's stamp can be laid on a document by the step of a Keel flow that applies the approver's mark ([Approval marks and replies by e-mail](/dms/work/workflows/#approval-marks-and-replies-by-e-mail)), and in the box of an internal signature. It is a picture on the page, not a checked signature: it proves nothing by itself, and a document that already carries signatures refuses it.

## Who uploads

- A person uploads their own signature under **My certificates**, with no permission needed ([My scanned signature](/dms/work/signing/#my-scanned-signature)).
- An administrator who holds **Manages signatures** uploads the stamp of a unit on **Administration** › **Signatures**.
- One signature for each person and one stamp for each unit; a new upload replaces the old.

## Who sees it

The person whose signature it is, and a holder of **Manages signatures**. A stamp is seen by a holder of **Manages signatures** only.

## The picture

A PNG or a JPEG of at most 512 KiB, from 50 by 20 to 2,000 by 2,000 pixels; anything else is refused. The DMS scales it to at most 800 pixels on its longer side and keeps it as a PNG with no scanner or phone information. Transparency is kept; a signature on a transparent ground looks best.

## Which stamp a person gets

The stamp of the unit where the person is placed, found the way the Keel integration places a person: the unit of the post they head, the nearest to the root, else the unit of their earliest assignment. When that unit has no stamp, the nearest unit above it that has one. A person with no post, and a chain with no stamp, get no mark.

## Deactivation

Deactivating a person removes their signature; a person who is reactivated uploads it again. A deleted unit's stamp goes with the unit.

## Where the marks go

On a PDF the picture goes at the bottom right of the last page as a reader sees it, a signature fitting 160 by 64 points and a stamp 100 by 100, the marks filling leftward from the right edge and then upward, so two marks never overlap. In a Word document a mark goes in place of the first `[[semnatura]]` or `[[stampila]]` written in the text, or at the end when there is none.
