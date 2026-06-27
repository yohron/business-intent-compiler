# business-intent-compiler

Compile business intent into agent-executable context.

`business-intent-compiler` is a requirements harness for turning vague business intent, RFPs, meeting notes, product ideas, and operational requests into structured context that AI coding agents can use to build working systems.

This is not a prompt collection.
This is a framework for compiling business intent into agent-executable context.

## Why This Exists

Coding agents are getting better at implementation. The harder problem in real business software is that upstream intent is usually not executable:

- who the system is for
- which business workflow it supports
- which entities and actions matter
- which screens are needed
- which roles can do what
- where the scope ends
- how the result will be accepted
- which security, quality, and operational constraints matter

The goal of this repository is to make that intent explicit before implementation starts, while preserving the agent's freedom to explore the best implementation approach inside the target codebase.

## Core Idea

Do not over-constrain implementation.

Compile intent into context.

Let coding agents explore implementation with goal-first execution.

```text
Business Intent
  -> Product Context
  -> Agent-executable Context
  -> Goal-first Implementation Prompt
  -> Working System
```

## What This Repository Includes

- Context schemas for agent-executable requirements
- Prompt chain templates for extracting and compiling intent
- Goal-first implementation prompt templates for coding agents
- Sample business inputs and generated contexts
- Acceptance criteria and permission matrix templates
- Evaluation report prompts for reviewing agent output
- A small CLI prototype for validation and goal prompt generation

## Getting Started

1. Write a business request in an input file such as `examples/simple-crm/input.md`.
2. Run the prompt chain in `prompts/` manually or with your preferred AI model.
3. Generate an `agent-executable-context` document.
4. Validate the structure against `schemas/agent-executable-context.schema.json`.
5. Pass the context plus a goal-first prompt to a coding agent.
6. Review the result against the acceptance criteria, permissions, risks, and quality gates.

## Example

Input:

```text
We need a CRM view for sales reps to understand customer status before meetings.
```

Compiled context includes:

- users and their goals
- workflows and triggers
- entities and fields
- actions and conditions
- screen context
- permissions
- acceptance criteria
- non-functional requirements
- non-goals and risks
- coding-agent instructions

## Repository Map

- `docs/` - philosophy, design principles, and operating guidance
- `templates/` - input, context, acceptance criteria, and permission templates
- `schemas/` - JSON Schemas for context artifacts
- `prompts/` - prompt chain and goal-first implementation prompts
- `examples/` - sample inputs, compiled contexts, goal prompts, and expected outputs
- `cli/` - prototype CLI source and usage notes
- `tests/` - lightweight repository consistency checks

## Design Principles

1. Compile intent, not implementation instructions.
2. Fix goals, constraints, success criteria, and non-goals.
3. Leave repository-specific implementation choices to the coding agent.
4. Design evaluation before implementation.
5. Keep the harness usable by non-engineers and precise enough for engineering review.

## Minimal Manual Workflow

Use `prompts/intent-to-context.md` when you want one prompt that compiles a business request into context.

Use `prompts/context-to-goal.md` when you already have context and want a goal prompt for a coding agent.

Use the staged prompts `prompts/01_*` through `prompts/09_*` when you want more control over extraction, review, and evaluation.

## License

MIT
