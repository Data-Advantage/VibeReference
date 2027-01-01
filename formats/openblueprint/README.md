# OpenBlueprint

What an app does and what it is built on, in JSON. **Draft 0.1.** Start with [the overview](../README.md) for the rules, the checker and examples.

It records what you have agreed the app should be, so a coding agent knows what to build, what to leave alone and how to tell it worked. Update it in the same change as the code, or it will go stale.

## Start with this

```json
{
  "$schema": "https://raw.githubusercontent.com/Data-Advantage/VibeReference/main/formats/openblueprint/schema/0.1/blueprint.schema.json",
  "openblueprint": "0.1",
  "id": "my-app",
  "name": "My App",
  "promise": {
    "user": "Solo consultant",
    "job": "Turn meeting notes into a follow-up email",
    "outcome": "An email to edit, with next steps"
  },
  "workflows": [
    {
      "id": "write-follow-up",
      "name": "Write a follow-up",
      "acceptance": [{ "id": "copy-email", "text": "The user can copy the email." }]
    }
  ]
}
```

Save it as `my-app.blueprint.json`.

## What goes in it

| Section | The question it answers |
|---|---|
| `promise` | Who is it for, and what do they end up with? |
| `workflows` | What can people get done, and how do we know it works? |
| `outOfScope` | What should nobody build, even if it seems helpful? |
| `roles` | What may each kind of user do? |
| `data` | What does it keep, who owns it and how sensitive is it? |
| `screens`, `interfaces` | Where do people and other software use it? |
| `technologies` | What is it written with? |
| `services` | Which vendors does it depend on, for what, and why those? |
| `repositories` | Where is the code, and which branch is live? |
| `environments` | Which copies are running, and which services are in test or live mode in each? |
| `variables` | Which settings does it need, and where are they set? Names only. |
| `jobs` | What runs by itself? |
| `qualities`, `rules` | What standards must it meet, and what must anyone changing it follow? |
| `decisions`, `openQuestions` | What was chosen, and what is not settled? |
| `business` | Where is the [venture file](../openventure/)? |
| `documents`, `sources` | Where is the longer writing, and where did these facts come from? |

Every field is described in [`blueprint.schema.json`](schema/0.1/blueprint.schema.json).

## What it leaves out

A field belongs here only if a person has to decide it, more than one tool needs it and the code can't already answer it. So these stay elsewhere:

- **In the code:** database field types, package versions, components and styling.
- **In their own formats:** [OpenAPI](https://spec.openapis.org/oas/latest.html) for an API's details, and your host's own file for deploy settings. Point to them from `interfaces` or `documents`.
- **In the venture file:** price, customers, launch stage and results.
