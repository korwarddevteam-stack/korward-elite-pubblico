#!/usr/bin/env node
/* GUARDIANO esulta-compagno-1995 — giro 1995, PO-2222 (coordinatore 24/12: «cerca lo stesso difetto del rialzo in tutte le clip: gesti che
   finiscono prima del tempo concesso e ripartono da capo»). Quando segna un compagno su assist dell'eroe il suo «lift» (mx-victory-jump,
   1,9 s) arrivava dal canale _mateFx rinnovato a ogni fotogramma, ma suonava alla scala della finestra del gesto dell'eroe (3,45x): finiva
   in 0,55 s e ripartiva da capo, cinque salti frenetici di fila (misurato in partita vera, seme 302 notte, difensore). Banco, corpi accesi,
   pagina nuova per scena: scene con un'azione da assist, esito forzato «success»; per 8 s di scena si guarda il corpo NON eroe che suona
   «lift». VERDE: lift visto, nessuna ripartenza (clip vicina alla fine e poi di nuovo sotto 0,25 s) e scala <= 1,05; ROSSO
   (__CPM_NO_G1995): almeno una ripartenza o scala > 2. Nessun lift visto = non giudicato = rosso.
   USO: CPM_CHROME=/opt/pw-browsers/chromium node esulta-compagno-1995.mjs */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const N = +(process.env.N || 2);
async function scena(rosso, gi, k) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(f => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; if (f) window.__CPM_NO_G1995 = 1; }, rosso);
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  await page.evaluate(() => { window.__R95 = { lift: 0, rip: 0, ts: 0 }; const L = new Map();
    const f = () => { try { const AV = window.__CPM_AV1029(), t = window.__CPM_SCENET || 0; AV.forEach((a, i) => { if (!a || i === 0) return;
      const c = a._gAct && a._gAct.getClip ? a._gAct.getClip() : null; if (a._gName !== 'lift' || !c) return; /* il fotogramma di rilascio fra fine e ri-armo non cancella la memoria */
      const R = window.__R95; R.lift++; R.ts = Math.max(R.ts, +a._gAct.timeScale || 0); R.tmax = Math.max(R.tmax || 0, +(a._gAct.time / c.duration).toFixed(2)); R.s0 = R.s0 == null ? t : R.s0; R.s1 = t; const tm = a._gAct.time, P = L.get(i);
      if (P && P.fine && tm < 0.25 && t - P.t < 0.45) { R.rip++; P.fine = false; } if (tm >= c.duration - 0.12) L.set(i, { fine: true, t }); else if (!P) L.set(i, { fine: false, t }); }); } catch (e) {} requestAnimationFrame(f); };
    requestAnimationFrame(f); });
  const sc = () => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
  { const s0 = await sc(), t0 = Date.now(); while (Date.now() - t0 < 10000 && (await sc()) - s0 < 0.8) await sleep(80); }
  await page.mouse.click(206, 560).catch(() => {});
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; });
  await page.evaluate(kk => window.__CPM_RESOLVE(kk), k).catch(() => {});
  { const s0 = await sc(), t0 = Date.now(); while (Date.now() - t0 < 120000 && (await sc()) - s0 < +(process.env.DUR || 12)) await sleep(150); }
  const r = await page.evaluate(() => window.__R95); await page.close(); return r; }
const pg = await b.newPage(); await installCdnRoutes(pg); await openMatch(pg, port);
const CAND = await pg.evaluate(() => { const o = []; SITUATIONS.forEach((s, gi) => { const k = (s.actions || []).findIndex(a => a.rew === 'assist'); if (k >= 0) o.push([gi, k]); }); return o; });
await pg.close(); const LIST = (process.env.LIST || '3') ? (process.env.LIST || '3').split(',').map(x => CAND.find(c => c[0] === +x)).filter(Boolean) : CAND.slice(0, N);
console.log('scene da assist:', CAND.length, 'provo', JSON.stringify(LIST));
async function braccio(rosso) { const nome = rosso ? 'ROSSO' : 'VERDE'; const res = {};
  for (const [gi, k] of LIST) { res[gi] = await scena(rosso, gi, k); console.log(nome, 'gi' + gi, JSON.stringify(res[gi])); }
  const v = Object.values(res).filter(x => x.lift >= 8); if (!v.length) { console.log(nome + ': NON GIUDICATO, nessun compagno in esultanza'); return false; }
  const ok = rosso ? v.some(x => x.rip > 0 || x.ts > 2) : v.every(x => x.rip === 0 && x.ts <= 1.05);
  console.log(`${nome}: ${ok ? 'come atteso' : (rosso ? 'il rosso non si vede' : 'il compagno salta a scatti')}`); return ok; }
let ok = true;
if (!process.env.CPM_SOLO_ROSSO) ok = (await braccio(false)) && ok;
if (!process.env.CPM_SOLO_VERDE) ok = (await braccio(true)) && ok;
await b.close().catch(() => {}); srv.close();
console.log(ok ? '✅ esulta-compagno-1995 VERDE (verde col verde, rosso col rosso)' : '❌ esulta-compagno-1995 ROSSO'); process.exit(ok ? 0 : 1);
