// Timing note: the official notice gets read first and flat, exactly as
// every login screen trained us to read it, so the betrayal can arrive late.
// Angle note: treating the session as an employee who resigned turns a
// timeout into a workplace exit, which is where the lost work actually hurts.
// The forty minutes are specific on purpose: vague loss is an inconvenience,
// but a counted stretch of unsaved effort reads like a timesheet nobody signs.
// "Severance" is held for the final word because the whole line is a setup
// for that one corporate euphemism doing the work of a punchline and a bill.
// Nothing after it explains the joke; the reader supplies their own draft,
// their own deadline, and their own memory of staring at a blank page.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your session has expired, please log in again — it resigned effective immediately and kept your last forty minutes of unsaved work as severance.";

if (LINE.length < 1 || LINE.length > 199 || /[\r\n]/.test(LINE)) {
  throw new Error(
    `entry line must be one line of 1-199 characters, got ${LINE.length}`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
