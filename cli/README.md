# CLI Prototype

This CLI is intentionally small. The MVP repository is primarily a requirements harness, not a full parser.

## Planned Commands

```bash
bic compile input.md --out agent-context.yaml
bic validate agent-context.yaml
bic goal agent-context.yaml --agent codex --out goal-prompt.md
bic eval agent-context.yaml implementation-report.md
```

## Current Scope

- `compile` creates a structured starter context from raw input.
- `validate` checks required top-level sections.
- `goal` creates a goal-first implementation prompt.
- `eval` is documented as a prompt workflow in `prompts/09_eval_report_prompt.md`.

The prototype avoids heavy dependencies so the repository remains easy to inspect and adapt.
