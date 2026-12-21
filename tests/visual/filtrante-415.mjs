#!/usr/bin/env node
/* GUARDIANO filtrante-415 — giro 1138, PO-415, scelta PO 21/12 «Sì, falla»: «un filtrante buono che mette un compagno davanti alla porta
   alza il voto in pagella e compare nella cronaca, anche se poi il compagno sbaglia».
   Parte 1 (motore vero, nessuna partita): stessa catena di eventi con filtr415 = true / false. Il filtrante conta nella pagella
     (filtranti +1, voto >= +0,1), ha il tetto (5 filtranti = al piu' +0,4 rispetto a zero) e l'assist vero NON si somma
     (la chiave 'assist' con filtr415 falso non cambia).
   Parte 2 (partita vera, scena di filtrante forzata, esito «fallito» con compagno che spreca «saved»): il momento chiave «Filtrante per X»
     compare (__CPM_MOM437) e la pagella dell'eroe registra il filtrante. Una scena di filtrante riuscita con assist non deve avere la riga.
   Verde: tutto sopra. Rosso (CPM_ROSSO=1 → __CPM_NO_G415): niente riga, niente filtrante in pagella → deve fallire.
   Uso: node filtrante-415.mjs   (CPM_SCENE=<n scene>, default 2) */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1'; const NS = +(process.env.CPM_SCENE || 2);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 120)));
await page.addInitScript(r => { window.__CPM_GLB = false; window.__CPM_REC = 1; window.__CPM_MOM437 = []; if (r) window.__CPM_NO_G415 = 1; }, ROSSO);
await openMatch(page, port, { skipLoadAll: true, name: 'Sonda415' });
/* parte 1 */
const p1 = await page.evaluate(() => {
  const voto = (n, flag, key) => { const M = creaMotorePossesso({ giocatori: [], eroe: { name: 'EROE', x: 70, y: 50 }, seed: 11 });
    for (let k = 0; k < n; k++) M.risolviEroe.eventi(key || 'chance', { tipo: 'pass', variante: '', rew: 'assist', ok: true, spreca298: 'saved', filtr415: flag, cast: { ricevente: { i: 7 }, portiere: { i: 10 } } });
    const e = M.pagelle().find(p => p.eroe); return { v: e.voto, f: e.filtranti | 0 }; };
  return { zero: voto(0, true), uno: voto(1, true), cinque: voto(5, true), unoNo: voto(1, false), cinqueNo: voto(5, false) };
});
/* parte 2 */
const scene = await page.evaluate(() => { const o = []; SITUATIONS.forEach((s, gi) => { if (s.type === 'def') return; (s.actions || []).forEach((a, k) => { try { if ((deriveHL(s, a) || {}).pattern === 'THROUGH_BALL' && a.rew === 'assist') o.push([gi, k]); } catch (e) {} }); }); return o; });
await page.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 5101, policy: 'seeded', tickMs: 300 }));
await page.waitForFunction(() => { const M = window.__CPM_MOTORE_OBJ && window.__CPM_MOTORE_OBJ(); return !!(M && M.risolviEroe); }, null, { timeout: 120000, polling: 300 });
await page.evaluate(() => window.__CPM_AUTOPLAY(false)); await sleep(800);
const p2 = []; const nv = Math.min(NS, scene.length);
for (let i = 0; i < nv; i++) { const [gi, k] = scene[Math.floor(i * scene.length / nv)];
  await page.evaluate(() => { window.__CPM_MOM437 = []; });
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi); await sleep(900);
  const f0 = await page.evaluate(() => { const e = window.__CPM_MOTORE_OBJ().pagelle().find(p => p.eroe); return e.filtranti | 0; });
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_SPRECA174 = 'saved'; });
  await page.evaluate(kk => window.__CPM_RESOLVE(kk), k); await sleep(1800);
  const d = await page.evaluate(() => ({ f1: window.__CPM_MOTORE_OBJ().pagelle().find(p => p.eroe).filtranti | 0, mom: (window.__CPM_MOM437 || []).filter(q => q.type === 'key_pass').map(q => q.txt) }));
  p2.push({ gi, k, df: d.f1 - f0, mom: d.mom }); await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = null; window.__CPM_SPRECA174 = null; });
  await sleep(600); }
await b.close(); srv.close();
const P = p1;
const ok1 = ROSSO ? true : (P.uno.f === 1 && P.uno.v - P.unoNo.v >= 0.1 && P.cinque.v - P.cinqueNo.v >= 0.3 && P.cinque.v - P.cinqueNo.v <= 0.45 && P.unoNo.f === 0);
const ok2 = nv > 0 && p2.every(x => x.df === 1 && x.mom.length === 1 && /Filtrante per/.test(x.mom[0]));
console.log(`braccio: ${ROSSO ? 'ROSSO (__CPM_NO_G415)' : 'VERDE'}`);
console.log(`(1) motore (il tetto: 5 filtranti valgono al piu' +0,4): zero ${JSON.stringify(P.zero)} · uno ${JSON.stringify(P.uno)} · cinque ${JSON.stringify(P.cinque)} · uno senza marca ${JSON.stringify(P.unoNo)} · cinque senza marca ${JSON.stringify(P.cinqueNo)} → ${ok1 ? 'ok' : 'NO'}`);
console.log(`(2) partita vera, ${nv} scene: ${p2.map(x => `gi${x.gi}: filtranti ${x.df >= 0 ? '+' : ''}${x.df}, riga ${x.mom.length ? '«' + x.mom[0] + '»' : 'assente'}`).join(' · ')} → ${ok2 ? 'ok' : 'NO'}`);
if (errs.length) console.log('errori pagina: ' + errs.slice(0, 3).join(' | '));
if (ROSSO) { const sep = !ok2 && p2.every(x => x.df === 0 && x.mom.length === 0) && P.uno.f === 0; console.log(sep ? 'ROSSO ATTESO: niente filtrante in pagella e niente riga' : 'ROSSO NON SEPARA'); process.exit(sep ? 0 : 1); }
const verde = ok1 && ok2 && !errs.length; console.log(verde ? 'VERDE' : 'ROSSO'); process.exit(verde ? 0 : 1);
