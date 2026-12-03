---
title: Form fields
description: The fields a form can hold in the form builder - numbers, dates, phone numbers, amounts, files, passwords, formatted text, lists, sliders and zones of fields read from a JSON.
---

The form builder offers the portal's own fields in its **Fields** and **More fields** groups. You set everything below in the field's dialog in the builder, with no code and no files.

Whatever the browser checks, the portal checks again when the form is sent.

For the fields the portal's extensions add (barcodes, scanner, IBAN, signature), see [Extension fields](/portal/sites/form-fields/). For how to put a form on a page and who sends it, see [Forms](/portal/sites/forms/).

## Label position and instructions

Every field, whatever its type, has a label position and can have instructions.

In the form builder, on the **Settings** tab, **Where field labels go** sets the label position for the whole form: **Above the field**, **To the left of the field** or **To the right of the field**. Labels go above the field unless you change it.

![The Settings tab of the monthly report sheet: where field labels go, set to the left of the field.](../../../../assets/screenshots/portal-fields-labels-settings.png)

Any field can override this. On the **Fields** tab, click the field, then use its **Display** tab:

- **Label position:** **As the form says**, **Top**, **Left** or **Right**.
- **Instructions:** plain text of up to 500 characters. Screen readers read it out when people reach the field.
- **Show instructions as:** **Below the field**, or **Icon "?" with the explanation on hover or focus**.

![The Display tab of the Amount generated field in the form builder, with Label position, Instructions and Show instructions as.](../../../../assets/screenshots/portal-fields-labels-builder.png)

Instructions appear on the form's **Translations** tab, with a row for each language. Translate them there, just like a label. Each translation can also be up to 500 characters.

### What a person sees

- **Left** puts the label on the same row as the field, in a column 30% of the row's width. **Right** puts the label after the field, in the same kind of column.
- On a screen narrower than 600 pixels, the label always goes above the field, whatever the setting. A phone shows the form in one column.
- A checkbox on its own keeps its label after the box. **Top** puts the label above the box.
- With **Below the field**, the instructions are a line of text under the field. With the icon, a "?" button sits beside the label. The explanation shows on hover, on keyboard focus and on a tap, and **Escape** closes it.
- Either way, a screen reader reads the instructions when the field's control gets the focus.

![The monthly report sheet on a page: labels to the left of the fields, one label above its field, one after its field, the instructions under the amount and the explanation of the remarks showing.](../../../../assets/screenshots/portal-fields-labels-page.png)

![The same sheet on a phone: every label above its field.](../../../../assets/screenshots/portal-fields-labels-mobile.png)

### What the portal refuses

The form won't save if a label position is anything other than top, left or right, if instructions are longer than 500 characters or contain markup, or if they're shown some way other than below the field or as an icon. The console tells you which field.

## Whole number

**Whole number** is a box for a number with no decimals, such as a number of places or a floor. You'll find it in the form builder's **Fields** group.

Drag **Whole number** onto the form and click it. Its dialog has three tabs:

- **Display**: the label, the placeholder, the help under the box, whether the field is **Required**, and the **Key** its answer is kept under.
- **Limits**: **Least** and **Most**, each a whole number, negative if you need it. Leave one empty for no limit on that side.
- **Shown when**: shows the field only when another field has a value, as on any field.

![The dialog of a Whole number field in the form builder, on its Limits tab: Least is 1 and Most is 20, and the field as people see it is shown on the right.](../../../../assets/screenshots/portal-fields-integer-builder.png)

### What people see

A box that takes digits, plus a minus sign at the start. Anything else, typed or pasted, is dropped as it comes in: `12ab` becomes `12`, and a decimal point is left out. Numbers go up to 9,007,199,254,740,991, positive or negative.

![A booking form after the person pressed the button: Number of places holds 25 and says it cannot be greater than 20; Floor holds a minus sign alone and says "Enter a whole number."](../../../../assets/screenshots/portal-fields-integer-page.png)

