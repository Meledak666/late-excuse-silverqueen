import { mkdirSync, writeFileSync } from "node:fs";

const opener = "Sorry I'm late — my satnav sent me down a shortcut ";
const ending = "that turned out to be mostly cones, puddles, and optimism.";

const entry = opener + ending;
if (entry.length < 1 || entry.length > 140 || entry.includes("\n")) {
  throw new Error(`gate: ${entry.length} chars`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
