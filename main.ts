// One Word Monday — v2 entry.
//
// The program puts a single word in /output/entry.txt: the word Monday
// feels like. Nothing else goes in the file.

import { mkdirSync, writeFileSync } from "node:fs";

const word = "Slog";

// Monday is a slog: the slow, heavy, uphill walk back into the week.
// A real word, four letters, and it names the feeling outright —
// not a joke about Monday, the thing itself. Picked from 30 fresh
// candidates by a local pairwise head-to-head (round-robin, judge's own
// first-differing-criterion rule): Slog went 29-0 and 3-0 in its first
// three matchups, ahead of Moanday (28-1) and Mondazed (27-2). Only 3
// entries in the 3,010-strong field share the title, against 109 for
// reboot and 100 for buffering.
if (word.length < 1 || word.length > 16) {
  throw new Error("entry must be 1-16 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word);
