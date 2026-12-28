#!/usr/bin/env node
/* [giro 3210 · PO-3437] SONDA «chi sta in area prima del rigore» su partite vere (non guardiano). A un minuto dato, in gioco fluido, si chiede al
   motore un rigore per l'eroe (chiedi.piazzato, come sonda-rigore-139): da li' in poi decide il gioco. In pagina, a ogni fotogramma delle fasi hl_*,
   si leggono i corpi DISEGNATI (__CPM_AV1029, visibili) e il pallone: chi e' dentro l'area disegnata o a meno di 9,15 m dal pallone.
   CPM_SALVA (file in fixtures) CPM_MIN (minuto) CPM_NOME CPM_FOTO=cartella CPM_FLAGS CPM_KIND=pen|foul|corner */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const E = process.env, FILE = E.CPM_SALVA || 'save-190-s12-ovr93.json', MIN = +(E.CPM_MIN || 12), FOTO = E.CPM_FOTO, KIND = E.CPM_KIND || 'pen';
const raw = JSON.parse(fs.readFileSync(new URL('./fixtures/' + FILE, import.meta.url)));
let ls; const rit = sv => { const p = sv.player || sv; p.name += ' ' + (E.CPM_NOME || 'a'); if (p.club && p.club.id) p.premiPatto227 = { ...(p.premiPatto227 || {}), rig: p.club.id }; return sv; };
if (raw['cpm-v3']) { ls = { ...raw, 'cpm-v3': JSON.stringify(rit(JSON.parse(raw['cpm-v3']))) }; delete ls['cpm-v3-riserva']; delete ls['cpm-match-resume']; } else ls = { 'cpm-v3': JSON.stringify(rit(raw)) };
ls['cpm-match-speed'] = E.CPM_SPEED || '2';
const srv = await startServer(), b = await launchBrowser(), page = await (await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: +(E.CPM_DSF || 0.5) })).newPage(); await installCdnRoutes(page);
page.on('pageerror', e => console.log('ERRORE ' + String(e.message).slice(0, 200)));
await page.addInitScript(([s, fl]) => { Object.assign(window, { __CPM_GLB: true, __CPM_REC: true, __CPM_CINE: 1, __CPM_PRESENT: 1, __CPM_REALWAIT: 1, __CPM_SCMS681: 1500, __CPM_PARETE103: 150000 }); for (const f of fl) window[f] = 1; for (const k in s) localStorage.setItem(k, s[k]);
  window.__W3210 = []; window.__DBG3210 = []; let t0 = 0; const st = () => { requestAnimationFrame(st); setTimeout(legge, 0); }, legge = () => { try { const ph = window.__CPM_PHASE(); if (!/^hl_/.test(ph)) return; const n = performance.now(); if (n - t0 < 60) return; t0 = n; const bw = window.__CPM_G96().bw, c = window.__CPM_CURSIT() || {}, L = [];
      for (const a of window.__CPM_AV1029()) { if (!a || !a.proc || !a._team) continue; if (a.proc.userData && a.proc.userData.via3210) continue; const p = a.proc.position; L.push([a._isGk ? 'P' : a.proc._isHero ? 'E' : a._team[0], +p.x.toFixed(1), +p.z.toFixed(1), a._num || (a.proc.userData && a.proc.userData.num) || '']); }
      window.__W3210.push({ t: Math.round(n), ph, i: c.i, tx: c.t, b: bw.map(v => +v.toFixed(1)), L }); if (window.__W3210.length > 4000) window.__W3210.shift(); } catch (e) { window.__E3210 = String(e); } }; requestAnimationFrame(st); }, [ls, (E.CPM_FLAGS || '').split(',').filter(Boolean)]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1000); try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
/* CPM_PROVOCA=1: all'apertura della scena sei corpi di movimento stanno ancora in area con addosso la festa di prima (esclusi dallo scatto di scena), come nella foto */
if (E.CPM_PROVOCA) await page.evaluate(() => { let k = null, L = []; const giro = () => { requestAnimationFrame(giro); try { const ph = window.__CPM_PHASE(), c = window.__CPM_CURSIT() || {}; if (!/^hl_(intro|move|choose)$/.test(ph) || !/RIGORE|dischetto/i.test(c.t || '')) { k = null; return; }
  if (k !== c.i + c.t) { k = c.i + c.t; L = window.__CPM_AV1029().filter(a => a && a.proc && a._team && !a._isGk && !a.proc._isHero && a._team !== 'ref').filter((a, i) => i % 3 === 0).slice(0, 6); L.forEach((a, i) => { a.proc.position.x = 40 + i % 3 * 2.5; a.proc.position.z = -7 + i * 3; }); }
  for (const a of L) a.proc._celT371 = 1; } catch (e) {} }; giro(); });
