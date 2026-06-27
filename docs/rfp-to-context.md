# RFP to Context

RFPs often mix goals, constraints, vendor requirements, compliance rules, implementation preferences, and evaluation criteria.

This harness converts those inputs into agent-executable context.

## Extraction Targets

- source type and source text
- business goal
- target users and operational roles
- workflows
- data entities
- actions and approval rules
- screens or operational views
- permission matrix
- acceptance criteria
- non-functional requirements
- risks and assumptions
- compliance traceability

## RFP Workflow

1. Extract explicit requirements.
2. Separate business goals from implementation preferences.
3. Map RFP clauses to context sections.
4. Flag unclear requirements as risks or assumptions.
5. Generate acceptance criteria with verification methods.
6. Produce a goal prompt that tells the coding agent to respect the existing repository.

See `examples/government-rfp-lite/` for a small example.
