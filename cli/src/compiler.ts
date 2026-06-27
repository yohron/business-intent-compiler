import { readFile, writeFile } from "node:fs/promises";
import { starterContext, goalPrompt } from "./templates.js";
import { validateRequiredSections } from "./validators.js";

export async function compileInput(inputPath: string, outPath: string): Promise<void> {
  const sourceText = await readFile(inputPath, "utf8");
  await writeFile(outPath, starterContext(sourceText), "utf8");
}

export async function validateContext(contextPath: string): Promise<void> {
  const contextText = await readFile(contextPath, "utf8");
  const result = validateRequiredSections(contextText);

  if (!result.valid) {
    throw new Error(result.errors.join("\n"));
  }
}

export async function generateGoalPrompt(contextPath: string, outPath: string, agent?: string): Promise<void> {
  const contextText = await readFile(contextPath, "utf8");
  await writeFile(outPath, goalPrompt(contextText, agent), "utf8");
}
