#!/usr/bin/env node
/* [giro 2583 PO-2810] SONDA, non giudica: la squadra sotto la curva vista dal giocatore, una foto per istante.
   CPM_TIPO=festa|scuse · CPM_FISCHI=1 · CPM_VAR=onda|giu|trasferta|maglia|mano|solo (giro 2584) · CPM_TOD=day|dusk|night · CPM_T=1,3,4.2 istanti · CPM_OUT=cartella
   CPM_CAM=x,y,z,lx,ly,lz camera libera (x e lx nel verso della curva, z dal centro della fila) · CPM_DSF · CPM_VP=384x758 · CPM_NO=interruttori */
import fs from 'node:fs'; const E = process.env; if (!E.CPM_CHROME) E.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const OUT = E.CPM_OUT || '/tmp/curva'; fs.mkdirSync(OUT, { recursive: true }); const [vw, vh] = (E.CPM_VP || '384x758').split('x').map(Number);
const srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: vw, height: vh }, deviceScaleFactor: +(E.CPM_DSF || 1.5), isMobile: vw < 700, hasTouch: true }), p = await ctx.newPage(); await installCdnRoutes(p);
p.on('console', m => { if (m.type() === 'error' && /THREE|shader|WebGL/i.test(m.text())) console.log(m.text().slice(0, 400)); }); p.on('pageerror', e => console.log('errore', String(e.message).slice(0, 200)));
await p.addInitScript(o => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CER_HOLD = true; window.__CPM_FOLLA129_ANIM = 1; window.__CPM_TOD = o.tod; for (const f of o.no) window[f] = 1; window.__CPM_STADIUM_TPL_FORCE = 'inglese'; window.__CPM_STADIUM_CAP_FORCE = 40000;
  window.__CPM_CROWD_OVERRIDE = { tier: 'big', fill: 0.92, awayFill: 0.8, intensity: 0.9, capacity: 40000, attendance: 37000, seed: 7, meteo23: '' }; }, { tod: E.CPM_TOD || 'night', no: (E.CPM_NO || '').split(',').filter(Boolean) });
await openMatch(p, srv.address().port, { name: 'Curva2583' }); await sleep(2500); await p.evaluate(() => { window.__CPM_TEMPO420 = 2; }); await sleep(1200);
for (const tipo of (E.CPM_TIPO || 'festa,scuse').split(',')) {
  const T = (E.CPM_T || (tipo === 'festa' ? '1.2,2.3,3.3,4.2,4.8,5.9,6.4,8.7' : '1.5,3.2,4.8,5.8,8,9')).split(',').map(Number);
  await p.evaluate(([t, f, v]) => window.__CPM_FORCE_CEREMONY({ name: 'VITTORIA', kind: 'curva', light: true, festa: { titolo: t === 'festa' ? 'Il derby è vostro' : 'La squadra sotto la curva', riga: '…', punteggio: t === 'festa' ? '3-2' : '0-4', avversario: 'FC Prova', casa: true, voci: [] }, curva: { tipo: t, tifo: f ? 'fischi' : t === 'festa' ? 'festa' : 'applausi', perche: 'prova', variante: v, dona: v === 'maglia' || (v === 'solo' && !f) } }), [tipo, E.CPM_FISCHI === '1', E.CPM_VAR || '']);
  if (E.CPM_VIDEO) { /* film: l'orologio della pagina va a passi di 1/CPM_VIDEO di secondo, una foto per passo */
    const fps = +E.CPM_VIDEO, D = `${OUT}/${tipo}-film`; fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true }); await p.waitForFunction(() => window.__CPM_G2583 && window.__CPM_G2583.n > 0, null, { timeout: 60000 });
    await p.evaluate(() => { const Q = window.__Q83 = []; window.__raf83 = window.requestAnimationFrame; let id = 1e6; window.requestAnimationFrame = f => { Q.push([++id, f]); return id; }; window.cancelAnimationFrame = i => { const k = Q.findIndex(q => q[0] === i); if (k >= 0) Q.splice(k, 1); };
      let v = performance.now(); performance.now = () => v; window.__passo83 = ms => { v += ms; const L = Q.splice(0); for (const q of L) q[1](v); return window.__CPM_G2583 && window.__CPM_G2583.t; }; }); await sleep(400);
    await p.evaluate(() => { window.__CPM_CERT_SET = 0.0001; }); const N = Math.round((+(E.CPM_FINO || 9.5)) * fps); if (E.CPM_CAM) await p.evaluate(v => { window.__CPM_CAM2583 = v; }, E.CPM_CAM.split(',').map(Number));
    for (let i = 0; i < N; i++) { const t = await p.evaluate(ms => window.__passo83(ms), 1000 / fps); await p.screenshot({ path: `${D}/${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 90 }); if (i === N - 1) console.log('film', tipo, N, 'fotogrammi, tempo di scena', t); }
    await p.evaluate(() => { const L = window.__Q83.splice(0); window.requestAnimationFrame = window.__raf83; for (const q of L) window.requestAnimationFrame(q[1]); }); }
  else for (const t of T) { await p.evaluate(x => { window.__CPM_T2583 = x; }, t); await p.waitForFunction(x => window.__CPM_G2583 && window.__CPM_G2583.t === x, +t.toFixed(2), { timeout: 60000 }).catch(() => console.log('tempo non arrivato', t));
    if (E.CPM_CAM) { const v = E.CPM_CAM.split(',').map(Number); await p.evaluate(v => { window.__CPM_CAM2583 = v; }, v); } await sleep(+(E.CPM_ATTESA || 2600)); await p.screenshot({ path: `${OUT}/${tipo}-${String(t).replace('.', '_')}.jpg`, type: 'jpeg', quality: 88 }); }
  console.log(tipo, JSON.stringify(await p.evaluate(() => { const w = window.__CPM_G2583; const r = { ...w, err: window.__CPM_E2583 || null }; window.__CPM_G2583 = null; return r; }))); }
await b.close(); srv.close(); process.exit(0);
