/* [giro 4048 · PO-4275] SONDA: tornei dei provini giocati davvero fino al fischio (tre partite, pilota automatico). Dice gol, assist e voto di ogni torneo:
   e' il metro con cui sono tarate le offerte. CPM_N=tornei · CPM_PAR=pagine insieme · CPM_POL=seeded|re · CPM_BASE=primo seme · CPM_OUT=file jsonl */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const N = +(process.env.CPM_N || 6), PAR = +(process.env.CPM_PAR || 3), POL = process.env.CPM_POL || 'seeded', BASE = +(process.env.CPM_BASE || 0), OUT = process.env.CPM_OUT || 'out/misura-4048.jsonl';
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?filo=1`; fs.mkdirSync('out', { recursive: true });
const NOMI = ['Bini', 'Moro', 'Sarti', 'Greco', 'Longo', 'Villa', 'Conte', 'Riva', 'Neri', 'Costa', 'Bassi', 'Leone'], OPP = ['t_acc', 't_giov', 't_pol', 't_reg', 't_rap'];
const STAT = +(process.env.CPM_STAT || 60);
async function torneo(k) {
  const b = await launchBrowser();
  try {
    const p = await (await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' })).newPage(); await installCdnRoutes(p);
    const pl = { seme1968: 1, name: 'Leo ' + NOMI[k % 12] + (k >= 12 ? 'n' + (k / 12 | 0) : ''), nation: 'Italia', avatarId: 0, foot: k % 4 ? 'R' : 'L', position: 'Attaccante', age: 16, proStatus: 'u18', season: 1, week: 1, ovr: STAT, totalGoals: 0, totalAssists: 0, totalMatches: 0,
      stats: Object.fromEntries(['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].map(x => [x, STAT])) };
    await p.addInitScript(([busta]) => { window.__CPM_GLB = false; window.__CPM_REVIEW = 1; if (!sessionStorage.getItem('p4048')) { sessionStorage.setItem('p4048', '1'); localStorage.setItem('cpm-intro-seen', '1'); localStorage.setItem('cpm-match-speed', '2'); localStorage.setItem('cpm-guida2655', JSON.stringify({ attiva: false, saltata: true, visti: {} })); localStorage.setItem('cpm-trial-prog', busta); } },
      [JSON.stringify({ ph: 'trial', p: pl, tn: 0, res: [], opps: [0, 1, 2].map(i => OPP[(k + i * 2) % 5]), slot: 0 })]);
    await p.goto(url, { waitUntil: 'load', timeout: 120000 });
    const t0 = Date.now(); let ultimo = '', giri = 0;
    const leggi = () => p.evaluate(() => { try { return JSON.parse(localStorage.getItem('cpm-trial-prog')).res; } catch (_) { return []; } });
    while (Date.now() - t0 < 25 * 60000) {
      const s = await p.evaluate(([pol, seme]) => {
        const f = window.__CPM_PHASE ? window.__CPM_PHASE() : '', q = x => document.querySelector('[data-cpm="' + x + '"]');
        const cl = e => { if (e && e.offsetWidth && !e.disabled) { e.click(); return true; } return false; };
        if (q('provini-riepilogo') || q('finale3770')) return 'fine';
        if (cl(q('provino-avanti3001'))) return 'avanti';
        if (q('vigilia3001')) { window.__ap = 0; cl(q('solo-243')) || cl(q('gioca-336')); return 'vigilia'; }
        if (/^(playing|hl_|formations|walkout)/.test(f)) { if (!window.__CPM_AUTOPLAY_ON || !window.__ap) { window.__ap = 1; window.__CPM_AUTOPLAY(true, { seed: seme, policy: pol, re: 'tir|conclu|calci|testa|rasoterra|incroc|potenza|piazz|vol' }); } return f; }
        if (f === 'ceremony') { cl(q('salta')); return f; }
        const x = [...document.querySelectorAll('button')].filter(e => e.offsetWidth && /esito del provino|risultati provino/i.test(e.innerText)).pop(); if (x) x.click(); return f || '?';
      }, [POL, 1000 + k * 37]).catch(e => 'err ' + e.message.slice(0, 60));
      if (s !== ultimo) { ultimo = s; if (process.env.CPM_DIARIO) console.log(k, Math.round((Date.now() - t0) / 1000) + 's', s, await p.evaluate(() => (window.__CPM_CLOCK ? window.__CPM_CLOCK() : '')).catch(() => '')); }
      if (s === 'fine' || p.isClosed()) break; if (process.env.CPM_DIARIO && ++giri % 15 === 0) { await p.screenshot({ path: 'out/diario-4048.png' }).catch(() => {}); console.log(k, Math.round((Date.now() - t0) / 1000) + 's', s, await p.evaluate(() => (window.__CPM_CLOCK ? window.__CPM_CLOCK() : '')).catch(() => '')); } await sleep(1200);
    }
    const res = await leggi(), r = { k, pol: POL, stat: STAT, n: res.length, g: res.reduce((a, x) => a + x.goals, 0), a: res.reduce((a, x) => a + x.assists, 0), v: +(res.reduce((a, x) => a + +x.rating, 0) / Math.max(1, res.length)).toFixed(2), s: Math.round((Date.now() - t0) / 1000), ultimo, res: res.map(x => [x.goals, x.assists, x.rating, x.gf, x.gs]) };
    fs.appendFileSync(OUT, JSON.stringify(r) + '\n'); console.log(JSON.stringify(r));
  } catch (e) { console.log(k, 'errore', String(e.message).slice(0, 200)); } finally { await b.close(); }
}
let i = 0; await Promise.all(Array.from({ length: PAR }, async () => { while (i < N) await torneo(BASE + i++); })); srv.close(); process.exit(0);
