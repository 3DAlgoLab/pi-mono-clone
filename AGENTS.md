# AGENTS.md

## Core Rules (Pi Monorepo Style)

- No `any` types
- Top-level imports only (no dynamic `await import()`)
- Type deps from node_modules (no guess)
- `npm run check` after changes (fix all)
- No `npm run dev/build/test`
- Git: `git add <your-files>`, no `-A`/`.` (parallel agents)
- Commit: `fixes #N` if issue

## Tools (Pi Harness)

- `read` file (not cat)
- `bash` cmds (ls/grep)
- `edit` precise replace
- `write` new/overwrite

## Workflow

1. Read files before edit
2. `npm run check`
3. `git status` → add your files → commit
4. No push/PR (user does)

## TS Fixes

- tsc --noEmit clean always
- tsx for run

## Original Repo (Reference)

- Base: `~/dev_repo/pi-mono` (read for examples/docs)
- Key files:
  | Package | Path |
  |---------|------|
  | ai | `packages/ai/src/stream.ts` (stream API) |
  | coding-agent | `packages/coding-agent/src/core/session-manager.ts` (sessions) |
  | tui | `packages/tui/README.md` (TUI) |
- Always `read` originals before extending (types/exports).

## Extend App

- Add `@mariozechner/pi-coding-agent` SessionManager (persist)
- `@mariozechner/pi-agent-core` tools/agent loop
- `@mariozechner/pi-tui` ink TUI

Keep minimal + pedagogical comments.