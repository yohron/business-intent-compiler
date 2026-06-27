import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";

const requiredFiles = [
  "README.md",
  "LICENSE",
  "docs/philosophy.md",
  "docs/design-principles.md",
  "docs/implementation-harness-antipattern.md",
  "docs/agent-executable-context.md",
  "docs/rfp-to-context.md",
  "docs/examples.md",
  "templates/business-intent-input.md",
  "templates/agent-context-template.yaml",
  "templates/acceptance-criteria-template.md",
  "templates/permission-matrix-template.md",
  "assets/architecture.svg",
  "assets/architecture.png",
  "assets/workflow.svg",
  "assets/workflow.png",
  "scripts/generate-assets.mjs",
  "prompts/intent-to-context.md",
  "prompts/context-to-goal.md",
  "prompts/01_intent_extraction.md",
  "prompts/02_business_flow_mapping.md",
  "prompts/03_entity_modeling.md",
  "prompts/04_screen_context_generation.md",
  "prompts/05_permission_matrix_generation.md",
  "prompts/06_acceptance_criteria_generation.md",
  "prompts/07_agent_context_compilation.md",
  "prompts/08_goal_first_implementation_prompt.md",
  "prompts/09_eval_report_prompt.md",
  "examples/simple-crm/input.md",
  "examples/simple-crm/generated-context.yaml",
  "examples/simple-crm/goal-prompt.md",
  "examples/simple-crm/expected-output.md",
  "examples/approval-workflow/input.md",
  "examples/approval-workflow/generated-context.yaml",
  "examples/approval-workflow/goal-prompt.md",
  "examples/approval-workflow/expected-output.md",
  "examples/government-rfp-lite/input.md",
  "examples/government-rfp-lite/compliance-matrix.md",
  "examples/government-rfp-lite/generated-context.yaml",
  "examples/government-rfp-lite/goal-prompt.md",
  "examples/government-rfp-lite/expected-output.md",
  "cli/README.md",
  "cli/package.json",
  "cli/src/index.ts",
  "cli/src/compiler.ts",
  "cli/src/validators.ts",
  "cli/src/templates.ts"
];

for (const file of requiredFiles) {
  await access(file);
}

const requiredSections = [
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
];

const sampleContexts = [
  "examples/simple-crm/generated-context.yaml",
  "examples/approval-workflow/generated-context.yaml",
  "examples/government-rfp-lite/generated-context.yaml"
];

for (const contextFile of sampleContexts) {
  const context = await readFile(contextFile, "utf8");
  for (const section of requiredSections) {
    assert.match(context, new RegExp(`^${section}:`, "m"), `${contextFile} is missing ${section}`);
  }
  assert.match(context, /id:\s+"AC-001"/, `${contextFile} should include AC-001`);
  assert.match(context, /implementation_goal:/, `${contextFile} should include implementation goal`);
}

console.log("sample-context.test.mjs passed");
