---
title: ".nvmrc vs .node-version: Which File Should You Use?"
description: "Use .nvmrc if anyone on your team uses nvm, because nvm does not read .node-version. See which version managers, CI tools and hosts read each file."
---

# .nvmrc vs .node-version: Which File Should You Use?

Use `.nvmrc` if anyone on your project uses nvm, because nvm does not read `.node-version`. Use `.node-version` if your team uses nodenv, which looks for that name. Most other tools read both. The two files do the same job: they hold the Node.js version your project expects.

| Your situation | Use |
|---|---|
| Someone uses nvm | `.nvmrc` |
| Everyone uses nodenv | `.node-version` |
| Everyone uses fnm, mise or asdf | Either one |
| A public project with unknown contributors | `.nvmrc`, because nvm users have no alternative |
| You deploy on Vercel | Either one, plus `engines.node` in `package.json` |

Whichever you choose, [commit it](./should-you-commit-nvmrc).

## What is the difference?

The name, and which tools look for it. For a plain version number, the content is the same:

```
24.11.0
```

`.nvmrc` belongs to nvm, and nvm defines what it may contain. Besides a number, it accepts names such as `lts/*` for the newest long-term support release, and it allows comments that start with `#`.

`.node-version` has [no agreed format](https://github.com/shadowspawn/node-version-usage). Each tool decides what it accepts. A full three-part number works everywhere, while names and comments may not.

So write a full version number such as `24.11.0` in either file. You can then rename the file, or switch tools, without surprises.

## Which version managers read each file

| Tool | `.nvmrc` | `.node-version` | Notes |
|---|---|---|---|
| nvm | Yes | **No** | Searches parent folders too |
| fnm | Yes | Yes | Reads `.nvmrc` first if both exist |
| nodenv | Only with a plugin | Yes | `.node-version` is its own format |
| mise | After you turn it on | After you turn it on | Its own file is `mise.toml` |
| asdf | After you turn it on | After you turn it on | Its own file is `.tool-versions` |
| Volta | Not its format | Not its format | Pins the version in `package.json`. The project says it is unmaintained |

Two of these catch people out.

**mise** ignores both files until you [enable them for Node.js](https://mise.jdx.dev/lang/node.html):

```bash
mise settings add idiomatic_version_file_enable_tools node
```

**asdf** needs this line in `~/.asdfrc`:

```
legacy_version_file = yes
```

If a teammate says the version file "does nothing", check these settings first.

## Which CI tools and hosts read each file

| Platform | `.nvmrc` | `.node-version` | Notes |
|---|---|---|---|
| GitHub Actions (`setup-node`) | Yes | Yes | You must name the file |
| Netlify | Yes | Yes | Overrides the setting in the dashboard |
| Cloudflare Workers Builds | Yes | Yes | `NODE_VERSION` also works |
| Render | Yes | Yes | Reads `.node-version` first |
| Railway (Railpack) | Yes | Yes | `engines.node` wins over both |
| Vercel | Not documented | Not documented | Uses `engines.node` or the project setting |

This table reflects each platform's documentation as of December 2026: [Netlify](https://docs.netlify.com/build/configure-builds/manage-dependencies/), [Cloudflare](https://developers.cloudflare.com/workers/ci-cd/builds/build-image), [Render](https://render.com/docs/node-version), [Railpack](https://railpack.com/languages/node) and [Vercel](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions).

GitHub Actions does not look for the file on its own. Point `setup-node` at it:

```yaml
steps:
  - uses: actions/checkout@v7
  - uses: actions/setup-node@v7
    with:
      node-version-file: ".nvmrc"
```

Vercel is the one to plan for. Its documentation covers only `engines.node` and the project setting, and it lets you pick a major version, not an exact one:

```json
{
  "engines": {
    "node": "24.x"
  }
}
```

## Can you keep both files?

Yes, and it is reasonable when some contributors use nvm and others use nodenv. The risk is that someone updates one and forgets the other.

That failure is hard to spot, because tools disagree about which file wins. fnm reads `.nvmrc` first. Render reads `.node-version` first. With two different versions in the repository, your laptop and your server can run different releases of Node.js with no warning.

If you keep both, make CI compare them:

```bash
diff .nvmrc .node-version
```

The command fails when the files differ. If you do not need both, delete one.

## What about engines in package.json?

`engines.node` answers a different question. It states the range of versions your project supports. A version file names the one version to use while working on it.

| | `.nvmrc` or `.node-version` | `engines.node` |
|---|---|---|
| Holds | One version | A range |
| Switches your local Node.js | Yes, through a version manager | Usually not |
| Read by npm | No | Yes, as a warning by default |
| Read by Vercel | Not documented | Yes |

Use both, and make sure the version in the file falls inside the range.

## How to switch from one to the other

Renaming is enough when the file holds a full version number:

```bash
git mv .node-version .nvmrc
```

Then update every place that names the file, such as `node-version-file` in your GitHub Actions workflows. If the file holds a name such as `lts/*`, replace it with a number first, because the other tool may not understand it.

## See Also

- [Should You Commit .nvmrc and .node-version?](./should-you-commit-nvmrc) explains why the file belongs in Git.
- [Should You Commit .tool-versions?](./should-you-commit-tool-versions) covers the asdf format for several languages at once.
- [Should You Commit mise.toml?](./should-you-commit-mise-toml) covers mise's own config file.
- [Should You Commit .github/workflows/?](./should-you-commit-github-workflows) covers the CI files that read your version file.
- [The Developer's Guide to What Belongs in Your Git Repository](./git-repository-files-guide) covers every other file type.
