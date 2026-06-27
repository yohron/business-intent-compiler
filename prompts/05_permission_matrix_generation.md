# 05 Permission Matrix Generation

Generate role-based permissions from users, workflows, entities, and actions.

## Output

```yaml
permissions:
  - role:
    can_view:
      - ""
    can_create:
      - ""
    can_update:
      - ""
    can_delete:
      - ""
    can_approve:
      - ""
    restrictions:
      - ""
```

## Rules

- Use business roles, not implementation roles.
- Restrict destructive actions unless explicitly required.
- Call out approval authority separately from update authority.
