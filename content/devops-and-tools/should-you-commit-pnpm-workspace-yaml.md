---
title: "Should You Commit pnpm-workspace.yaml to Git?"
description: "Yes, commit pnpm-workspace.yaml. It defines your workspace packages and holds pnpm settings, so installs can fail without it. See what is safe to put in it."
---

# Should You Commit pnpm-workspace.yaml to Git?

Yes. Commit `pnpm-workspace.yaml`, and never add it to `.gitignore`. It tells pnpm which folders belong to your workspace and how to install them. Commit it even if your project is a single package, because pnpm now keeps project settings there too.

| What the file holds | What breaks if it is missing |
|---|---|
| `packages` | Packages in your repository cannot find each other |
| `catalog` and `catalogs` | Every `catalog:` version in a `package.json` has nothing to point at |
| `allowBuilds` | Dependencies that need a build script are blocked again |
| Other settings | Each machine falls back to pnpm's defaults |

## What pnpm-workspace.yaml does

In a monorepo, the file sits next to the root `package.json` and lists where your packages are:

```yaml
packages:
  - "apps/*"
  - "packages/*"
```

With that in place, one app can depend on a package in the same repository by using `workspace:*` as the version:

```json
{
  "name": "web",
  "dependencies": {
    "ui": "workspace:*"
  }
}
```

Without the file, pnpm does not know the other package exists. On pnpm 12, installing a project like this one with the file missing stops with `Failed to resolve b@workspace:*`, where `b` is the local package. A fresh clone and every CI run would hit the same error.

The root `package.json` always counts as part of the workspace, so you do not need to list it.

## Why it is there when you do not have a monorepo

pnpm also uses this file for [project settings](https://pnpm.io/pnpm-workspace_yaml). A single-package project can work without it, and then one day it appears.

The most common trigger is build scripts. pnpm does not run install scripts from your dependencies until you approve them, because those scripts can run any code. Take a project that uses `esbuild`. On pnpm 12, the first install stops with `ERR_PNPM_IGNORED_BUILDS` and tells you to run `pnpm approve-builds`. Your answer is saved here:

```yaml
allowBuilds:
  esbuild: true
```

Commit that change. If you leave it out, the next person to clone the project gets the same error, and so does your CI.

Review it as well. Each `true` gives a package permission to run code on every developer's machine, so a new line in `allowBuilds` deserves the same attention as a new dependency.

## Catalogs belong in Git too

[Catalogs](https://pnpm.io/catalogs) let you write a version range once and use it in many packages:

```yaml
packages:
  - "packages/*"

catalog:
  react: ^19.0.0
```

```json
{
  "dependencies": {
    "react": "catalog:"
  }
}
```

Here the `package.json` no longer says which version you want. The answer exists only in `pnpm-workspace.yaml`, so the two files have to be committed together.

## What not to put in it

The file is safe to commit as long as it holds settings and not secrets.

| Put it in `pnpm-workspace.yaml` | Keep it out |
|---|---|
| Workspace folders and catalogs | Registry tokens and passwords |
| Approved build scripts | Paths that exist only on your computer, such as your own `storeDir` |
| Install settings the whole team shares | Personal preferences, which belong in your global pnpm config |

If you use a private registry, supply its token through an environment variable. [Should You Commit .npmrc?](./should-you-commit-npmrc) shows how to do that without leaking it.

## Which pnpm files to commit

Commit these together. A change to one often changes another:

```bash
git add package.json pnpm-workspace.yaml pnpm-lock.yaml
```

Your `.gitignore` needs only the two folders pnpm can rebuild:

```gitignore
node_modules/
.pnpm-store/

# Do NOT add pnpm-workspace.yaml or pnpm-lock.yaml here
```

A normal workspace has one `pnpm-workspace.yaml` and one `pnpm-lock.yaml`, both at the root. If you find a second workspace file deeper in the repository, check whether it is left over from a project that was moved in. pnpm treats the folder that holds it as a separate workspace.

## pnpm-workspace.yaml or the workspaces field?

npm and Yarn read workspace folders from a `workspaces` list in the root `package.json`. pnpm does not use that list to link packages.

| Package manager | Where workspaces are defined |
|---|---|
| pnpm | `pnpm-workspace.yaml` |
| npm | `workspaces` in `package.json` |
| Yarn | `workspaces` in `package.json` |

If you are moving from npm or Yarn, copy the same folder patterns into `pnpm-workspace.yaml`. Delete the old list once nothing else reads it. Some build tools do, so check before you remove it.

## See Also

- [Should You Commit pnpm-lock.yaml?](./should-you-commit-pnpm-lock-yaml) covers the lock file that goes with it.
- [Should You Commit .pnpm-store?](./should-you-commit-pnpm-store) covers the pnpm folder you should ignore.
- [Should You Commit .npmrc?](./should-you-commit-npmrc) covers registry settings and tokens.
- [npm vs pnpm](./npm-vs-pnpm) helps you choose between them.
- [The Developer's Guide to What Belongs in Your Git Repository](./git-repository-files-guide) covers every other file type.
