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
- Use `clsx` to compose `className` values. Never build class strings with template literals or `{}` interpolation (e.g. ``className={`btn ${active ? "btn-active" : ""}`}``).
- When a `className` gets long, split it into logical groups (layout, spacing, typography, state) as separate `clsx` arguments instead of one giant string.

Example:

```typescript
<button
  className={clsx(
    "flex items-center gap-2 px-4 py-2",
    "text-sm font-medium",
    isActive && "bg-blue-600 text-white",
    disabled && "opacity-50 cursor-not-allowed",
  )}
/>
```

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

## Plans

When asked to plan anything (a feature, a refactor, a bug fix, a migration, etc.), always save the plan to `docs/plans/<name>.plan.md` instead of only replying in chat.

- If the plan is for a spec, use the same name as the spec: `docs/specs/<feature-name>.spec.md` → `docs/plans/<feature-name>.plan.md`.
- Otherwise, use a short kebab-case name that describes the task (e.g. `refactor-auth-hooks.plan.md`).

### Planning rules

1. If the plan is for a spec, read the matching `docs/specs/<feature-name>.spec.md` first. If there is none, tell the user instead of planning without one.
2. Explore the codebase to understand where the change fits (existing components, patterns, conventions).
3. Write the plan, including:
   - The approach and the main technical decisions, with the reasoning behind them.
   - Ordered, small steps. For each one: files to create or change, the logic involved, and how to verify it.
   - Edge cases and risks.
   - For spec-based plans: how each acceptance criterion from the spec will be met.
4. Do not modify project code while planning. Stop after saving the plan and wait for the user's approval.
5. If the request or the spec is ambiguous or incomplete, ask the user instead of guessing.

### Implementing

When implementing, follow the approved plan step by step and mark finished steps as done.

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
