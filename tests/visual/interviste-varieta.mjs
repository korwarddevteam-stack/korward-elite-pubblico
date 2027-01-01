#!/usr/bin/env node
/* Sonda interviste-varieta (giro interviste, Antonio 01/01 «sono sempre le stesse domande e le stesse risposte»).
   Gioca N stagioni da PROFESSIONISTA con gli handler veri (__CPM_CAREER.step / startNewSeason, partite simulate) e a
   ogni occasione chiede al gioco la domanda che uscirebbe, con le stesse funzioni del percorso vero:
     · post partita  → window.intervista183 (solo quando il gioco la farebbe: posta, tripletta, sorpresa)
     · settimana     → window.intervistaSett183 (15% delle settimane vissute, sorteggio seedato della sonda)
     · pre partita   → window.domandaPre4078 se esiste (la funzione nuova), altrimenti la regola di prima copiata
                       da src/18 (le 8 domande «prematch» meno quelle gia' fatte nella stagione), sulle partite con posta
   La memoria la porta la sonda come farebbe il salvataggio (le partite simulate non aprono la finestra).
   Misure, per tipo e in tutta la carriera: quante domande, quante DIVERSE, quante ripetute, ogni quante partite torna
   una domanda gia' vista (mediana), e quante RISPOSTE diverse si sono lette (le tre risposte di ogni domanda, dopo la
   «vestizione» window.vestiIv4078 se esiste).
   Uso: node interviste-varieta.mjs [--stagioni 4] · CPM_ROSSO=1 arma __CPM_NO_G4078 (comportamento di prima). */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';

const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const STAG = +(arg('--stagioni') || 4);
const ROSSO = !!process.env.CPM_ROSSO;
const GRANDE = process.argv.includes('--grande'); /* club grande (prestigio 95): qui escono anche TV e radio del club */
const SAVE = { phase: 'career', player: { name: 'Marco Prova', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 2, week: 1, age: 20, ovr: 74, tutorialDone: true,
  club: { id: 'b04', n: 'FC Werkstadt', a: 'WRK', p: 74, c: '#dc2626', c2: '#111111', nat: '🇩🇪', lg: 'Deutsche Liga' },
  goals: 0, assists: 0,
  stats: { 'velocità': 74, tecnica: 73, fisico: 72, 'mentalità': 74, tiro: 76, passaggio: 73, dribbling: 75, posizionamento: 74 },
  form: 70, morale: 72, fatigue: 10, contract: { duration: 6, wage: 6000, expiresAtSeason: 9 } } };

if (GRANDE) { const c = SAVE.player.club; Object.assign(c, { id: 'juve', n: 'Torino Athletic', a: 'TAT', p: 95, c: '#f5f5f5', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' }); SAVE.player.nation = 'Italia'; }
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 900, height: 900 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
const errori = []; page.on('pageerror', e => errori.push(String(e.message).slice(0, 160)));
await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; if (r) window.__CPM_NO_G4078 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [SAVE, ROSSO]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }); await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1200);

