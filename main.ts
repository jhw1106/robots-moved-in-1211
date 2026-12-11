// The Robots Moved In — one joke about robots quietly taking over
// everyday life, no lasers required. Writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "The robots didn't take over with lasers; my vacuum now schedules my weekends, my kettle judges my sleep, and I ask the fridge for permission to snack.";

// The gate only accepts 1–240 characters of non-blank UTF-8 text, so refuse
// to write anything that would fail it instead of submitting a bad joke.
if (joke.length < 1 || joke.length > 240 || joke.trim().length === 0) {
  throw new Error(`joke is ${joke.length} chars; the gate needs 1–240`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke + "\n", "utf8");
console.log(joke);
