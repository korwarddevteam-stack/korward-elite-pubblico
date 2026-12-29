#!/usr/bin/env node
/* [giro 1308 · PO-1535] GUARDIANO «nessun avviso sopra le scene e le cerimonie a tutto schermo» (seguito del giro 1307).
   Il 1307 copre le tre scene con uno stato in CareerApp (impegno, infermeria, autografi); le altre (spogliatoio della festa e della
   fascia, bordocampo, gala, pullman, aereo, firma) si riconoscono dal loro velo nel DOM e un controllo ogni 400 ms, attivo solo
   con un avviso vivo, rimette l'avviso in coda. A 360x740 col testo +30% e a 412x915:
   spogliatoio (banco __CPM_APRI854): avviso a schermo -> la scena si apre -> dopo 1 s nessun avviso -> scena chiusa -> l'avviso torna.
   (Il gala dei premi e' una schermata intera: l'avviso li' non si disegna gia' senza questo giro, misurato.)
   Rosso (--rosso, __CPM_NO_G1307 + __CPM_NO_G1308): l'avviso resta sopra. Uso: node toast-scene-1308.mjs [--rosso] */
import { chromium } from 'playwright';
import { startServer, installCdnRoutes, sleep } from './lib/harness.mjs';
import { conPrivacy542 } from './lib/privacy-542.mjs';
const ROSSO = process.argv.includes('--rosso');
const SAVE = { phase: 'career', player: { name: 'Marco Censi', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 1, week: 21, age: 21, ovr: 74, tutorialDone: true, hasAgent: true, club: { id: 'b04', n: 'FC Werkstadt', a: 'WRK', p: 74, c: '#dc2626', c2: '#111111', nat: '🇩🇪', lg: 'Deutsche Liga' }, stats: { 'velocità': 74, tecnica: 73, fisico: 72, 'mentalità': 74, tiro: 76, passaggio: 73, dribbling: 75, posizionamento: 74 }, form: 70, morale: 72, fatigue: 10, contract: { duration: 3, wage: 6000, expiresAtSeason: 30 } } };
const CLUB = { id: 'parm', n: 'FC Parmense', a: 'PAR', p: 62, c: '#1d4ed8', c2: '#f8fafc', nat: '🇮🇹', lg: 'Lega A' };
const COMP = [['Luca Ferri', 1], ['Marco Bassi', 2], ['Davide Conti', 4], ['Paolo Greco', 5], ['Andrea Riva', 3], ['Simone Leone', 8], ['Matteo Sala', 6], ['Nicola Testa', 7], ['Fabio Neri', 11], ['Enrico Villa', 10]].map(([name, num]) => ({ name, num }));
const PROPS = { club: CLUB, avatarId: 2, heroNum: 9, heroName: 'Giro Prova', compagni: COMP, mister: { name: 'Mister Valli', style: 'Pressing' }, tipo: 'derby' };
const CONF = [['360g', 360, 740, '30'], ['412n', 412, 915, '0']];
const srv = await startServer(); const port = srv.address().port;
const o = { headless: true, args: ['--no-sandbox'] }; if (process.env.CPM_CHROME) o.executablePath = process.env.CPM_CHROME;
const b = await chromium.launch(conPrivacy542(o));
const toast = page => page.evaluate(() => { const t = document.querySelector('[data-cpm="toast-posto"]'); return t ? t.textContent.trim() : null; });
async function apri(w, h, t) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(e.message));
  await page.addInitScript(([s, t, r]) => { window.__CPM_GLB = false; if (r) { window.__CPM_NO_G1307 = 1; window.__CPM_NO_G1308 = 1; } localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-testo-grande', t); }, [SAVE, t, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 6000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 60000 }); await sleep(600);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(400);
  return { ctx, page, err };
}
const esiti = await Promise.all(CONF.map(async ([nome, w, h, t]) => {
  const R = { nome };
  { const { ctx, page, err } = await apri(w, h, t);
    await page.evaluate(() => window.__CPM_CAREER.notify('📣 Avviso di prova prima dello spogliatoio.'));
    R.sPrima = await page.waitForFunction(() => !!document.querySelector('[data-cpm="toast-posto"]'), null, { timeout: 3000 }).then(() => true).catch(() => false);
    const ap = await page.evaluate(p => typeof window.__CPM_APRI854 === 'function' ? window.__CPM_APRI854(p) : 'assente', PROPS);
    R.sScena = await page.waitForFunction(() => !!document.querySelector('[data-cpm="spogliatoio854"]'), null, { timeout: 8000 }).then(() => true).catch(() => false);
    /* [giro 3577] prima si guardava 1 s dopo l'apertura: con la CPU presa dal montaggio della scena il timer da 400 ms gira dopo 1,3-2,2 s e il guardiano usciva rosso a caso.
       Ora si aspetta che l'avviso se ne vada (al massimo 3 s) e poi nei 2,5 s dopo non deve uscirne nessuno: senza il giro 1308 la coda ne mostra un altro sopra la scena. */
    await page.waitForFunction(() => !document.querySelector('[data-cpm="toast-posto"]'), null, { timeout: 3000, polling: 50 }).catch(() => {});
    R.sDurante = await toast(page); for (let i = 0; i < 25 && !R.sDurante; i++) { await sleep(100); R.sDurante = await toast(page); }
    /* il banco 854 non si smonta da solo a fine scena (non c'e' CareerApp a chiuderlo): lo si smonta come fa il banco stesso */
    await page.evaluate(() => { const el = document.getElementById('banco854'); if (el) { try { el._r.unmount(); } catch (e) {} el.remove(); } });
    R.sDopo = await page.waitForFunction(() => { const x = document.querySelector('[data-cpm="toast-posto"]'); return !!x && /prima dello spogliatoio/.test(x.textContent); }, null, { timeout: 12000, polling: 100 }).then(() => true).catch(() => false);
    R.errS = err.length; await ctx.close(); }
  const giud = R.sPrima && R.sScena;
  console.log(`${nome}: spogliatoio ${R.sScena ? 'aperto' : 'NON aperto'} · avviso durante ${R.sDurante ? '«' + R.sDurante.slice(0, 40) + '»' : 'no'} · stesso avviso dopo ${R.sDopo ? 'si' : 'NO'}${giud ? '' : ' (NON GIUDICATO: avviso iniziale ' + R.sPrima + ')'}${R.errS ? ' · errori ' + R.errS : ''}`);
  return { ok: giud && !R.sDurante && R.sDopo && !R.errS, cade: giud && !!R.sDurante };
}));
await b.close(); srv.close();
if (ROSSO) { const cade = esiti.every(e => e.cade); console.log(cade ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
const n = esiti.filter(e => e.ok).length; console.log(n === CONF.length ? `VERDE: PASSA (${n}/${CONF.length})` : `VERDE: CADE (${n}/${CONF.length})`); process.exit(n === CONF.length ? 0 : 1);