const CTX = await page.evaluate(() => { window.__CPM_CAREER.playMatch(); return 1; });
await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 150000 }).catch(() => {});
await page.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 3, policy: 'mano', tickMs: 150 }));
let prov = false, ultimo = '', scelto = 0, tph = 0; const T = Date.now(); let fine = 'tetto';
while (Date.now() - T < +(E.CPM_TETTO || 560000)) {
  const s = await page.evaluate(() => { const M = window.__CPM_MOTORE_OBJ && window.__CPM_MOTORE_OBJ(); return { ph: window.__CPM_PHASE(), c: window.__CPM_CURSIT(), n: (window.__CPM_ACTS && window.__CPM_ACTS() || []).length, m: M && M._S ? M._S.min | 0 : 0 }; }).catch(() => null); if (!s) { fine = 'pagina'; break; }
  const tx = s.c && s.c.t || '', mio = KIND === 'pen' ? /RIGORE|dischetto/i.test(tx) : KIND === 'foul' ? /punizione/i.test(tx) : /angolo|corner/i.test(tx);
  if (!prov && s.ph === 'playing' && s.m >= MIN) prov = await page.evaluate(k => { try { window.__CPM_MOTORE_OBJ().chiedi.piazzato({ lato: 'home', kind: k, x: k === 'pen' ? 89 : k === 'foul' ? 77 : 99, y: k === 'corner' ? 98 : 50, batt: k === 'corner' ? undefined : 21 }); return true; } catch (e) { return false; } }, KIND);
  const k = s.ph + '|' + tx; if (k !== ultimo) { if (/^hl_/.test(s.ph) || s.ph === 'playing') console.log(`${s.m}' ${s.ph} «${tx.slice(0, 60)}»`); ultimo = k; tph = Date.now(); if (FOTO && mio && /^hl_/.test(s.ph)) { fs.mkdirSync(FOTO, { recursive: true }); await page.screenshot({ path: `${FOTO}/${s.m}-${s.ph}.jpg`, type: 'jpeg' }); } }
  if (mio && s.ph === 'hl_result') scelto = scelto || 1; if (scelto && s.ph === 'playing') { fine = 'visto'; break; }
  if (s.ph === 'ended') { fine = 'ended'; break; }
  if (s.ph === 'hl_choose' && s.n && Date.now() - tph > (mio ? 4000 : 200) && (!mio || Date.now() - tph > 90000 || await page.evaluate(t => window.__W3210.filter(f => f.ph !== 'hl_result' && f.tx === t/* [giro 3267] solo i fotogrammi di QUESTA scena: contando anche le scene prima, sul runner si sceglieva dopo 10 */).length, tx) >= 16)) { if (mio) { if (FOTO) await page.screenshot({ path: `${FOTO}/${s.m}-scelta-tardi.jpg`, type: 'jpeg' }); scelto = Date.now(); } await page.evaluate(() => window.__CPM_RESOLVE(0)); }
  await sleep(100);
}
const DBG = await page.evaluate(() => window.__DBG3210 || []); if (E.CPM_DBG) fs.writeFileSync(E.CPM_DBG, JSON.stringify(DBG)); const W = await page.evaluate(() => window.__W3210), err = await page.evaluate(() => window.__E3210); await b.close(); srv.close();
const R = W.filter(f => KIND === 'pen' ? /RIGORE|dischetto/i.test(f.tx || '') : KIND === 'foul' ? /punizione/i.test(f.tx || '') : /angolo|corner/i.test(f.tx || ''));
if (E.CPM_OUT) fs.writeFileSync(E.CPM_OUT, JSON.stringify(R));
console.log(`fine: ${fine} · fotogrammi ${W.length}, della scena ${R.length}${err ? ' · ' + err : ''}`);
let tP = R[0] && R[0].t; const inA = q => q[1] >= 32.1 && Math.abs(q[2]) <= 20.1; let prec = '';
for (const f of R) { const A = f.L.filter(q => (q[0] === 'h' || q[0] === 'a') && inA(q)), H = f.L.find(q => q[0] === 'E'), v = [f.ph, f.L.length, A.map(q => q[0]).join('')].join(' '); if (v !== prec) { prec = v; console.log(`${((f.t - tP) / 1000).toFixed(1)}s ${f.ph} corpi ${f.L.length} palla ${f.b.join(',')} eroe ${H ? H.slice(1).join(',') : '-'} IN AREA ${A.length}: ${A.map(q => q.join(' ')).join(' | ')}`); } }
