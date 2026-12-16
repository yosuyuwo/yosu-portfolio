<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Coding standards

Follow [`.cursor/rules/`](.cursor/rules/) (summary: [`docs/guides/coding-standards.md`](docs/guides/coding-standards.md)).

Hard rules for this repo:

- File organization: colocate then lift — see `21-file-organization.mdc` (supersedes hybrid `sections/` layouts)
- UI: never invent primitives — add/use shadcn (`pnpm dlx shadcn@latest add …`), then compose on top — see `15-react-coding-style.mdc` / `20-portfolio-stack.mdc`
- Stack: TanStack Form + Zod, GSAP, nuqs, Supabase (works), tRPC (API), R2 CDN consume-only — see `20-portfolio-stack.mdc`

## Agent skills

### Issue tracker

Issues live in GitHub Issues for `yosuyuwo/yosu-portfolio` (via `gh`). See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-role vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context — `GLOSSARY.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.

### Career notes

Career notes and biography live in `docs/career/` — a separate **private** repo (`yosuyuwo/yosu-career`) cloned into this one and gitignored here, so searches that respect `.gitignore` skip it; read it by path. It is the source of truth for `lib/site-content.ts` and the résumé. This repo is public: never copy its contents into tracked files verbatim — only curated, non-confidential wording. Commit notes with `git -C docs/career …`, not in this repo.
