---
title: Sign documents
sidebar:
  label: Signing
---

For staff who request or give signatures: asking for one, the To sign page, signing internally or with a token, and refusing. In the DMS, a signature always belongs to a named person and a specific version of a document.

## Ask colleagues to sign

1. Open the document and choose the **Signatures** tab.
2. Press **Request a signature**.
3. In **Signers**, choose a person. Repeat for each signer, up to 20.
4. Under **Signature asked for**, choose **Internal allowed** to accept either an internal or a qualified signature, or **Qualified (token)** to accept only a signature made with a qualified certificate on a token.
5. Add a message for the signers if you like.
6. Give a **Due date (optional)** if the signatures are needed by a day: today or later. It cannot be changed afterwards.
7. Press **Send the request**.

![The Request a signature dialog: signer, Internal allowed and a message](../../../../assets/screenshots/dms-sign-request.png)

Each request names the version it applies to. With a due date, the signers see **Due {date}** beside the request and are reminded as the day comes near, then every day until they sign or refuse; a request with no due date is never reminded. Your administrator sets how many days before the due date the first reminder goes. The document shows a status such as "Waiting for one signature" until the signers answer. To follow or cancel requests you sent, go to the **To sign** page, under **Sent requests**.

## See what waits for your signature

The **To sign** page lists the requests waiting for you. Its tabs are **To sign**, **Signed or refused by me**, **Sent requests** and **My certificates**. Each request shows the document, who asked, the version and the message, along with **Sign with the signing app**, **Sign with a token**, **Sign internally** and **Refuse**. **Sign with the signing app** comes first: it is the main way to sign with a qualified certificate, and [Sign with the signing app](/dms/work/signing-app/) explains it. **Sign with a token** stays for a computer that has no signing app, and **Sign internally** shows only when the request allows an internal signature.

![The To sign page with a request waiting for Mihai Stan](../../../../assets/screenshots/dms-to-sign.png)

## Sign internally

1. On the document's **Signatures** tab press **Sign** and choose **Internal**, or press **Sign internally** on the To sign page.
2. Read the notice. An internal signature is an electronic signature issued by the DMS. It carries whatever weight your institution's internal rules give it for internal documents. It is not a qualified signature and cannot stand in for one.
3. Write a **Note (optional)**.
4. Press **Sign internally**.

![The Sign internally dialog with a note](../../../../assets/screenshots/dms-sign-internal.png)

## Sign with a token

When a request or a document calls for a qualified signature, you sign with a certificate on a token. The first choice is the signing app, a small program on your computer that signs without any download ([Sign with the signing app](/dms/work/signing-app/)); on the **Signatures** tab it is **Sign** › **With the signing app**. The way below is for a computer that has no signing app. On the **Signatures** tab press **Sign** and choose **With a token**, or press **Sign with a token** on the To sign page. Then follow the dialog: download the version, sign the file in your certificate provider's app, and upload the signed file. The DMS checks the signature once the upload finishes.

## Sign many documents at once

If you sign a pile of documents in one sitting, or you are not working in the DMS, use [the signing folder](/dms/work/signing-folder/): a page of the signing app where you sign in with your token, tick the documents that wait for you, write a resolution for each and sign them all with one PIN.

## Refuse to sign

Press **Refuse** on the To sign page or the Signatures tab, write the **Reason for refusing** and confirm. The person who asked is notified.

A refusal also marks the document as **Rejected**, with your name and the date: its page, the library, search and My desk show the red pill until a new version is saved or the document is approved ([The Rejected mark](/dms/work/workflows/#the-rejected-mark)). The state of the document does not change. The pill also shows beside a document in your **Sent requests**.

## Read the signatures

For each version, the **Signatures** tab lists who signed or refused, when, how (**Internal**, or with a certificate) and the status. After an internal signature the status reads "Being checked" at first, then **Valid · internal (not qualified)**. **Check again** reruns the check.

![The Signatures tab: an internal signature, valid](../../../../assets/screenshots/dms-signatures-tab.png)

A new version of a signed document starts with no signatures. **Re-send without signatures** starts a new round of signing for the new version. While a document has open requests, you can only change it after they are cancelled or answered.

## My scanned signature

On **To sign**, the **My certificates** tab has a card **My scanned signature**. Upload a picture of your handwritten signature: a PNG or a JPEG of at most 512 KiB, at least 50 by 20 and at most 2,000 by 2,000 pixels. A picture on a transparent ground looks best. Press **Upload your signature**; **Replace your signature** changes it and **Remove your signature** takes it away. The picture is kept as a small PNG with no information about the scanner or the phone.

It is used in two places: in the box of your internal signatures, where it is drawn on the right of the text, and when a Keel flow that you approve in puts your signature on the document. It is a picture, not a signature: it is not checked and it proves nothing alone. Only you and an administrator who manages signatures can see it. When you are deactivated it is removed, and you upload it again once you are reactivated.
