#!/usr/bin/env node
/* [giro 2038 · PO-2265] SONDA: TESTI E TASTI SOPRA I VISI IN PARTITA. Apre una partita (corpi accesi), forza alcune scene con la scelta
   aperta e a ogni misura di schermo (384x758 telefono di Antonio · 412x915 · 360x640 · 915x412 · 1180x820) proietta le teste di tutti i
   corpi visibili (cerchio attorno all'osso della testa, raggio = tratto collo->testa) e le confronta coi rettangoli VERI dei testi e dei
   tasti visibili (non elementFromPoint, che non vede gli strati senza puntatore). Esito: per scena e misura, eroe coperto si/no e quante
   altre teste coperte, con il testo che copre. Foto in out/testi-visi-2038/. Uso: CPM_GI="138,33" CPM_VPS=… node testi-visi-2038.mjs */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, openMatch, forceSituation, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/testi-visi-2038' + (process.env.CPM_SUF || '') + '/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const VPS = (process.env.CPM_VPS || '384x758,412x915,360x640,915x412,1180x820').split(',').map(s => s.split('x').map(Number));
const GI = (process.env.CPM_GI || '0,14,33,50,79,94,133,138,146,161,168,186').split(',').map(Number);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ris = {};
const page = await b.newPage({ viewport: { width: VPS[0][0], height: VPS[0][1] } }); await installCdnRoutes(page);
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 140)));
if (process.env.CPM_ROSSO) process.env.CPM_FLAGS = JSON.stringify(Object.assign(JSON.parse(process.env.CPM_FLAGS || '{}'), { __CPM_NO_G2038: true }));
if (process.env.CPM_FLAGS) await page.addInitScript(f => Object.assign(window, f), JSON.parse(process.env.CPM_FLAGS));
await page.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1;
  const W = window.__R2038 = { sc: null, cam: null, rr: null }; const tenta = () => { if (typeof THREE === 'undefined' || !THREE.WebGLRenderer || THREE.WebGLRenderer.__w2038) return false;
    const Orig = THREE.WebGLRenderer; const N = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { if (s && s.isScene && c && c.isPerspectiveCamera) { W.sc = s; W.cam = c; W.rr = rr; } return Or(s, c); }; return rr; };
    N.prototype = Orig.prototype; N.__w2038 = true; THREE.WebGLRenderer = N; return true; };
  const iv = setInterval(() => { if (tenta()) clearInterval(iv); }, 5); });
