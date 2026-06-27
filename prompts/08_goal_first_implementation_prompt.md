# 08 Goal-first Implementation Prompt

Use this template when passing compiled context to a coding agent.

## Template

```text
# Goal
Read the attached Agent-executable Context and implement the required feature or system in the existing repository.

# Execution Policy
1. First inspect the existing repository structure, UI patterns, data model, and test setup.
2. Infer the best implementation approach based on the existing codebase.
3. Do not overfit to the context structure if the repository has a better established pattern.
4. Implement the smallest coherent vertical slice that satisfies the acceptance criteria.
5. Avoid unnecessary large refactors.
6. Do not add out-of-scope features.
7. Run available type checks, lint checks, and relevant tests.
8. If checks fail, fix the issues and rerun them.

# Quality Gates
- The implementation satisfies the acceptance criteria.
- The UI matches the user workflow.
- Permissions and validation are considered.
- Existing tests are not broken.
- The code follows existing repository patterns.
- No unnecessary dependencies are added.
- Remaining risks are explicitly reported.

# Final Report
At the end, report:
- what changed
- which acceptance criteria were satisfied
- how to verify the implementation
- unresolved risks or assumptions
```
