#!/usr/bin/env node
/* GUARDIANO — il muro sotto la fascia LED dello stadio dei provini e' rivestito, e SOLO li' (Antonio 29/12: «c'e' un muro di cemento sotto i led»).
   A · provino vero: rivestimento presente (testimone __CPM_PANNPROV). B · partita di carriera vera: assente.
   C · buildStadium su tutti i modelli: con la richiesta 5 pannelli (4 tribune, quella del tunnel in due) o 1 per tribuna, fuori dalla bocca del tunnel, davanti al
   muro e sotto la fascia; senza la richiesta zero, e per il resto lo stadio ha le stesse mesh. Rosso __CPM_NO_PANNPROV (CPM_ROSSO=1): A e C devono cadere. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const R = process.argv.includes('--rosso'), SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(), ko = [];
const giudica = (ok, t) => { console.log((ok ? '✓ ' : '✗ ') + t); if (!ok) ko.push(t); };
const pagina = async save => { const c = await b.newContext({ viewport: { width: 412, height: 915 } }), p = await c.newPage(); await installCdnRoutes(p);
  await p.addInitScript(o => { window.__CPM_GLB = false; if (o.r) window.__CPM_NO_PANNPROV = 1; if (o.s) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { r: R, s: save }); return p; };
const p = await pagina(null); await openMatch(p, port, { skipLoadAll: true });
await p.waitForFunction(() => window.__CPM_PANNPROV !== undefined, null, { timeout: 60000 });
giudica(await p.evaluate(() => window.__CPM_PANNPROV) === true, 'A · provino vero: muro rivestito');
const r = await p.evaluate(() => Object.keys(STADIUM_TEMPLATES).map(k => {
  const conta = pann => { const s = new THREE.Scene(), base = stadiumConfigFor(null), t = STADIUM_TEMPLATES[k], tpl = { ...base, ...t, template: k, kind: t.kind || null, capacity: 26000, pannelliProvino: pann };
    buildStadium(s, '#7a1f2b', '#0891b2', { prestige: 60, style: 0, tpl, crowd: { fill: 0.02, awayFill: 0.02, intensity: 0.03, seed: 1 }, noFolla129: true });
    s.updateMatrixWorld(true); let tot = 0, bocca = 0, quota = 0; const P = [];
    s.traverse(o => { if (!o.isMesh) return; if (o.name === 'pannelli-provino') P.push(o); else tot++; });
    P.forEach(o => { const bb = new THREE.Box3().setFromObject(o); if (bb.max.y > 1.96 || bb.min.y < -0.01) quota++; if (bb.max.z < 0 && bb.max.x - bb.min.x > 5 && bb.min.x < 1 && bb.max.x > -1) bocca++; });
    return { n: P.length, tot, bocca, quota, tun: P.length === 5 }; };
  return { k, si: conta(true), no: conta(false) }; }));
const male = r.filter(x => x.si.n < 4 || x.si.n > 5 || x.si.quota || (x.si.tun && x.si.bocca) || x.no.n || x.si.tot !== x.no.tot);
giudica(r.length > 10 && !male.length, `C · ${r.length} modelli: pannelli solo a richiesta, il resto uguale${male.length ? ' — ' + JSON.stringify(male.slice(0, 2)) : ''}`);
const e = await p.evaluate(() => [...CLUBS].filter(c => 'pannelliProvino' in stadiumConfigFor(c)).length); giudica(e === 0, 'C · nessun club ha il rivestimento nella sua scheda');
await p.context().close();
const q = await pagina(SAVE); await q.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 }); await sleep(2500);
await q.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }).catch(() => {});
await q.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(2000);
await q.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.playMatch(); });
for (let i = 0; i < 90 && await q.evaluate(() => window.__CPM_PANNPROV === undefined); i++) { await q.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => b.offsetParent && /Vedi le formazioni|Ingresso in campo|Siamo pronti|Continua/i.test(b.textContent) && !/Salta/i.test(b.textContent)); if (x) x.click(); }); await sleep(1000); }
giudica(await q.evaluate(() => window.__CPM_PANNPROV) === false, 'B · partita di carriera vera: nessun rivestimento');
await b.close(); srv.close(); console.log(`${R ? 'ROSSO' : 'VERDE'}: ${ko.length ? 'cade su ' + ko.length + ' punti' : 'tutto a posto'}`); process.exit(ko.length ? 1 : 0);
