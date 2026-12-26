---
title: "Should You Commit tsconfig.tsbuildinfo to Git?"
description: "No. tsconfig.tsbuildinfo is a TypeScript build cache, so add *.tsbuildinfo to .gitignore. See what creates it, when to delete it, and how to cache it in CI."
---

# Should You Commit tsconfig.tsbuildinfo to Git?

No. Add `*.tsbuildinfo` to your `.gitignore`. `tsconfig.tsbuildinfo` is a cache that TypeScript writes to make the next build faster. It is safe to delete, and TypeScript creates it again.

| File | Commit it? | Why |
|---|---|---|
| `tsconfig.tsbuildinfo` | **No** | A cache that TypeScript rebuilds |
| `tsconfig.json` | **Yes** | The configuration everyone needs |
| `tsconfig.app.json`, `tsconfig.node.json` | **Yes** | Part of the same configuration |
| `dist/` | **No** | Compiled output |

The names are easy to confuse. One ends in `.json` and you wrote it. The other ends in `.tsbuildinfo` and the compiler wrote it.

## What tsconfig.tsbuildinfo is

TypeScript can remember what it learned in the last build: which files it read, what they contained, and which errors it found. On the next run it checks only what changed. The `.tsbuildinfo` file is where it keeps that memory.

Your app never uses it. The [TypeScript documentation](https://www.typescriptlang.org/tsconfig/incremental.html) says the files are not used by your JavaScript at runtime and can be safely deleted.

## Why the file appeared

One of two settings in your `tsconfig.json` turns it on:

- **`incremental: true`** is the common one. New Next.js projects include it.
- **`composite: true`** is used when one TypeScript project references another, usually in a monorepo.

The setting may come from a file that your config extends, so look there if you cannot find it.

Where the file lands [depends on your output settings](https://www.typescriptlang.org/tsconfig/tsBuildInfoFile.html):

| Your settings | Default location |
|---|---|
| No `outDir` | Next to `tsconfig.json` |
| `outDir: "dist"` | `dist/tsconfig.tsbuildinfo` |
| `outDir: "dist"` and `rootDir: "src"` | Next to `tsconfig.json` |

The last row surprises people. The file sits outside `dist/`, so ignoring `dist/` does not cover it.

## Why not commit it

- **It adds noise.** The file changes as your code changes, so it shows up in pull requests that have nothing to do with it.
- **It causes conflicts.** Two branches that both ran a build have two versions of a file nobody can merge by hand.
- **It can be wrong for other people.** The cache describes the last build on one machine, with one version of TypeScript. A stale copy can hide the fact that output is missing, as the next section shows.

## When the cache stops tsc from building

If you delete `dist/` but leave `tsconfig.tsbuildinfo` in place, `tsc` can finish with no error and create nothing. The cache says nothing has changed, so TypeScript sees no work to do.

This happens with `incremental` on, `rootDir` set to `src` and `outDir` set to `dist`. TypeScript 5.9 and 7.1 both behave this way.

A committed cache makes it much more likely. A fresh clone has the `.tsbuildinfo` file but no `dist/`, because `dist/` is ignored. The build then passes and produces nothing to deploy.

You can fix it in either of two ways. Delete both together in your clean script:

```json
{
  "scripts": {
    "clean": "rm -rf dist *.tsbuildinfo"
  }
}
```

Or keep the cache inside the output folder, so they always disappear together:

```json
{
  "compilerOptions": {
    "incremental": true,
    "rootDir": "src",
    "outDir": "dist",
    "tsBuildInfoFile": "dist/.tsbuildinfo"
  }
}
```

## The .gitignore entry

Use a pattern instead of the full name. Projects with several config files create several caches, such as `tsconfig.app.tsbuildinfo`:

```gitignore
# TypeScript build cache
*.tsbuildinfo
```

This matches in every folder, so one line at the root covers a whole monorepo.

If the file is already committed, stop tracking it:

```bash
echo "*.tsbuildinfo" >> .gitignore
git rm --cached tsconfig.tsbuildinfo
git add .gitignore
git commit -m "Stop tracking the TypeScript build cache"
```

## Should you turn incremental off?

Usually not. It costs one ignored file and makes repeat type checks faster. Turn it off if your project is small enough that you cannot feel the difference, or if a build tool already does its own caching.

If the file at the root of your project bothers you, move it:

```json
{
  "compilerOptions": {
    "incremental": true,
    "noEmit": true,
    "tsBuildInfoFile": "./node_modules/.cache/tsconfig.tsbuildinfo"
  }
}
```

This suits projects that use TypeScript only for checking, with `noEmit` on. `node_modules/` is already ignored, and a clean install clears the cache.

## Use it in CI without committing it

A CI machine starts empty, so it gets no benefit from `incremental` by default. To speed up type checks, save the file in your CI cache:

```yaml
- uses: actions/cache@v6
  with:
    path: tsconfig.tsbuildinfo
    key: tsc-${{ github.ref_name }}-${{ github.sha }}
    restore-keys: |
      tsc-${{ github.ref_name }}-
      tsc-
- run: npx tsc --noEmit
```

Change `path` if your config sets `outDir` or `tsBuildInfoFile`, because the file then lives elsewhere. Do this only for type checking with `--noEmit`. For the build that you deploy, start clean, so a restored cache can never skip your output.

## See Also

- [Should You Commit tsconfig.json?](./should-you-commit-tsconfig-json) covers the configuration files you do commit.
- [Should You Commit the dist Folder?](./should-you-commit-dist-folder) covers compiled output.
- [Should You Commit the .next/ Directory?](./should-you-commit-next-directory) covers the Next.js build folder.
- [Should You Commit .gitignore?](./should-you-commit-gitignore) covers the file that holds these rules.
- [The Developer's Guide to What Belongs in Your Git Repository](./git-repository-files-guide) covers every other file type.
