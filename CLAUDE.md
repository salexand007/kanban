# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a skeleton project for a Kanban-style project management web app (MVP). The app is a NextJS client-rendered application to be scaffolded in a `frontend/` subdirectory. There is no backend, no persistence, and no user management.

## Commands

Once the `frontend/` directory is scaffolded, standard NextJS commands apply:

```bash
cd frontend
npm run dev       # Start development server
npm run build     # Production build
npm run lint      # Run ESLint
npx playwright test          # Run integration tests
npx playwright test <file>   # Run a single test file
```

## Architecture

**Single-page client-only NextJS app** in `frontend/`:

- One board with 5 fixed (but renameable) columns
- Cards have title and details only
- Drag-and-drop to move cards between columns
- Add/delete cards per column
- Dummy data pre-populated on load
- No routing, no API, no server components beyond the shell

The `AGENTS.md` file is the authoritative requirements specification. Read it before making any architectural or feature decisions.

## Color Scheme

Use these exact values — do not substitute:

| Role | Hex |
|---|---|
| Accent Yellow | `#ecad0a` |
| Blue Primary | `#209dd7` |
| Purple Secondary | `#753991` |
| Dark Navy | `#032147` |
| Gray Text | `#888888` |

## Coding Standards

- **No over-engineering.** No extra abstractions, no defensive programming beyond what the use case requires.
- **No extra features.** Implement only what the business requirements describe.
- **No emojis** anywhere — code, comments, UI strings, docs.
- Use latest stable library versions and idiomatic patterns.
- Keep README minimal.

## Implementation Strategy

1. Write a plan with explicit success criteria for each phase (scaffolding, core features, drag-and-drop, testing).
2. Execute the plan, checking off criteria as met.
3. Run Playwright integration tests covering all user flows; fix defects before declaring done.
4. Only mark complete when the dev server is running and all tests pass.
