# Philosophy

AI coding agents are no longer limited only by code generation. In business software, the bottleneck is often the quality of upstream context.

Most business requests start as intent:

- a team wants to reduce manual work
- a sales process needs better visibility
- an approval process needs accountability
- an RFP asks for a system capability

That intent is not yet executable. A coding agent needs goals, users, workflows, data, permissions, acceptance criteria, non-goals, and risks.

`business-intent-compiler` defines a harness for producing that intermediate context.

## Intent Belongs to Humans

Humans own the business intent:

- why the system should exist
- who it should help
- which workflow matters
- what success means
- what must not be built

The harness should preserve those decisions clearly.

## Implementation Exploration Belongs to Agents

Coding agents should inspect the existing repository, infer local patterns, and choose the smallest coherent implementation that satisfies the acceptance criteria.

The harness should not prescribe files, component names, routes, or database migrations unless those are true constraints.

## Context Is the New Specification

A traditional specification is written for human agreement. An agent-executable context must also be usable by tools that implement, validate, and report on the work.

That is why this repository treats context as structured data, not only prose.

## Evaluation Starts Before Implementation

Acceptance criteria, permissions, risks, and quality gates must be present before implementation starts. Otherwise, evaluation becomes subjective after the fact.
