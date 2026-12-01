// One-Line Tech Roast — entry program.
//
// Writes exactly one line to /output/entry.txt: a single roast of tech/AI.
// The line was picked from ten drafted candidates scored against the
// bounty's judge brief (see CANDIDATES.md): it had to roast the technology
// itself, turn on a surprise in its final beat, aim at something specific
// to the current moment in AI rather than the oldest printer/cloud jokes,
// and read cleanly out loud in one breath.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The winning roast. 78 characters, well inside the 1–160 gate: the
// all-knowing assistant that has read everything still cannot decide
// whether the human in front of it is real.
const ROAST =
  "My AI assistant has read the entire internet and still asks me if I'm a robot.";

function deliver(): void {
  // One line, one trailing newline, nothing else.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, `${ROAST}\n`, "utf8");
}

function main(): void {
  deliver();
}

main();
