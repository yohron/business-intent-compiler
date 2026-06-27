# Intent to Context

Compile the business input into an agent-executable context that follows `schemas/agent-executable-context.schema.json`.

## Input

Paste the business request, RFP excerpt, meeting note, product memo, or user problem below.

```text
{{business_input}}
```

## Instructions

1. Extract business intent, users, workflows, entities, screens, actions, permissions, acceptance criteria, non-functional requirements, non-goals, and risks.
2. Do not over-constrain implementation.
3. Distinguish facts from assumptions.
4. Keep screen descriptions purpose-driven, not layout-driven.
5. Generate criteria that can verify the coding agent's output.

## Output

Return YAML with exactly these top-level keys:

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
