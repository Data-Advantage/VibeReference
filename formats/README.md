# Open formats

Plain JSON files that describe a software company and its apps, so people, tools and AI agents all read the same facts.

**Status: draft 0.1. Fields can still change, and both names are working names.**

| Format | The question it answers | Goes with |
|---|---|---|
| [OpenVenture](openventure/) | Is this a business? Who each app is for, what it costs, how people find it, what it still needs. | [LaunchWeek](https://www.launchweek.ai) |
| [OpenBlueprint](openblueprint/) | What are we building, and on what? What people can do with the app, its data, its vendors and how each one is set up. | [VibeWeek](https://www.vibeweek.ai) |

[OPF](https://github.com/OpenPresentation/opf) does this for slide decks: a plain file that a person, a tool or an agent can read and write.

## How the files fit together

```
portfolio.json               every app you run
  my-app.venture.json        the business around one app
    my-app.blueprint.json    how that app is built
```

Each file points to the next. Use one, two or all three.

- **A fact lives in one file only.** Price is in the venture file. Hosting is in the blueprint file.
- **Both files for an app use the same `id`.**
- **They change for different reasons.** A new price should not touch the file a coding agent builds from.

Because they link, the checker can catch what one file alone can't show. For example, it warns when the business says it takes money but payments are in test mode.

## Check a file

Needs Node 22 or later. In this folder:

```bash
npm ci
node cli.mjs validate path/to/portfolio.json   # check a file and every file it points to
node cli.mjs public path/to/portfolio.json     # print only what is marked public
npm test
```

Beyond the schemas, the checker finds pointers that lead nowhere, ids used twice, missing settings, work with no way to tell it is done, and text that looks like a key.

## Rules both formats share

1. **Names, never secrets.** No field is for a key or password. The checker refuses text that looks like one. It can't catch every secret, so look before you publish.
2. **Say how you know.** `provenance` marks a statement as `observed` (seen in a source), `decided` (the owner chose it) or `assumed` (a guess).
3. **Private unless you say so.** Nothing is public until the file says `"visibility": "public"`. Even then, these stay private until each is marked public too: strategy, costs, metrics, readiness, agents, environments, variables, service settings, webhooks and switches. Limits, rules, open questions, extensions and local file paths are never exported.
4. **No unknown fields.** A typo is an error. Your own data goes in `extensions`, under a name you own, such as `com.example.review`.

`public` applies rule 3. Publishing the original file does not, even if it is full of `private` labels.

## Examples

[`examples/portfolio.json`](examples/portfolio.json) lists four real Data Advantage products at different points:

| App | What it tests | Files |
|---|---|---|
| Pixola | A live app with monthly plans and credits | [venture](examples/pixola.venture.json), [blueprint](examples/pixola.blueprint.json) |
| LLM Reference | A free site with no accounts | [venture](examples/llmreference.venture.json), [blueprint](examples/llmreference.blueprint.json) |
| pptx.dev | An API charged by use, where buying is not open yet | [venture](examples/pptx-dev.venture.json), [blueprint](examples/pptx-dev.blueprint.json) |
| Kirkland Newborn | A parked plan | Written straight into the portfolio file |

They were written from public pages read between 2026-12-22 and 2027-01-01, so prices may have changed since and the blueprints are not complete. Lines marked `assumed` were drafted to test the format and are not the owner's stated position.

[`follow-up-writer.blueprint.json`](examples/follow-up-writer.blueprint.json) is a made-up app that shows every technical part filled in, including the private ones: environments, settings, webhooks and rules.

[`vibereference.blueprint.json`](examples/vibereference.blueprint.json) describes the site in this repository, from the files in this repository.

## Versions

Each version has its own folder under `schema/`. A file names the version it was written for in its first field, `openventure` or `openblueprint`, and the checker stops at a version it does not know. While the version starts with 0, a new one may rename or remove fields.

Everything here is under the repository's [MIT license](../LICENSE).
