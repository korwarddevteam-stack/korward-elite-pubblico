#!/usr/bin/env node
/* [giro 4078] FOTO (strumento, non guardiano): le domande nuove piu' lunghe (pre partita con l'aggancio, post partita, TV del club)
   nella finestra dell'intervista a 360 e 412 px, testo normale e grande (zoom 1,15), grafica del telefono (__CPM_G2794=1).
   Per ogni foto dice se la domanda si legge intera (nessun taglio, dentro lo schermo). Uso: node foto-interviste-4078.mjs <cartella> */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const DIR = process.argv[2] || './out/foto-4078'; fs.mkdirSync(DIR, { recursive: true });
const SAVE = { phase: 'career', player: { name: 'Marco Prova', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 3, week: 20, age: 22, ovr: 80, tutorialDone: true, goals: 12, assists: 7,
  club: { id: 'juve', n: 'Torino Athletic', a: 'TAT', p: 95, c: '#f5f5f5', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' },
  stats: { 'velocità': 80, tecnica: 80, fisico: 78, 'mentalità': 80, tiro: 82, passaggio: 79, dribbling: 80, posizionamento: 80 },
  form: 70, morale: 72, fatigue: 10, contract: { duration: 6, wage: 9000, expiresAtSeason: 9 } } };
const srv = await startServer(); const b = await launchBrowser(); const esiti = [];
for (const [W, H] of [[360, 780], [412, 838]]) for (const z of [1, 1.15]) {
  const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2 }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 120)));
  await page.addInitScript(s => { window.__CPM_GLB = false; window.__CPM_G2794 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, SAVE);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  if (z !== 1) await page.evaluate(z => document.documentElement.style.setProperty('zoom', String(z)), z);
  const casi = await page.evaluate(() => {
    const lungo = L => L.slice().sort((a, b) => b.q.length - a.q.length)[0];
    const fill = q => ({ ...q, q: q.q.replace(/\{n\}/g, '12').replace(/\{ex\}/g, 'Davide Ferraresi') });
    const lead = AGG4078.serieGol[0].slice().sort((a, b) => b.length - a.length)[0].replace(/\{n\}/g, '4');
    const gen = lungo(IV_PRE4078.filter(q => !q.pv4078));
    return [
      { k: 'pre', ctx: 'prematch', q: { ...gen, q: lead + ' ' + gen.q }, paper: NEWSPAPERS[0] },
      { k: 'post', ctx: 'win', q: fill(lungo(IV_POST4078)), paper: NEWSPAPERS[1] },
      { k: 'tv', ctx: 'weekly', q: fill(lungo(IV_TV4078)), paper: { id: 'tv4078', tv4078: 1, name: 'Radio Torino Athletic', short: 'Radio', color: '#f5f5f5', e: '📻', tone: 'casa' } } ];
  });
  for (const c of casi) {
    await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await sleep(400);
    await page.evaluate(c => window.__CPM_CAREER.forceIv1660(c.q, c.paper, c.ctx), c); await sleep(2200);
    const m = await page.evaluate(t => { const els = [...document.querySelectorAll('body *')].filter(e => e.children.length === 0 && !/^(SCRIPT|STYLE|TEMPLATE)$/.test(e.tagName) && e.getClientRects().length > 0 && (e.textContent || '').replace(/\s+/g, ' ').includes(t.slice(0, 30)));
      if (!els.length) return { trovata: false }; const e = els[0], r = e.getBoundingClientRect(), cs = getComputedStyle(e);
      const perche = [e.scrollWidth > e.clientWidth + 1 && 'largo', e.scrollHeight > e.clientHeight + 1 && cs.overflowY !== 'visible' && 'alto', cs.textOverflow === 'ellipsis' && 'puntini', cs.webkitLineClamp && cs.webkitLineClamp !== 'none' && 'righe', !e.textContent.replace(/\s+/g, ' ').includes(t.replace(/\s+/g, ' ')) && 'testo'].filter(Boolean), tagliata = perche.length > 0;
      return { trovata: true, tx: e.textContent.slice(0, 200), tagliata, perche, dentro: r.left >= 0 && r.right <= innerWidth + 1 && r.top >= 0, fs: parseFloat(cs.fontSize) }; }, c.q.q);
    const f = `${DIR}/${c.k}-${W}-${z === 1 ? 'normale' : 'grande'}.png`; await page.screenshot({ path: f });
    esiti.push({ f, ...m, q: c.q.q }); console.log(`${c.k} ${W}px ${z === 1 ? 'normale' : 'grande'}: ${m.trovata ? (m.tagliata ? 'TAGLIATA ' + m.perche.join('+') + ' [' + m.tx + ']' : 'intera') + (m.dentro ? '' : ' (fuori schermo)') : 'non trovata'} · ${f}`);
  }
  if (pe.length) console.log('errori di pagina:', pe.slice(0, 3)); await ctx.close();
}
await b.close(); srv.close();
const male = esiti.filter(x => !x.trovata || x.tagliata || !x.dentro); console.log(male.length ? `${male.length} foto con la domanda non intera` : 'tutte le domande intere'); process.exit(male.length ? 1 : 0);
