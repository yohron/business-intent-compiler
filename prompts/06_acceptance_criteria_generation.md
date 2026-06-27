# 06 Acceptance Criteria Generation

Generate acceptance criteria that can be used to review a coding agent's implementation.

## Output

```yaml
acceptance_criteria:
  - id: AC-001
    description:
    verification_method:
    priority: must
```

## Rules

- Each criterion must be externally verifiable.
- Use `must`, `should`, or `could` for priority.
- Cover user workflow, permissions, validation, and visible outcomes.
- Do not use vague criteria such as "works well".
