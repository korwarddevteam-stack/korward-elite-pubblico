#!/usr/bin/env node
/* Sonda: la «grande sfida» delle formazioni (giro 3838) disegnata con dati diversi, fuori dalla partita, sopra la pagina vera.
   Varianti: Nazionale in finale, derby, coppa europea, Primavera, eroe in panchina, eroe assente (infortunato), eroe portiere,
   eroe difensore, zero presenze, nomi di club lunghi. W,H,TESTO=1 (+30%), OUT dir. Esce 1 se una variante sfora di lato,
   copre il tasto o lancia errori. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
const W = +(process.env.W || 360), H = +(process.env.H || 640), OUT = process.env.OUT || 'out/sfida3838', TESTO = process.env.TESTO || '';
fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); let esito = 0;
try {
  const mob = W < 900;
  const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: mob, hasTouch: mob, deviceScaleFactor: 2 }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await page.addInitScript(o => { window.__CPM_GLB = false; if (o.t) localStorage.setItem('cpm-testo-grande', o.t); if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: SAVE, t: TESTO });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(2500);
  const VAR = ['nazionale-finale', 'derby', 'europea', 'primavera', 'panchina', 'infortunato', 'portiere', 'difensore', 'zero-presenze', 'nomi-lunghi'];
  for (const v of VAR) {
    const r = await page.evaluate(async (v) => {
      document.getElementById('v3838')?.remove(); const host = document.createElement('div'); host.id = 'v3838';
      host.style.cssText = 'position:fixed;inset:0;overflow:auto;z-index:99999;background:#090c14;padding:8px;box-sizing:border-box';
      document.body.appendChild(host);
      const lega = CLUBS.filter(c => c.lg === CLUBS[0].lg);
      let home = lega[4] || lega[0], away = lega[6] || lega[1], lbl = home.lg, round = 'Giornata 12 di 34';
      if (v === 'nazionale-finale') { const N = (typeof NAT_CLUB_DATA !== 'undefined' && Object.values(NAT_CLUB_DATA)) || []; home = { ...lega[2], n: 'Italia', a: 'ITA', lg: 'Nazionale', c: '#1d4ed8', c2: '#ffffff', id: 'naz-ita' }; away = { ...lega[3], n: 'Germania', a: 'GER', lg: 'Nazionale', c: '#111111', c2: '#dc2626', id: 'naz-ger' }; lbl = 'Mondiale'; round = 'Finale'; }
      if (v === 'derby') { const k = Object.keys(DERBIES)[0]; const [x, y] = k.split('-'); home = CLUBS.find(c => c.id === x) || home; away = CLUBS.find(c => c.id === y) || away; }
      if (v === 'europea') { lbl = '⭐ Korward Champions Cup'; round = 'Ottavi di finale · andata'; away = CLUBS.find(c => c.lg !== home.lg) || away; }
      if (v === 'primavera') { home = { ...home, n: home.n + ' Primavera', isU18: true }; away = { ...away, n: away.n + ' Primavera', isU18: true }; lbl = 'Primavera 1'; }
      if (v === 'nomi-lunghi') { home = { ...home, n: 'Real Sporting Club Atlético de Villanueva del Río' }; away = { ...away, n: 'Società Polisportiva Unione Calcistica Borgomanero' }; }
      const ruolo = v === 'portiere' ? 0 : v === 'difensore' ? 1 : 3;
      const hr = generateTeamRoster(home, 3), ar = generateTeamRoster(away, 3);
      const pl = { name: 'Marco Vairetti', club: home, goals: v === 'zero-presenze' ? 0 : 6, assists: v === 'zero-presenze' ? 0 : 3, matches: v === 'zero-presenze' ? 0 : 14, season: 3 };
      const rows = (r) => rosterRows(r.map((p, i) => ({ ...p, num: p.num || i + 1 })));
      let hRows = rows(hr); const aRows = rows(ar);
      if (v !== 'infortunato' && v !== 'panchina') { const R = hRows[ruolo === 0 ? hRows.length - 1 : ruolo === 1 ? hRows.length - 2 : 0]; R[0] = { ...R[0], name: pl.name, num: 10 }; }
      const root = ReactDOM.createRoot(host);
      root.render(React.createElement(Scena3838, { tipo: 'b', homeTeam: home, awayTeam: away, player: pl, hRows, aRows, homeKit: home.c, awayKit: away.c, lbl, round, onContinue: () => {}, onSkip: () => {}, onBack: () => {}, tinta: null, panca: v === 'panchina' }));
      await new Promise(r => setTimeout(r, 2600));
      const t = [...host.querySelectorAll('button')].find(x => /INGRESSO IN CAMPO/i.test(x.innerText)); const tr = t && t.getBoundingClientRect();
      const fuori = [...host.querySelectorAll('*')].filter(e => { const q = e.getBoundingClientRect(); return q.width > 0 && (q.right > innerWidth + 1 || q.left < -1); }).length;
      return { v, sw: host.scrollWidth, cw: host.clientWidth, fuori, tasto: tr ? Math.round(tr.bottom) : -1, H: innerHeight, cornice: getComputedStyle(host.querySelector('[data-cpm="scontro3838"]')).boxShadow !== 'none', duello: !!host.querySelector('[data-cpm="duello3838"]') };
    }, v);
    await sleep(1500);
    fs.writeFileSync(`${OUT}/${v}-${W}${TESTO ? '-t' + TESTO : ''}.png`, await page.screenshot());
    const ok = r.sw <= r.cw + 1 && r.fuori === 0 && r.tasto > 0 && r.tasto <= r.H + 1;
    if (!ok) esito = 1;
    console.log((ok ? 'ok   ' : 'NO   ') + JSON.stringify(r));
  }
  console.log('errori di pagina', errs.length, errs.slice(0, 3).join(' | '));
  if (errs.length) esito = 1;
} finally { await b.close(); srv.close(); }
process.exit(esito);
