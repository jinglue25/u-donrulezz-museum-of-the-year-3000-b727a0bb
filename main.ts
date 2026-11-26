import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE = "SMARTPHONE (c. 2025): Ritual object. Humans stared at it 14 hours a day, panicked when it died, and buried their entire social lives inside.";

const scriptDirectory = fileURLToPath(new URL(".", import.meta.url));
const outputDirectory = resolve(scriptDirectory, process.env.MAKEFUN_OUTPUT_DIR || "/output");
const outputFile = resolve(outputDirectory, "entry.txt");

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(outputFile, LINE + "\n", "utf8");

const characterCount = readFileSync(outputFile, "utf8").trim().length;
if (characterCount === 0 || characterCount > 200) {
  throw new Error(`Competition gate failed: entry must contain 1–200 characters; found ${characterCount}.`);
}