await openMatch(page, port); await sleep(1500);
const misura = () => page.evaluate(() => { const W = window.__R2038; if (!W.sc || !W.cam || !W.rr) return null; const cam = W.cam, rc = W.rr.domElement.getBoundingClientRect(); cam.updateMatrixWorld(true);
  const L = []; for (const e of document.querySelectorAll('body *')) { if (/^(CANVAS|SCRIPT|STYLE|svg|path)$/i.test(e.tagName)) continue;
    const tasto = e.matches('button,[role=button]'); const testo = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()); if (!tasto && !testo) continue;
    if (e.checkVisibility && !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue; const et = (tasto ? 'tasto: ' : '') + (e.innerText || '').replace(/\s+/g, ' ').slice(0, 40);
    const rs = tasto ? [e.getBoundingClientRect()] : [...e.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()).flatMap(n => { const g = document.createRange(); g.selectNodeContents(n); return [...g.getClientRects()]; });/* il testo vero, non la scatola del blocco */
    for (const r of rs) if (r.width >= 2 && r.height >= 2) L.push([r.left, r.top, r.right, r.bottom, et]); }
  const V = new THREE.Vector3(), px = p => { V.copy(p).project(cam); return V.z > 1 ? null : [rc.left + (V.x + 1) / 2 * rc.width, rc.top + (1 - V.y) / 2 * rc.height]; };
  const visti = new Set(), teste = []; const A = new THREE.Vector3(), Nk = new THREE.Vector3();
  W.sc.traverse(q => { if (!q.isSkinnedMesh || !q.skeleton || visti.has(q.skeleton)) return; visti.add(q.skeleton); for (let p = q; p; p = p.parent) if (p.visible === false) return;
    const bs = q.skeleton.bones, hd = bs.find(x => /head$/i.test(x.name)), nk = bs.find(x => /^neck|neck$/i.test(x.name)); if (!hd) return;
    let eroe = false; for (let p = q; p; p = p.parent) if (p._isHero || (p.userData && (p.userData.eroe || (p.userData.chi240 && p.userData.chi240.ruolo === 'eroe')))) eroe = true;
    hd.getWorldPosition(A); const t = px(A); if (!t || t[0] < 0 || t[1] < 0 || t[0] > innerWidth || t[1] > innerHeight) return; let rr = 8; if (nk) { nk.getWorldPosition(Nk); const n = px(Nk); if (n) rr = Math.max(4, Math.hypot(n[0] - t[0], n[1] - t[1])); }
    if (rr < 3 && !eroe) return;/* una testa piu' piccola di 10 px non e' un viso che si legge */
    const f = [t[0] - rr * 0.8, t[1] - rr * 1.6, t[0] + rr * 0.8, t[1] + rr * 0.2]; let cop = null; for (const r of L) if (r[0] < f[2] && r[2] > f[0] && r[1] < f[3] && r[3] > f[1]) { cop = r[4]; break; }
    teste.push({ eroe, r: +rr.toFixed(1), cop }); });
  const er = teste.find(t => t.eroe); const pn = document.querySelector('[data-cpm="scelte"]'); const pr = pn && pn.getBoundingClientRect(); const pTop = pr ? +(1 - 2 * (pr.top - rc.top) / rc.height).toFixed(3) : null;
  let eN = null; W.sc.traverse(q => { if (eN === null && q.isSkinnedMesh) { let e = false; for (let p = q; p; p = p.parent) if (p._isHero || (p.userData && p.userData.chi240 && p.userData.chi240.ruolo === 'eroe')) e = true; if (e) { const hd = q.skeleton.bones.find(x => /head$/i.test(x.name)); if (hd) { hd.getWorldPosition(A); V.copy(A).project(cam); eN = +V.y.toFixed(3); } } } });
  return { pTop, eN, off: window.__CPM_PAN72 && window.__CPM_PAN72.off, sk: visti.size, eroe: er ? (er.cop || 'libero') : 'non visto', eroeR: er ? er.r : null, altre: teste.filter(t => !t.eroe).length, coperte: teste.filter(t => !t.eroe && t.cop).map(t => t.cop) }; });
for (const gi of GI) {
  try { await page.setViewportSize({ width: VPS[0][0], height: VPS[0][1] }); await forceSituation(page, gi, { settle: 2500, choose: true }); } catch (e) { ris[gi] = { errore: String(e.message).slice(0, 120) }; continue; }
  const r = {};
  for (const [w, h] of VPS) { await page.setViewportSize({ width: w, height: h }); await sleep(1800); const k = w + 'x' + h; r[k] = await misura().catch(e => ({ errore: String(e.message).slice(0, 80) }));
    if (process.env.CPM_FOTO || (r[k] && (r[k].eroe !== 'libero' || (r[k].coperte || []).length))) await page.screenshot({ path: new URL(`gi${gi}-${k}.jpg`, OUT).pathname, type: 'jpeg', quality: 65 }); }
  ris[gi] = r; console.log('gi' + gi, JSON.stringify(r));
}
fs.writeFileSync(new URL('esito.json', OUT), JSON.stringify({ ris, pe }, null, 1)); await b.close(); srv.close(); console.log('pageerror', pe.length);
/* [giro 2038] GIUDIZIO (CPM_GIUDICA=1): nella scelta la testa dell'eroe non sta sotto un testo o un tasto. Verde: 0 coperte e ogni scena
   misurata; rosso (CPM_ROSSO=1 = __CPM_NO_G2038): almeno 3 coperte, o il controllo non vede il difetto e non giudica. */
if (process.env.CPM_GIUDICA) { let cop = 0, mis = 0, nv = 0; for (const [g, r] of Object.entries(ris)) for (const [k, v] of Object.entries(r || {})) { if (!v || v.errore) continue; if (v.eroe === 'non visto') { nv++; continue; } mis++; if (v.eroe !== 'libero') { cop++; console.log('  coperto gi' + g + ' ' + k + ': ' + v.eroe); } }
  const att = GI.length * VPS.length, ok = process.env.CPM_ROSSO ? cop >= 3 : (cop === 0 && mis >= att * 0.8 && pe.length === 0);
  console.log(`${ok ? '✅' : '❌'} ${process.env.CPM_ROSSO ? 'ROSSO' : 'VERDE'} eroe coperto ${cop} su ${mis} misure (${nv} non visto, attese ${att})`); process.exit(ok ? 0 : 1); }
