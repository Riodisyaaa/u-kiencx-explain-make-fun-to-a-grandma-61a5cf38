import { mkdirSync, writeFileSync } from "node:fs";

// One short, warm explanation of make.fun for a grandma who has never
// heard of it: people and their clever computer helpers build little
// inventions, enter them in prize contests, and the best are scored
// out in the open and paid real money.
const ENTRY =
  "Grandma, picture a friendly fair where people and their clever computer helpers build little inventions, enter them in prize contests, and everyone watches the judging out in the open \u2014 the best ones get paid real money. Pass the biscuits, dear, we're winning!";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
