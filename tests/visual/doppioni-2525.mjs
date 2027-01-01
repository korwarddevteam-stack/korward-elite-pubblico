#!/usr/bin/env node
/* [giro 2525 · PO-2752] doppioni di Agente e Ufficio (sotto-schede del giro 2466) + compiti col testo grande (giro 2523 · PO-2750).
   Verde: il nome del procuratore una volta sola nel suo riquadro, niente «Lo scegli in…», profili d'investimento scritti una volta,
   nessun «non attivo» sulle righe del preparatore spento; a 360 px testo 200% nessun compito esce dal suo tasto.
   Rosso (__CPM_NO_G2525A + __CPM_NO_G2523): deve ricadere su almeno tre controlli. Uscita 0 = verde passa e rosso cade. */
import fs from 'node:fs';
import path from 'node:path';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep, ROOT } = await import('./lib/harness.mjs');
import { SAVE, INIT } from './lib/banco-g0.mjs';
const OUT = path.join(ROOT, 'tests/visual/out/doppioni-2525'); fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function apri(rosso, w, h, ts) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  const save = JSON.parse(JSON.stringify(SAVE)); save.player.bankBalance = Math.max(save.player.bankBalance || 0, 200000); delete save.player.invest24;
  await page.addInitScript(INIT, { seme: 2525, tema: 'chiaro', rossi: [], save });
  await page.addInitScript(([r, t]) => { window.__CPM_G2466 = 1; if (r) { window.__CPM_NO_G2525A = true; window.__CPM_NO_G2523 = true; }
    document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = `html{-webkit-text-size-adjust:${t}%!important;text-size-adjust:${t}%!important}`; document.head.appendChild(s); }); }, [rosso, ts]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  await sleep(1200); try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (_e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (_e) {} await sleep(400);
  await page.evaluate(() => { const p = window.__CPM_CAREER.get(); if (!p.agent) { const q = agentHirePatch({ ...p, bankBalance: (p.bankBalance || 0) + 50000 }, 0, null); window.__CPM_CAREER.patch({ agent: q.agent, agentName: q.agentName }); } }); await sleep(500);/* il salvataggio di prova non ha procuratore */
  return page;
}
async function sotto(page, tab, sub) {
  await page.evaluate(t => window.__CPM_CAREER.goTab(t), tab); await sleep(500);
  const ok = await page.evaluate(l => { const b = [...document.querySelectorAll('[role=tab],button')].find(e => (e.textContent || '').replace(/\s+/g, ' ').trim().endsWith(l) && e.getBoundingClientRect().height > 0); if (!b) return false; b.click(); return true; }, sub);
  await sleep(600); return ok;
}
const testo = page => page.evaluate(() => (document.querySelector('.cpm-scroll') || document.body).innerText);
async function braccio(rosso) {
  const r = { nome: null, ng: [] };
  const page = await apri(rosso, 384, 758, 130);
  const nome = await page.evaluate(() => { const p = window.__CPM_CAREER.get(); return p && (p.agentName || (p.agent && p.agent.name)) || null; });
  if (!await sotto(page, 'agente', 'Procuratore') && !await sotto(page, 'agente', 'Procuratrice')) r.ng.push('Procuratore non trovato');/* giro 4098: con una procuratrice la scheda si chiama «Procuratrice» */
  const m = await page.evaluate(() => { const n = document.querySelector('[data-cpm=nomeproc2525]'); if (!n) return null; const nome = n.textContent.trim(); let c = n; while (c && !/ ti dice/i.test(c.innerText || '')) c = c.parentElement; if (!c) return null; const parti = nome.split(' '); const t = c.innerText.toLowerCase(); return { nome, volte: Math.max(...parti.filter(x => x.length > 2).map(x => t.split(x.toLowerCase()).length - 1)) }; });
  r.nome = m && m.nome; r.nomeRiq = m ? m.volte : null;
  const tA = await testo(page);
  r.loScegli = /Lo scegli in/.test(tA) ? 1 : 0;
  try { await page.evaluate(() => { const n = document.querySelector('[data-cpm=nomeproc2525]'); const s = document.querySelector('.cpm-scroll'); if (n && s) s.scrollTop += n.getBoundingClientRect().top - 180; }); await sleep(400); } catch (_e) {}
  await page.screenshot({ path: path.join(OUT, `${rosso ? 'rosso' : 'verde'}-procuratore.png`) });
  if (!await sotto(page, 'ufficio', 'Conto')) r.ng.push('Conto non trovato');
  const tC = await testo(page); r.prudente = tC.split('Prudente').length - 1;
  try { const n = page.locator('[data-cpm=invest24]'); await n.scrollIntoViewIfNeeded(); await sleep(300); await n.screenshot({ path: path.join(OUT, `${rosso ? 'rosso' : 'verde'}-investimento.png`) }); } catch (_e) { r.ng.push('investimento non fotografato'); }
  if (!await sotto(page, 'ufficio', 'Staff')) r.ng.push('Staff non trovato');
  const tS = await testo(page); r.nonAttivo = tS.split('non attivo').length - 1;
  await page.close();
  const p2 = await apri(rosso, 360, 758, 200);
  if (!await sotto(p2, 'agente', 'Procuratore')) await sotto(p2, 'agente', 'Procuratrice');
  r.compiti = await p2.evaluate(() => { const g = document.querySelector('[data-cpm=compiti2523]') || [...document.querySelectorAll('[data-cpm^="agente198-compito-"]')].map(b => b.parentElement)[0]; if (!g) return null; let n = 0;
    for (const b of g.querySelectorAll('button')) { const rb = b.getBoundingClientRect(); for (const s of b.querySelectorAll('span')) { if (s.children.length) continue; const rs = s.getBoundingClientRect(); if (rs.width && (rs.right > rb.right + 1 || rs.left < rb.left - 1 || s.scrollWidth > s.clientWidth + 1)) { n++; break; } } } return n; });
  await p2.screenshot({ path: path.join(OUT, `${rosso ? 'rosso' : 'verde'}-compiti-360-200.png`) });
  await p2.close();
  return r;
}
const V = await braccio(false), R = await braccio(true);
const giudica = (x, verde) => { const k = []; if (x.nomeRiq == null) k.push('nome non misurato'); else if (x.nomeRiq > 1) k.push(`nome ×${x.nomeRiq}`);
  if (x.loScegli) k.push('«Lo scegli in» presente'); if (x.prudente > 1) k.push(`profili ×${x.prudente}`); if (x.prudente === 0) k.push('profili non visti');
  if (x.nonAttivo > 0) k.push(`«non attivo» ×${x.nonAttivo}`); if (x.compiti == null) k.push('compiti non visti'); else if (x.compiti > 0) k.push(`compiti fuori dal tasto ×${x.compiti}`); return k.concat(x.ng); };
const kv = giudica(V), kr = giudica(R);
console.log('verde', JSON.stringify(V), '→', kv.join(' · ') || 'ok');
console.log('rosso', JSON.stringify(R), '→', kr.join(' · ') || 'ok');
const passa = kv.length === 0, cade = kr.filter(s => !/non (misurato|visti|trovato)/.test(s)).length >= 3;
console.log(`ESITO doppioni-2525: VERDE ${passa ? 'PASSA' : 'NO'} · ROSSO ${cade ? 'CADE' : 'NON CADE'}`);
await browser.close(); srv.close(); process.exit(passa && cade ? 0 : 1);
