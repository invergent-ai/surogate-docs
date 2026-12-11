---
title: Sign with the signing app
sidebar:
  label: Signing app
---

For staff who sign with a qualified certificate on a token. The signing app is a small program on your computer that talks to your token, so you sign without downloading the file.

You press **Sign** in the DMS, check the document in the app's own window and type the token's PIN there; the DMS does the rest.

Your IT department installs the app ([The signing app](/dms/admin/signing-app/)). You connect each computer to the DMS once, yourself. After that you need your token plugged in and its PIN. The PIN is typed in the app's window and never in the web page, and neither the web page nor the DMS ever sees the PIN or the key.

## Connect this computer

You do this once for each computer.

1. Open **To sign** › **My certificates** › **Signing apps**.
2. Under **Name of this computer** you may give the computer a name, for instance "Biroul 12". It is shown in your list of connected computers and is "This computer" if you write nothing.
3. Press **Connect this computer**. The page shows a code of four digits and says "Check that the signing app shows the code ..., then press Allow in the signing app."
4. The signing app opens a window that names the DMS, you and the same code. Check that the code is the one on the page, then press **Allow**. If you did not ask for this, press **Refuse**.

The computer stays connected until you press **Disconnect** beside it. Disconnecting stops its signing folder at once, and the browser you connected it from forgets the connection and asks you to connect again before it signs with the app. You can connect up to 10 computers. Connecting the same computer again replaces the old connection.

## Choose the certificate and sign

1. Press **Sign with the signing app** on the **To sign** page, or press **Sign** and choose **With the signing app** on the document's **Signatures** tab. The dialog looks for the app on this computer. If the computer is not connected yet, the dialog says so and offers **Go to My certificates**, where you connect it.
2. Under **Sign with this certificate** choose the certificate. Each line gives the name in the certificate, the token's name, who issued it and until when it is valid. When the app finds only one certificate, it is already chosen. When it finds none, plug in your token and press **Look again**.
3. Write a **Note (optional)** if you like. It stays in the DMS with your signature.
4. Press **Sign**. The first time you sign with a certificate, the DMS asks you to say that it is yours: tick **This certificate is mine** and press **Sign** again. If the name in the certificate is not your name in the DMS, the dialog says "The name in the certificate is not (your name). Confirm only if the certificate is yours." and the button becomes **Yes, the certificate is mine**. Press it only when the certificate is yours.
5. The signing app opens its own window. It names the owner of the certificate and, for each document, its title and its **fingerprint**: the first sixteen characters of the document's digest. The dialog in the DMS says "Continue in the signing app: check the document, then enter the PIN of your token in its window." and shows **Document fingerprint:** with the same sixteen characters. Compare the two, press **Sign** in the app and type the token's PIN there. If you close the dialog while the app waits for you, that signing is dropped and nothing is signed.
6. The dialog shows **Checking the signature** while the DMS checks the certificate against the EU trusted lists, then **Signed** and what the check found, for instance "The check found: Valid · qualified".

The check and what it decides are the same as for a signature you upload ([Sign with a token](/dms/work/signing/#sign-with-a-token)). A qualified signature answers every request of yours on the document, an advanced one answers the requests that allow an internal signature, and a certificate the trusted lists do not know, an expired one or a revoked one is refused. When the app or the DMS refuses, the dialog says why, and **Try again** starts over from the search for the app.

**Refuse** in the app's window changes nothing: nothing is signed and nothing stays locked.

## The PIN

If you type a wrong PIN the app says **Wrong PIN.** and asks again in a new window. It never tries a PIN twice by itself. When the token says one try is left, the window says so. After too many wrong PINs the token locks: unlock it with your certificate provider's app. Close the PIN window to give up: nothing is signed.

If you wait more than three minutes after pressing **Sign**, the DMS gives up that signature and you press **Sign** again. If you pull the token out in the middle of several documents, the ones already signed keep their signature and the others are not signed.

## When something does not work

| You see | Why, and what to do |
| --- | --- |
| "The signing app does not answer on this computer. Start it, or ask your IT department to install it." | The app is not started or not installed. Start it from the Start menu, or ask your IT department. |
| "The signing app on this computer is too old for this DMS. Ask your IT department to update it." | Ask your IT department to update the app. |
| "The connection key is missing or no longer valid. Connect the signing app again." | You disconnected this computer, here or in another browser, or connected it from another browser. Press **Connect this computer** again. |
| "The connection was refused in the signing app." | You pressed **Refuse** in the app's window, or closed it. Press **Connect this computer** again and press **Allow**. |
| "The signing app is waiting for an answer in another window." | The app has a window open, a confirmation or a PIN. Answer it, then press **Sign** again. |
| "Signing was refused in the signing app." or "The PIN was not entered." | You pressed **Refuse** or closed the window. Press **Sign** again when you want to sign. |
| The token is not connected, or no certificate was found | Plug the token in, wait for it to be ready and press **Look again**. |
| "The certificate is no longer on the token. Choose the certificate again." | The token was changed or pulled out. Plug it in again and choose the certificate. |
| "The token is locked after too many wrong PINs. Unlock it with your provider's app." | Unlock the token with its provider's app, then sign again. |
| The certificate is refused | The check found it expired, revoked or not on the trusted lists, or it belongs to another person. The dialog gives the reason. |

If you sign many documents in one sitting, [the signing folder](/dms/work/signing-folder/) signs them with one PIN.
