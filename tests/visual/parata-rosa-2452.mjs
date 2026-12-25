#!/usr/bin/env node
/* [giro 2452 · PO-2679 «migliora tutti i dettagli 3D»] GUARDIANO: SUL PULLMAN CI SONO I TUOI COMPAGNI. Si monta la vera Fine Stagione da campioni (SeasonEndScreen) e si
   leggono i nomi dei corpi sul tetto (userData.chi240) nella scena disegnata.
   VERDE: almeno 14 compagni, tutti diversi e tutti nella rosa della scheda Club (rosaClub434), l'eroe una volta sola, un portiere con la maglia di un colore suo.
   ROSSO (__CPM_NO_G2452): nessun nome della rosa. LISTA: numeri uguali a quelli della scheda Club, uno per giocatore, mai quello dell'eroe.
   «Non giudicato» (scena o corpi assenti, errori di pagina) = rosso. Uso: node parata-rosa-2452.mjs */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, g = [];
async function leggi(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 } }), p = await ctx.newPage(), err = []; await installCdnRoutes(p); p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G2452 = 1; }, rosso);
  await p.goto(url, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => typeof SeasonEndScreen === 'function' && document.getElementById('root').children.length > 0, null, { timeout: 90000 });
  const R = await p.evaluate(() => { const W = window.__S2452 = {}, O = THREE.WebGLRenderer, N = function (o) { const r = new O(o), d = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && !s.userData.sagome1895) W.s = s; return d(s, c); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
    const club = CLUBS.find(c => c.lg === 'ita') || CLUBS[0], pl = { name: 'Marco Ferrante', club, season: 2, jerseyNum: 9, avatarId: 3, position: 'Attaccante', proStatus: 'pro' };
    const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(SeasonEndScreen, { player: pl, data: { season: 2, club, finalStandings: [], playerStats: {}, isChampion: true, champion: null, playerPos: 0, seasonObjectives: [] }, onNewSeason() {} }));
    return { club: club.c, rosa: rosaClub434(pl).map(x => ({ n: x.name, num: x.jerseyNum, gk: /portiere/i.test(x.role || '') })), lista: rosaParata2452(pl) }; });
  let L = [], fermo = 0; const t0 = Date.now(); while (Date.now() - t0 < 80000 && fermo < 4) { await p.waitForTimeout(1000); const x = await p.evaluate(() => { const o = []; if (window.__S2452.s) window.__S2452.s.traverse(m => { const u = m.userData || {}; if (u.chi240 && /^(eroe|tetto)/.test(u.chi240.ruolo || '')) o.push({ n: u.chi240.nome, ruolo: u.chi240.ruolo, maglia: u.kit868 && u.kit868.shirt, pat: u.kit868 && u.kit868.pat }); }); return o; }); fermo = x.length && x.length === L.length ? fermo + 1 : 0; L = x; }
  await ctx.close(); return { ...R, L, err };
}
const [v, r] = await Promise.all([leggi(false), leggi(true)]);
for (const [w, x] of [['verde', v], ['rosso', r]]) { const nomi = new Map(x.rosa.map(q => [q.n, q])), m = x.L.filter(q => q.ruolo !== 'eroe' && nomi.has(q.n)), eroi = x.L.filter(q => q.ruolo === 'eroe').length, unici = new Set(m.map(q => q.n)).size;
  console.log(`[parata-rosa-2452] ${w}: corpi sul tetto ${x.L.length}, compagni della rosa ${m.length} (diversi ${unici}), eroe ${eroi}`);
  if (x.err.length || x.L.length < 15) { g.push(`${w}: NON GIUDICATO ${x.err[0] || 'corpi ' + x.L.length}`); continue; }
  if (w === 'rosso') { if (m.length) g.push('rosso: il difetto non si vede'); continue; }
  const gk = m.filter(q => nomi.get(q.n).gk), campo = m.filter(q => !nomi.get(q.n).gk);
  if (m.length < 14 || unici !== m.length) g.push(`verde: compagni ${m.length}, diversi ${unici}`); if (eroi !== 1 || m.some(q => q.n === 'Marco Ferrante')) g.push('verde: eroe doppio o assente');
  if (gk.length !== 1 || !gk[0].maglia || campo.some(q => q.maglia === gk[0].maglia)) g.push(`verde: portiere ${gk.length}, maglia ${gk[0] && gk[0].maglia}`);
  const T = x.lista || []; if (T.length < 14 || T.some(q => q.num !== nomi.get(q.n).num || q.num === 9) || new Set(T.map(q => q.num)).size !== T.length) g.push('verde: numeri diversi dalla scheda Club'); }
await b.close(); srv.close(); if (g.length) { console.log('ROSSO parata-rosa-2452'); g.forEach(x => console.log('  · ' + x)); process.exit(1); } console.log('VERDE · rosso come atteso'); process.exit(0);
