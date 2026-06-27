# Agent-executable Context

An agent-executable context is a structured artifact that lets a coding agent understand what to build, why it matters, how to evaluate it, and where the boundaries are.

## Required Sections

- `project`
- `business_intent`
- `users`
- `workflows`
- `entities`
- `actions`
- `screens`
- `permissions`
- `acceptance_criteria`
- `non_functional_requirements`
- `non_goals`
- `risks`
- `agent_instruction`

## Usage

1. Generate context from a business request.
2. Review it with the business owner.
3. Validate that all required sections exist.
4. Pass it to a coding agent with a goal-first prompt.
5. Review implementation output against the criteria in the context.

## Schema

The canonical schema is `schemas/agent-executable-context.schema.json`.
