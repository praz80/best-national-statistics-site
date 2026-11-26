// Angka Indonesia — hand-in program for the make.fun best national statistics
// site bounty (Node 22, standard library only).
//
// The site itself is the static site in app/ (open app/index.html in a browser,
// no build step, no network). This program is only the courier: it copies app/
// and screenshots/ into the output directory and asks the vendored make.fun
// library to write dossier.json, the summary the judge reads, from exactly
// those bytes.
//
// Run it locally the way the grader does, with MAKEFUN_OUTPUT_DIR standing in
// for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's own limits, passed to the library so the dossier it writes is the
// dossier the scorer would write: source text capped, at most 4 screenshots of
// 256 KiB, app/ within its file, byte and path budgets.
const DOSSIER_LIMITS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
};

function copyTree(from, to) {
  if (!existsSync(from)) return;
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
copyTree(join(repoRoot, 'app'), join(outputDir, 'app'));
copyTree(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'));

// Fail loudly instead of handing in an empty screenshot set: the gate needs
// 3 or 4 real renders of the site.
const shots = readdirSync(join(outputDir, 'screenshots')).filter((f) => !f.startsWith('.'));
if (shots.length < 3 || shots.length > 4) {
  throw new Error(`expected 3 or 4 screenshots, found ${shots.length}`);
}

const dossier = buildDossier(outputDir, DOSSIER_LIMITS);
writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log(`Angka Indonesia handed in: app/ and screenshots/ copied, dossier.json written (${dossier.length} bytes).`);
