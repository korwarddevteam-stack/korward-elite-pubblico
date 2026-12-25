#!/usr/bin/env node
/* [giro 2694 · PO-2921] GUARDIANO dello stadio che reagisce da quello che e' — `npm run boati-2694` (verde; poi rosso con CPM_ROSSO=1 =
   __CPM_NO_G2694, che deve cadere). Serve dist-web (CPM_NO_BUILD=1 per non rifarla). Audio VERO registrato all'uscita, pagine insieme.
   Si suona lo stesso gol in stadi diversi e si misura: grande contro piccolo (livello e durata), casa contro trasferta (chi esulta e chi geme),
   il boato che si spegne invece di finire di colpo, i fischi sul gol subito, il brusio che segue la taglia; senza contesto resta come prima. */
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync, spawnSync } from 'node:child_process';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { sito, apriSito, registra, aMp3, ROOT, DIST } = await import('./lib/audio-172.mjs');
const ROSSO = !!process.env.CPM_ROSSO, OUT = path.join(ROOT, 'tests/visual/out/boati-2694'); fs.mkdirSync(OUT, { recursive: true });
if (!process.env.CPM_NO_BUILD && !ROSSO) execFileSync('node', [path.join(ROOT, 'tools/build-dist.mjs'), '--web'], { stdio: 'ignore' });
if (!fs.existsSync(path.join(DIST, 'index.html'))) { console.error('manca dist-web'); process.exit(2); }
const C = { grande: { tier: 'league', attendance: 60000, intensity: 0.8 }, medio: { tier: 'league', attendance: 20000, intensity: 0.6 }, piccolo: { tier: 'league', attendance: 4000, intensity: 0.4 } };
const CASI = { grande: [C.grande, true, 'GoalHero'], medio: [C.medio, true, 'GoalHero'], piccolo: [C.piccolo, true, 'GoalHero'], fuori: [C.grande, false, 'GoalHero'], subitoCasa: [C.grande, true, 'GoalAgainst'], subitoFuori: [C.grande, false, 'GoalAgainst'], senza: [null, true, 'GoalHero'] };
const { srv, url } = sito();
/* i tamburi si spengono (__CPM_NO_G2693): qui si giudica il boato da solo */
async function caso([crowd, casa, tipo], nome) {
  const x = await apriSito(url); const w = await registra(x.p, `window.__CPM_NO_G2693=true;${ROSSO ? 'window.__CPM_NO_G2694=true;' : ''}AudioMgr.enterMatch(77);${crowd ? `AudioMgr.tifo({crowd:${JSON.stringify(crowd)},casa:${casa}});` : ''}
    setTimeout(()=>{window.__P0=Object.assign({},__CPM_AUDIO149?__CPM_AUDIO149().plays:{});AudioMgr.event({type:'${tipo}'});},4000);`, 13500);
  const t = await x.p.evaluate(() => __CPM_CAMPO2695().cx.log); await x.b.close(); const mp3 = aMp3(w, path.join(OUT, `${ROSSO ? 'rosso' : 'verde'}-${nome}.mp3`));
  const b = spawnSync('ffmpeg', ['-v', 'error', '-i', mp3, '-ac', '1', '-ar', '8000', '-f', 'f32le', '-'], { maxBuffer: 1 << 26 }).stdout, f = new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length));
  const db = []; for (let i = 0; i + 800 <= f.length; i += 800) { let e = 0; for (let j = 0; j < 800; j++) e += f[i + j] ** 2; db.push(10 * Math.log10(e / 800 + 1e-9)); }/* 0,1 s */
  /* l'istante del gol: il salto piu' forte fra 3 e 6 s */ let g = 30, m = -9; for (let i = 30; i < 60; i++) { const d = db[i] - Math.max(...db.slice(i - 5, i)); if (d > m) { m = d; g = i; } }
  const media = (a, z) => { const L = db.slice(g + a, g + z); return 10 * Math.log10(L.reduce((s, v) => s + 10 ** (v / 10), 0) / L.length); }, letto = 10 * Math.log10(db.slice(g - 15, g - 2).reduce((s, v) => s + 10 ** (v / 10), 0) / 13);
  const liv = media(3, 25), dura = t.length ? +(Math.max(...t.map(l => l[3])) - Math.min(...t.map(l => l[2]))).toFixed(1) : 4.6; let crollo = 0; for (let i = g + 25; i + 3 < db.length; i++) if (db[i] > letto + 6) crollo = Math.max(crollo, db[i] - db[i + 2]);
  return { nome, liv: +liv.toFixed(1), letto: +letto.toFixed(1), dura, crollo: +crollo.toFixed(1), log: t, ok: x.monta && !x.errs.length };
}
const nomi = Object.keys(CASI), R = {}; for (let i = 0; i < nomi.length; i += 4) for (const r of await Promise.all(nomi.slice(i, i + 4).map(n => caso(CASI[n], n)))) R[r.nome] = r; srv.close();
for (const r of Object.values(R)) console.log(`${r.nome}: gol ${r.liv} dB · brusio ${r.letto} · dura ${r.dura} s · calo massimo in 0,2 s ${r.crollo} dB · ${r.log.map(l => l[0].slice(6) + (l[4] ? '~' : '')).join(' ')}`);
const st = []; const ok = (n, c, i = '') => st.push([n, !!c, i]), n = (r, k, lontano) => r.log.filter(l => l[0] === 'crowd.' + k && !!l[4] === !!lontano).length;
ok('pagine pulite', Object.values(R).every(r => r.ok));
ok('grande piu\' forte del piccolo', R.grande.liv - R.piccolo.liv >= 3, `${(R.grande.liv - R.piccolo.liv).toFixed(1)} dB`);
ok('grande piu\' lungo del piccolo', R.grande.dura - R.piccolo.dura >= 1.5 && R.medio.dura < R.grande.dura, `${R.grande.dura} contro ${R.piccolo.dura} s`);
ok('il boato si spegne, non finisce di colpo', [R.grande, R.medio, R.piccolo].every(r => r.crollo < 8), [R.grande, R.medio, R.piccolo].map(r => r.crollo).join(' · ') + ' dB');
ok('gol in trasferta: geme lo stadio, esulta lontano il settore ospiti', n(R.fuori, 'ohh') === 1 && n(R.fuori, 'roar', 1) === 1 && n(R.fuori, 'roar') === 0 && R.grande.liv - R.fuori.liv >= 2, `${(R.grande.liv - R.fuori.liv).toFixed(1)} dB sotto quello di casa`);
ok('gol subito in casa: gemito e una curva di fischi', n(R.subitoCasa, 'ohh') === 1 && n(R.subitoCasa, 'boo') >= 5 && n(R.subitoCasa, 'roar') === 0);
ok('gol subito fuori: esulta lo stadio', n(R.subitoFuori, 'roar') === 2 && n(R.subitoFuori, 'boo') === 0);
ok('il brusio segue la taglia', R.grande.letto - R.piccolo.letto >= 2.5, `${(R.grande.letto - R.piccolo.letto).toFixed(1)} dB`);
ok('senza contesto resta il boato di prima', R.senza.log.length === 0 && R.senza.liv > R.senza.letto + 6, `${R.senza.liv} dB`);
for (const [a, c, i] of st) console.log(`${c ? '✓' : '✗'} ${a} — ${i}`); const ko = st.filter(s => !s[1]);
console.log(`${ko.length ? 'ROSSO' : 'VERDE'} braccio ${ROSSO ? 'ROSSO (boato unico)' : 'VERDE'}: ${ko.map(s => s[0]).join(' | ') || 'tutto a posto'}`); process.exit(ko.length ? 1 : 0);
