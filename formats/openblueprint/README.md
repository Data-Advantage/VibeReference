# OpenBlueprint

What an app does, what it is built on and how that is set up, in JSON. **Draft 0.1.** Start with [the overview](../README.md) for the rules, the checker and examples.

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
| `platforms` | Where do people use it: the web, a phone, a terminal? |
| `technologies` | What is it written with? |
| `codingTools` | Which AI tools write the code, and which files tell them how? |
| `services` | Which vendors does it depend on, for what, and why those? What does each one receive, and how would you leave? |
| `services[].settings` | What is switched on or chosen in each vendor's own dashboard? |
| `ai` | Which AI models does it use, for what, and what happens when one fails or costs too much? |
| `repositories` | Where is the code, and which branch is live? |
| `domains` | Which web addresses does it own, and where does each one lead? |
| `environments` | Which copies are running, how does new code reach them, and which services are in test or live mode in each? |
| `variables` | Which settings does it need, and where are they set? Names only. |
| `webhooks` | Which services send messages to the app, and how does it know they are real? |
| `switches` | Which features can be turned on or off without changing the code? |
| `jobs` | What runs by itself? |
| `qualities`, `rules` | What standards must it meet, and what must anyone changing it follow? |
| `decisions`, `openQuestions` | What was chosen, and what is not settled? |
| `business` | Where is the [venture file](../openventure/)? |
| `documents`, `sources` | Where is the longer writing, and where did these facts come from? |

Every field is described in [`blueprint.schema.json`](schema/0.1/blueprint.schema.json).

## The setup your code does not show

Much of an app's setup sits in vendor dashboards, where a coding agent can't see it. Write those choices under the service they belong to:

```json
{
  "id": "clerk",
  "name": "Clerk",
  "does": "sign-in",
  "state": "in-use",
  "settings": [
    { "id": "sign-in-methods", "name": "Sign-in methods", "value": ["Google", "Email code"] },
    {
      "id": "redirects",
      "name": "Allowed redirect addresses",
      "value": ["https://my-app.example.com"],
      "appliesIn": ["prod"],
      "why": "Sign-in fails when the live address is missing here."
    }
  ]
}
```

List a setting when the app would break, cost more or become less safe if someone changed it. You don't need to copy the whole dashboard. Keys and passwords never go here: put the name in `variables` and the value in your secret store.

The checker reports:

- a secret whose name starts with a prefix such as `NEXT_PUBLIC_` or `VITE_`, which would send it to every visitor
- a variable or webhook that an environment needs but does not have, once you have looked and filled in `presentIn`
- a webhook with no way to tell a real message from a fake one
- the same setting given twice for one environment

[`follow-up-writer.blueprint.json`](../examples/follow-up-writer.blueprint.json) shows all of these parts filled in.

## What it leaves out

A field belongs here only if a person has to decide it, more than one tool needs it and the code can't already answer it. So these stay elsewhere:

- **In the code:** database field types, package versions, components and styling.
- **In their own formats:** [OpenAPI](https://spec.openapis.org/oas/latest.html) for an API's details, and your host's own file for deploy settings. Point to them from `interfaces`, `documents` or a service's `configFile`.
- **In the venture file:** what each vendor costs you, your own price, customers, launch stage and results.
