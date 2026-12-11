---
title: The signing folder
sidebar:
  label: Signing folder
---

For staff who sign many documents, or who are not working in the DMS. Sign what waits for you with your token, one document or many, with a resolution for each.

The signing folder is a page of the [signing app](/dms/work/signing-app/), on your computer. You do not sign in to the DMS in the browser: you sign in with your token.

It needs the signing app running on your computer (your IT department installs it), your token plugged in and its PIN.

## The first time

Two things are done once, in the DMS, in the browser:

1. **Connect this computer.** Open **To sign** › **My certificates** › **Signing apps**, press **Connect this computer** and allow it in the app's window ([Connect this computer](/dms/work/signing-app/#connect-this-computer)). If the computer is not connected, the folder says so and asks you to connect it first.
2. **Make the certificate yours.** Sign once in the DMS with the token ([Sign with the signing app](/dms/work/signing-app/#choose-the-certificate-and-sign)) and tick **This certificate is mine**. The folder signs you in only with a certificate the DMS knows is yours; with another one it says that the certificate is not registered for you.

## Open the folder

Open **Mapa de semnare** (Romanian for the signing folder; the Start menu entry has this name whatever your language) from the Start menu. Your browser opens the page. Only the program that started the page can open it: copying its address into another browser, or into a link in an e-mail, does not work, and neither does another computer.

Choose the certificate and press **Sign in with the token** (**Autentificare cu tokenul** when the page is in Romanian). The signing app opens its own window and asks the token's PIN. The window says that the PIN signs you in to the signing folder. The PIN is never typed in the web page.

You stay signed in for 15 minutes at a time. When you press a signing button with less than 5 minutes left, the app signs you in again first and asks the PIN once more. If the sign-in has run out when you look at the list, the page goes back to the sign-in with a message.

The folder's own words follow the language of the browser. In Romanian the list is **De semnat**, **Reîmprospătează**, **Semnează** and **Ieșire**; in English it is **To sign**, **Refresh**, **Sign** and **Sign out**.

## The list

**To sign** lists every request in which your signature waits, oldest first: the document's title, its file and version, who asked and at which level (Internal or Qualified), and the requester's message. The list is read from the DMS every time you look at the page, so a document you signed in the DMS, or that the requester cancelled, is gone at your next look. Press **Refresh** to look again.

A document with personal data that you are not cleared for shows as restricted and has no box: you cannot sign it here. Open it in the DMS with **Open in the DMS**, which takes you to the To sign page.

## Sign

- To sign **one** document, write a resolution in its field if you like, and press **Sign** in its row.
- To sign **several**, tick their boxes, write a resolution for each one you like, and press **Sign the chosen documents**. At most 20 at a time.

A resolution is at most 2,000 characters and stays in the DMS with your signature, as the note you would write in the DMS. Each document has its own field.

The signing app opens one window for the whole batch. It names the owner of the certificate and, for each document, its title and its fingerprint. Press **Sign** there and type the PIN once: the token signs each document in turn. Refusing the window or closing the PIN window gives the batch up; nothing is signed and nothing stays half done.

## The results

After the batch the page shows one line for each document:

| The line says | It means |
| --- | --- |
| **Checking the signature** | The DMS has your signature and is checking the certificate against the EU trusted lists. The page loads again by itself every 3 seconds. |
| **Signed** | The check passed and the signature is in the document. A qualified signature answers every request of yours on the document. |
| **Already signed or closed** | The request was answered or cancelled since you listed it, for instance because you signed it in the DMS. Nothing was signed for it. |
| **Took too long: sign it again** | More than three minutes passed between the DMS preparing the signature and the token answering. Go back to the list and sign it again. |
| **The token was removed.** | You pulled the token out. The documents signed before keep their signatures; the others are not signed. |
| The token is locked | Too many wrong PINs. Unlock the token with your certificate provider's app. |
| **Wrong PIN.** | Shown in the PIN window, which asks again in a new window. The app never tries a PIN twice by itself. When the token says one try is left, the window says so. |
| **The DMS did not accept the signature** | The check refused it: the certificate is expired, revoked, or not on the trusted lists. Open the document in the DMS to read the reason. |
| **Signing was refused in the signing app.** or **The PIN was not entered.** | You refused the confirmation or closed the PIN window. Nothing was signed. |
| **Not signed** | The batch stopped before this document. Sign it again. |

A signature that was refused or never posted leaves nothing locked: the DMS frees the document at once.

## Sign out

Press **Sign out** when you finish. The DMS ends the app's sign-in at once. If you only close the browser, the page's access ends with it, and the sign-in at the DMS ends by itself after 15 minutes. To come back, open **Mapa de semnare** from the Start menu again.

## When something does not work

| You see | Do |
| --- | --- |
| The page says to open the folder from the Start menu | The address is used up or was not opened by the app. Open **Mapa de semnare** from the Start menu again. |
| A small window says the signing app is not running | Start **Aplicația de semnare** (the Start menu entry that starts the app, also Romanian whatever your language), then open the folder again. |
| This computer is no longer connected to the DMS | It was disconnected in the DMS. Connect it again under **To sign** › **My certificates** › **Signing apps**, then sign in with the token. |
| Someone else is signing this document now, or its last signature is still being checked | Wait a moment and sign it again; the folder does not try again by itself. |
| No signing certificate was found on a connected token | Plug the token in, wait a few seconds and press **Refresh**. If it still does not appear, ask your IT department to tell the app where your token's library is. |
| This certificate is not registered for you in the DMS | Sign once in the DMS with the token and tick **This certificate is mine**. |
| The signing app is waiting for an answer in another window | A window of the app is open, a PIN or a confirmation. Answer it or close it, then try again. |
| The DMS does not answer | Check the network and try again in a moment. Nothing was signed. |
