---
title: Listings
description: The listing widget in a page's file, and the pages a model makes for itself.
---

This is the configuration behind [Listings](/portal/sites/listings/). That page covers what people see in a listing and what each person may do there.

## A listing on a page

A listing is the portal's `listing` widget. Add it to a page's file (`sites/<site>/pages/<page>.yaml`):

```yaml
regions:
  main:
    - id: requests
      app: portal
      widget: listing
      preferences:
        model: requests
        columns: [subject, status, amount]
        filters: [status]
        add: true
        edit: true
        delete: false
```

- `model`: the model whose records it shows.
- `columns`: the fields to show, up to 20. A link field shows the title of the record it points to. Leave it out to show the title and the first few fields.
- `filters`: filterable fields people can filter on, by exact value: text, numbers, dates, yes or no.
- `add`, `edit`, `delete`: whether the listing offers these. The model's [permissions](/portal/sites/data-models/#who-may-do-what) still decide who may actually use them.
- `form`: the id of a [form bound to the model](/portal/developer/forms/#a-form-bound-to-a-model), either the model's own `model-<id>` or one you wrote. **Add** then links to that form, and **Open** and **Edit** link to it with `?record=<id>`, instead of using the page's own detail view and dialog. A form that doesn't exist, or that is bound to another model, is refused.
- `map`: `true` shows a map of the model's first location field above the table. See [Maps](/portal/developer/maps/#the-map-widget).
- `addForm`, `editForm`: the id of a site form that **Add** or **Edit** opens in a [pop-up window](/portal/developer/layouts/#a-pop-up-window), instead of the listing's own window. They only apply when `add` and `edit` are on.

```yaml
      preferences:
        model: requests
        add: true
        edit: true
        addForm: request-add
        editForm: request-edit
```

- **Edit** fills in the form with the record's values, in each field whose key matches a field name of the model. It also sends the record's id, which the form's actions read as `submission.record`. The form saves the record itself, for example with `updateRecord` on `id: submission.record`.
- If someone isn't allowed to send a form, they don't see its button. Both forms count towards the page's limit of five.
- The form's `closeFormPopup` action, with `reload: listing`, closes the window and makes the listing fetch its rows again.

If the model has calculated fields, rules, conditions, states or lines, the **Add** and **Edit** dialog loads the model's logic along with the page (`/_portal/assets/model-form.<hash>.js`) and runs it as the person types.

A listing can also show a data source, and can sort, filter, group and export. Those preferences, and `source`, are covered in [Developer: Data sources](/portal/developer/data-sources/#a-listing-over-a-model-or-a-source).

## A model's own page

A model can have its own page on a site, with a listing that offers everything. In the model's file (`models/<id>.yaml`):

```yaml
pages:
  - site: main
    path: /requests/register
    title: { ro: Registrul cererilor, en: Request register }
```

- `site` and `path`: where the page lives.
- `title`: the page's title. Defaults to the model's name.
- A `path` already taken by a page you wrote is refused.
