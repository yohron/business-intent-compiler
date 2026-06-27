# 03 Entity Modeling

Identify the data entities needed for the business workflow.

The output is conceptual, not a database schema. Keep it implementation-neutral.

## Output

```yaml
entities:
  - name:
    description:
    fields:
      - name:
        type:
        required:
        description:
    relationships:
      - ""
```

## Rules

- Include only fields required by the workflow or acceptance criteria.
- Use simple field types such as string, text, date, datetime, enum, boolean, number, and reference.
- Mark uncertain fields as optional or as assumptions.
