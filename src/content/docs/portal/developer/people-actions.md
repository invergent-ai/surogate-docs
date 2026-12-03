---
title: Managing people from steps
description: The findPerson, invitePerson, updatePerson, setPersonGroups and unlockPerson actions, as the site's configuration writes them.
---

This page shows how the site's configuration writes these actions. For what they do and who may run them, see [Managing people from steps](/portal/sites/people-actions/).

## The actions

```yaml
- type: findPerson
  email: form.email
  into: person
- type: invitePerson
  email: form.email
  site: main
  groups: '["volunteers"]'
  message: '"Bine ați venit!"'
  into: invitation
- type: updatePerson
  email: form.email
  name: form.name
  fields:
    department: form.department
  status: active
- type: setPersonGroups
  email: form.email
  add: '["volunteers"]'
  remove: '["applicants"]'
- type: unlockPerson
  email: form.email
```

- What each action keeps in `into`: `findPerson` keeps `{id, email, name, status, fields, groups: [{name, source}]}` or `null`, and `updatePerson` keeps the same. `setPersonGroups` keeps `{groups}`, `invitePerson` keeps `{id}` and `unlockPerson` keeps `{done}`.
- `site` is a site's id. `fields` names user fields, each with an expression. `status` is `active` or `disabled`. `groups`, `add` and `remove` are lists of group names.

## Load checks

- A form with `public: true`, or an endpoint with `access: public` or a `cache`, can't use these actions: `people_public`.
- A job that uses them must name `runAs`: `people_needs_run_as`.
- A job that isn't started by time (`every`, `at`, `daily`, `cron`) can only run `findPerson`. That holds for its actions, its `onError`, and the endpoints and flows they reach: `people_untrusted`.

## Delete a person, check a login, register a person

```yaml
- type: deletePerson
  email: "'fost.angajat@spital.ro'"

- type: checkCredentials
  user: form.email
  password: form.parola
  into: verificare        # {valid, userId?, reason?}

- type: registerPerson
  email: form.email
  name: form.nume
  password: form.parola   # optional, a job's or an administrator's only: left out, the owner of the address chooses it
  fields:
    unitate: form.unitate # user field: expression, a job's or an administrator's only
  site: primaria
  into: cont              # {status: pending | exists}
```

- Only a job whose `runAs` is an administrator can use `deletePerson`, never a form. A job started by anything other than time can't delete.
- `checkCredentials` and `registerPerson` can go in a form that anyone may send. Unless a job or an administrator runs it, `registerPerson` refuses `password` and `fields` ("Only an administrator or a job may give a new account its password."). Without one, `checkCredentials` also answers `reason: invalid` for every kind of failure.
- `deletePerson`, `setPersonRoles` and `registerPerson` change the database the moment they run. The run's changes to the portal's files are only written once, at the end, so if a later step fails, the person stays changed.
- `registerPerson` needs `signUp` turned on in the sign-in policy, and mail set up. Until the person uses the link, the sign-up waits in `self_service_tokens` with its fields and a password hash.

