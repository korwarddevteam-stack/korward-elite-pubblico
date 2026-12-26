#!/usr/bin/env node
/* [giro 2931 · PO-3158] GUARDIANO: SU CROSS E ANGOLI NON SI COLPISCE ADDOSSO AL PORTIERE (Antonio 25/12: «Molto spesso i tiri sono ravvicinati al portiere e le conclusioni sono
   veramente poco naturali»).
   1) SCENE: 400 cross e angoli del motore (gancio __CPM_F2762, solo ?cpmtest=1): la scena nasce ad almeno 9,5 u dalla linea di porta; col rosso si arriva sotto 7;
   2) PROBABILITA': il punto letto dal modello dell'esito e' lo stesso di prima (differenza massima 0,01);
   3) PARTITA VERA (seme 879, sesta azione, colpo di testa): quando l'eroe colpisce, il portiere e' ad almeno 2,2 u; col rosso i due corpi si toccano (sotto 1,8).
   Rosso: __CPM_NO_G2931. Uso: node testa-distanza-2931.mjs */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { launchBrowser, installCdnRoutes, startServer } from './lib/harness.mjs';
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(), page = await b.newPage(); await installCdnRoutes(page);
await page.goto(`http://127.0.0.1:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => !!window.__CPM_F2762, null, { timeout: 90000 });
const M = await page.evaluate(() => {
  const F = window.__CPM_F2762, pl = { stats: {}, position: 'ATT', name: 'P', foot: 'R' }, med = r => (r[0] + r[1]) / 2, q = { v: [], r: [], b: 0, n: 0 };
  for (let i = 0; i < 400; i++) {
    const occ = { tipo: i % 2 ? 'cross' : 'angolo', x: 60 + (i * 7 % 39), y: 30 + (i * 11 % 41), press: i % 3, liberi: 0, cast: { crossatore: { nome: 'A Rossi' }, difensore: { nome: 'B Neri', i: 3 } } };
    const una = no => { window.__CPM_NO_G2931 = no; const s = F.cross(occ, pl, 1 + i * 7919); if (!s) return null; const p = { x: med(s.startZone.x), y: med(s.startZone.y) }; return { d: 98.6 - p.x, e: s.actions.map(a => [a.label, F.brain(a, s, p, {}, {})]) }; };
    const v = una(false), r = una(true); if (!v || !r) continue; q.v.push(v.d); q.r.push(r.d);
    v.e.forEach((z, j) => { q.n++; q.b = Math.max(q.b, z[0] === r.e[j][0] ? Math.max(Math.abs(z[1].x - r.e[j][1].x), Math.abs(z[1].y - r.e[j][1].y)) : 99); });
  } window.__CPM_NO_G2931 = false; return { n: q.v.length, v: Math.min(...q.v), r: Math.min(...q.r), b: q.b, na: q.n }; });
await b.close(); srv.close();
const okS = M.n >= 300 && M.v >= 9.5 && M.r < 7, okP = M.na >= 600 && M.b <= 0.01;
console.log(`SCENE ${okS ? 'ok' : 'KO'}: la piu' vicina a ${M.v.toFixed(1)} u dalla linea (rosso ${M.r.toFixed(1)}) su ${M.n} · PROBABILITA' ${okP ? 'ok' : 'KO'}: punto dell'esito spostato di ${M.b.toFixed(3)} (${M.na} azioni)`);
const partita = no => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'td2931-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_OUT: dir, CPM_SEME: '879', CPM_HL: '6', CPM_POLITICA: 'shot', CPM_OGNI: '0', CPM_ARRAY: '__CPM_CONT121', CPM_FLAGS: no ? '__CPM_NO_G2931' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')) || []; } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); const c = A.filter(z => z && z.act === 'header').pop(); fine(c ? [0, c.gk, c.gx] : null); }); });
const [v, r] = await Promise.all([partita(0), partita(1)]), giud = !!(v && r), okG = giud && v[1] >= 2.2 && r[1] < 1.8;
console.log(`PARTITA ${!giud ? 'NON GIUDICATA' : okG ? 'ok' : 'KO'}: al colpo eroe a ${v && v[2]} u dalla linea e portiere a ${v && v[1]} u (rosso ${r && r[2]} e ${r && r[1]})`);
const ok = okS && okP && okG; console.log(ok ? '✅ testa-distanza-2931: su cross e angoli si colpisce col portiere a distanza vera e la percentuale di gol non cambia' : '❌ testa-distanza-2931 ROSSO'); process.exit(ok ? 0 : 1);
