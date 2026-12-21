#!/usr/bin/env node
/* [giro 955, PO-731, decisione PO: opzione A] GUARDIANO DELLE RIGHE DI assets/ E DELLE NEUTRALITA' (statico, niente browser).
   1. Ogni file di assets/ nello stesso git (modelli, clip, teste, ritratti, audio, aspetto, avatar) ha una riga di MAPPA: da solo NON fa
      treno completo ma gioca i guardiani della sua famiglia (corpi · clip · teste · audio), con le sentinelle.
   2. Neutralita': tools/*.txt, fixture nominata da uno script (→ quello script), laboratorio non nominato; un riferimento che sta solo
      in un commento (anche di blocco, su piu' righe) non conta (misura-377/368 nominate da commenti di src/).
   3. Un file che nessuno copre (lib/harness) resta TRENO COMPLETO.
   Rosso: CPM_NO_G731B=1 (neutralita' spente) e CPM_NO_G731A=1 (righe di assets/ tolte dalla mappa) → il guardiano DEVE uscire rosso.
     npm run assets-731 */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { execFileSync } from 'node:child_process';
const QUI = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(QUI, '..', '..');
const T = await import(path.join(ROOT, 'tools/trenino-317.mjs'));
let mappa = T.leggiMappa(fs.readFileSync(path.join(QUI, 'ci-runner.mjs'), 'utf8'));
if (process.env.CPM_NO_G731A === '1') mappa = { ...mappa, MAPPA: mappa.MAPPA.filter(([re]) => !re.test('assets/footballer.glb') && !re.test('assets/audio/x')) };
const pkg = JSON.parse(fs.readFileSync(path.join(QUI, 'package.json'), 'utf8'));
const sha = 'HEAD', ls = d => execFileSync('git', ['ls-files', d], { cwd: ROOT, encoding: 'utf8' }).split('\n').filter(Boolean);
const dir = (toccati) => T.scegli({ toccati, mappa, mappaBase: mappa, pkg, pkgBase: pkg, riferimenti: T.riferimentiDaGit(ROOT, sha, toccati) });
let ko = 0; const no = m => { ko++; console.log('❌ ' + m); }, si = m => console.log('✅ ' + m);

/* 1. ogni file di assets/ ha una riga, uno per volta */
const assets = ls('assets'), scoperti = assets.filter(f => !mappa.MAPPA.some(([re]) => re.test(f)));
scoperti.length ? no(`${scoperti.length} file di assets/ senza riga di mappa (es. ${scoperti.slice(0, 3).join(', ')})`) : si(`${assets.length} file di assets/ tutti con una riga di mappa`);
const fam = { 'assets/footballer.glb': ['avvio-233', 'sw-cache-120', 'mister-77']/* [giro 1133] d7-corpi non sta piu' in nessuna riga della mappa */, 'assets/anim-kick.glb': ['clip-180'], [assets.find(f => f.startsWith('assets/portraits/'))]: ['ritratto-171-72', 'teste-488'], 'assets/audio/x.ogg': ['audio-149', 'brusio-238'] };
for (const [f, g] of Object.entries(fam)) {
  const s = dir([f]);
  s.tipo === 'trenino' && g.every(n => s.perFile[f].includes(n)) && s.perFile[f].length < 25 ? si(`${f}: trenino di ${s.perFile[f].length} guardiani, con ${g.join(', ')}`) : no(`${f}: ${s.tipo} ${JSON.stringify(s.scoperti)}`);
}
/* 2. neutralita' */
const n = dir(['tools/avvio-treno-216.txt', 'tests/visual/misura-377.mjs', 'tests/visual/misura-368.mjs']);
n.tipo === 'trenino' ? si('tools/*.txt e sonde nominate solo da commenti: neutre') : no(`neutralita' non applicata: ${n.tipo} ${JSON.stringify(n.scoperti)}`);
const fx = ls('tests/visual/fixtures').find(f => /testi-esultanza-420-/.test(f)), fs2 = dir([fx]);
fs2.tipo === 'trenino' && Array.isArray(fs2.perFile[fx]) && fs2.perFile[fx].length ? si(`fixture ${path.basename(fx)}: gioca ${fs2.perFile[fx].join(', ')}`) : no(`fixture non coperta: ${fs2.tipo}`);
T.fuoriCommento731('/* misura-1.mjs\n su piu righe */\nx', 'misura-1.mjs') === false && T.fuoriCommento731('node misura-1.mjs // no', 'misura-1.mjs') === true && T.fuoriCommento731('// misura-1.mjs', 'misura-1.mjs') === false ? si('commenti di blocco su piu\' righe e di riga riconosciuti') : no('fuoriCommento731 sbaglia');
/* 3. cio' che nessuno copre resta completo */
const c = dir(['tests/visual/lib/harness.mjs']);
c.tipo === 'completo' ? si('lib/harness.mjs resta TRENO COMPLETO') : no('lib/harness.mjs non e\' piu\' completo');
console.log(ko ? `\n❌ assets-731 ROSSO (${ko})` : '\n✅ assets-731 verde'); process.exit(ko ? 1 : 0);
