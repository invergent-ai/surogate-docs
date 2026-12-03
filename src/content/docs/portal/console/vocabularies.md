---
title: Vocabularies
description: Make the categories content is sorted by, and change them, in the console.
---

A vocabulary sorts content into categories, such as Topics or Area. You make and change vocabularies on the **Vocabularies** page, and every save becomes a [version](/portal/console/versions/) you can undo.

**Vocabularies** is for administrators, on a portal whose site files the portal keeps.

![The Vocabularies page: News categories, with its 4 categories, sorting News.](../../../../assets/screenshots/portal-vocabularies-list.png)

## The list

Each vocabulary in the list shows its name, how many categories it has, and the content types it sorts.

- **Edit** opens it.
- If a vocabulary is written in a way the console can't edit, it's marked **Cannot be read**, and the only thing you can do with it is **Remove vocabulary**.
- A portal can have at most 20 vocabularies. Once it has 20, **New vocabulary** is turned off.

## Make a vocabulary

1. Press **New vocabulary**.
2. Type its **Name** in Romanian and in English. The console makes its **Id** from the English name. You can change the id before the first save, but not after.
3. Under **Sorts**, choose **All content types**, or choose **Only these content types** and tick the ones you want.
4. Tick **An entry may take several categories**, or leave it unticked so each entry takes one category at most.
5. Add its categories, then press **Save**.

## Categories

![A vocabulary's categories in the editor: Urbanism, Culture, Transport and Social services, each with its names in both languages, its id, and its buttons.](../../../../assets/screenshots/portal-vocabulary-edit.png)

- **Add a category** adds one at the top level. **Add under** adds one beneath an existing category.
- Give each category a name in Romanian and in English. Its id, shown beside it, comes from the English name. The id is unique within the vocabulary and can't change once saved. Entries refer to their categories by id, so renaming a category never affects them.
- **Up** and **Down** move a category among its neighbours. **Under the one above** tucks it under the category above, and **Out one level** takes it out of its parent. Anything under a category always moves with it.
- Categories nest up to five levels deep, and a vocabulary holds up to 500 of them.

## Removing

**Remove** deletes a category along with everything under it. **Remove vocabulary** deletes the whole vocabulary. Both ask you to confirm first.

- If a page has a list that shows a category's entries, you need to change that page first. The console names those pages and won't save until you do. The same goes for collections.
- Entries keep a removed category until the next time they're saved or published. Then they lose it.
- Turning off **An entry may take several categories**, or no longer sorting a content type, also changes entries the next time they're saved or published.

## When a save is refused

The portal checks a vocabulary before saving it. Any problem with a category is listed with the category's full path from the top, such as "Roads › Repairs".

If someone else saved a change while you were editing, the console shows you the newest version of the vocabulary and doesn't keep your changes. Make them again. For a new vocabulary, just save it again.

If someone wrote comments in a vocabulary's file by hand, the console drops them when it saves.