const out = await page.evaluate(async ([STAG]) => {
  const C = () => window.__CPM_CAREER; const reg = []; let lastPre = null, mem = null, mem2 = null, rngS = 4078, nPartite = 0;
  const rnd = () => { rngS = (rngS * 1103515245 + 12345) >>> 0; return (rngS >>> 8) / 16777216; };
  const nuovo = typeof window.domandaPre4078 === 'function' && !window.__CPM_NO_G4078;
  const vesti = (q, p, k, r) => (typeof window.vestiIv4078 === 'function') ? window.vestiIv4078(q, p, k, r) : q;
  const segna = (k, q, p, r, extra) => { if (!q) return; const v = vesti(q, p, k, r);
    reg.push({ k, n: nPartite, s: p.season, q: v.q, tv: (k === 'sett' && extra && extra.tv4078) ? extra.name : null, a: (v.a || []).map(x => x.tone + '|' + x.txt) });
    if (typeof window.memIv183 === 'function') mem = window.memIv183({ ...p, ivMem183: mem || p.ivMem183 }, q).ivMem183;
    if (typeof window.memRisp4078 === 'function') { const pp = window.memRisp4078({ ...p, ivMem183: mem, ivRisp4078: mem2 }, v); mem2 = pp.ivRisp4078; } };
  for (let sIdx = 0; sIdx < STAG; sIdx++) {
    const sn0 = C().get().season; let iter = 0;
    while (iter++ < 400) {
      const pre = C().snapshot(); if (typeof pre !== 'object' || (pre.season || 1) !== sn0) break;
      const p0 = { ...pre, ...(mem ? { ivMem183: mem } : {}), ...(mem2 ? { ivRisp4078: mem2 } : {}) };
      const nMh = (pre.matchHistory || []).length, lived = !!pre.weekLived;
      /* pre partita: partita in calendario in questa settimana con posta (la regola del gioco e' mw>=7: la posta e' il suo vicino misurabile) */
      const md = (pre.calendar || []).find(x => x && x.week === (pre.week || 1) && !x.played);
      if (md && !lived) { let posta = null; try { posta = window.posta165(p0, md); } catch (e) {}
        if (posta) { let q = null;
          if (nuovo) { const d = window.domandaPre4078(p0, md, null); q = d && d.q; }
          else { const ms = (typeof window.memSetIv183 === 'function') ? window.memSetIv183(p0) : new Set();
            const pool = INTERVIEW_QS.filter(x => (x.ctx || []).includes('prematch') && (!x.cond || (() => { try { return !!x.cond(p0, { derby: /Derby/.test(posta) }); } catch (e) { return false; } })()) && !ms.has(hIv183(x)));
            q = pool.length ? pool[Math.floor(rnd() * pool.length)] : null; }
          segna('pre', q, p0, null); } }
      const res = C().step(); await new Promise(r => setTimeout(r, 60)); try { C().dismiss(); } catch (e) {}
      await new Promise(r => setTimeout(r, 60));
      if (res === 'seasonEnd' || /^error/.test(String(res))) break;
      if (!lived && res === 'lived' && rnd() < 0.15) { const r2 = window.intervistaSett183(p0); segna('sett', r2 && r2.q, p0, null, r2 && r2.paper); }
      const post = C().snapshot(); const mh = (post.matchHistory || []).slice(nMh);
      for (const m of mh) { nPartite++;
        const md2 = md || { type: m.national ? 'national' : m.euro ? 'euro' : m.cup ? 'cup' : 'league', opponentName: m.opponent };
        const r = { goals: m.goals | 0, assists: m.assists | 0, rating: m.rating, won: !!m.won, drew: !!m.drew, homeScore: m.homeScore, awayScore: m.awayScore, isHome: m.isHome, opponent: m.opponent,
          context: m.national ? 'national' : m.euro ? 'euro_group' : (md2.type === 'cup' ? 'cup' : 'career') };
        const p1 = { ...post, ...(mem ? { ivMem183: mem } : {}), ...(mem2 ? { ivRisp4078: mem2 } : {}) };
        const d = window.intervista183(p1, md2, r); if (d && d.si) segna('post', d.q, p1, r); }
    }
    lastPre = C().snapshot();
    try { C().startNewSeason(); } catch (e) {} await new Promise(r => setTimeout(r, 400)); try { C().dismiss(); } catch (e) {}
  }
  /* TV e radio del club provocate: le settimane 4-34 dell'ultima stagione, memoria vuota; stesso salvataggio in un club piccolo */
  const last = lastPre || C().snapshot(); const tvF = (pp) => { let n = 0, nomi = []; for (let w = 4; w <= 34; w++) { const t = typeof window.tvClub4078 === 'function' ? window.tvClub4078({ ...pp, week: w, ivMem183: { s: pp.season, h: [] } }) : null; if (t) { n++; nomi.push(t.paper.name); } } return { n, nomi }; };
  const tvG = tvF(last), tvP = tvF({ ...last, club: { ...last.club, p: 74 } });
  return { tvG, tvP, reg, nPartite, nuovo, vestito: typeof window.vestiIv4078 === 'function' };
}, [STAG]);
await ctx.close(); await b.close(); srv.close();

const righe = [];
function misura(k) {
  const L = out.reg.filter(x => !k || x.k === k); const visto = new Map(); const gap = []; let rip = 0; const rispV = new Set(); let risp = 0;
  for (const x of L) { if (visto.has(x.q)) { rip++; gap.push(x.n - visto.get(x.q)); } visto.set(x.q, x.n); x.a.forEach(a => rispV.add(a)); risp += x.a.length; }
  gap.sort((a, b) => a - b);
  return { tipo: k || 'tutte', n: L.length, diverse: visto.size, ripetute: rip, quotaRip: L.length ? +(rip / L.length * 100).toFixed(1) : 0,
    gapMed: gap.length ? gap[Math.floor(gap.length / 2)] : null, risposte: risp, rispDiverse: rispV.size, quotaRispRip: risp ? +((risp - rispV.size) / risp * 100).toFixed(1) : 0 };
}
for (const k of ['pre', 'post', 'sett', null]) righe.push(misura(k));
const tv = out.reg.filter(x => x.tv), vuoti = out.reg.filter(x => /\{(n|ex)\}/.test(x.q) || /\{(n|ex)\}/.test(x.a.join(' ')));
console.log(`braccio ${ROSSO ? 'rosso' : 'verde'} · stagioni ${STAG} · partite ${out.nPartite} · funzione pre nuova ${out.nuovo} · vestizione ${out.vestito} · errori ${errori.length}`);
console.log('| tipo | interviste | domande diverse | ripetute | % ripetute | ripetuta dopo (partite, mediana) | risposte lette | risposte diverse | % risposte ripetute |');
console.log('|---|---|---|---|---|---|---|---|---|');
for (const r of righe) console.log(`| ${r.tipo} | ${r.n} | ${r.diverse} | ${r.ripetute} | ${r.quotaRip}% | ${r.gapMed ?? '-'} | ${r.risposte} | ${r.rispDiverse} | ${r.quotaRispRip}% |`);
console.log(`TV e radio del club: ${tv.length} su ${righe[2].n} interviste della settimana${tv.length ? ' · es. «' + tv[0].tv + '»: ' + tv[0].q : ''}`);
console.log(`TV provocate (settimane 4-34): club grande ${out.tvG.n}/31, club piccolo ${out.tvP.n}/31`);
console.log(`numeri non riempiti: ${vuoti.length}`);
if (errori.length) console.log('errori di pagina:', JSON.stringify(errori.slice(0, 3)));
fs.mkdirSync(new URL('./out/', import.meta.url), { recursive: true });
fs.writeFileSync(new URL(`./out/interviste-varieta-${ROSSO ? 'rosso' : 'verde'}.json`, import.meta.url), JSON.stringify({ righe, tvG: out.tvG, tvP: out.tvP, tv: tv.length, vuoti: vuoti.length, reg: out.reg, errori, grande: GRANDE }, null, 1));
