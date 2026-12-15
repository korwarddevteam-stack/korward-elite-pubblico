#!/usr/bin/env node
/* [giro 984 · PO-1035, scelta del PO 15/12 «Il procuratore passa davanti»] GUARDIANO: la chiamata del procuratore («Il confronto»
   trimestrale e «Il primo incontro») compare subito anche quando l'impulso della settimana o la verifica del mister sono gia' aperti;
   quelle due finestre si nascondono finche' la scena e' aperta e TORNANO a scena chiusa (slittano, non si perdono).
   VERDE: con il blocco aperto, la scena del procuratore c'e', il blocco no; chiusa la scena, il blocco e' di nuovo li'.
   ROSSO (__CPM_NO_G984, la fila di prima): la scena non compare, il blocco resta.
   Uso: node procuratore-984.mjs   (CPM_SOLO=verde|rosso un braccio) */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const BRACCI = process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso'];
const SC = { confronto: '[data-cpm="confronto23"]', incontro: '[data-cpm="procuratore23"]' };
const BL = { impulso: '[data-cpm="settimana23"]', verifica: 'TXT:verifica' };
const srv = await startServer(); const b = await launchBrowser();
async function giro(braccio, blocco, scena) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(s => { window.__CPM_GLB = true; if (s.r === 'rosso') window.__CPM_NO_G984 = 1; try { localStorage.setItem('cpm-v3', JSON.stringify(s.s)); } catch (e) {} }, { r: braccio, s: save });
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  const pres = sel => page.evaluate(s => s === 'TXT:verifica' ? /VERIFICA TRIMESTRALE/i.test(document.body.innerText) : !!document.querySelector(s), sel);
  const base = await page.evaluate(sc => { const C = window.__CPM_CAREER; const p = C.get();
    const ag = window.agentHirePatch({ ...p, bankBalance: 1e7 }, 0, null);
    C.patch({ hasAgent: sc === 'confronto', agent: sc === 'confronto' ? ag.agent : null, agentInit: { open: false }, agentHint: null, coachPact: null, agentCheckin: { due: false }, bankBalance: 1e7 });
    return true; }, scena);
  await sleep(500);
  const ap = await page.evaluate(bl => { const C = window.__CPM_CAREER; if (bl === 'impulso') return C.apriImpulso('wi_ristorante_socio'); return !!C.apriVerifica421(); }, blocco); await sleep(1200);
  const bloccoAperto = await pres(BL[blocco]);
  await page.evaluate(sc => { const C = window.__CPM_CAREER; const p = C.get(); if (sc === 'confronto') C.patch({ agentCheckin: { due: true, s: p.season || 1, w: p.week || 1 } }); else C.apriIntro253(); }, scena);
  await sleep(1500);
  const scenaVista = await pres(SC[scena]), bloccoVisto = await pres(BL[blocco]);
  /* si chiude la scena: si preme il primo pulsante finche' sparisce (max 8 passi) */
  let chiusa = false;
  for (let i = 0; i < 8 && !chiusa && scenaVista; i++) {
    await page.evaluate(sel => { const e = document.querySelector(sel); const k = e && e.closest('.cpm-rise'); const bs = k ? [...k.querySelectorAll('button')].filter(x => x.textContent.trim() !== '×') : []; if (bs[0]) bs[0].click(); }, SC[scena]);
    await sleep(900); chiusa = !(await pres(SC[scena]));
  }
  const bloccoTornato = scenaVista ? await pres(BL[blocco]) : null;
  await ctx.close();
  return { ap, bloccoAperto, scenaVista, bloccoVisto, chiusa, bloccoTornato };
}
const esito = {}; const g = [];
for (const br of BRACCI) for (const bl of Object.keys(BL)) for (const sc of Object.keys(SC)) { const k = `${br}:${bl}+${sc}`; esito[k] = await giro(br, bl, sc); console.log(k, JSON.stringify(esito[k])); }
await b.close(); srv.close();
for (const [k, e] of Object.entries(esito)) {
  if (!e.bloccoAperto) { g.push(`${k}: il blocco non si apre da solo (${JSON.stringify(e.ap)}): prova cieca`); continue; }
  if (k.startsWith('verde')) {
    if (!e.scenaVista) g.push(`${k}: la scena del procuratore non passa davanti`);
    if (e.bloccoVisto) g.push(`${k}: il blocco resta visibile sotto/sopra la scena`);
    if (e.scenaVista && !e.chiusa) g.push(`${k}: la scena non si chiude (prova incompleta)`);
    if (e.chiusa && !e.bloccoTornato) g.push(`${k}: chiusa la scena il blocco non torna (perso)`);
  } else { if (e.scenaVista) g.push(`${k}: col rosso la scena compare lo stesso: il rosso non morde`); }
}
if (g.length) { console.log('❌ procuratore-984'); g.forEach(x => console.log('  · ' + x)); process.exit(1); }
console.log('✅ procuratore-984 verde: il procuratore passa davanti a impulso e verifica, che tornano a scena chiusa; il rosso __CPM_NO_G984 riporta la fila di prima');
