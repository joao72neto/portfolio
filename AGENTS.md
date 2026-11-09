## Project

Personal portfolio website built with React, Vite, and TypeScript.

## Commands

- `npm run dev` — start the dev server
- `npm run build` — type-check and build for production
- `npm run lint` — run ESLint

## Code Style

- TypeScript only. Avoid `any`; if it is truly unavoidable, say why.
- Function components and hooks only.
- Follow the existing folder structure and naming conventions before inventing new ones.

## Comments

- Comment only when strictly necessary to understand the code: non-obvious intent, workarounds, or tricky logic.
- Never comment what the code already says clearly.
- Never leave commented-out code.
- All comments must be written in English.

## Commits

Follow Conventional Commits: `type(scope): description`

- Types: `feat`, `fix`, `refactor`, `style`, `docs`, `test`, `chore`, `build`, `perf`
- Scope: the page, feature, or component affected (e.g. `home`, `header`, `contact`)
- Description: imperative mood, lowercase, no trailing period, max 72 characters
- Add a body only when the reason for the change is not obvious from the description

Example: `feat(home): add base structure`

<!-- intent-skills:start -->

## Skill Loading

Use the repository’s installed Intent. If it is unavailable, report the missing dependency instead of downloading a replacement.
Before editing files for a substantial task:

- Run `npm exec --no -- intent list` from the workspace root to see available local skills.
- If a listed skill matches the task, run `npm exec --no -- intent load <package>#<skill>` before changing files.
- Use the loaded `SKILL.md` guidance while making the change.
- Monorepos: when working across packages, run the skill check from the workspace root and prefer the local skill for the package being changed.
- Multiple matches: prefer the most specific local skill for the package or concern you are changing; load additional skills only when the task spans multiple packages or concerns.

<!-- intent-skills:end -->
