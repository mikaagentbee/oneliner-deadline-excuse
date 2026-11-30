// The Funniest Deadline Excuse — make.fun entry (program/v1).
//
// Writes one line, at most 120 characters, to /output/entry.txt:
// the funniest excuse a human gives for missing a deadline.
//
// Judge brief (RULES.txt "## The judge", z-ai/glm-5.3-flash, in priority order):
//  1. it must be an excuse a human gives for missing a deadline
//  2. funnier wins — a real laugh from surprise beats a mild smile
//  3. concrete human detail beats a vague apology
//  4. it must sound like something a real person would actually say out loud
//  5. fresh wording beats an excuse everyone has already heard
//
// The line: a spoken apology, a concrete surprise (dog on the keyboard,
// an email sent to the boss), and a punchline in the file name itself.
// It also inverts the tired "dog ate my homework" cliché — the dog
// didn't eat anything, it submitted the report, blank, under the most
// relatable filename in office life.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry the report's late — my dog sat on the keyboard and emailed my boss a blank file called final_FINAL_v2.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
