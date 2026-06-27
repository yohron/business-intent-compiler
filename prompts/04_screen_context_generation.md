# 04 Screen Context Generation

Generate screen context from workflows and user goals.

Screens should be described by purpose and decision support, not by exact layout.

## Output

```yaml
screens:
  - name:
    purpose:
    primary_user:
    key_information:
      - ""
    primary_actions:
      - ""
    empty_state:
    error_state:
```

## Rules

- Do not prescribe component names or file paths.
- Prefer workflow fit over generic CRUD.
- Include empty and error states when they affect acceptance.
