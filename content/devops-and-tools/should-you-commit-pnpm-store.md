---
title: "Should You Commit .pnpm-store, or Add It to .gitignore?"
description: "No, never commit .pnpm-store. It is pnpm's package cache. Add it to .gitignore, and see why it appeared, how to remove it from Git, and how to cache it in CI."
---

# Should You Commit .pnpm-store, or Add It to .gitignore?

No. Do not commit `.pnpm-store`. It is a cache of downloaded packages, and pnpm fills it again whenever something is missing. Add `.pnpm-store/` to your `.gitignore`, and commit `pnpm-lock.yaml` instead.

| File or folder | Commit it? | What it is |
|---|---|---|
| `.pnpm-store/` | **No** | pnpm's cache of package files |
| `node_modules/` | **No** | The packages installed for this project |
| `pnpm-lock.yaml` | **Yes** | The exact versions to install |
| `pnpm-workspace.yaml` | **Yes** | Workspace packages and pnpm settings |

## What .pnpm-store is

pnpm keeps one copy of every package file in a store, then links those files into each project's `node_modules`. Ten projects that use the same version of React share one copy on disk.

The store normally lives in your home directory, where you never see it. Run this to find yours:

```bash
pnpm store path
```

The default locations are `~/.local/share/pnpm/store` on Linux, `~/Library/pnpm/store` on macOS, and `~/AppData/Local/pnpm/store` on Windows.

The store is not part of your project. `pnpm-lock.yaml` already names every package and its hash, so anyone who clones your repository can download the same files.

## Why .pnpm-store appeared in your project

If the folder is inside your repository, one of these is the usual reason:

| Cause | How to tell | What to do |
|---|---|---|
| A CI config sets the store there | Your pipeline has `store-dir .pnpm-store` | Keep it, and ignore the folder in Git |
| Your project is on another disk | Your home directory is on a different drive or volume | Ignore the folder, or move the project |
| The project runs in a container | The folder shows up after an install in Docker or a dev container | Ignore the folder, or mount a volume for the store |
| Someone set `storeDir` | `pnpm store path` points inside the project | Remove the setting if nobody needs it |

The disk rule explains most surprises. pnpm uses hard links, which only work within one disk, so it [keeps the store on the same disk as the project](https://pnpm.io/settings/store). If your home directory is somewhere else, pnpm puts a `.pnpm-store` folder at the top of the disk that holds your project. In a container, the mounted project folder is often a disk of its own.

## The .gitignore entry

pnpm does not add an ignore rule for you, and there is no `.gitignore` inside the folder. Add the line yourself:

```gitignore
# pnpm
node_modules/
.pnpm-store/
```

Add it even if you do not have the folder today. The first person to install from a container or a second drive will.

Ignore it in the other tools that read your project folder too. The most important is `.dockerignore`, because Docker otherwise sends the whole store with every build.

## How to remove .pnpm-store from Git

If the folder is already committed, adding it to `.gitignore` is not enough. Git keeps tracking files it already knows about. Stop tracking it like this:

```bash
echo ".pnpm-store/" >> .gitignore
git rm -r --cached .pnpm-store
git add .gitignore
git commit -m "Stop tracking the pnpm store"
```

The `--cached` flag leaves the folder on your disk. The old copies stay in your Git history, so the repository does not shrink. If the store was large enough to slow down cloning, rewrite the history with [git filter-repo](https://github.com/newren/git-filter-repo). That changes every commit ID after the point where the store was added, so agree on it with everyone who has a clone.

## Is it safe to delete .pnpm-store?

Yes. The next `pnpm install` downloads what it needs. The cost is time and bandwidth.

If you only want to free some space, let pnpm decide what is unused:

```bash
pnpm store prune
```

This removes packages that no project on your machine uses, and keeps the rest.

## Cache the store in CI instead

People sometimes commit the store to make CI faster. Your CI system's cache does the same job without growing the repository.

On GitLab CI, put the store inside the project so the runner can cache it. This follows [pnpm's own example](https://pnpm.io/continuous-integration):

```yaml
install:
  before_script:
    - pnpm config set store-dir .pnpm-store
  script:
    - pnpm install --frozen-lockfile
  cache:
    key:
      files:
        - pnpm-lock.yaml
    paths:
      - .pnpm-store
```

The cache key is the lock file, so the cache is rebuilt only when your dependencies change. On GitHub Actions, the setup actions can cache the store for you, and nothing appears in your project.

## When you might want packages in the repository

Some teams must build with no network access. Committing the store is still the wrong tool, because its layout is internal to pnpm and changes between major versions. The usual answers are a private registry that mirrors the packages you use, or a CI image with the store already filled.

## See Also

- [Should You Commit pnpm-lock.yaml?](./should-you-commit-pnpm-lock-yaml) covers the file that makes the store replaceable.
- [Should You Commit pnpm-workspace.yaml?](./should-you-commit-pnpm-workspace-yaml) covers workspace packages and pnpm settings.
- [Should You Commit node_modules?](./should-you-commit-node-modules) applies the same reasoning to installed packages.
- [npm vs pnpm](./npm-vs-pnpm) explains how the shared store changes installs.
- [The Developer's Guide to What Belongs in Your Git Repository](./git-repository-files-guide) covers every other file type.
