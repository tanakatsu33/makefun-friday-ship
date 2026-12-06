import { mkdirSync, writeFileSync } from "node:fs";

const changeClaim = "It's a one-line change,";
const testingClaim = "the tests are green in my head,";
const mondayExcuse = "and if it breaks, Monday me is basically a different employee.";
const text = [changeClaim, testingClaim, mondayExcuse].join(" ");
const characterCount = Array.from(text).length;

if (text.trim().length === 0 || characterCount > 140 || /[\r\n\u0085\u2028\u2029]/u.test(text)) {
  throw new Error("Entry must be non-empty, at most 140 characters, and a single line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
