// main.ts — hand-in program for The Midnight Menagerie.
// Copies game/ and screenshots/ from this repository into the output directory
// (MAKEFUN_OUTPUT_DIR outside the grader, /output inside it) and writes the
// dossier with the kit's buildDossier. Deterministic: same input, same bytes.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(out, { recursive: true });
// Clear previous contents but never remove the output folder itself:
// the grader mounts it, and removing the mount point fails with EBUSY.
for (const entry of readdirSync(out)) {
  rmSync(join(out, entry), { recursive: true, force: true });
}

for (const part of ["game", "screenshots"]) {
  const from = join(root, part);
  if (!existsSync(from)) throw new Error(`missing ${part}/ in repository`);
  cpSync(from, join(out, part), { recursive: true });
}

// Fail loudly here rather than at the gate if the hand-in is malformed.
const shots = readdirSync(join(out, "screenshots")).filter((f) => !f.startsWith(".")).sort();
if (shots.length < 3 || shots.length > 4) {
  throw new Error(`screenshots/ must hold 3 or 4 images, found ${shots.length}: ${shots.join(", ")}`);
}
if (!existsSync(join(out, "game", "index.html"))) {
  throw new Error("game/index.html is missing from the hand-in");
}

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(out, "dossier.json"), dossier);
console.log(`midnight-menagerie: wrote game/, screenshots/ and dossier.json (${dossier.length} bytes) to ${out}`);
