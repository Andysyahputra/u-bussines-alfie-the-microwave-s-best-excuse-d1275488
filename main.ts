// The Microwave's Best Excuse — make.fun entry
// Writes exactly one line: the microwave's excuse when it stops heating
// food but keeps spinning. Node 22 built-ins only, no network, no clock,
// no randomness, no environment reads.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "The plate turned; the food declined to participate.";

// Gate: the sealed scorer only accepts UTF-8 text of 1-280 characters that
// is not only whitespace. Fail loudly here rather than ship a bad entry.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(
    `entry length ${ENTRY.length} is outside the 1-280 character gate`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
