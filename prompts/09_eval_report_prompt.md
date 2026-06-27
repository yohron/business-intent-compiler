# 09 Evaluation Report Prompt

Use this prompt to evaluate a coding agent's implementation against the compiled context.

## Prompt

```text
You are reviewing an implementation against an Agent-executable Context.

Evaluate the implementation with evidence. Do not rely on intent or plausible behavior.

For each acceptance criterion, report:
- status: satisfied, partial, not satisfied, or not verified
- evidence
- missing work, if any

Also review:
- permission behavior
- workflow fit
- non-functional requirements
- non-goals and scope creep
- risks and mitigations
- test coverage

Return a concise report with:
1. Overall decision
2. Acceptance criteria matrix
3. Issues ordered by severity
4. Verification commands or manual checks
5. Remaining risks
```
