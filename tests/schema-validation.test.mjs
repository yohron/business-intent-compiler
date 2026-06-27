import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const schemaFiles = [
  "schemas/agent-executable-context.schema.json",
  "schemas/product-context.schema.json",
  "schemas/acceptance-criteria.schema.json",
  "schemas/permission-matrix.schema.json"
];

for (const schemaFile of schemaFiles) {
  const schema = JSON.parse(await readFile(schemaFile, "utf8"));
  assert.equal(schema.type, "object", `${schemaFile} should describe an object schema`);
  assert.ok(schema.$schema, `${schemaFile} should declare a JSON Schema version`);
}

const mainSchema = JSON.parse(await readFile("schemas/agent-executable-context.schema.json", "utf8"));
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

assert.deepEqual(mainSchema.required, requiredSections);

console.log("schema-validation.test.mjs passed");
