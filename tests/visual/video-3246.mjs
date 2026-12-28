#!/usr/bin/env node
/* [giro 3246] SONDA (non guardiano): fotogrammi per un filmato della convocazione vista dal divano. Poi: ffmpeg -framerate 20 -i v-%04d.jpg …
   Uso: node video-3246.mjs <secondi totali>   CPM_FUORI=1 (la lista senza il suo nome) · CPM_CASO=coppia|figlio|neonato|genitori|padre · CPM_VP=384x758 · CPM_DSF=2 · CPM_CAMERE='[[x,y,z,mx,my,mz],…]' (a ogni secondo) · CPM_AV=0..n · CPM_NUDA=1 senza scritte · CPM_DA=secondo da cui partire */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = process.env.CPM_OUT || new URL('./out/foto-3246/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const [vw, vh] = (process.env.CPM_VP || '384x758').split('x').map(Number), CASO = process.env.CPM_CASO || 'coppia', CAM = process.env.CPM_CAMERE ? JSON.parse(process.env.CPM_CAMERE) : [];
const srv = await startServer(), b = await launchBrowser(), page = await (await b.newContext({ viewport: { width: vw, height: vh }, deviceScaleFactor: +(process.env.CPM_DSF || 1) })).newPage(); await installCdnRoutes(page); const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 200))); page.on('console', m => { if (/palco2570/.test(m.text())) pe.push(m.text().slice(0, 300)); });
await page.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_G2794 = 1; window.__CPM_TIENI1095 = 1; window.__CPM_TETTO1050 = 90000; window.__CPM_T3246 = 0.5; }); if (process.env.CPM_FUORI) await page.addInitScript(() => { window.__F3247 = 1; }); if (process.env.CPM_P) await page.addInitScript(x => { window.__P3246 = JSON.parse(x); }, process.env.CPM_P);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
await page.evaluate(([caso, av]) => { document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;z-index:9999'; document.body.appendChild(el);
  const p = { name: 'Marco Ferrante', avatarId: av, nation: 'Italia', position: 'Attaccante', season: caso === 'figlio' ? 9 : 6, age: 24, jerseyNum: 9, club: CLUBS[0], nationalCaps: caso === 'genitori' ? 0 : 7, matches: 31, goals: 14, ...(window.__P3246 || {}) };
  p.life = caso === 'genitori' ? {} : { name: 'Giulia', stage: caso === 'coppia' ? 'sposato' : 'genitore', since: { s: caso === 'neonato' ? 6 : 1, w: 1 } };
  window.__SC = scena2461(p, { opp: 'Belgio' }, { torneo: 'Mondiale', host: 'Germania', gruppo: ['Belgio', 'Croazia', 'Scozia'], ...(window.__F3247 ? { fuori: 1, motivo: 'Al CT serve un valore di almeno 78: tu sei a 75.' } : {}) }); window.__R = ReactDOM.createRoot(el); window.__R.render(React.createElement(Salotto3246, { player: p, sc: window.__SC, onFine: k => { window.__FINE = k; } })); }, [CASO, +(process.env.CPM_AV || 3)]);
await page.waitForFunction(() => { const v = window.__CPM_VELO1029, s = window.__CPM_VITA2570; return window.__FINE || (s && (s.errore || s.pronta) && v && v.velate > 0 && v.rivelate >= v.velate); }, null, { timeout: 100000 }).catch(() => console.log('velo non aperto')); await sleep(1500);
const nuda = async s => page.evaluate(s => { const e = document.querySelector('[data-cpm=scelta2569]'); if (e) [...e.children].forEach((c, i) => { if (i) c.style.visibility = s ? 'hidden' : ''; }); const q = document.querySelector('[data-cpm=salotto3246]'); if (q) [...q.children].forEach((c, i) => { if (i) c.style.visibility = s ? 'hidden' : ''; }); }, s);
if(process.env.CPM_JS)console.log(JSON.stringify(await page.evaluate(process.env.CPM_JS)));

/* orologio finto: un passo = un fotogramma del filmato, cosi' i movimenti hanno la velocita' vera anche sul banco lento */
const FPS = 20, N = Math.round((+(process.argv[2] || 21)) * FPS);
await page.evaluate(() => { let f = performance.now(), q = []; const D0 = Date.now() - f; performance.now = () => f; Date.now = () => D0 + f; window.requestAnimationFrame = c => { q.push(c); return q.length; }; window.__PASSO = ms => { f += ms; const p = q; q = []; for (const c of p) try { c(f); } catch (e) { console.error(e); } }; });
await page.evaluate(() => { window.__CPM_T3246 = 0.02; }); await sleep(400);
for (let i = Math.round(+(process.env.CPM_DA || 0) * FPS); i < N; i++) { await page.evaluate(([t, ms]) => { window.__CPM_T3246 = t; window.__PASSO(ms); }, [0.02 + i / FPS, 1000 / FPS]); await sleep(75); await page.screenshot({ path: `${OUT}v-${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 88 }); }
console.log('fotogrammi', N, pe.join(' | ')); await b.close(); srv.close();
