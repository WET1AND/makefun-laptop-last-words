// Contest brief: give a dying laptop its funniest possible last
// line, in at most 120 characters.
// Winning-pattern rules applied here:
//   - Specific scene plus numbers: forty open tabs and zero saved
//     files is the exact state of every real laptop at death.
//   - Real-life detail: nobody closes tabs and nobody saves; the
//     numbers confess a whole working style in six words.
//   - Ending twist: the eulogy "we die as we lived" turns a crash
//     into a shared fate between laptop and owner, and the final
//     word "unsaved" repeats the sin as the punchline.
//   - Deliberate brevity: unlike the longer entries, this brief
//     rewards a tombstone inscription, so the line stops at 57
//     characters and lets the silence do the work.
// Rejected directions:
//   - A battery-percentage joke ("1% and full of regrets") was cute
//     but generic; any phone could say it, not specifically a laptop.
//   - Begging for the charger made the laptop pathetic rather than
//     witty, and wasted the last-line gravitas.
//   - Listing unsaved documents by name spent the budget on nouns
//     and left no room for the twist at the end.
// Why this line won: it is simultaneously an inventory, a confession
// and an epitaph. The owner is implicated too — "we" — which makes
// the joke warmer and more memorable than blaming the machine.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Forty tabs open, zero saved. We die as we lived: unsaved.";
// Guard: this contest caps the last line at 120 characters.
if (line.length > 120) throw new Error("entry too long: " + line.length);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line.length, line);
