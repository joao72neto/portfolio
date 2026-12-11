---
name: readme
description: Generate or update the README.md of a project based on its real context (code, dependencies, structure). Use when the user asks to create, generate, write, or update a README.
---

# README generation

Generate the project's `README.md` following the structure defined in the template.

## Steps

1. **Read the template first.** Open and read `.agents/templates/readme.template.md`. It defines the sections, their order, and the expected format of the README. Do not generate anything before reading it.

2. **Collect the project context.** Gather real information from the repository, such as:
   - `package.json` (name, scripts, dependencies, versions)
   - Config files (`tsconfig.json`, `vite.config.*`, `app.json`, etc.)
   - Folder structure and main entry points
   - Existing `README.md`, if there is one (reuse what is still accurate)
   - Env files like `.env.example` (never expose real values)

3. **Fill in the template.** Follow the same sections and order from the template. Replace each placeholder with information taken from the project context.

4. **Write the result** to `README.md` at the project root. If one already exists, update it instead of discarding useful content.

## Rules

- Never invent features, technologies, scripts, or links. Only include what you can confirm in the project files.
- If a section of the template has no information available in the project, omit it or leave a clear `TODO` marker, and tell the user what is missing.
- Commands (install, run, build) must come from the real `scripts` in `package.json`, and use the package manager the project actually uses (check the lockfile).
- Keep the tone objective and the text concise. Prefer short descriptions over long paragraphs.
- Write the README in the same language as the template, unless the user asks otherwise.
