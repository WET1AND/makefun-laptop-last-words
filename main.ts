// Iteration v2: short and sharp. 47 tabs is the inventory, the
// mystery music tab since Tuesday is the scene, and refusing to
// say which one is the final twist.
// Parent review: everyone has hunted that music tab; withholding
// which one turns a dying laptop into a petty, perfect narrator.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 120;

const line =
  "Final update: I'm closing all 47 tabs, including the one that's been playing music since Tuesday. I won't say which.";
if (line.length > 120) throw new Error("entry too long: " + line.length);

// Short on purpose: a dying laptop would not write an essay,
// it would spend its last percent of battery on one last secret.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line.length, line);
