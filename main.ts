// Twin Gallery — make.fun spot-the-difference entry (Node 22, standard library only).
//
// The game is the game/ folder beside this file: one self-contained index.html that a desktop
// browser loads offline (eight procedurally painted Canvas diptychs, no assets, no network).
// This program hands the entry in: it copies game/ and screenshots/ to the output directory
// (MAKEFUN_OUTPUT_DIR, or /output in the grader) and writes dossier.json there with the
// vendored make.fun library, under the scorer's caps, so the dossier is byte-for-byte what
// the scorer recomputes from the same files. The copy is deterministic: same input tree,
// same output bytes, every run.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally: open game/index.html in a desktop browser (it needs no server).

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps: only text_max_bytes shapes the dossier bytes; the rest refuse an entry
// the scorer would refuse (over 4 screenshots, one over 256 KiB, over 993 entries or 48 MiB
// under game/, a game path over 1000 bytes).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log(`Twin Gallery: game/ and screenshots/ copied to ${out}, dossier.json written.`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`Twin Gallery: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
