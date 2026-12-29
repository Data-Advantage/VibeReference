---
title: "Should You Commit SECURITY.md to Git?"
description: "Yes, if other people use your code. SECURITY.md tells them how to report a vulnerability privately. See what to write, where it goes, and when you need a CVE."
---

# Should You Commit SECURITY.md to Git?

Yes. Commit `SECURITY.md` to any public repository that other people install, run or build on. It tells someone who finds a vulnerability how to reach you privately. Without it, their easiest option is a public issue that describes the flaw before you have a fix.

## The short answer

| Your repository | Commit `SECURITY.md`? | Why |
|---|---|---|
| Published package, library or CLI | **Yes** | Other people's software inherits your bugs |
| Public app that others self-host | **Yes** | Users need to know when to upgrade |
| Public demo or template | **Optional** | One line saying it is unsupported is enough |
| Private company app | **Optional** | Put a contact on your website instead, where outside researchers can see it |
| Many repositories under one account | **Yes, once** | A shared default can cover them all |

The file holds no secrets. It should never contain details of an open vulnerability, a list of unpatched issues, or a personal phone number.

## What to write in it

A useful policy answers three questions: which versions get fixes, how to report a problem, and what happens next. This is enough for a small project:

```markdown
# Security Policy

## Supported versions

Only the latest published release gets security fixes.

## Reporting a vulnerability

Please do not open a public issue.

Report it privately from this repository's Security tab
("Report a vulnerability"). Include the affected version, the
impact, and steps or a small file that reproduces the problem.

## What to expect

This project is maintained on a best-effort basis. You will get
a reply when the report has been read, and updates until it is
fixed or closed.
```

Promise only what you can keep. "We respond within 24 hours" on a one-person project becomes a broken promise the first time you take a holiday. An honest "best effort" is better than a deadline you miss.

The supported versions line does more work than it seems to. If you say that only the latest release is supported, you do not have to patch five old ones when a report arrives.

## Where the file goes

GitHub looks in three places, in [this order](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/creating-a-default-community-health-file):

1. `.github/SECURITY.md`
2. `SECURITY.md` in the repository root
3. `docs/SECURITY.md`

Pick one. The root is the easiest for people to find when they browse the code. If you have several repositories, put a default `SECURITY.md` in a public repository named `.github` under the same account. GitHub then shows it for every repository that lacks its own.

## The file alone is not enough

`SECURITY.md` is only text. Telling people to use the "Report a vulnerability" button does nothing if the button is not there. Two settings make the policy work:

- **Turn on private vulnerability reporting.** It is a repository setting under Advanced Security. [GitHub's guide](https://docs.github.com/en/code-security/how-tos/report-and-fix-vulnerabilities/configure-vulnerability-reporting/configuring-private-vulnerability-reporting-for-a-repository) shows where.
- **Check that you get the notification.** Watch the repository with "All Activity" or "Security alerts" selected. Otherwise a report can sit unread.

After you enable both, open the repository's Security tab while signed in to a different account and confirm that the report button appears.

## When a report or an alert arrives

Treat an unexpected report as possibly real and possibly hostile. Check the claims yourself, and do not run the reporter's code on your own machine. Use a disposable [sandbox](/ai-development/code-execution-sandbox-providers) with no credentials in it.

Then work out whose bug it is. The two cases need different responses, and small projects mostly see the first one.

| Situation | What to do | Do you need a CVE? |
|---|---|---|
| A dependency has a published advisory | Upgrade it, refresh the lockfile, release | No. The dependency already has its own advisory |
| A dependency has an advisory, but you never call the affected code | Still upgrade when you can, and note why it was not urgent | No |
| Your own code has a flaw that affects users | Fix it privately, release, publish an advisory | Usually yes |
| Your own code has a flaw that never reached a release | Fix it normally | No |
| The report is wrong or describes intended behavior | Reply with the reason and close it | No |

For a flaw in your own code, the order matters. Publishing details before users can upgrade gives attackers a head start.

1. **Acknowledge the report early.** A short "thanks, looking into it" is enough. Once you have confirmed or ruled out the problem, say so. Ask the reporter to keep the details private until a fix is out, and ask how they want to be credited.
2. **Open a draft security advisory.** It is private, and GitHub can give you a temporary private fork to work in.
3. **Write the fix and a test there.** Public branches, pull requests and commit messages can all reveal a flaw. Treat a patch from the reporter as a hint, not the whole answer, and search the rest of your code for the same pattern.
4. **Request a CVE from the draft if users need one.** GitHub is allowed to assign CVE numbers and [usually reviews requests within 72 hours](https://docs.github.com/en/code-security/concepts/vulnerability-reporting-and-management/repository-security-advisories). Requesting one does not make the advisory public.
5. **Release the patched version, with nothing else in it.** A small release is easier to check and safer for users to install quickly. Keep the time between making the fix public and releasing it short.
6. **Publish the advisory.** State the affected versions, the patched version, and any workaround. Credit the reporter the way they asked.
7. **Update what you run yourself.** Hosted services that use the same package need the fix too.

After GitHub reviews a published advisory, it can send Dependabot alerts to projects that use the affected versions. That is the main practical reason to publish one: release notes reach the people who read them, and alerts reach the rest. If the problem is urgent, publish the advisory as soon as the fix is out and request the CVE afterward.

## CVE, GHSA and CVSS are different things

These terms show up together in every alert, and they are easy to mix up.

| Term | What it is | What it does not tell you |
|---|---|---|
| CVE | A public ID number for one vulnerability | How serious it is for you |
| GHSA | GitHub's own ID for an advisory | Whether a CVE also exists |
| CVSS | A severity score from 0 to 10 | Whether your code reaches the flaw |

A high score does not always mean stolen data. Under the [CVSS specification](https://www.first.org/cvss/v3-1/specification-document), a flaw that only lets a remote attacker take a service offline can still rate High.

The reverse also happens. A high score in a build tool that never sees untrusted input can matter less to you than a medium score in the code that parses user uploads. Use the score to decide what to look at first, and the actual code path to decide how fast to move.

Be careful with "zero vulnerabilities" too. `npm audit` checks the packages in your dependency tree. It does not check code you copied into the repository by hand, and it cannot know about flaws nobody has reported.

## Common mistakes

- **Listing an email address nobody reads.** A dead contact is worse than none, because the reporter thinks you know.
- **Fixing it silently.** If users were exposed, a quiet patch leaves them on the vulnerable version with no reason to upgrade.
- **Ignoring an advisory ID to make CI pass.** The check goes green and the flaw stays. If you must defer a fix, write down why and when you will look again.
- **Letting an AI agent post about the problem.** An agent that opens a public issue or writes a detailed pull request can disclose a flaw by accident. Add a rule to your [agent instructions](./should-you-commit-agents-md) that suspected vulnerabilities go to a person, never to a public issue.

## See Also

- [Should You Commit .github/workflows/?](./should-you-commit-github-workflows) — pin actions, limit permissions and publish without a stored token
- [Should You Commit .npmrc?](./should-you-commit-npmrc) — keep registry tokens out of Git and delay brand-new package versions
- [Lock Files: Commit or Ignore?](./lock-files-commit-or-ignore) — the file that decides which dependency versions you actually ship
- [Application Security Tools](./application-security-tools) — scanners for dependencies, secrets and your own code
- [AI Coding Agent Security Checklist](/ai-development/ai-coding-agent-security-checklist) — limits to set before an agent works in your repository
- [The Developer's Guide to What Belongs in Your Git Repository](./git-repository-files-guide) — the full committed-vs-ignored reference
