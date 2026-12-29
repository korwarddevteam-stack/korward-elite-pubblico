#!/usr/bin/env node
/* [giro 3732 · PO-3959] DOPO IL GOL LA CAMERA SI AVVICINA ALL'EROE SENZA SCATTO.
   Misurato (partita vera seme 423 hl 6, gol di testa): la camera era a 33 u, il conto della distanza cominciava da 16 e i 17 u mancanti li faceva in tre decimi, a 116 u al secondo.
   Sul banco (film-1700, passo fisso 33 ms, corpi accesi) il gol e' forzato (braccia al cielo) e la camera viene messa a 33 u quando comincia l'esultanza (__CPM_LONT3732), nei due bracci uguale.
   Misura: strada della camera in tre fotogrammi (0,1 s di scena), la piu' lunga per scena; sotto lo stacco nero non si conta (dal giro 3698 lo stacco della festa cade qui, gi55); distanza dall'eroe alla fine.
   GIUDICA: verde al massimo 58 u/s in ogni scena e distanza finale sotto 9 u · rosso (__CPM_NO_G3732) sopra 68 u/s in almeno 4 scene.
   USO: node avvicino-3732.mjs   USCITA 0 verde · 1 rosso o non giudicato. ~50 s, due browser. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const G = ['6', '7', '10', '20', '55', '4'];
const film = fl => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'av3732-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: G.join(','), CPM_AZ: '0', CPM_SEME: '52', CPM_ESITO: 'success', CPM_CEL: 'arms_up', CPM_HEAT: '0', CPM_SEC: '7', CPM_OGNI: '0',
    CPM_W: '412', CPM_H: '915', CPM_INIT: 'window.__CPM_LONT3732=33;window.__CPM_W3732=[]', CPM_ARRAY: '__CPM_W3732', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0' + fl } });
  p.on('exit', () => { let W = []; try { W = JSON.parse(fs.readFileSync(d + '/array.json')) || []; } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const S = []; let c = null; for (const f of W) { if (!c || c[0][0] !== f[0] || f[1] < c.at(-1)[1]) S.push(c = []); c.push(f); }
    ok(S.filter(c => c.length >= 20).map(c => { let v = 0; for (let k = 3; k < c.length; k++) if (!c.slice(k - 3, k + 1).some(f => f[6])) v = Math.max(v, Math.hypot(...[2, 3, 4].map(i => c[k][i] - c[k - 3][i])) / 0.1); return { v: Math.round(v), da: c[0][5], a: c.at(-1)[5], n: c.length }; })); }); });
const [V, R] = await Promise.all([film(''), film(',__CPM_NO_G3732')]); const ko = [];
const riga = (n, A) => console.log(n + A.map(a => `${a.v} u/s (da ${a.da} a ${a.a} u, ${a.n} fotogrammi)`).join(' · '));
riga('verde: ', V); riga('rosso: ', R);
if (V.length < 4 || R.length < 4) ko.push(`non giudicato: ${V.length} e ${R.length} esultanze`);
else { if (V.some(a => a.v > 58)) ko.push('la camera scatta'); if (V.some(a => a.a > 9)) ko.push("la camera resta lontana"); if (R.filter(a => a.v > 68).length < 4) ko.push('il rosso non cade'); }
console.log(ko.length ? '❌ avvicino-3732: ' + ko.join(' · ') : '✅ avvicino-3732'); process.exit(ko.length ? 1 : 0);
