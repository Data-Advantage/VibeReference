# OpenVenture

The business side of your apps, in JSON. **Draft 0.1.** Start with [the overview](../README.md) for the rules, the checker and examples.

## Start with this

```json
{
  "$schema": "https://raw.githubusercontent.com/Data-Advantage/VibeReference/main/formats/openventure/schema/0.1/venture.schema.json",
  "openventure": "0.1",
  "id": "my-app",
  "name": "My App",
  "lifecycle": { "stage": "building" }
}
```

Save it as `my-app.venture.json`. That is a complete, valid file. Add sections as you learn things, and leave out the ones you can't fill.

## What goes in a venture file

| Section | The question it answers |
|---|---|
| `lifecycle` | Is it an idea, being built, live or retired? Is it moving? |
| `business` | How does it earn? Can a stranger pay today? |
| `customers` | Who is it for, and who is it not for? |
| `positioning` | What would people use instead, and why is this better? |
| `messaging` | What words sell it? |
| `strategy` | What are we trying to do, and what have we decided? |
| `pricing` | What are the plans, prices and included amounts? |
| `marketing` | How do people find it, week in and week out? |
| `promotion` | What launches and campaigns have a start and an end? |
| `brand`, `legal` | Where are the logo, colors, privacy policy and terms? |
| `metrics` | What are the numbers, and on what date? |
| `readiness` | What does it still need, and what is the proof? |
| `agents`, `limits` | What may AI agents do alone, and what may nobody do? |
| `technical` | Where is the [blueprint](../openblueprint/)? |
| `documents`, `sources` | Where is the longer writing, and where did these facts come from? |

**No proof, no pass.** A readiness check marked `pass` or `fail` needs evidence and a date. Otherwise it is `unknown`.

## The portfolio file

`portfolio.json` has an `apps` list. Each entry is an app written in place, or a pointer to its file: `{ "file": "my-app.venture.json" }`. It can also hold a strategy across all apps and say how the apps help each other.

Every field is described in the schemas: [`venture.schema.json`](schema/0.1/venture.schema.json) and [`portfolio.schema.json`](schema/0.1/portfolio.schema.json).

## What it leaves out

- **How the app is built.** That is [OpenBlueprint](../openblueprint/).
- **Running the company.** For ownership, staff, governance and accounts, look at [CorpoSpec](https://corpospec.com).
- **Business model canvases.** [BMML](https://github.com/hiasinho/bmml) covers those.
