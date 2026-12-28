#!/usr/bin/env node
// [giro 2494 PO-2721] PUNIZIONE IN AREA INTERCETTATA: LA CAMERA NON SI SPALANCA E TORNA SUBITO SULL'EROE. Banco a passo fisso (film-1700.mjs, gi13 e gi51, terza azione, corpi accesi, 384x758), esito imposto «intercepted».
// Misurato (partita vera seme 137): due aperture dell'ottica si sommavano per seguire il pallone respinto, da 46 a 80 gradi; per un secondo tutti minuscoli e mezzo schermo di prato.
// Misura: ottica massima nell'esito, e fotogrammi a volo finito con la testa dell'eroe sopra 0,2 del quadro (1 = bordo alto).
// Verde: ottica sotto 65 gradi (misurato 62 e 59) e al massimo 14 fotogrammi (misurati 7 e 9). Rosso (__CPM_NO_G2494): almeno 8 gradi oltre il verde (giro 3211, col pallone fermo fino al calcio: 73 contro 63 e 65 contro 55) e almeno 18 fotogrammi (23 e 24). Meno di 60 fotogrammi: «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = ['13', '51'];
const film = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'pl2494-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: GI.join(','), CPM_AZ: '2', CPM_ESITO: 'fail', CPM_SEC: '3.7', CPM_OGNI: '0',
    CPM_W: '384', CPM_H: '758', CPM_INIT: "window.__CPM_FORCE_KIND='intercepted'", CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G2494' : '') } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(S); }); });
const misura = F => { const T = (F || []).filter(q => q.ph === 'hl_result' && q.hh); if (T.length < 60) return null;
  return { n: T.length, ottica: +Math.max(...T.map(q => q.fov)).toFixed(0), alti: T.filter(q => !q.arc && q.hh[1] > 0.2).length }; };
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
const [V, R] = await Promise.all([film(0), film(1)]);
for (const g of GI) { const v = misura(V[g]), r = misura(R[g]); console.log(`  gi${g} verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) { no(`gi${g}: non giudicato`); continue; }
  if (!(v.ottica < 65)) no(`gi${g}: ottica aperta a ${v.ottica} gradi`); if (!(v.alti <= 14)) no(`gi${g}: eroe in alto per ${v.alti} fotogrammi`);
  if (!(r.ottica >= v.ottica + 8 && r.alti >= 18)) no(`gi${g}: il rosso non cade`); }
console.log(ko ? '❌ punizione-larga-2494 ROSSO' : '✅ punizione-larga-2494 verde'); process.exit(ko ? 1 : 0);
