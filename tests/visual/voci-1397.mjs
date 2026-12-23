#!/usr/bin/env node
/* [giro 1397, coordinatore 23/12 «le ripetizioni»: nella misura di 3 carriere vere per 3 stagioni la richiesta del mister al panchinaro
   diceva «Mi manca la tua fisico / dribbling / posizionamento»]
   GUARDIANO: LA DOTE HA L'ARTICOLO GIUSTO. La richiesta vera (benchView di src/18, esposta al banco come __CPM_CAREER.bench1397) su un
   panchinaro con la dote piu' bassa di volta in volta diversa, per tutte e 8 le doti:
   (A) il testo dice «il tuo» per fisico/tiro/passaggio/dribbling/posizionamento e «la tua» per velocita'/tecnica/mentalita';
   (B) la richiesta compare davvero (riserva, fiducia bassa, settimana 10): senza, il guardiano non giudica;
   (R) rosso window.__CPM_NO_G1397: torna «la tua fisico» e il guardiano deve vederlo. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
await page.addInitScript(() => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1;
  const st = {}; ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].forEach(k => st[k] = 66);
  localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Voce Panchina', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 1, week: 1, age: 21, ovr: 66, tutorialDone: true, popularity: 30,
    club: { id: 'bol', n: 'FC Bologna', a: 'BOL', p: 74, c: '#1e3a8a', c2: '#dc2626', nat: '🇮🇹', lg: 'Lega A' }, stats: st, form: 60, morale: 60, coachTrust: 40, fatigue: 10, contract: { duration: 4, wage: 20000, expiresAtSeason: 5 } } })); });
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1000);
const DOTI = ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'];
const misura = () => page.evaluate((DOTI) => { const C = window.__CPM_CAREER, p = C.snapshot(); const out = {};
  for (const k of DOTI) { const st = {}; DOTI.forEach(d => st[d] = 70); st[k] = 55;
    const v = C.bench1397({ ...p, stats: st, squadRole: 'riserva', coachTrust: 40, week: 10, benchArc: null, benchArcSeason: 0 });
    out[k] = v && v.st === 'start' ? (v.weakTxt || ('la tua ' + v.weak)) : null; }
  return out; }, DOTI);
const ATT = { 'velocità': 'la tua velocità', 'tecnica': 'la tua tecnica', 'fisico': 'il tuo fisico', 'mentalità': 'la tua mentalità', 'tiro': 'il tuo tiro', 'passaggio': 'il tuo passaggio', 'dribbling': 'il tuo dribbling', 'posizionamento': 'il tuo posizionamento' };
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await misura(); await page.evaluate(() => { window.__CPM_NO_G1397 = 1; }); const R = await misura();
  console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
  if (pe.length) no('errori di pagina: ' + pe[0]);
  for (const k of DOTI) { if (V[k] == null) no(`B ${k}: la richiesta del mister non compare: non giudicato`); else if (V[k] !== ATT[k]) no(`A ${k}: atteso «${ATT[k]}», trovato «${V[k]}»`); }
  if (R.fisico !== 'la tua fisico') no(`R rosso: col vecchio testo doveva tornare «la tua fisico», trovato «${R.fisico}»: il guardiano non separa`);
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'voci-1397: VERDE' : 'voci-1397: ROSSO'); process.exit(ok ? 0 : 1);
