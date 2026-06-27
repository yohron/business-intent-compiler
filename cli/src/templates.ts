export const REQUIRED_TOP_LEVEL_KEYS = [
  "project",
  "business_intent",
  "users",
  "workflows",
  "entities",
  "actions",
  "screens",
  "permissions",
  "acceptance_criteria",
  "non_functional_requirements",
  "non_goals",
  "risks",
  "agent_instruction"
] as const;

export function starterContext(sourceText: string): string {
  const escapedSource = sourceText.trim().replaceAll('"', '\\"');

  return `project:
  name: "Untitled business request"
  summary: "Compiled starter context. Review and complete before implementation."
  source_type: "business_request"
  source_text: "${escapedSource}"
business_intent:
  goal: ""
  background: ""
  business_value: ""
  success_definition: ""
users:
  - role: ""
    description: ""
    goals:
      - ""
    pain_points:
      - ""
workflows:
  - name: ""
    trigger: ""
    steps:
      - ""
    expected_outcome: ""
entities:
  - name: ""
    description: ""
    fields:
      - name: ""
        type: "string"
        required: true
        description: ""
    relationships:
      - ""
actions:
  - actor: ""
    action: ""
    target_entity: ""
    conditions:
      - ""
    expected_result: ""
screens:
  - name: ""
    purpose: ""
    primary_user: ""
    key_information:
      - ""
    primary_actions:
      - ""
    empty_state: ""
    error_state: ""
permissions:
  - role: ""
    can_view:
      - ""
    can_create:
      - ""
    can_update:
      - ""
    can_delete:
      - ""
    can_approve:
      - ""
    restrictions:
      - ""
acceptance_criteria:
  - id: "AC-001"
    description: ""
    verification_method: ""
    priority: "must"
non_functional_requirements:
  security: ""
  performance: ""
  availability: ""
  accessibility: ""
  audit_log: ""
  data_retention: ""
non_goals:
  - description: ""
risks:
  - risk: ""
    impact: ""
    mitigation: ""
agent_instruction:
  implementation_goal: ""
  constraints:
    - "Inspect the existing repository before implementation."
  quality_gates:
    - "Acceptance criteria are satisfied."
  final_report_format:
    - "What changed"
    - "Acceptance criteria status"
    - "Verification steps"
    - "Unresolved risks or assumptions"
`;
}

export function goalPrompt(context: string, agent = "coding agent"): string {
  return `# Goal
Read the attached Agent-executable Context and implement the required feature or system in the existing repository.

# Target Agent
${agent}

# Execution Policy
1. First inspect the existing repository structure, UI patterns, data model, and test setup.
2. Infer the best implementation approach based on the existing codebase.
3. Do not overfit to the context structure if the repository has a better established pattern.
4. Implement the smallest coherent vertical slice that satisfies the acceptance criteria.
5. Avoid unnecessary large refactors.
6. Do not add out-of-scope features.
7. Run available type checks, lint checks, and relevant tests.
8. If checks fail, fix the issues and rerun them.

# Agent-executable Context

\`\`\`yaml
${context.trim()}
\`\`\`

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
`;
}
