---
title: "Should You Commit pnpm-lock.yaml, or Add It to .gitignore?"
description: "Yes, commit pnpm-lock.yaml and pnpm-workspace.yaml to Git. Ignore .pnpm-store and node_modules. See why, and how to handle CI installs and merge conflicts."
---

# Should You Commit pnpm-lock.yaml, or Add It to .gitignore?

Yes. Commit `pnpm-lock.yaml` to Git, and do not add it to `.gitignore`. The pnpm documentation says to [always commit the lockfile](https://pnpm.io/git).

pnpm creates several files with similar names, and they do not all belong in Git:

| File or folder | Commit it? | Why |
|---|---|---|
| `pnpm-lock.yaml` | **Yes** | Records the exact version of every package |
| `pnpm-workspace.yaml` | **Yes** | Lists your workspace packages and pnpm settings |
| `package.json` | **Yes** | Declares the version ranges you accept |
| `.pnpm-store/` | **No** | A download cache that pnpm rebuilds |
| `node_modules/` | **No** | Installed from the lockfile |

## Why commit it

`pnpm-lock.yaml` records the exact dependency tree your project uses. Without it, every `pnpm install` picks versions from the registry again, so two developers or two CI runs can end up with different packages. With it, pnpm can also skip that step, which makes installs faster.

This is the same principle behind committing `package-lock.json` with npm or `yarn.lock` with Yarn. If you are coming from npm and want to understand how pnpm compares, see [npm vs pnpm](/devops-and-tools/npm-vs-pnpm). For the reasoning across every package manager, see [Lock Files: Commit or Ignore?](/devops-and-tools/lock-files-commit-or-ignore).

## What pnpm-lock.yaml contains

Unlike npm's JSON-based `package-lock.json`, pnpm uses YAML. The file records three things for every package in your dependency tree:

1. **Exact versions.** Not the `^19.0.0` range from your `package.json` — the resolved `19.0.2` that was actually installed.
2. **Integrity hashes.** A cryptographic hash (SHA-512) of each package tarball. If a package is tampered with on the registry, the hash mismatch is caught during install.
3. **Dependency relationships.** Which packages depend on which other packages, and the exact versions of those transitive dependencies.

Here is the lock file for a project with one dependency:

```yaml
lockfileVersion: '9.0'

importers:

  .:
    dependencies:
      ms:
        specifier: ^2.1.3
        version: 2.1.3

packages:

  ms@2.1.3:
    resolution: {integrity: sha512-6FlzubTLZG3J2a/NVCAleEhjzq5oxgHyaCU9yYXvcLsvoVaHJq/s5xXI6/XXP6tz7R9xAOtHnSO/tXtF3WRTlA==}

snapshots:

  ms@2.1.3: {}
```

- **`importers`** lists each package in your repository, the range it asked for (`specifier`) and the version it got.
- **`packages`** holds one entry per resolved package, with its integrity hash.
- **`snapshots`** records which dependencies each package was installed with.

Do not remove or empty the `resolution` field. When we emptied it for a registry package, pnpm 12 stopped with `ERR_PNPM_BROKEN_LOCKFILE`. If an entry is damaged, restore the file from Git and run `pnpm install`.

The YAML format is more readable than npm's JSON lock file, which makes reviewing diffs during dependency updates easier. You can scan a `pnpm-lock.yaml` diff and quickly see which packages changed and what new transitive dependencies were pulled in.

## The content-addressable store advantage

One concern people have about lock files is that they tie you to specific versions. With pnpm, updating is straightforward, and the underlying storage model makes it painless.

pnpm stores every package version once in a global content-addressable store on your machine (at `~/.local/share/pnpm/store` on Linux and `~/Library/pnpm/store` on macOS). When you install packages in a project, pnpm creates hard links from `node_modules` into that store rather than copying files. The result:

- **Disk space savings.** Ten projects using React 19.0.2 share a single copy on disk. With npm, you would have ten copies.
- **Faster installs.** Hard-linking a file is nearly instant compared to downloading and writing a fresh copy.
- **Lock file stays relevant.** Because the store is content-addressed (each package is identified by its integrity hash), the hashes in `pnpm-lock.yaml` directly correspond to what is on disk. The lock file and the store work together.

This storage model is one of the main reasons teams switch to pnpm, and the lock file is what connects your project to the right entries in the store.

## Using --frozen-lockfile in CI

In local development, `pnpm install` reads the lock file and installs from it, updating the lock file only if `package.json` has changed. That is fine for daily work. In CI, you want stricter behavior.

```bash
pnpm install --frozen-lockfile
```

This flag tells pnpm: install exactly what the lock file says, and fail if there is any mismatch between `package.json` and `pnpm-lock.yaml`. If someone forgot to run `pnpm install` after changing `package.json` and committed an out-of-date lock file, the CI build fails instead of silently resolving different versions.

pnpm [turns this mode on by itself](https://pnpm.io/continuous-integration) when it detects a CI environment. Writing the flag out still helps, because it shows the intent and works the same in a local script. The closest npm command is `npm ci`.

A typical GitHub Actions step:

```yaml
- name: Install dependencies
  run: pnpm install --frozen-lockfile
```

If you are using Vercel or Netlify, they detect pnpm automatically when they see `pnpm-lock.yaml` in your repo. Another reason it needs to be committed.

## Handling merge conflicts

When two branches change dependencies, Git can flag conflicts in `pnpm-lock.yaml`. Do not resolve them line by line. pnpm can [merge the two sides itself](https://pnpm.io/git):

```bash
# 1. Resolve any conflict in package.json first, by hand

# 2. Let pnpm merge the lock file
pnpm install

# 3. Review and commit the result
git add package.json pnpm-lock.yaml
git commit
```

If pnpm reports a parse error instead, take one side with `git checkout --theirs pnpm-lock.yaml` and run `pnpm install` again.

## pnpm workspaces and monorepos

If you are using pnpm workspaces (a monorepo with multiple packages), pnpm generates a single `pnpm-lock.yaml` at the root of the workspace. This is by design — one lock file tracks every package in the monorepo.

```
my-monorepo/
  pnpm-lock.yaml        # One lock file for everything
  pnpm-workspace.yaml   # Defines which directories are packages
  packages/
    app/
      package.json
    shared-lib/
      package.json
```

Commit the root `pnpm-lock.yaml`. You only get a lock file per package if you turn off the `sharedWorkspaceLockfile` setting. In that case, commit each one.

The single lock file approach means that dependency updates in one package are visible in the same diff as changes to other packages. This makes it easier to review what a dependency bump affects across your entire monorepo.

### Should pnpm-workspace.yaml be committed?

Yes. It tells pnpm which folders are packages, and it can also hold pnpm settings for the project. Without it, a fresh clone does not install as a workspace.

## Should pnpm-lock.yaml be in .gitignore?

No. Ignore `node_modules/` and `.pnpm-store/`, and leave the lock file tracked:

```gitignore
# Dependencies — never commit
node_modules/

# pnpm download cache — never commit
.pnpm-store/

# Do NOT add pnpm-lock.yaml or pnpm-workspace.yaml here
```

If you inherited a project where `pnpm-lock.yaml` is ignored, delete that line, run `pnpm install`, and commit the lock file.

## Should .pnpm-store be committed?

No. `.pnpm-store` is pnpm's package cache. It can be large, and pnpm downloads anything that is missing.

You normally never see it, because the store lives in your home directory. It shows up in or near a project in two common cases:

- **Your CI config puts it there.** pnpm's GitLab and CircleCI examples set the store to `.pnpm-store` inside the project so the CI system can cache it. Cache it there, but keep it out of Git.
- **Your project is on another disk.** The store has to be on the same disk as the project, so pnpm [creates one there](https://pnpm.io/settings/store).

If it is already tracked, add it to `.gitignore` and stop tracking it:

```bash
git rm -r --cached .pnpm-store
git commit -m "Stop tracking the pnpm store"
```

## The bottom line

Commit `pnpm-lock.yaml` and `pnpm-workspace.yaml`. Ignore `node_modules/` and `.pnpm-store/`. You get the same packages on every machine, faster CI, and a readable record of every dependency change.

For the full breakdown of lock file strategies across npm, Yarn, and pnpm, see [Lock Files: Commit or Ignore?](/devops-and-tools/lock-files-commit-or-ignore). If you are deciding between npm and pnpm for your project, [npm vs pnpm](/devops-and-tools/npm-vs-pnpm) covers the tradeoffs. And if you are also working with npm, see [Should You Commit package-lock.json?](/devops-and-tools/should-you-commit-package-lock-json). For every other file type, see [The Developer's Guide to What Belongs in Your Git Repository](/devops-and-tools/git-repository-files-guide).
