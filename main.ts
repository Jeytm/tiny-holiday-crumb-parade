import { mkdirSync, writeFileSync } from "node:fs";

const holiday =
  "Crumb Parade Day: save one crumb from lunch, march it to the windowsill on a spoon, and salute the ants who inherit it.";

if (holiday.length < 1 || holiday.length > 140 || holiday.trim().length === 0) {
  throw new Error(`entry must be 1-140 non-blank characters, got ${holiday.length}`);
}

const [name, celebration] = holiday.split(": ");
if (!name?.endsWith(" Day") || !celebration) {
  throw new Error("entry must name the holiday, then give its celebration");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", holiday, "utf8");
console.log(`${holiday.length} chars: ${holiday}`);
