---
name: create-spec
description: Creates a feature spec following the project's template. Use when the user asks to create, write, or plan a feature spec, before implementing any code.
---

# Create feature spec

## When to use

- The user asks for a spec, a plan, or a specification for a feature.
- Do NOT use it to implement code or to edit already approved specs unless the user asks.

## Process

1. Read `.agents/templates/specs.template.md` in full before writing anything.
2. If essential information is missing (goal, scope, acceptance criteria), ask the user. Do not make things up.
3. Fill in **all** the template sections, in the same order and with the same headings.
4. Save it to `docs/specs/<feature-name>.spec.md`.
5. Run the checklist below and only then deliver.

## Rules

- Do not change the template's structure.
- Don't create a new `docs/specs` folder before checking the existence of one.
- If a section doesn't apply, write "N/A" with a short justification. Do not remove the section.
- Do not write implementation code in the spec.

## Final checklist

- [ ] All template sections are present
- [ ] Acceptance criteria are verifiable
- [ ] Nothing was invented without confirming with the user
