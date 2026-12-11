// A dying laptop's funniest last line.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Forty tabs open, zero saved. We die as we lived: unsaved.";
if (line.length > 120) throw new Error("entry too long: " + line.length);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line.length, line);
