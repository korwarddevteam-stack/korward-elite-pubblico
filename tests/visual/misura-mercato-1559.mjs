/* [giro 1559] sonda (non guardiano): testi di mercato contro i fatti. Una carriera simulata settimana per settimana; a ogni offerta
   aperta registra il testo della finestra e l'offerta (club, cifre, durata, tipo) accanto ai fatti del giocatore, poi la rifiuta
   (ACCETTA=n: accetta l'n-esima). Registra anche ogni finestra aperta e le righe nuove del registro e del diario che parlano di mercato,
   agente, procuratore, offerte, contratti. Env: CLUB OVR NOME STAG ETA WAGE0 POP OUT SEED. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB = process.env.CLUB || '{"id":"bol","n":"FC Felsineo","a":"FEL","p":74,"c":"#1e3a8a","c2":"#b91c1c","nat":"🇮🇹","lg":"Lega A"}';
const OVR = +(process.env.OVR || 74), STAG = +(process.env.STAG || 2), OUT = process.env.OUT || '/tmp/merc1559.jsonl', ACC = +(process.env.ACCETTA || 0);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 120)));
await page.addInitScript(([C, O, N, E, W, P]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; const st = {}; ['velocità','tecnica','fisico','mentalità','tiro','passaggio','dribbling','posizionamento'].forEach(k => st[k] = O);
  if (sessionStorage.getItem('m1559')) return; sessionStorage.setItem('m1559', '1');
  localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: N, nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 1, week: 1, age: E, ovr: O, position: 'Attaccante', tutorialDone: true, popularity: P,
    club: JSON.parse(C), stats: st, form: 70, morale: 70, coachTrust: 70, fatigue: 10, contract: { duration: 3, wage: W, expiresAtSeason: 3 } } })); },
  [CLUB, OVR, process.env.NOME || 'Merc Uno', +(process.env.ETA || 23), +(process.env.WAGE0 || 15000), +(process.env.POP || 40)]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(800);
const out = fs.createWriteStream(OUT); const RX = /mercat|agent|procurat|offert|contratt|rinnov|ingaggi|trasfer|cession|prestit|clausol|svincol|stipend|firma|club|squadr.*ti vuol|interess/i;
const fatti = () => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { s: p.season, w: p.week, eta: p.age, ovr: p.ovr, pop: p.popularity, club: p.club && { n: p.club.n, p: p.club.p, lg: p.club.lg, id: p.club.id },
  wage: p.contract && p.contract.wage, scad: p.contract && p.contract.expiresAtSeason, dur: p.contract && p.contract.duration, val: p.value, agente: !!p.hasAgent, agNome: p.agent && (p.agent.name || p.agent.n), listed: !!p.transferListed, loan: !!p.loan, gol: p.goals, pres: p.matches, form: p.form, trust: p.coachTrust,
  log: (p.log || []).slice(0, 6).map(x => typeof x === 'string' ? x : (x && (x.t || x.txt || x.text || x.msg)) || ''), diary: (p.diary || []).slice(-4).map(x => typeof x === 'string' ? x : (x && (x.t || x.txt || x.text || x.title)) || '') }; });
let stag = 0, nOff = 0; const visti = new Set();
for (let i = 0; i < 70 * STAG && stag < STAG; i++) {
  await page.evaluate(() => window.__CPM_CAREER.patch({ injured: false, isSuspended: false }));
  const r = await page.evaluate(() => window.__CPM_CAREER.step()); await sleep(1000);/* le offerte arrivano 600 ms dopo il passo: prima del dismiss, che le chiuderebbe */
  for (let g = 0; g < 8; g++) {
    const st = await page.evaluate(() => { const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
      const o = window.__CPM_CAREER.offerta635 && window.__CPM_CAREER.offerta635();
      const dl = [...document.querySelectorAll('[role=dialog],[data-cpm="pop224"]')].filter(vis).pop();
      let mo = null; const az = document.querySelector('[data-cpm="offerta1247-azioni"]'); if (az) { mo = az; while (mo.parentElement && getComputedStyle(mo).position !== 'fixed') mo = mo.parentElement; }
      return { o, ot: mo ? mo.innerText.slice(0, 2500) : null, dt: dl ? dl.innerText.slice(0, 1500) : null, home: document.body.innerText.slice(0, 2500) }; });
    const F = await fatti();
    if (st.o && !st.ot && st.dt && g < 6) { await page.evaluate(() => { const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
        const dl = [...document.querySelectorAll('[role=dialog],[data-cpm="pop224"]')].filter(vis).pop(); const bt = dl && [...dl.querySelectorAll('button')].filter(b => vis(b) && !b.disabled && !/^(chiudi|×|✕)$/i.test((b.getAttribute('aria-label') || b.innerText || '').trim()));
        if (bt && bt.length) bt[0].click(); }); await sleep(500); continue; }/* l'offerta aspetta dietro un'altra finestra: prima si risponde a quella */
    if (st.o) { nOff++; out.write(JSON.stringify({ k: 'offerta', n: nOff, F, o: st.o, ot: st.ot, dt: st.dt }) + '\n');
      if (ACC && nOff === ACC) { /* [giro 1962] si firma col tasto ACCETTA della scheda (il percorso del giocatore), poi i fatti dopo la firma */
        const clic = await page.evaluate(() => { const az = document.querySelector('[data-cpm="offerta1247-azioni"]'); const b = az && [...az.querySelectorAll('button')].find(x => /^\s*accetta/i.test(x.innerText)); if (b) { b.click(); return 'tasto'; } window.__CPM_CAREER.acceptOffer && window.__CPM_CAREER.acceptOffer(); return 'banco'; });
        await sleep(1500); for (let k = 0; k < 4; k++) { const dt = await page.evaluate(() => { const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }; const dl = [...document.querySelectorAll('[role=dialog],[data-cpm="pop224"]')].filter(vis).pop(); return dl ? dl.innerText.slice(0, 1500) : null; }); if (!dt) break; out.write(JSON.stringify({ k: 'dopo-finestra', dt }) + '\n'); await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(400); }
        const D = await fatti(); const X = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { contract: p.contract, loan: p.loan, role: p.squadRole, bank: p.bankBalance, moral: p.morale, growth: p.growthBonus || p.loanGrowthBonus || null, minut: p.minutaggio || null, transferType: p.club && p.club.transferType, buy: p.loan && p.loan.buyClause }; });
        out.write(JSON.stringify({ k: 'dopo', n: nOff, clic, F: D, X }) + '\n'); }
      else await page.evaluate(() => window.__CPM_CAREER.declineOffer()); await sleep(300); continue; }
    if (st.dt) { const key = st.dt.slice(0, 200); if (RX.test(st.dt) && !visti.has(key)) { visti.add(key); out.write(JSON.stringify({ k: 'finestra', F, dt: st.dt }) + '\n'); }
      const t = await page.evaluate(() => { const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
        const dl = [...document.querySelectorAll('[role=dialog],[data-cpm="pop224"]')].filter(vis).pop(); if (!dl) return null;
        const bt = [...dl.querySelectorAll('button')].filter(b => vis(b) && !b.disabled && !/^(chiudi|×|✕)$/i.test((b.getAttribute('aria-label') || b.innerText || '').trim()));
        if (!bt.length) return null; bt[0].click(); return bt[0].innerText.slice(0, 40); });
      if (!t) break; await sleep(250); continue; }
    break;
  }
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(60);
  const F = await fatti(); const nuove = [...F.log, ...F.diary].filter(x => x && RX.test(x) && !visti.has(x)); nuove.forEach(x => visti.add(x));
  const home = await page.evaluate(() => document.body.innerText.split('\n').map(x => x.trim()).filter(x => x.length >= 25)); const hn = home.filter(x => RX.test(x) && !visti.has(x)); hn.forEach(x => visti.add(x));
  if (nuove.length || hn.length) out.write(JSON.stringify({ k: 'righe', F: { ...F, log: undefined, diary: undefined }, righe: nuove, home: hn }) + '\n');
  if (r === 'seasonEnd') { stag++; if (stag >= STAG) break; await page.evaluate(() => window.__CPM_CAREER.startNewSeason()); await sleep(1200); await page.evaluate(() => window.__CPM_CAREER.dismiss()); }
  if (String(r).startsWith('error')) { console.log('ERR', r); break; }
}
out.end(); console.log('offerte', nOff, 'errori', errors.length ? errors.join('|') : 0); await b.close(); srv.close();
