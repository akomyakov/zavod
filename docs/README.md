# codex

## What this is

Завод is a short-video production studio for bringing traffic to vibecoding.tech, starting with Instagram Reels.

## Decisions

Decisions live in [the journal](journal.md), newest first, each with a stable name.

- ⚖️ wire-convex-without-login — prepare the database integration and leave activation to the owner.
- ⚖️ adopt-spec-driven-company — keep the project spec, decisions and status visible.

## Where things are

- `docs/` contains the spec, journal and [references](refs.md).
- `AGENTS.md` records the stack, check and development commands.
- `app/` contains the Next.js App Router pages. `convex/schema.ts` defines an empty database schema.
- `.env.local` holds local secrets and stays out of Git. `.env.local.example` names the expected variables.

## Local setup

1. Open the homepage to see the project name, product description and admin link.
2. Run `pnpm check` to check formatting, lint, generate route types, check TypeScript and run the Node test. The test verifies the sign-in redirect and the authenticated decisions list.
3. Sign in at `/admin` to open the operations dashboard. Use Documents for the spec, journal, dated decisions and check result.
4. The app runs with an unset Convex URL. The owner activates Convex when the database is needed. Vercel is the deployment target.

## Zones

- [Admin](admin.md) covers access, inputs and status.

## Status

The local admin shows a demo production queue and format metrics. The publishing and analytics integrations are planned.
