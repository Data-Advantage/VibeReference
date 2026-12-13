# Brand guide: VibeReference

Status: **inferred from the live site and code on 2026-12-13. Needs Michael's confirmation.** (Playbook PRD-01.) Until confirmed, treat this file as the description of what ships today, not as a new design direction.

Sources: `app/globals.css`, `app/layout.tsx`, `app/icon.svg`, `public/og-image.png`, the Tailwind classes used in `app/` and `components/`, and `.interface-design/system.md`.

## Name and voice

- Name: **VibeReference** (one word, capital V and R).
- Tagline: "Choose the right way to build with AI, then the right tools." (from [`brandscript.md`](./brandscript.md)).
- Voice: plain, warm, direct. Second person. Short sentences. No unsourced numbers or superlatives. No em dashes in new copy.
- Part of the Data Advantage builder path: VibeReference (choose the workflow and tools), VibeWeek (build your product in 5 days), LaunchWeek (launch it and keep it running).

## Colors (as shipped)

| Role | Value | Where it is set |
|---|---|---|
| Accent (buttons, links) | `#2563EB` (Tailwind blue-600) | `--color-accent` in `app/globals.css`; `bg-blue-600` classes |
| Accent hover / strong | `#1D4ED8` (blue-700) | `--color-accent-hover`; icon background |
| Page background | `#F9FAFB` (gray-50) | `--color-background` |
| Surfaces | `#FFFFFF` | header, cards, sections |
| Text | `#111827` (gray-900) | `--color-foreground` |
| Secondary text | `#4B5563` / `#6B7280` (gray-600 / gray-500) | body copy, captions |
| Borders | `#E5E7EB` (gray-200) | `--color-border` |

For small text on white, use blue-700 (`#1D4ED8`) or darker for links so contrast stays at WCAG AA.

## Typography (as shipped)

- **Loaded:** Geist Sans and Geist Mono through `next/font/google` (self-hosted at build time, no request to Google from the visitor's browser).
- **Actually applied:** `body` uses Tailwind's `font-sans`, and the theme does not map `--font-sans` to `--font-geist-sans`. So body text renders in the system sans-serif stack, not Geist. Code blocks use the default mono stack.
- Open question for Michael: should Geist be applied (one line in `@theme`: `--font-sans: var(--font-geist-sans);`), or should the unused font loads be removed? Tracked in `excellence/tasks.md`.

## Logo and icons

- Favicon: `app/icon.svg`, a blue-700 rounded square with a white bold "V".
- Social image: `public/og-image.png`, 1200 x 630.
- There is no separate wordmark file. The header shows the name in bold text.

## Known conflict

`.interface-design/system.md` describes an indigo primary (`#6366F1`) with category tint colors. The live site uses blue (`#2563EB`) and no category tints. One of the two needs to change once Michael confirms the brand. Until then, ship what is live (blue).

## Design system artifact

No Claude Design System artifact exists for VibeReference yet (playbook PRD-09). When it is created, link it here and from `AGENTS.md`.
