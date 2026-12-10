import { writeFileSync } from "node:fs";

// One-line joke: a household appliance quietly taking over daily life.
// The kettle got faster at its job and used the saved minute to
// deliver unsolicited life advice instead.
const joke: string =
  "My kettle used to take 3 minutes to boil water; now it boils in 2 and spends the third explaining why my ex was right about my sleep schedule.";

const outputPath: string = process.env.OUTPUT_PATH ?? "/output/entry.txt";

writeFileSync(outputPath, joke + "\n", "utf8");
