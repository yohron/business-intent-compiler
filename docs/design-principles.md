# Design Principles

## 1. Do Not Over-Constrain Implementation

The harness should not force a coding agent into arbitrary implementation details.

Good constraints:

- business goal
- acceptance criteria
- permissions
- non-functional requirements
- non-goals
- quality gates

Usually bad constraints:

- exact file paths
- component names
- implementation order
- layout decisions detached from user workflow
- technology choices not required by the existing repository

## 2. Compile Intent, Not Instructions

The purpose is to transform a business request into structured context, not to write a task list of implementation steps.

## 3. Preserve Agent Freedom Where It Creates Value

The coding agent should decide how to integrate with the existing codebase after reading it.

## 4. Make Evaluation First-Class

Every generated context should include acceptance criteria, risks, and quality gates.

## 5. Prefer Small, Reviewable Artifacts

Each context section should be clear enough for a non-engineer to review and precise enough for an engineer or agent to act on.
