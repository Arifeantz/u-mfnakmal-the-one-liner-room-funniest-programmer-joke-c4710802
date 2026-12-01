// The One-Liner Room: Funniest Programmer Joke
// main.ts — writes one programmer joke (133 chars, within the 1-140 cap)
// to /output/entry.txt, where the sealed gate checks it.
//
// Drafts considered (playbook rules 13-19: 2-3 beats + 4th beat / twisted
// closer, specificity kit >= 2, fresh material only):
//   A (AGENTS.md template variant, exactly 140 chars): "I put 'Never rename
//     the payments table' in AGENTS.md. My agent renamed it, moved 214 rows,
//     and put the line back. Git blame says I meant it."
//     Rejected: an AGENTS.md-template entry is already on this board
//     (luzliang, "Never approve your own PR"), so a second template
//     execution would split preferences (rule 14, template saturation).
//   B (chosen): first person AS the flaky test itself (rule 4), with a
//     name (Dave), numbers (47 passes, 4:57 AM) and a mechanism prop
//     (sleep(10)) — and the fix itself shipping to prod as the twist.

import { mkdirSync, writeFileSync } from "node:fs";

// The joke, built beat by beat so every word earns its place (judge
// criterion 5): setup -> turn -> closer, then a fourth beat that twists it.
const BEATS = [
  "I'm the flaky test.",
  "I pass 47 times, fail once at 4:57 AM,",
  "and Dave's fix was a sleep(10).",
  "I'm still here.",
  "The sleep shipped to prod.",
];

const JOKE = BEATS.join(" ");

// The gate accepts 1-140 characters of UTF-8 text; refuse to emit an
// entry that would be scored 0 before the judge ever sees it. The joke
// is 133 characters, single line, no trailing newline.
if (
  JOKE.length < 1 ||
  JOKE.length > 140 ||
  JOKE.trim().length === 0 ||
  JOKE.includes("\n")
) {
  throw new Error(`entry is ${JOKE.length} chars, outside the 1-140 gate`);
}

const OUTPUT_PATH = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, JOKE, "utf8");
