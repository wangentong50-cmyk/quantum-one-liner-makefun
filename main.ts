// Quantum One-Liner Sprint — make.fun entry.
// The quantum computer defends itself with superposition: the bug is both
// fixed and introduced until observation (opening the repo) collapses it
// into whichever state you check first. Voice first, physics as the joke.
// Writes one original quantum line (<=280 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `I'm not undecided, I'm in superposition: I both fixed your bug and introduced it, and opening the repo will collapse me into whichever one you check first.`;

// Collapse the superposition before writing: one line, max 280 chars.
const quantumChars = [...LINE].length;
if (quantumChars > 280) throw new Error(`too long ${quantumChars}`);
console.log(`quantum gate ok: ${quantumChars}/280`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's 280-char gate.
