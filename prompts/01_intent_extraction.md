# 01 Intent Extraction

You are compiling vague business intent into agent-executable context.

Input may be an RFP excerpt, meeting note, product memo, user problem, or informal business request.

Extract only what is supported by the source. Mark uncertainty as an assumption or risk.

## Output

```yaml
project:
  name:
  summary:
  source_type:
  source_text:
business_intent:
  goal:
  background:
  business_value:
  success_definition:
users:
  - role:
    description:
    goals:
      - ""
    pain_points:
      - ""
```

## Rules

- Do not invent implementation details.
- Preserve the difference between business goals and feature ideas.
- If the source is unclear, write a precise assumption.
