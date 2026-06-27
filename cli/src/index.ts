#!/usr/bin/env node

import { compileInput, generateGoalPrompt, validateContext } from "./compiler.js";

type ParsedArgs = {
  command?: string;
  positional: string[];
  options: Record<string, string>;
};

function parseArgs(argv: string[]): ParsedArgs {
  const [command, ...rest] = argv;
  const positional: string[] = [];
  const options: Record<string, string> = {};

  for (let index = 0; index < rest.length; index += 1) {
    const value = rest[index];
    if (value.startsWith("--")) {
      const key = value.slice(2);
      const next = rest[index + 1];
      if (!next || next.startsWith("--")) {
        options[key] = "true";
      } else {
        options[key] = next;
        index += 1;
      }
    } else {
      positional.push(value);
    }
  }

  return { command, positional, options };
}

function usage(): string {
  return `Usage:
  bic compile <input.md> --out <agent-context.yaml>
  bic validate <agent-context.yaml>
  bic goal <agent-context.yaml> --out <goal-prompt.md> [--agent codex]
`;
}

async function main(): Promise<void> {
  const args = parseArgs(process.argv.slice(2));

  if (args.command === "compile") {
    const inputPath = args.positional[0];
    const outPath = args.options.out;
    if (!inputPath || !outPath) {
      throw new Error(usage());
    }
    await compileInput(inputPath, outPath);
    return;
  }

  if (args.command === "validate") {
    const contextPath = args.positional[0];
    if (!contextPath) {
      throw new Error(usage());
    }
    await validateContext(contextPath);
    console.log("Context structure is valid.");
    return;
  }

  if (args.command === "goal") {
    const contextPath = args.positional[0];
    const outPath = args.options.out;
    if (!contextPath || !outPath) {
      throw new Error(usage());
    }
    await generateGoalPrompt(contextPath, outPath, args.options.agent);
    return;
  }

  console.log(usage());
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(message);
  process.exitCode = 1;
});
