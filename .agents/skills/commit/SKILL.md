---
name: commit
description: Creates a git commit for a feature or change that was just implemented. Use whenever the user asks to commit, save, or finalize work, or after completing an implementation the user wants committed.
---

# Commit

Create a single, well-scoped git commit for the work just implemented.

## Message format

<type>(<scope>): <description>.

Example: `feat(home): add dropdown menu.`

Rules:

- `type` is one of: `feat`, `fix`, `refactor`, `style`, `docs`, `test`, `chore`, `perf`, `build`, `ci`.
- `scope` is the feature, page, or module affected (e.g. `home`, `auth`, `navbar`). Use lowercase. Never omit it.
- `description` is written in English, lowercase, in the imperative mood ("add", not "added" or "adds").
- The message ends with a period.
- Keep the first line under 72 characters.

## Workflow

1. Run `git status` and `git diff` (staged and unstaged) to see what changed.
2. Stage only the files related to the feature. Never use `git add .` blindly; if there are unrelated changes, leave them out and mention them to the user.
3. Pick the `type` and `scope` based on the diff, not on assumptions.
4. Run `git commit` with the message.
5. Show the user the final commit message.

## Constraints

- Do not push unless the user explicitly asks.
- Do not use `--no-verify` or amend previous commits unless the user explicitly asks.
- If the scope or type is genuinely ambiguous, ask the user instead of guessing.
