// The Last Lighthouse Log — entry program (Node 22, standard library only).
// Hands the static game/ folder and the screenshots/ folder to the grader and
// writes dossier.json with the vendored make.fun library, exactly as the kit's
// starter describes. Locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The grader collects /output as another user, so everything we create there
// must be world-readable: files 0644, folders we make 0755. We never chmod
// the output directory itself — in the grader it is root-owned and chmod-ing
// it fails with EPERM.
function makeReadable(dir: string): void {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      chmodSync(p, 0o755);
      makeReadable(p);
    } else {
      chmodSync(p, 0o644);
    }
  }
}

mkdirSync(join(out, 'game'), { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
chmodSync(join(out, 'game'), 0o755);
chmodSync(join(out, 'screenshots'), 0o755);
makeReadable(join(out, 'game'));
makeReadable(join(out, 'screenshots'));
chmodSync(join(out, 'dossier.json'), 0o644);
console.log('The Last Lighthouse Log: game, screenshots and dossier.json written to', out);
