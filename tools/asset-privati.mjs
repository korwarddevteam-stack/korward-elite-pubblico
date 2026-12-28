#!/usr/bin/env node
/* Asset privati (repo pubblico, 15/12/2026).
 *
 * I modelli 3D di terzi (CGTrader, Mixamo, Anderson Rohr, pacchetti comprati) e i loro derivati (teste, capelli)
 * hanno licenze che vietano di ridistribuire i file: nel gioco si usano, ma non possono stare in un repository
 * pubblico da cui chiunque li scarica. Vivono nel repository PRIVATO degli asset e si rimettono al loro posto
 * prima di build, deploy e guardiani. Questo script e' l'unica regola che decide quali file sono privati.
 *
 *   node tools/asset-privati.mjs elenco             i file privati presenti nella cartella di lavoro
 *   node tools/asset-privati.mjs esporta <dir>      copia i file privati in <dir> (stessi percorsi) = contenuto del repo asset
 *   node tools/asset-privati.mjs prendi [<dir>]     copia i file privati da <dir> (default ../korward-elite-asset) al loro posto
 *   node tools/asset-privati.mjs controlla          ROSSO se git traccia un file privato (guardiano del repo pubblico)
 *   node tools/asset-privati.mjs presenti           ROSSO se manca un file privato che il gioco chiede (dopo «prendi»)
 *
 * Prova del rosso del guardiano: CPM_ROSSO_ASSET=1 finge un file privato tracciato.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/* La regola. Un file e' privato se: e' un modello 3D (qualunque .glb/.gltf/.fbx/.blend/.obj, ovunque) oppure e' una
   trama derivata dal pacchetto CGTrader (capelli, pelle delle teste, foto di prova della maglia). */
const REGOLE = [
  /\.(glb|gltf|fbx|blend|obj|mtl)$/i,
  /^assets\/hair-colors\//,
  /^assets\/teste470\/pelle\.webp$/,
  /^assets\/teste470\/pronte\//,/* [giro 3396] volti gia' cotti: contengono la forma della testa del pacchetto */
  /^assets\/cgtrader-/,
  /^assets\/bimbo-renderhub\//,/* 21/12: il bimbo (RenderHub, Extended Use: va bene nel gioco, non si ridistribuisce il file) e la sua licenza stanno solo nel repo privato */
];
export const privato = (rel) => REGOLE.some((r) => r.test(rel.split(path.sep).join('/')));

const SALTA = new Set(['.git', 'node_modules', 'dist', 'dist-web', 'dist-web-babel', 'android']);
function cammina(dir, base = dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SALTA.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) cammina(p, base, out);
    else if (e.isFile()) out.push(path.relative(base, p).split(path.sep).join('/'));
  }
  return out;
}

function copia(da, a, rels) {
  for (const r of rels) {
    fs.mkdirSync(path.dirname(path.join(a, r)), { recursive: true });
    fs.copyFileSync(path.join(da, r), path.join(a, r));
  }
}

const [cmd, arg] = process.argv.slice(2);

if (cmd === 'elenco') {
  const l = cammina(ROOT).filter(privato);
  l.forEach((r) => console.log(r));
  console.error(`${l.length} file privati`);
} else if (cmd === 'esporta') {
  if (!arg) { console.error('serve la cartella di destinazione'); process.exit(2); }
  const l = cammina(ROOT).filter(privato);
  copia(ROOT, path.resolve(arg), l);
  console.log(`esportati ${l.length} file privati in ${path.resolve(arg)}`);
} else if (cmd === 'prendi') {
  const src = path.resolve(arg || path.join(ROOT, '..', 'korward-elite-asset'));
  if (!fs.existsSync(src)) { console.error(`cartella degli asset privati assente: ${src}`); process.exit(1); }
  const l = cammina(src).filter(privato);
  if (!l.length) { console.error(`nessun file privato in ${src}`); process.exit(1); }
  copia(src, ROOT, l);
  console.log(`messi al loro posto ${l.length} file privati da ${src}`);
} else if (cmd === 'controlla') {
  const tracciati = execFileSync('git', ['ls-files', '-z'], { cwd: ROOT, maxBuffer: 1 << 28 })
    .toString().split('\0').filter(Boolean);
  if (process.env.CPM_ROSSO_ASSET === '1') tracciati.push('assets/prova-rosso.glb');
  const male = tracciati.filter(privato);
  if (male.length) {
    console.error(`ROSSO: ${male.length} file privati tracciati da git (non possono stare nel repo pubblico):`);
    male.slice(0, 30).forEach((r) => console.error('  ' + r));
    process.exit(1);
  }
  console.log(`VERDE: ${tracciati.length} file tracciati, nessuno privato`);
} else if (cmd === 'presenti') {
  /* ogni './assets/...' privato nominato dal gioco deve esserci dopo «prendi» */
  const fonti = [path.join(ROOT, 'CARRIER-MANAGER-AV.html'), path.join(ROOT, 'sw.js'),
    ...fs.readdirSync(path.join(ROOT, 'src')).map((f) => path.join(ROOT, 'src', f))];
  const nomi = new Set();
  for (const f of fonti) {
    if (!fs.statSync(f).isFile()) continue;
    for (const m of fs.readFileSync(f, 'utf8').matchAll(/assets\/[A-Za-z0-9_./-]+\.(?:glb|webp|png)/g)) nomi.add(m[0]);
  }
  const mancano = [...nomi].filter(privato).filter((r) => !fs.existsSync(path.join(ROOT, r)));
  if (mancano.length) {
    console.error(`ROSSO: mancano ${mancano.length} file privati chiesti dal gioco (eseguire «prendi»):`);
    mancano.slice(0, 30).forEach((r) => console.error('  ' + r));
    process.exit(1);
  }
  console.log(`VERDE: tutti i file privati nominati dal gioco ci sono (${[...nomi].filter(privato).length})`);
} else {
  console.error('uso: elenco | esporta <dir> | prendi [<dir>] | controlla | presenti');
  process.exit(2);
}
