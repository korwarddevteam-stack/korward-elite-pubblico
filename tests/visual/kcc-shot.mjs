#!/usr/bin/env node
/* Provino del riquadro KCC della fine stagione (412x915). CPM_TAG=prima|dopo, CPM_CAMP=1 campione, CPM_COMP=UCL|UEL|UECL, CPM_SCROLL=<px> */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const OUT = process.env.CPM_OUT || 'out/kcc'; fs.mkdirSync(OUT, { recursive: true });
const TAG = process.env.CPM_TAG || 'dopo';
const srv = await startServer(); const port = srv.address().port;
const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2 });
await installCdnRoutes(page);
const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'domcontentloaded', timeout: 90000 });
await page.waitForFunction(() => typeof window.__CPM_FINESTAG_C === 'function', null, { timeout: 60000 });
const cfg = { camp: process.env.CPM_CAMP === '1', comp: process.env.CPM_COMP || 'UCL', scroll: +(process.env.CPM_SCROLL || 0) };
await page.evaluate((cfg) => {
  localStorage.clear();
  document.body.innerHTML = '<div id="r" style="position:fixed;inset:0;overflow:auto;background:#0d0f14"></div>';
  const club = { id: 'par', n: 'FC Partenope', a: 'PAR', p: 80, c: '#3b82f6', c2: '#fff', nat: '🇮🇹', lg: 'Lega A' };
  const names = ['FC Partenope','FC Biancocelesti','FC Nerazzurri','FC Zebre','FC Ankara','FC Empolese'];
  const fs = names.map((n, i) => ({ id: 't' + i, n, a: n.slice(3, 6).toUpperCase(), pts: 86 - i * 7, w: 20 - i, d: 3, l: 5 + i, gf: 60 - i * 3, ga: 20 + i * 4, p: 28 }));
  const g = (o, h, a, w, d) => ({ opp: o, hs: h, as: a, won: w, drew: d });
  const data = { season: 6, club, finalStandings: fs, champion: fs[0], playerPos: 0, isChampion: false,
    playerStats: { goals: 33, assists: 9, matches: 30, ovr: 84, avgRating: 7.4 },
    awards: null, seasonObjectives: [], rival: { name: 'Mason Russo', club: { n: 'FC Ankara' }, goals: 16, ovr: 75 },
    euro: { active: true, competition: cfg.comp, phase: cfg.camp ? 'champion' : 'eliminated', champion: cfg.camp, eliminated: !cfg.camp, pts: 15,
      groupResults: [g('FC Tyneside',3,0,true),g('FC Amsterdam',2,1,true),g('FC Lisboa',1,2,false),g('FC Tyneside',2,0,true),g('FC Amsterdam',2,0,true),g('FC Lisboa',2,0,true)],
      koResults: cfg.camp ? [] : [{ phase: 'quarti' }] } };
  const player = { name: 'Antonio Vairo', avatarId: 0, age: 24, season: 6, club, nation: 'Italia', stats: {}, ovr: 84 };
  ReactDOM.createRoot(document.getElementById('r')).render(React.createElement(window.__CPM_FINESTAG_C, { data, player, onNewSeason() {}, onRetire() {}, notifBusy: false, farewell: false }));
}, cfg);
await sleep(2500);
if (cfg.camp) { await page.getByText('Continua').first().click(); await sleep(1200); }
await page.evaluate((s) => { const r = document.getElementById('r'); r.scrollTop = s || 0; const k=document.querySelector('[data-cpm=kcc-riquadro]'); if(k&&!s){ r.scrollTop = k.getBoundingClientRect().top - r.getBoundingClientRect().top + r.scrollTop - 90; } }, cfg.scroll);
await sleep(400);
await page.screenshot({ path: `${OUT}/${TAG}-${cfg.camp ? 'campione' : 'eliminato'}-${cfg.comp}-s${cfg.scroll}.png` });
for (const e of errs.slice(0, 4)) console.log('⚠ pageerror: ' + e);
await b.close(); srv.close();
