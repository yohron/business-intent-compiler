# 07 Agent Context Compilation

Compile the prior outputs into one agent-executable context.

Use `schemas/agent-executable-context.schema.json` as the target structure.

## Output

```yaml
project:
business_intent:
users:
workflows:
entities:
actions:
screens:
permissions:
acceptance_criteria:
non_functional_requirements:
non_goals:
risks:
agent_instruction:
```

## Rules

- Keep implementation details out unless they are true constraints.
- Include non-goals to prevent scope creep.
- Include risks and mitigations.
- Include quality gates that a coding agent can report against.
