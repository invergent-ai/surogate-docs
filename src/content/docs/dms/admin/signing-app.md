---
title: The signing app
sidebar:
  label: Signing app
---

This page is for administrators and IT teams: installing the signing app on signers' computers, and what it does and records.

The signing app is a small program on each signer's computer. It reads the certificates on the signer's token, asks for consent and for the PIN in its own window, and signs there. The DMS and the web page never see the PIN or the key. What signers do with it is in [Sign with the signing app](/dms/work/signing-app/) and [The signing folder](/dms/work/signing-folder/).

## Install it on Windows

The installer is a single file that installs for the signed-in user and needs no administrator rights. It:

- starts the app every time that user signs in to Windows, and once after the install;
- adds two entries to the Start menu: **Mapa de semnare**, the signing folder, and **Aplicația de semnare**, which starts the app. Both names are Romanian whatever the language of the person;
- makes a certificate for the app and adds it to that user's own certificate store, so that the browser trusts the app on this computer. Windows asks the person once to confirm this: they press **Yes**. Uninstalling removes the certificate again.

Installing the app for a person does not let them sign anything by itself. Each person then connects their own computer once, under **To sign** › **My certificates** › **Signing apps** ([Connect this computer](/dms/work/signing-app/#connect-this-computer)).

The installer is built and signed by the DMS's owner. Ask for it when you roll the app out.

## The port

The app listens on one fixed port of the computer's own address and nowhere else, so no other computer can reach it. The port is the same for everybody who uses the DMS, and your IT team sets it; ask the DMS's operator if it needs to change. Because the port is fixed, a computer holds one signing app: a second user signed in on the same machine, on a terminal server for instance, cannot start theirs.

## The token's library

The app reads a token through the library its provider installs with the token's software. It looks for the libraries of the usual providers (SafeNet, IDPrime and Bit4id) where they are installed by default, and uses every one that loads. If your provider's library is somewhere else, the DMS's operator can name it in the app's settings file on that computer, and the app is restarted. A certificate in the dialog is shown with the name of the token it is on.

## Browsers

The DMS's page is on a secure address and the app is on the signer's own computer, so the browser must trust the app's certificate.

- **Chrome and Edge** read the Windows certificate store, so the certificate the installer adds is enough. The first time, Chrome may ask to allow the DMS's page to connect to devices on the local network. The signer allows it; otherwise the page cannot reach the app and says it does not answer.
- **Firefox** keeps its own store. It trusts the app's certificate only when your IT team has set it to read the system's certificates.
- A **plain connection mode** exists for a computer whose browser cannot be made to trust the certificate. It costs the encryption between the browser and the app on that computer: the connection key and what the app signs travel in the clear inside the computer, in reach of any program there that can read local traffic. It is the last resort and never the default.

## What the app does and records

- **Consent.** For every signature the app shows a window of its own: the certificate's owner and, for each document, its title and fingerprint, the same fingerprint the page shows, so that the signer can compare them. Nothing is signed until the signer presses **Sign** there.
- **The PIN.** It is typed in the app's window, or on the token's own pin pad where the token has one. In a batch of the signing folder the app asks once and keeps the PIN in its memory until the batch ends, because some keys ask for it at every signature; it is dropped then. A wrong PIN is not tried again by the app. A token locked by too many wrong PINs is unlocked with its provider's tool.
- **The log.** The app keeps a small log on the computer with its request lines and error codes. It never holds a PIN, a secret, a document's title or a signature.
- **The DMS's audit.** The audit log shows each signature made through an app and which connection made it.

## Connected signing apps

Each person's connected computers are listed under **To sign** › **My certificates** › **Signing apps**, where the person disconnects them. You see everybody's under **Administration** › **Signatures**, in **Connected signing apps**, and press **Disconnect** beside one to end it at once. A person's connections end when the account is deactivated. A disconnected app can no longer sign in to the DMS.

## What is not proven yet

Nothing here was run on Windows or with a qualified token yet. The DMS's whole signing path, the app's own interface and its folder, and the reading of a token (a software token, RSA and EC keys, a wrong PIN) are tested. These are not, and are the DMS owner's step on a Windows computer with a real token, signing one PDF and one Word file:

- a qualified token with its provider's software, the count of wrong PINs and a locked token on a real device, keys that ask for the PIN at every signature and a token with a pin pad;
- the app's windows on a desktop;
- the browser's trust of the certificate the installer adds, Chrome's question about the local network and Firefox's reading of the system's certificates; Edge, Firefox and Chrome on Windows were not driven on the signing folder;
- the installer itself, which is not built or signed yet.

Also, by design for now:

- a Mac is not supported;
- a key of the RSA-PSS kind, and an elliptic curve other than P-256 and P-384, cannot sign;
- the signing folder does not check at sign-in whether the provider revoked a certificate that the DMS still holds as the person's: the list of titles opens for up to 15 minutes, and every signature it makes is refused by the check;
- connecting a computer needs one web sign-in first, and the folder needs a certificate made the person's by a first signature in the DMS.

## When something does not work

| You see | Do |
| --- | --- |
| The page says the app does not answer | The app is not running: start **Aplicația de semnare**. If it does not start, the port may be taken by another program; ask the DMS's operator for another one. |
| The browser warns about the app's certificate | The certificate is not in the person's store: run the installer again, and press **Yes** when Windows asks. In Firefox, have the system's certificates read. |
| The token is not seen | Plug it in, wait a few seconds and look again. If it still does not appear, its library is not one of the usual ones: name it in the app's settings. |
| A person's computer must stop signing | Disconnect it under **Administration** › **Signatures**, or deactivate the account. |
