#!/usr/bin/env node
/* [giro 1022, PO-1211] GUARDIANO «sull'occasione la consegna va al compagno che deve concludere» (filmino 808 h4: «Palla perfetta per
   HUGHES, ma il portiere gli chiude lo specchio», il portiere parava un pallone che nessuno aveva colpito).
   Due bracci sulle stesse 8 scene di cross (sonda misura-1022-ricevente: corpi accesi, teatro e costruzione accesi, esito forzato
   «fallito» con spreco del compagno parato = occasione): verde (gioco) e rosso (window.__CPM_NO_G1022F).
   GIUDICA: verde: in ogni scena di occasione il compagno tocca il pallone (gesto del compagno armato) · rosso: almeno una scena senza tocco.
   USO: node consegna-1022.mjs (CPM_SCENE, default 8). USCITA 0 verde · 1 rosso · 2 non giudicato. */
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const DIR = path.dirname(fileURLToPath(import.meta.url));
function braccio(nome, flag) {
  const r = spawnSync(process.execPath, [path.join(DIR, 'misura-1022-ricevente.mjs')], { cwd: DIR, env: { ...process.env, CPM_SCENE: process.env.CPM_SCENE || '8', CPM_SCENA_S: '9', CPM_ESITO: 'fail', CPM_SPRECA: 'saved', CPM_FLAG: flag }, encoding: 'utf8', maxBuffer: 1 << 26 });
  const S = (r.stdout || '').split('\n').filter(l => l.includes('"gi"')).map(l => JSON.parse(l.trim())).filter(d => d.kind === 'chance');
  const senza = S.filter(d => !d.mf || !/"header":[1-9]|"kick":[1-9]/.test(d.mf));
  console.log(`  ${nome.padEnd(5)} occasioni ${S.length} · senza tocco del compagno ${senza.length}${senza.length ? ' (' + senza.map(d => 'gi' + d.gi + ' minimo ' + d.minNd + ' u a ' + d.hAlMin).join(', ') + ')' : ''}`);
  return { n: S.length, senza: senza.length };
}
const V = braccio('verde', ''), R = braccio('rosso', '__CPM_NO_G1022F');
if (V.n < 4 || R.n < 4) { console.log('❌ NON GIUDICATO: meno di 4 occasioni per braccio'); process.exit(2); }
const c1 = V.senza === 0, c2 = R.senza >= 1;
console.log(`  [${c1 ? 'ok' : 'NO'}] verde: il compagno tocca il pallone in ogni occasione`);
console.log(`  [${c2 ? 'ok' : 'NO'}] rosso __CPM_NO_G1022F: almeno un'occasione senza tocco (il guardiano vede il difetto)`);
const ok = c1 && c2; console.log(ok ? '✅ consegna-1022 VERDE' : '❌ consegna-1022 ROSSO'); process.exit(ok ? 0 : 1);
