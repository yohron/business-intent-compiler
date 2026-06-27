import { REQUIRED_TOP_LEVEL_KEYS } from "./templates.js";

export type ValidationResult = {
  valid: boolean;
  errors: string[];
};

export function validateRequiredSections(contextText: string): ValidationResult {
  const errors: string[] = [];
  const presentKeys = new Set<string>();

  for (const line of contextText.split(/\r?\n/)) {
    const match = /^([a-z_]+):\s*$/.exec(line);
    if (match) {
      presentKeys.add(match[1]);
    }
  }

  for (const key of REQUIRED_TOP_LEVEL_KEYS) {
    if (!presentKeys.has(key)) {
      errors.push(`Missing top-level section: ${key}`);
    }
  }

  if (!/id:\s*"?AC-[0-9]{3}"?/.test(contextText)) {
    errors.push("Missing at least one acceptance criterion id like AC-001");
  }

  return {
    valid: errors.length === 0,
    errors
  };
}
