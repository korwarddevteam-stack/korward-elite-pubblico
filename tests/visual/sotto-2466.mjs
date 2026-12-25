// [giro 2466 · PO-2693] Agente e Ufficio in sotto-schede (Antonio 25/12 «sono un po' un'accozzaglia di roba»).
// Verde (__CPM_G2466 sul banco): Agente = Procuratore · Contratto · Mercato, Ufficio = Conto · Staff · Proprieta'; ogni sotto-scheda
// mostra i suoi riquadri e nasconde quelli delle altre; nessuno scorrimento orizzontale; «Da fare ora» resta sopra le sotto-schede.
// Rosso (__CPM_NO_G2466): la colonna unica di prima, niente sotto-schede → il guardiano deve uscire ROSSO.
// Taglie 384x758 al 100% (telefono di Antonio) e 360x740 al 130%. CPM_FOTO=1 → out/sotto-2466/.
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const OUT = 'out/sotto-2466'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const ATTESE = [
  ['agente', 'Procuratore', ['proc2468', 'agente-chiedi'], ['contratto-v2', 'mercato1387', 'proc1387']],/* giro 2468: il procuratore e' un riquadro solo */
  ['agente', 'Contratto', ['contratto-v2'], ['proc2468', 'agente-chiedi', 'mercato1387']],
  ['agente', 'Mercato', ['mercato1387'], ['proc2468', 'contratto-v2']],
  ['ufficio', 'Conto', ['patrimonio303', 'invest24'], ['staff24-perkTrainer', 'beni24']],
  ['ufficio', 'Staff', ['staff24-perkTrainer'], ['patrimonio303', 'beni24', 'invest24']],
  ['ufficio', 'Propriet', ['accademia24', 'beni24'], ['patrimonio303', 'invest24', 'staff24-perkTrainer']],
];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[384, 758, 100], [360, 740, 130]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_G2466 = 1; if (r) window.__CPM_NO_G2466 = 1; }, ROSSO);
  await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  page.on('pageerror', e => errori.push(w + ': ' + e.message));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(pc => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}*{transition:none!important}`; document.head.appendChild(st); }, pc);
  for (const [tab, voce, si, no] of ATTESE) {
    await page.evaluate(t => window.__CPM_CAREER.goTab(t), tab); await sleep(900);
    const trovato = await page.evaluate(v => { const bt = [...document.querySelectorAll('.cpm-tabs40 button')].find(x => (x.innerText || '').includes(v)); if (!bt) return false; bt.click(); return true; }, voce);
    await sleep(700);
    const m = await page.evaluate(([si, no]) => {
      const vis = k => [...document.querySelectorAll(`[data-cpm="${k}"]`)].some(e => e.offsetParent && e.getBoundingClientRect().height > 0);
      const ora = document.querySelector('[data-cpm="agente198-ora"]'), tb = document.querySelector('.cpm-tabs40');
      return { manca: si.filter(k => !vis(k)), resta: no.filter(k => vis(k)), oriz: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        oraSopra: !ora || !tb || ora.getBoundingClientRect().bottom <= tb.getBoundingClientRect().top + 1 };
    }, [si, no]);
    const ok = trovato && !m.manca.length && !m.resta.length && m.oriz <= 0 && m.oraSopra;
    if (!ok) tutteVerdi = false;
    righe.push(`${w}/${pc}% ${tab} · ${voce}: sotto-scheda ${trovato ? 'trovata' : 'ASSENTE'} · mancano ${m.manca.join(',') || 'nessuno'} · di troppo ${m.resta.join(',') || 'nessuno'} · «Da fare ora» sopra ${m.oraSopra ? 'si' : 'NO'} · ${ok ? 'VERDE' : 'ROSSO'}`);
    if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}-${tab}-${voce}.png` });
  }
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] sotto-2466: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
