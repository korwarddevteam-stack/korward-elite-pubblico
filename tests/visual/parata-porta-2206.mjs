#!/usr/bin/env node
// [giro 2206 PO-2433] DOPO IL TIRO PARATO, NEGLI HIGHLIGHTS NORMALI, PORTA ED EROE RESTANO NEL QUADRO. Tre tiri al banco a passo fisso (film-1700.mjs, corpi accesi, 384x758), esito «parato» provocato (__CPM_FORCE_KIND),
// highlight normale (__CPM_CONTA2178=0). Camera DISEGNATA: centro della porta avversaria dentro il quadro in orizzontale, piedi e testa dell'eroe dentro. Si guarda da fine volo del tiro a fine ripresa (5 s).
// [giro 2277] il rosso spegne anche il 2277: col giro piu' dolce la porta resta nel quadro piu' a lungo anche senza il 2206.
// [giro 2819] gi1 e gi77 sono diventati gi41 e gi61: con le distanze di tiro della 7.999.734 li' la porta resta nel quadro (0,88 e 0,61) anche senza il 2206.
// Verde: porta ed eroe dentro in almeno il 95% dei fotogrammi di ogni tiro. Rosso (__CPM_NO_G2206): porta dentro in meno del 60% in ogni tiro. Meno di 50 fotogrammi dopo il volo = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = ['41', '61', '76'], TELA = 0.51; // larghezza/altezza della tela 3D a 384x758
const film = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2206-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: GI.join(','), CPM_AZ: '0', CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758',
    CPM_INIT: "window.__CPM_FORCE_KIND='saved'", CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G2206,__CPM_NO_G2277' : '') } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok(Object.fromEntries(GI.map(g => { let F = (S[g] || []).filter(f => f.ph === 'hl_result' && f.dir && f.c); const u = F.findLastIndex(f => f.arc); F = u < 0 ? [] : F.slice(u + 1);
      const porta = f => { const e0 = Math.atan2(-f.c[2], 48.6 - f.c[0]) - Math.atan2(f.dir[1], f.dir[0]), e = Math.atan2(Math.sin(e0), Math.cos(e0)); return Math.abs(e) < 1.5 && Math.abs(Math.tan(e)) <= Math.tan(f.fov * Math.PI / 360) * TELA; };
      const dentro = p => !!p && p[2] < 1 && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1, q = fn => +(F.filter(fn).length / Math.max(1, F.length)).toFixed(2);
      return ['gi' + g, { n: F.length, porta: q(porta), eroe: q(f => dentro(f.hf) && dentro(f.hh)) }]; }))); }); });
const [V, R] = await Promise.all([film(0), film(1)]);
const okV = Object.values(V).every(x => x.n >= 50 && x.porta >= 0.95 && x.eroe >= 0.95), okR = Object.values(R).every(x => x.n >= 50 && x.porta < 0.6);
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ parata-porta-2206 verde' : '❌ parata-porta-2206 ROSSO')); process.exit(okV && okR ? 0 : 1);
