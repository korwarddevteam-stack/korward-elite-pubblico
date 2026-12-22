#!/usr/bin/env node
/* [giro 1247 · PO-1474] GUARDIANO «le scelte dell'offerta sono sempre a vista».
   Censimento 1246: a 412 px la finestra dell'offerta ufficiale e' lunga 1,2-1,6 schermi e Rifiuta/Accetta/Ci penso stavano sotto la
   piega (3-4 tasti fuori). Apre l'offerta vera (forceOffer, con procuratore per avere la controproposta) a 360x800 e 412x915, testo
   normale e +30%, e pretende che Rifiuta e Accetta siano DENTRO lo schermo e non coperti (elementFromPoint) senza scorrere.
   Verde: 4/4 configurazioni a vista. Rosso (--rosso, __CPM_NO_G1247): almeno una configurazione con un tasto fuori.
   Uso: node offerta-1247.mjs [--rosso] */
import { chromium } from 'playwright';
import { startServer, installCdnRoutes, sleep } from './lib/harness.mjs';
import { conPrivacy542 } from './lib/privacy-542.mjs';
const ROSSO = process.argv.includes('--rosso');
const SAVE = { phase: 'career', player: { name: 'Marco Censi', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 1, week: 21, age: 21, ovr: 74, tutorialDone: true, hasAgent: true, club: { id: 'b04', n: 'FC Werkstadt', a: 'WRK', p: 74, c: '#dc2626', c2: '#111111', nat: '🇩🇪', lg: 'Deutsche Liga' }, stats: { 'velocità': 74, tecnica: 73, fisico: 72, 'mentalità': 74, tiro: 76, passaggio: 73, dribbling: 75, posizionamento: 74 }, form: 70, morale: 72, fatigue: 10, contract: { duration: 3, wage: 6000, expiresAtSeason: 30 } } };
const CONF = [['360n', 360, 800, '0'], ['360g', 360, 800, '30'], ['412n', 412, 915, '0'], ['412g', 412, 915, '30']];
const srv = await startServer(); const port = srv.address().port;
const o = { headless: true, args: ['--no-sandbox'] }; if (process.env.CPM_CHROME) o.executablePath = process.env.CPM_CHROME;
const b = await chromium.launch(conPrivacy542(o));
const esiti = [];
for (const [nome, w, h, t] of CONF) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(e.message));
  await page.addInitScript(([s, t, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1247 = true; localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-testo-grande', t); }, [SAVE, t, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 6000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 60000 }); await sleep(600);
  await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss(); C.forceOffer(); });
  const ok = await page.waitForFunction(() => !!document.querySelector('[data-cpm="offerta23"]'), null, { timeout: 10000 }).then(() => true).catch(() => false);
  await sleep(900);
  const m = ok ? await page.evaluate(() => {
    const root = document.querySelector('[data-cpm="offerta23"]'); const bs = [...root.querySelectorAll('button')];
    const giu = (re) => { const x = bs.find(b => re.test(b.innerText.trim())); if (!x) return { c: 'manca' }; const q = x.getBoundingClientRect(); const cy = Math.min(innerHeight - 1, Math.max(0, q.top + q.height / 2)); const el = document.elementFromPoint(q.left + q.width / 2, cy);
      return { c: q.top >= 0 && q.bottom <= innerHeight + 1 && (el === x || x.contains(el)) ? 'a vista' : 'fuori', bot: Math.round(q.bottom) }; };
    const sc = root.scrollHeight / Math.max(1, root.clientHeight);
    return { accetta: giu(/^Accetta$/i), rifiuta: giu(/^(Rifiuta|Resto in Primavera)/i), scorre: Math.round(sc * 100) / 100, H: innerHeight };
  }) : null;
  if (ok) await page.screenshot({ path: new URL(`./out/offerta-1247-${ROSSO ? 'rosso' : 'verde'}-${nome}.jpg`, import.meta.url).pathname, type: 'jpeg', quality: 75 });
  const vis = !!m && m.accetta.c === 'a vista' && m.rifiuta.c === 'a vista';
  esiti.push({ nome, ok, vis, m, err: err.slice(0, 2) });
  console.log(`${nome}: offerta ${ok ? 'aperta' : 'NON aperta'} · Accetta ${m?.accetta.c} · Rifiuta ${m?.rifiuta.c} · contenuto ${m?.scorre} schermi${err.length ? ' · errori ' + err.length : ''}`);
  await ctx.close();
}
await b.close(); srv.close();
const aperte = esiti.filter(e => e.ok).length, aVista = esiti.filter(e => e.vis).length, errori = esiti.reduce((a, e) => a + e.err.length, 0);
if (aperte < 4 || errori) { console.log(`NON GIUDICATO: offerte aperte ${aperte}/4, errori ${errori} — braccio ${ROSSO ? 'rosso' : 'verde'}`); process.exit(2); }
const verde = aVista === 4;
console.log(`${ROSSO ? 'ROSSO' : 'VERDE'} braccio: tasti a vista in ${aVista}/4 configurazioni → ${ROSSO ? (verde ? 'FALLITO (il rosso non separa)' : 'OK (il rosso separa)') : (verde ? 'PASS' : 'FAIL')}`);
process.exit(ROSSO ? (verde ? 1 : 0) : (verde ? 0 : 1));
