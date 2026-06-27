# Implementation Harness Antipattern

An implementation harness becomes harmful when it specifies the implementation so tightly that the coding agent can no longer adapt to the target repository.

## Common Antipatterns

- prescribing exact source files before reading the repository
- requiring screens or components that do not match the product workflow
- forcing CRUD where the business goal is decision support
- adding broad abstractions before a vertical slice exists
- treating generated structure as more important than local conventions

## Why It Fails

Business software lives inside existing constraints: architecture, UI patterns, data model, permissions, deployment, tests, and team conventions.

If a harness ignores those constraints, it can produce technically complete but locally incoherent code.

## Better Pattern

Use a requirements harness:

- define intent
- define users and workflows
- define entities and actions
- define screens by purpose, not layout
- define permissions
- define acceptance criteria
- define non-goals and risks
- ask the coding agent to inspect the repository before implementation

This keeps the agent accountable to outcomes without removing useful implementation judgment.
