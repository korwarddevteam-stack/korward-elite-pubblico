#!/usr/bin/env node
/* [giro 3912 · PO-4139, Antonio 30/12 «Il lancio della maglia alla curva: la maglia non è corretta»] GUARDIANO: la maglia lanciata ai tifosi e' quella che l'eroe aveva addosso.
   Scena provocata, corpi accesi, passi di 1/30 s di scena. A. stesso materiale (disegno, stemma, sponsor, cognome, numero) e stessa forma della maglia del corpo; B. mentre la mostra
   il dorso col nome guarda i tifosi, tesa fra le mani e appesa; C. in mano al tifoso il dorso guarda il campo; D. la stoffa non si allunga; E. nessun errore.
   ROSSO (__CPM_NO_G3912): il ritaglio a due colori di prima. Uso: npm run maglia-3912 · CPM_SOLO=verde|rosso */
import fs from 'node:fs'; const E = process.env; if (!E.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) E.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
async function braccio(b, port, rosso) {
  const righe = [], metti = (nome, ok, d = '') => righe.push({ nome, ok: !!ok, d });
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true }), p = await ctx.newPage(), err = []; p.on('pageerror', e => err.push(String(e.message).slice(0, 160))); await installCdnRoutes(p);
  await p.addInitScript(r => { if (r) window.__CPM_NO_G3912 = 1; window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CER_HOLD = true; window.__CPM_TOD = 'night'; window.__CPM_CROWD_OVERRIDE = { tier: 'big', fill: 0.92, awayFill: 0.8, intensity: 0.9, capacity: 40000, attendance: 37000, seed: 7, meteo23: '' }; }, rosso);
  await openMatch(p, port, { name: 'Marco Vieri' }); await sleep(2500); await p.evaluate(() => { window.__CPM_TEMPO420 = 2; }); await sleep(1200); /* prima il gioco in corso: col fischio d'inizio ancora da arrivare la scena si chiudeva a meta' */ await p.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 60000 }); await sleep(300);
  await p.evaluate(() => window.__CPM_FORCE_CEREMONY({ name: 'VITTORIA', kind: 'curva', light: true, festa: { titolo: 'Prova', riga: 'Prova', punteggio: '3-2', avversario: 'FC Prova', casa: true, voci: [] }, curva: { tipo: 'festa', tifo: 'festa', perche: 'prova', variante: 'maglia', dona: true } }));
  await p.waitForFunction(() => window.__CPM_G2583 && window.__CPM_G2583.n > 0, null, { timeout: 90000 });
  await p.evaluate(() => { const Q = []; let id = 1e6, v = performance.now(); window.requestAnimationFrame = f => { Q.push([++id, f]); return id; }; window.cancelAnimationFrame = i => { const k = Q.findIndex(q => q[0] === i); if (k >= 0) Q.splice(k, 1); }; performance.now = () => v; window.__passo = () => { v += 33.4; for (const q of Q.splice(0)) q[1](v); const w = window.__CPM_G2583 || {}; return { t: w.t, m: w.mg3912 || null, vede: !!w.stoffa, nuda: w.nuda, e: window.__CPM_E2583 || window.__CPM_E3912 || null }; }; window.__CPM_CERT_SET = 2.2; }); await sleep(300);
  const F = []; for (let i = 0; i < 260; i++) { const f = await p.evaluate(() => window.__passo()); F.push(f); if (f.t >= 7.75) break; }
  const fra = (a, z) => F.filter(f => f.t >= a && f.t <= z && f.vede), mostra = fra(2.6, 4.7), presa = fra(7.1, 7.75), tutte = fra(2.5, 7.75), ha = L => L.length > 5 && L.every(f => f.m), J = (L, k) => L.length ? [Math.min(...L.map(f => f.m ? f.m[k] : NaN)), Math.max(...L.map(f => f.m ? f.m[k] : NaN))].join('..') : 'niente';
  metti('A. materiale e forma della maglia che aveva addosso', ha(tutte) && tutte.every(f => f.m.addosso && f.m.forma) && tutte.every(f => f.nuda > 0), `${tutte.filter(f => f.m && f.m.addosso).length} fotogrammi su ${tutte.length}`);
  metti('B. la mostra col nome verso i tifosi, tesa e appesa', ha(mostra) && mostra.every(f => f.m.petto < -0.8 && f.m.su > 0.12 && Math.abs(f.m.mani - f.m.spalle) < 0.08), `petto ${J(mostra, 'petto')}, pende ${J(mostra, 'su')}, mani ${J(mostra, 'mani')} contro spalle ${J(mostra, 'spalle')}`);
  metti('C. in mano al tifoso il nome guarda il campo', ha(presa) && presa.every(f => f.m.petto > 0.6), `petto ${J(presa, 'petto')}`);
  metti('D. la stoffa non si allunga', ha(tutte) && tutte.every(f => f.m.tira < 1.35), `lato piu' lungo ${J(tutte, 'tira')} volte, al secondo ${(tutte.reduce((a, f) => f.m && (!a || f.m.tira > a.m.tira) ? f : a, null) || {}).t}`); if (E.CPM_DETT) console.log(tutte.filter(f => f.m).map(f => f.t + ':' + f.m.tira).join(' '));
  metti('E. nessun errore', !err.length && F.every(f => !f.e), err.concat(F.map(f => f.e).filter(Boolean).slice(0, 1)).join(' | ').slice(0, 300)); await ctx.close(); return righe;
}
const srv = await startServer(), port = srv.address().port; let esito = 0;
const uno = async r => { const b = await launchBrowser(); try { return await braccio(b, port, r); } finally { await b.close(); } };
const [V, R] = await Promise.all([E.CPM_SOLO === 'rosso' ? null : uno(false), E.CPM_SOLO === 'verde' ? null : uno(true)]);
const scrivi = (n, L) => { console.log(n); for (const x of L) console.log(`  ${x.ok ? 'ok ' : 'NO '} ${x.nome}${x.d ? ' · ' + x.d : ''}`); };
if (V) { scrivi('VERDE', V); if (V.some(x => !x.ok)) esito = 1; }
if (R) { scrivi('ROSSO (__CPM_NO_G3912)', R); const visto = R.filter(x => !x.ok).length >= 3 && R[4].ok; if (!visto) esito = 1; console.log(visto ? 'ROSSO: difetto visto' : 'ROSSO NON VISTO: il guardiano e\' cieco'); }
srv.close(); console.log(esito ? 'MAGLIA-3912 ROSSO' : 'MAGLIA-3912 VERDE'); process.exit(esito);