- If the box holds only a minus sign, or a number too long to keep exactly, it says **Enter a whole number.** On a Romanian page it says **Introduceți un număr întreg.**
- A number below **Least** or above **Most** gets a message with the field's name and the limit, in the page's language: "Number of places cannot be greater than 20."
- A required box left empty says it's required.
- The portal checks the number again when the form is sent, and refuses text or a number with decimals.
- The answer is kept as a number, and a [form's actions](/portal/sites/actions/) read it as one.

Developers: see [Developer: Form fields](/portal/developer/form-fields/#whole-number).

## Currency

The **Currency** field takes an amount of money and shows it the way you choose: with the currency's symbol or code, before or after the amount, with your country's separators. The portal keeps the number, never the text on the screen.

In the form builder, **Currency** is in **More fields**. Open the field to set:

- **Currency**: any currency on the ISO 4217 list. Type its code or name in the box, such as `GBP` or `pound`, and pick it from the suggestions. If you pick none, it's Romanian lei (RON). Under it, the dialog says **Existing values are not converted**: if the field already has answers, changing its currency leaves them as they are, so an answer of 100 stays 100 in the new currency.
- **Show**: **Symbol (lei, €)** or **Code (RON, EUR)**.
- **Position**: **Before the amount**, **Before the amount, with a space**, **After the amount** or **After the amount, with a space**.
- **Decimal separator**: **Comma ( , )** or **Point ( . )**.
- **Thousands separator**: **Point ( . )**, **Comma ( , )**, **Space**, **Narrow space** or **None**.
- **Decimals**: from 0 to 4. If you leave it empty, the field uses the currency's own: 2 for lei and euro, 3 for the Kuwaiti dinar, 0 for the yen. A currency without decimals, such as the yen, never has any.
- **Least** and **Most**, on the **Limits** tab. Negative amounts are allowed unless the least rules them out.

![The Currency dialog of the form builder: Label Disposal cost, Currency RON · Romanian Leu with the note Existing values are not converted, Show Symbol, Position After the amount with a space, Decimal separator Comma, Thousands separator Point, Decimals 2.](../../../../assets/screenshots/portal-fields-currency-builder.png)

The console won't save a form whose currency field can't work. The two separators must differ, the decimals must be from 0 to 4, the least can't be above the most, and neither the least nor the most can have more decimals than the field keeps. Above the form, the console says which field is wrong and why, and **Save** stays grey.

**What a person filling the form in sees.** The box shows the symbol or code where you put it. Thousands are grouped as the person types, and the box won't take more decimals than the field keeps: a third decimal in a field of two is ignored, and so is a letter. When the person leaves the box, the remaining decimals are filled in. Typing `1234567,5` in a lei field with a comma and a point gives `1.234.567,50 lei`, and the portal keeps exactly 1234567.5.

![A form with two amounts: Disposal cost shows 1.234.567,50 and the symbol lei after it; Fee paid in euro shows the euro sign and -1,234.50.](../../../../assets/screenshots/portal-fields-currency-page.png)

An amount outside the least and the most gets a message at its field, and the form isn't sent:

![The same form refused: a notice "Please fix the following errors before submitting" and, at Fee paid in euro, 250,000.50 with the message "Fee paid in euro cannot be greater than 100000."](../../../../assets/screenshots/portal-fields-currency-refused.png)

The portal checks again when the form is sent, and it's strict: an amount with more decimals than the field keeps is refused, never quietly rounded. Amounts are calculated as decimals, so there are no floating-point surprises: a sum such as 0.1 + 0.2 that doesn't come out as a whole number of cents is refused too. In a reviewer's CSV export, an amount is a plain number, with a point for decimals and no thousands separator, so other programs can read it. Developers: see [Developer: Form fields](/portal/developer/form-fields/#currency).

## Phone number

The **Phone number** field keeps every number in international form, such as `+40723456789`, however the person typed it.

In the form builder, **Phone number** is in **More fields**. It replaces the older phone box, which the builder no longer offers, though forms that already have one keep working. Open the field to set:

- **Default country**: the country assumed for a number typed without a country code. Pick it by name or calling code. If you pick none, it's Romania (+40).
- **Allowed countries**: the countries a number may come from, each picked by name or calling code. **×** removes one. If you pick none, numbers from any country are allowed.
- **Required**.

![The Phone number dialog of the form builder: Label Office phone, Default country Romania (+40), Allowed countries with one country picked, Romania (+40), and the Required box.](../../../../assets/screenshots/portal-fields-phone-builder.png)

**What a person filling the form in sees.** A button with the country and its calling code, such as **RO +40**, with the number box beside it. The button opens a searchable list of countries: type a name or calling code and pick one. If the person types a country code, starting with **+** or **00**, the country switches on its own. Spaces, points, dashes, brackets and a `(0)` are removed. When the person leaves the box, a valid number is shown in international form: `0723 456 789` becomes `+40 723 456 789`, and `+33 6 12 34 56 78` switches the country to France.

![A form with two phone numbers: Contact person's phone shows FR +33 and +33 6 12 34 56 78; Office phone shows RO +40 and +40 723 456 789.](../../../../assets/screenshots/portal-fields-phone-page.png)

![The country list open under the button RO +40, after typing ger in its search: Germany +49 first, then Algeria, Niger and Nigeria.](../../../../assets/screenshots/portal-fields-phone-country.png)

A number that isn't valid for its country, such as `+40 12`, is refused: "Contact person's phone is not a valid phone number." A valid number from a country the field doesn't allow is refused too, and the message names the allowed countries: "Only numbers from these countries are allowed: Romania". Nothing is sent until the numbers are right.

![The form refused: Contact person's phone says it is not a valid phone number; Office phone, holding a French number, says Only numbers from these countries are allowed: Romania.](../../../../assets/screenshots/portal-fields-phone-refused.png)

When the form is sent, the portal checks the number again with the same numbering rules. A program sending the form must already write the number in international form: `0723456789` is refused, because nothing says which country it belongs to. An older answer saved before this field was used, and not in international form, is shown as it was, and the field marks it as not valid until someone corrects it. Developers: see [Developer: Form fields](/portal/developer/form-fields/#phone-number).

## Date and time

The **Date and time** field takes a date, a date with a time, or a month and year. It can also keep people within limits, such as no date in the past, no date after today, or nothing before another field's date.

In the form builder, **Date and time** is in **More fields**. On the **Display** tab, set **What to choose** to **Date**, **Date and time** or **Month and year** (useful for a reporting period). On the **Limits** tab, **Earliest** and **Latest** each set a limit in one of these ways:

- **No limit**.
- **A fixed date**: **Date**, written `2026-11-16`; for a month, `2026-11`; for a date and time, `2026-11-16 10:00` in Romanian time.
- **Today, with a shift**: **Shift** is a whole number, negative for the past and 0 for today, **Counted in** **Days** or **Months**. A latest of today with a shift of -1 month is the same day last month.
- **The value of another field**: **Field** is a date field on the same form. While that field is empty, the limit doesn't apply.
- **An expression**: written in CEL, such as `timestamp(form.start) + duration("720h")`. It reads the form's fields as `form.<key>` (a date field's value is a timestamp), the person as `user` and the current moment as `now()`, and returns a date or a timestamp.

**Message when a date is out of range** is what the person reads at the field. If you leave it empty, the portal writes its own ("Reporting period cannot be after 2026-10."). Translate your message on the form's **Translations** tab like any other text.

![The Date and time dialog of the form builder, on the Limits tab: Earliest No limit, Latest Today, with a shift, Shift -1, Counted in Months, and the empty Message when a date is out of range.](../../../../assets/screenshots/portal-fields-datetime-builder.png)

![The Limits tab of another Date and time field: Earliest The value of another field, Field Generated on, Latest No limit, and a message written for the field.](../../../../assets/screenshots/portal-fields-datetime-builder-field.png)

The console won't save a form with a fixed earliest after a fixed latest, an expression that isn't valid CEL, or a limit that reads a field the form doesn't have. Above the form, it says which field and why.

**What a person filling the form in sees.** A box to type in, with a calendar button beside it. On Romanian pages the date is typed `zz.ll.aaaa` (and `zz.ll.aaaa hh:mm` for a date and time). On English pages it's the ISO form `2026-11-16` (and `2026-11-16 10:00`). The calendar is the portal's own, with no outside library. Days outside the limits are grey and can't be chosen. A month field shows the months of a year instead, and a date and time adds hour and minute boxes under the days. The arrow keys move between days, **Enter** picks one, **Page up** and **Page down** change the month, and **Esc** closes the calendar.

On 16 November 2026, a reporting period that can be last month at the latest has November and December greyed out, so October is the last month you can pick:

![A month field's calendar: the year 2026 with Jan to Oct available and Nov and Dec greyed.](../../../../assets/screenshots/portal-fields-datetime-month.png)

If a date can't be earlier than another field's date, the days before it are greyed out. Here the field Generated on holds 2026-11-10, so the days up to the 9th are grey:

![The calendar of Disposed of on, open on November 2026 with the days before the 10th greyed and the 16th, today, outlined.](../../../../assets/screenshots/portal-fields-datetime-calendar.png)

If someone types a date outside the limits by hand, the message shows at the field and the form isn't sent:

![The form refused: each date outside its limits has its message at the field, including the message written for Disposed of on.](../../../../assets/screenshots/portal-fields-datetime-refused.png)

**Today and the time zone.** "Today" is the current day in Romania (Europe/Bucharest), both in the page and on the server, whatever the person's own computer clock says. So at half past eleven in the evening somewhere five hours behind Romania, the limits already treat it as the next day. A date or a month has no time zone. A date and time is typed and shown in Romanian time and kept in UTC: 10:00 on 16 November 2026 in Romania is kept as 08:00 UTC and shown back as 10:00. When a fixed date or today is the limit of a date and time, it covers the whole day, from midnight to the last minute.

The portal works out the limits again when the form is sent, and its answer is the one that counts. A form opened at 23:59 and sent after midnight is refused if the date is no longer allowed, with the message at the field. If a limit can't be worked out, such as an expression that fails, the form is blocked with "The limit cannot be worked out." Developers: see [Developer: Form fields](/portal/developer/form-fields/#date-and-time).


## Slider

The **Slider** field is in the **More fields** group. In its dialog on the **Display** tab:

- **Label** and **Help**, **Required** and **Key**, as for any field, and **Label position** and **Instructions**.
- **Least** and **Most:** numbers, with the least below the most.
- **Step:** a number above 0 that divides the range evenly. A step of 5 fits 0 to 100, and a step of 0.5 fits -10 to 10.
- **Where the handle starts:** a value within the range and on a step. If empty, the handle starts at the least. This is only where the handle rests, and it doesn't count as an answer.
- **Show the value beside the slider:** when ticked, the value is written beside the slider.
- **Unit:** a short text after the value, such as % or kg. Translate it on the **Translations** tab.

![The Slider's dialog in the form builder: least, most, step, where the handle starts, show the value and unit.](../../../../assets/screenshots/portal-fields-slider-builder.png)

### What a person sees

A horizontal slider with its value beside it. The arrow keys move it one step, **Page Up** and **Page Down** move it ten steps, and **Home** and **End** jump to the ends. A screen reader announces it as a slider, with its least, its most and its current value with the unit.

![A treatment level slider at 15 %, with its instructions below.](../../../../assets/screenshots/portal-fields-slider-page.png)

If a slider isn't required and nobody touched it, it sends nothing, because the starting position isn't an answer. A required slider nobody touched is refused at the field, like any required field.

![A required slider that was not touched: "Treatment level is required"](../../../../assets/screenshots/portal-fields-slider-refusal.png)

The value sent is a number, and a whole number when the least, the most and the step are all whole numbers.

In a zone of fields read from a JSON, a field of type `slider` is drawn as this slider.

### What the portal refuses

The form won't save if the least isn't below the most, if the step isn't above 0 or doesn't fit the range, if the handle's starting point isn't within the range and on a step, or if the unit is longer than 20 characters. When a form is sent, a value that isn't a number, is outside the range or isn't on a step is refused, whether it came from the page or from a program: "The value must be between 0 and 100, in steps of 5."

## Dropdown with search and with checkboxes

A select (the **Select** field in the builder) can search its options and can take several values. In its dialog, on the **Display** tab:

- **Search in the options (autocomplete):** tick it to let people type into the select. The list narrows as they type.
- **Characters typed before suggestions:** from 0 to 3, shown once search is on. With 0, the whole list appears as soon as it opens.
- **Several values, ticked in a list of checkboxes:** leave it off for a single choice.
- **Fewest values chosen** and **Most values chosen:** shown once several values are on. Both are whole numbers from 1 up, and the fewest can't be above the most.

![The Display tab of a select in the form builder: search, the characters before suggestions, several values and the fewest and most values chosen.](../../../../assets/screenshots/portal-fields-select-builder.png)

A select with neither search nor several values stays the browser's standard one. A select with more than 200 options always gets search, because a list that long is hard to use without it.

### What a person sees

- **Search:** typing "bistr" in a county field with all 42 counties lists only "Bistrița-Năsăud". Accents and capitals don't matter, and the text matches the start of any word: "iasi" finds "Iași", and "nasaud" finds "Bistrița-Năsăud". When nothing matches, the list says "No results." People can only pick an option, never enter text of their own. With **Characters typed before suggestions** above 0, the list says "Type at least 2 characters." until they've typed enough.

![A county field with "bistr" typed: only Bistrița-Năsăud is listed.](../../../../assets/screenshots/portal-fields-select-search.png)

- **Checkboxes:** the open list has a checkbox for each option. **Select all** appears only for lists of up to 100 options, and not when **Most values chosen** is below the number of options. **Clear** removes every choice. When the list is closed, the control shows the choices as labels, each with a button to remove it. Past three, it shows a count instead, such as "6 selected".

![A field of waste codes with its list open: three codes ticked, and the same three shown as labels above the list.](../../../../assets/screenshots/portal-fields-select-boxes.png)

- **The most:** once the maximum is reached, the other options can't be ticked, and the list says "You can choose at most 6."

![The waste codes with six chosen: the seventh cannot be ticked, and the list says why.](../../../../assets/screenshots/portal-fields-select-max.png)

- **The fewest:** this applies once something is chosen: "Waste codes treated: choose at least 2." A required select left empty says it's required, at the field.
- **Keyboard:** **Arrow Down** opens the list and moves down, **Arrow Up** moves up, **Space** or **Enter** ticks the highlighted option (only **Enter** while typing a search), and **Escape** closes the list. Screen readers hear that it's a combobox with a list and, with checkboxes, that several values can be chosen.

The options can be the form's own or come from an app. Both look the same.

### What the portal refuses

The form won't save if the number of characters is above 3, if the fewest or most values aren't whole numbers from 1 up, or if the fewest is above the most or above the number of options. When a form is sent, every value must be one of the options, none can appear twice, and the number of values must be between the fewest and the most. Otherwise the portal refuses it, whether it came from the page or from a program.

## Password

The **Password** field asks people to choose a password, for example when a supplier creates an account. The portal keeps only a scrambled value that can't be turned back into the password.

In the form builder, open **More fields** and drag in **Password**. Click the field's edit button to open its dialog:

![The form builder's Password dialog: Label, Help, Ask for confirmation and Apply the portal's password policy ticked, Minimum length 12, Required and Key, with a preview of the field.](../../../../assets/screenshots/portal-fields-password-builder.png)

- **Label** and **Help**: the text above the field and a hint under it.
- **Ask for confirmation**: when ticked, the person types the password twice. It's ticked unless you clear it.
- **Apply the portal's password policy**: when ticked, the password must also follow the rules set under **Security**, **Sign-in policy**: the length, plus an upper-case letter, a lower-case letter, a digit and a symbol where the policy asks for them. When clear, only the field's own **Minimum length** applies. Two policy rules never apply to this field: the rule about the person's email or name, since the password may be for someone else's account, and the history of earlier passwords.
- **Minimum length**: from 8 to 128 characters, or 12 if left empty. If the policy asks for more characters, the policy's length applies too.
- **Required**: the form cannot be sent without a password.
- **Key**: the name the answer is kept under.

### What a person sees

The person sees two boxes that show dots instead of letters, one with the field's label, such as **Password**, and one called **Confirm password**. Each has a **Show** button, which turns into **Hide** while the letters are visible. Their browser may offer to save the new password, and they can paste it in.

![A new supplier account form with Company name, Email, Password and Confirm password filled in, the two password boxes showing dots, each with a Show button.](../../../../assets/screenshots/portal-fields-password-page.png)

The form isn't sent while something needs fixing, and each message sits next to the box it's about:

![The same form after pressing Create the account with two different passwords: "The passwords do not match" under Confirm password.](../../../../assets/screenshots/portal-fields-password-mismatch.png)

- **The passwords do not match** appears under **Confirm password**.
- **The password must have at least 12 characters.** appears when the password is shorter than the **Minimum length**.
- A password has at most 1,024 characters.

When the field applies the portal's password policy, the rules are listed under the box and ticked off as the person types. The list always matches the current policy, so if you change the policy, the form follows. If the person presses send before meeting every rule, the form says which ones are still needed.

![The same form with a password that keeps the length and a symbol: the rules are listed under the box, the length and the symbol ticked, an upper-case letter and a digit not yet, and "The password still needs: an upper-case letter, a digit."](../../../../assets/screenshots/portal-fields-password-policy.png)

The portal checks all of this again when the form is sent, so a form sent some other way is refused in the same way, with the unmet rules named.

### Where the password goes

The password itself is never kept, and nobody can read it:

- **What is kept:** a scrambled value (an Argon2id hash with its own random salt). The same password gives a different value each time.
- **People who read what was sent:** it isn't in the list on **Forms**, in an opened submission, in **Export CSV** (the column is left out) or in the email that tells reviewers a form was sent.
- **Drafts:** a half-filled form is saved without the password. Anyone who comes back to it finds the password boxes empty.
- **[Actions](/portal/sites/actions/):** an action the form runs gets the scrambled value, never the password. If an action writes it to its log, the run's log on **Forms** shows **[hidden]** instead.

![The Forms page with a new supplier account open: Company name and Email are shown, and there is no password row.](../../../../assets/screenshots/portal-fields-password-submission.png)

### What the portal refuses

When you save, the form builder tells you what's wrong in these words:

- **A password field's shortest length is not between 8 and 128.**
- **A password field has a password of its own written in the form.** Take the default value out.
- **A password field takes no pattern or length limit of the texts.** Set its **Minimum length** instead.
- **A form with a password field cannot be filled in offline.** The portal scrambles the password when the form is sent, which needs a connection.

A barcode can't draw a password field's text.

## Formatted text

The **Formatted text** field lets people write with bold, lists, sizes and alignment, for example notes on a file or a description. What they write is kept and shown with the same formatting.

In the form builder, open **More fields**, drag in **Formatted text** and click its edit button:

![The form builder's Formatted text dialog: Label, Help, Buttons offered with ten boxes, Longest text 2000, Required and Key, with a preview.](../../../../assets/screenshots/portal-fields-rich-text-builder.png)

- **Label** and **Help**.
- **Buttons offered**: tick the buttons people get. All ten are offered unless you clear some, and at least one must stay ticked:
  - **Bold**, **Italic** and **Underline**;
  - **Superscript** and **Subscript**;
  - **Character size**: **Small**, **Normal**, **Large** and **Very large**;
  - **Bulleted list** and **Numbered list**;
  - **Line spacing**: 1, 1.15, 1.5 and 2;
  - **Alignment**: left, center and right.
- **Longest text, in characters**: from 1 to 100,000, or 10,000 if left empty. It counts the text people see, not the formatting.
- **Required** and **Key**.

### What a person sees

The person sees a toolbar of named buttons above a box to write in, plus a count of the characters they've used. Hover over or focus a button to read its name. **Ctrl+B**, **Ctrl+I** and **Ctrl+U** work as in a word processor. On a phone the toolbar wraps, with buttons big enough to tap.

![The Notes on the file form: a toolbar of buttons, a text with bold, a superscript 2, a numbered list and a centered last line, and the count "146 of 2000 characters".](../../../../assets/screenshots/portal-fields-rich-text-page.png)

- Select the text first, then press a button or choose a size, spacing or alignment. Spacing and alignment apply to every paragraph the selection touches.
- Text pasted from Word or a web page keeps any formatting that has a button here. Everything else comes through as plain text, so fonts and colors are lost.

If the box holds nothing but blank lines, the field counts as empty:

![The same form after pressing Send the notes with only Enter pressed in the notes: "Notes is required".](../../../../assets/screenshots/portal-fields-rich-text-required.png)

A text longer than the longest allowed is refused with **The text can have at most 2000 characters.**

### What is kept

Only formatting from the field's buttons is kept. When a form is sent, the portal strips everything else, whoever sent it and however: scripts, styles, links, images, frames and tables are removed, and their text stays. Formatting from a button you cleared is removed too. What's kept is exactly what people saw, so the text is never shown differently from how it was written.

### Where people read it

- **On Forms:** the list shows the plain text on one line, up to 200 characters. Open a submission to see the text as it was written:

  ![The Forms page with a notes submission open: the text with its bold 40 m2, a numbered list of three works and the last line centered.](../../../../assets/screenshots/portal-fields-rich-text-submission.png)

- **Export CSV** and the **email to reviewers** carry the plain text, a line for each paragraph.

### What the portal refuses

- **A formatted text field must offer at least one button, each from the list and none twice.**
- **A formatted text field's longest text is not between 1 and 100,000 characters.**
- **A formatted text field has a text of its own written in the form.** Take the default value out.
- **A formatted text field takes no pattern or length limit of the texts.** Set its longest text instead.

A barcode can't draw a formatted text field's text.


## Files

With **Files**, people attach files to the form before sending it, and the form's reviewers download them from the submission. It's in the form builder's **More fields** group. In a form [bound to a data model](/portal/sites/model-forms/), a File field of the model appears as this field, with the model's limits, and its files are kept with the record: see [Files in records](/portal/sites/data-models/#files-in-records).

Drag **Files** onto the form and click it. Its dialog asks for:

- **Label** and **Help**.
- **Several files**: tick it to accept more than one file. **Most files** then sets how many, from 1 to 20. Otherwise the field takes one file.
- **Allowed extensions**: tick at least one of pdf, doc, docx, xls, xlsx, odt, ods, csv, txt, jpg, jpeg, png and zip. Files that run, such as exe, js or html, are never offered and never allowed.
- **Largest file, in KB**: from 1 KB to 25,600 KB (25 MB). The default is 10,240 KB, or 10 MB.
- **Files with the same name**: what happens when someone adds a file with the same name as one already there. **Rename the new one** keeps both (`report.pdf`, then `report (1).pdf`). **Replace the first** keeps only the new one. **Refuse the new one** says "A file named report.pdf is already there." Names that differ only in capitals count as the same.
- **Required**, and the **Key** its answer is kept under.

![The dialog of a Files field in the form builder: Several files ticked, Most files 3, the extensions pdf, jpg and png ticked, Largest file 5120 KB and Files with the same name set to Rename the new one.](../../../../assets/screenshots/portal-fields-files-builder.png)

A form with a **Files** field can't be filled in offline, and the portal refuses a form set up with both.

### What people see

A drop zone that says "Drag files here or **Choose files**", with the limits underneath: "Allowed extensions: pdf, jpg, png. At most 5 MB per file. At most 3 files." A single-file field says "Drag the file here or **Choose a file**". On a Romanian page it reads "Trageți fișierele aici sau **Alegeți fișiere**".

![The Files field empty: a dashed zone with "Drag files here or Choose files" and the limits under it.](../../../../assets/screenshots/portal-fields-files-empty.png)

Each file uploads as soon as it's added, one at a time. Its row shows the name and size, a progress bar during the upload, **Uploaded** when it's done, and **Remove** to take it off. The form is sent with the files that uploaded successfully.

![A file going up: deed.pdf is Uploaded and annual-report.pdf shows its progress bar. Nothing is said at the field yet.](../../../../assets/screenshots/portal-fields-files-progress.png)

The form can't be sent while a file is still uploading or if one failed. During uploads, each file shows its own state and the field itself stays quiet. Only when the person presses send does the field say "Wait for the files to finish uploading." or, if a file failed, "Remove the files that could not be uploaded."

A refused file says why, on its own row:

![Three files added: deed.pdf and id-card.png are Uploaded; scan.pdf is refused with "The file's content does not match the extension .pdf.".](../../../../assets/screenshots/portal-fields-files-page.png)

- "This extension is not allowed. Accepted: pdf, jpg, png."
- "The file's content does not match the extension .pdf.": the portal reads the start of the file, which must match its extension: a PDF (starting with its header), a JPEG or PNG image, an Office or OpenDocument file without macros, a ZIP, or plain text for csv and txt. A program is never accepted, whatever its name, so renaming a file won't get it through.
- "The file is larger than 5 MB.", "The file is empty." and "The file has no valid name."
- "No more than 3 files can be added."
- "A file named deed.pdf is already there.": only when the field is set to **Refuse the new one**.
- "Too many files sent too fast. Try again in a minute." A visitor can send 30 files a minute through one form from one address, and a signed-in person 60.
- "Too many files are waiting to be sent. Send the form or remove some." A person can have 100 files waiting for one form, and so can the visitors of one network (an address, or for IPv6 a home's /64 network). One visitor using up their share doesn't affect anyone else's.
- "No more files can be kept waiting right now. Send the form or try again later." Waiting files take up room in the portal's storage: 512 MB for one person or network, 2 GB for all visitors together and 4 GB for everyone, across the site's forms. The room frees up when the files are sent or removed, and a waiting file is deleted after a day.
- "The file could not be uploaded. Try again." and "Files cannot be uploaded right now."
- "The file is no longer available. Upload it again.": the file waited too long and the portal no longer has it.

A file name keeps its accents, but loses any folder path, control characters and spaces at either end. It can be up to 200 characters, extension included.

### Where reviewers find the files

On [Forms](/portal/console/forms/#read-a-submission), choose the form and **Open** a submission. Each file is listed under the field's label, with its size, as a link that downloads it. Only the form's reviewers and administrators can download, and the portal checks this every time. Files never open in the browser: they are always saved.

![The Forms page with a documents submission open: Supporting documents lists deed.pdf, 212 KB, and id-card.png, 86 KB, as links.](../../../../assets/screenshots/portal-fields-files-submission.png)

- The list of submissions names the files beside the first answers.
- The CSV export and the reviewers' email carry the files' names, never the files.
- Deleting a submission deletes its files. So does the form's [retention](/portal/sites/forms/#keep-submissions-for-a-time) when it removes a submission.
- A file that was uploaded but never sent is deleted after 24 hours, unless the person's saved draft holds it.

Developers: see [Developer: Form fields](/portal/developer/form-fields/#files).

## Fields from JSON

**Fields from JSON** is a zone of the form whose fields you don't draw in the builder. Instead, a JSON list of fields describes them, and the form reads it when it opens. Change the JSON and every form that reads it changes too, without a new version of the form. You'll find it in the form builder's **More fields** group.

Drag **Fields from JSON** onto the form and click it. Its dialog asks for:

- **Label**: the zone's heading.
- **Where the JSON comes from**: one of four sources, each asking only for what it needs (see below).
- **Path of the list in the JSON**: where the list of fields sits, such as `data.fields`. If empty, the JSON itself is the list.
- **Required: the form cannot be sent when the fields cannot be loaded**: tick it if the form is useless without them.
- **Key**: the name the zone's answers are kept under.

### The four sources

**JSON text written here** keeps the JSON in the form itself. The console won't save text that isn't a list of fields.

![The dialog of Fields from JSON with the source "JSON text written here": the JSON text, one field "cantitate", a whole number labelled Cantitate (kg) in Romanian and Quantity (kg) in English, required and at least 0.](../../../../assets/screenshots/portal-fields-json-builder-text.png)

**A JSON file of a folder** reads a `.json` file from one of the [folders](/portal/console/files/) on **Files**. Choose the **Folder** and type the **JSON file** name, such as `load-fields.json`. To change the fields, upload a new file with the same name.

![The dialog with the source "A JSON file of a folder": the folder Form data and the file load-fields.json.](../../../../assets/screenshots/portal-fields-json-builder-file.png)

**A named value** reads the result of one of the [named values](/portal/sites/values/). Choose it under **Named value**. The value can itself be the answer to a web call.

![The dialog with the source "A named value": the value loadFields.](../../../../assets/screenshots/portal-fields-json-builder-value.png)

**A web call through a connector** fetches the JSON through one of the portal's web [connectors](/portal/sites/connectors/), so the fields can come from one of your own systems.

- **Web connector**: the connector that makes the call.
- **Path of the call**: added to the connector's address, such as `/fields`.
- **Query**: one line for each parameter, written `name = expression`, such as `code = form.waste_code`. The expression reads the form's fields as `form.<key>`.
- **Reload when these fields change**: the fields the query reads. When a person changes one of them, the fields are fetched again a moment after the last change. A query can only read the fields chosen here.

![The dialog with the source "A web call through a connector": the Waste service connector, the path /fields, the query code = form.waste_code, reloaded when Waste code changes, and the list at data.fields.](../../../../assets/screenshots/portal-fields-json-builder-web.png)

### What the JSON holds

A list of up to 50 fields, at most 256 KB. Each field has a **key**, a **type** and a **label**. It can also be required and have a default value, options, a least and a most, a step and a description:

- Types: text, textarea, number, integer, email, date, datetime, select, multiselect, radio, checkboxes, checkbox, slider and static (a line of text to show).
- A label or description is a single text, or one text per language of the site.
- A field's key can't be one the form already uses, and no key can appear twice.

For example, this JSON describes one field, a required whole number of at least 0, with its label in Romanian and in English: `[{"key":"cantitate","type":"integer","label":{"ro":"Cantitate (kg)","en":"Quantity (kg)"},"required":true,"min":0}]`

### What people see

When the form opens, the zone says "Loading the fields…", and then the fields appear alongside the form's own. If the fields load again, whatever was typed stays, as long as that field is still there.

![The delivery form with its two fields: Delivery code, and Quantity (kg) read from the JSON and holding 120.](../../../../assets/screenshots/portal-fields-json-page.png)

If the source can't be read, because it didn't answer in time or answered with an error, the zone says "The fields cannot be loaded right now." with a **Try again** button. If **Required** is ticked, the form can't be sent until the fields load.

![A delivery form whose zone cannot be loaded: "The fields cannot be loaded right now." and a Try again button.](../../../../assets/screenshots/portal-fields-json-unavailable.png)

If the JSON loads but doesn't describe the fields correctly, the zone says "The description of the fields is not right:", followed by the problem, such as "a key is there twice", and the key. Whoever owns the JSON needs to fix it.

The fields can be fetched up to 60 times a minute from one place. The portal keeps what it served for 24 hours, so the form is checked against the fields the person saw, even if the JSON has changed since. A form left open for more than a day is refused when sent, and the person has to reload the page.

### In the console

**Forms** shows the zone's answers under its label, as `key: value` for each field with a value. The CSV export gives the zone one column.


![The Forms page with a delivery submission open: Delivery code LV-2041, and Load details, cantitate: 120.](../../../../assets/screenshots/portal-fields-json-submission.png)

Developers: see [Developer: Form fields](/portal/developer/form-fields/#fields-from-json).
