---
title: Extension fields
description: Form fields the portal's extensions add - a barcode or QR code, a barcode scanner, an IBAN, a signature pad and a location on a map.
---

The portal's extensions add five kinds of field to your [forms](/portal/sites/forms/): a barcode or QR code, a barcode scanner, an IBAN, a signature and a location on a map.

Like every extension, they are open to every tenant of the portal. You'll find them in the form builder's **Extensions** group.

## What people see

This refund form uses four of them. The QR code changes as the person types the receipt number, the account is an IBAN, and the person signs with a finger, a pen or the mouse.

![A refund form: a receipt number, its QR code drawn under it, a "Code on the envelope" box with a Scan button, an IBAN typed with spaces in lower case, and a signature pad with a signature drawn on it, "Sign above" under it.](../../../../assets/screenshots/portal-fields-form.png)

## A barcode or QR code

A barcode field draws a code from a fixed text, or from another field on the form as people type into it. It sends nothing when the form is submitted.

- It draws QR codes, Data Matrix, PDF417, Code 128, Code 39, EAN-13, EAN-8, UPC-A and ITF-14. In the form builder, pick one with **Format**. If you don't pick one, you get a QR code.
- It can follow any field that holds one value as text: a text, number, date, time, amount, single choice, scanned code or IBAN. It can't follow ticked boxes, a yes or no, multiple choices, a record or a signature. In the form builder, **Value of the field** names the field it follows.
- A fixed text can be up to 2,000 characters. In the form builder, it's **Fixed text**. A barcode uses either a fixed text or a field it follows, never both.
- If the value doesn't fit the format, such as letters in an EAN-13, the field shows "This code cannot be drawn." instead of a code.

## A barcode scanner

A scanner field is a text box with a **Scan** button. **Scan** opens the camera (the back one first, on a phone), and the first code it reads fills the box. **Cancel** or **Escape** closes it and turns the camera off.

![The scanner open over the form: "Scan the code", the camera's picture and a Cancel button.](../../../../assets/screenshots/portal-fields-scanner.png)

- You can choose which codes it reads with **Codes it reads** in the form builder. If you choose none, it reads every format the barcode field draws, with ITF in place of ITF-14.
- If there's no camera, or the person doesn't allow it, the field says "There is no camera." They can still type the code.
- The field holds text of up to 2,000 characters, checked like any text field for required, length and pattern. In the form builder you set whether it's required, and set its length and pattern on the field's **Limits** tab. Developers: see [Developer: Extension fields](/portal/developer/form-fields/#the-fields).
- When the form is shown on another site's page, the camera works only if that page allows it.

## An IBAN

An IBAN field is a text box for a bank account. People can type spaces and lower case letters. The portal saves the IBAN without spaces, in capitals.

![The IBAN field with a wrong digit: "Account to receive the money is not a valid IBAN."](../../../../assets/screenshots/portal-fields-iban-error.png)

- The browser checks it, and then the portal checks it again: the country must use IBANs, the length must match that country, and the check digits must be right.
- You can limit it to some countries, such as Romania only, with **Countries** in the form builder. Its **Limits** tab can also set a length and a pattern.
- If a condition hides the field, it isn't checked.

## A signature

A signature field is a pad people sign on with a finger, a pen or the mouse. The portal keeps an image of the signature.

- Under the pad is your own text, or "Sign above" in the page's language. In the form builder it's **Text under the pad**, and it's translated like a label.
- The pad is as wide as the form unless you set another size, up to 2,000 by 1,000 pixels. You can also set the pen colour and the pad's background colour. Set these on the field's **Limits** tab: a size as `100%` or `150px`, and a colour as `#1a2b3c`, a colour name or `rgb(…)`. Developers: see [Developer: Extension fields](/portal/developer/form-fields/#the-fields).
- A signature can be up to 90 KB, so a form has room for two.
- If a required signature is left empty, the field says it's required.

## A location

A location field takes a point or a polygon, chosen on a map or typed as coordinates. It sends the place as GeoJSON. In the form builder, **Shape** sets whether it takes a point, a polygon or either. See [Maps](/portal/sites/maps/#a-location-on-a-record) for what people can do with it.

## In the console

On the **Forms** page, a signature shows as **Signed**. Open a submission to see the image.

![The console's Forms page with a refund request open: the receipt number, the IBAN in capitals without spaces, and the signature's image.](../../../../assets/screenshots/portal-fields-submission.png)

The CSV export and the email to reviewers say `signed` instead of showing the image.

## Save a signature as a file

A form's actions can save the signature as a PNG in one of the portal's [folders](/portal/console/files/). A [document action](/portal/sites/document-actions/) can put it in a PDF, as an image whose source is the signature. Set up these actions on the form editor's [**Steps**](/portal/console/forms/#steps) tab. Developers: see [Developer: Extension fields](/portal/developer/form-fields/#a-signature-saved-as-a-file).
