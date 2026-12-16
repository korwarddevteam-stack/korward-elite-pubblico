#!/usr/bin/env node
/* [giro 1022, PO-1211] GUARDIANO «i gesti da fermo tengono i piedi» (segnalazione PO 16/12: «giocatori che si muovono sul posto senza alcun senso»).
   Misura: sonda pattinamento-451 (GLB acceso, notte, banco, __CPM_PRESENT + __CPM_CINE), famiglia tiro, esito successo e fallimento.
   Il gesto di disperazione dell'eroe dopo il tiro sbagliato (clip «miss») si fa da fermo: prima della correzione la clip spostava
   i piedi sul prato (scivola 87,5% dei piede-fotogrammi), ora la regola dei passi del giro 469 li tiene piantati anche durante il gesto
   e la sua coda (_FERMI1022 in src/12).
   Due bracci sulle stesse scene: verde (gioco) e rosso (window.__CPM_NO_G1022C = gesto con i piedi della clip).
   GIUDICA: rosso: scivola nei fotogrammi del gesto miss >= 50% (il guardiano vede il difetto) · verde: <= 0,6 x rosso.
   «Non giudicato» = rosso: un braccio senza fotogrammi del gesto esce 2.
   USO: node piedi-1022.mjs (CPM_SCENE=n, default 3). USCITA 0 verde · 1 rosso · 2 non giudicato. */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'out', 'pattinamento-451');
const SCENE = process.env.CPM_SCENE || '3';
const MISS = /miss/;
function braccio(nome, x) {
  const r = spawnSync(process.execPath, [path.join(DIR, 'pattinamento-451.mjs'), 'tiro'], { cwd: DIR, env: { ...process.env, CPM_SCENE: SCENE, CPM_TAG: 'g1022-' + nome, CPM_X455: JSON.stringify({ __CPM_CAUSA469: 1, ...x }) }, encoding: 'utf8', maxBuffer: 1 << 26 });
  const file = path.join(OUT, `tiro-cpu1-g1022-${nome}.json`);
  if (r.status !== 0 || !fs.existsSync(file)) { console.log(`  ${nome}: sonda uscita ${r.status} ${(r.stderr || '').split('\n').filter(Boolean).slice(-2).join(' | ')}`); return null; }
  const j = JSON.parse(fs.readFileSync(file)); fs.unlinkSync(file);
  const z = { c: 0, sk: 0, d: 0, k: {} };
  for (const e of j.esec) { const g = e.v && e.v.f455; if (!g) continue;
    for (const [k, c] of Object.entries(g.cause || {})) { if (!MISS.test(k)) continue; z.c += c.c; z.sk += c.sk; z.d += c.d; const w = z.k[k] || (z.k[k] = { c: 0, sk: 0 }); w.c += c.c; w.sk += c.sk; } }
  const p = z.c ? 100 * z.sk / z.c : null;
  console.log(`  ${nome.padEnd(5)} gesto miss: ${z.c} piede-fotogrammi · scivola ${p == null ? '—' : p.toFixed(1)}% · ${(z.d * 100).toFixed(0)} cm`);
  Object.entries(z.k).sort((a, b) => b[1].c - a[1].c).slice(0, 5).forEach(([k, w]) => console.log(`        ${k.padEnd(30)} ${w.c} · scivola ${(100 * w.sk / w.c).toFixed(1)}%`));
  return { ...z, p };
}
const V = braccio('verde', {}), R = braccio('rosso', { __CPM_NO_G1022C: 1 });
if (!V || !R || !V.c || !R.c) { console.log('❌ NON GIUDICATO: un braccio senza fotogrammi del gesto miss'); process.exit(2); }
const c1 = R.p >= 50, c2 = V.p <= 0.6 * R.p;
console.log(`  [${c1 ? 'ok' : 'NO'}] rosso __CPM_NO_G1022C: scivola ${R.p.toFixed(1)}% >= 50% (il guardiano vede il difetto)`);
console.log(`  [${c2 ? 'ok' : 'NO'}] verde: scivola ${V.p.toFixed(1)}% <= 0,6 x rosso (${(0.6 * R.p).toFixed(1)}%)`);
const ok = c1 && c2; console.log(ok ? '✅ piedi-1022 VERDE' : '❌ piedi-1022 ROSSO'); process.exit(ok ? 0 : 1);
