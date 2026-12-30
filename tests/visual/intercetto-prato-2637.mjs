#!/usr/bin/env node
// [giro 2637 PO-2864] PASSAGGIO INTERCETTATO: LA CAMERA NON RESTA SUL PRATO. Banco a passo fisso (film-1700.mjs, gi108, prima azione, corpi accesi, 384x758), esito imposto «intercepted».
// Misurato (partita vera seme 169 hl 2, «Avanza col pallone e conserva»): la camera seguiva il pallone perso e per quasi mezzo secondo l'eroe stava in un angolo in alto, sotto solo prato.
// Misura: fotogrammi dell'esito con la testa dell'eroe sopra 0,33 del quadro (1 = bordo alto). Verde: al massimo 10 (misurati 6). Rosso (__CPM_NO_G2637): almeno 13 (misurati 24). Meno di 60 fotogrammi: «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = ['108'];
const film = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'ip2637-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: GI.join(','), CPM_AZ: '0', CPM_ESITO: 'fail', CPM_SEC: '2.8', CPM_OGNI: '0',
    CPM_W: '384', CPM_H: '758', CPM_INIT: "window.__CPM_FORCE_KIND='intercepted'", CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G2637,__CPM_NO_G3901' : '') } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(S); }); });
const misura = F => { const T = (F || []).filter(q => q.ph === 'hl_result' && q.hh); return T.length < 60 ? null : { n: T.length, alti: T.filter(q => q.hh[1] > 0.33).length }; };
/* giro 3901: la regola nuova copre lo stesso caso (verde 0 fotogrammi), nel braccio rosso si spegne anche quella */
let ko = 0; const no = m => { console.log('✗ ' + m); ko++; };
const [V, R] = await Promise.all([film(0), film(1)]);
for (const g of GI) { const v = misura(V[g]), r = misura(R[g]); console.log(`  gi${g} verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) { no(`gi${g}: non giudicato`); continue; }
  if (!(v.alti <= 10)) no(`gi${g}: eroe in cima per ${v.alti} fotogrammi`); if (!(r.alti >= 13)) no(`gi${g}: il rosso non cade`); }
console.log(ko ? '❌ intercetto-prato-2637 ROSSO' : '✅ intercetto-prato-2637 verde'); process.exit(ko ? 1 : 0);
