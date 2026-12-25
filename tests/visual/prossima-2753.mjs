/* [giro 2753 · PO-2980] Settimana della chiamata in prima squadra (fixture del giro 1579: Primavera, S1 settimana 8).
   Test critico 7.999.719: la card «Prossima» diceva «convocato in prima squadra: FC Pisano - FC Salernum 1919», sotto mostrava gli
   stemmi della partita della PRIMAVERA (FC Bruzio - FC Pisano) e il tasto diceva «Gioca vs FC Salernum 1919»; in piu' l'ordine della
   riga non guardava il campo (il pre-partita mette in casa chi gioca in casa).
   Verde (384x758 e 360x640 col testo +30%): i due nomi sotto gli stemmi sono la prima squadra e il suo avversario (quelli della
   chiamata), nell'ordine casa-fuori della chiamata; la pillola CASA/TRASFERTA e l'ordine della riga dicono lo stesso; nessun nome della
   Primavera nella card fuori dalla riga «La Primavera gioca senza di te».
   Rosso window.__CPM_NO_G2753 → DEVE cadere.  Uso: node prossima-2753.mjs [--rosso] */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const ROSSO = process.argv.includes('--rosso');
const ls0 = JSON.parse(fs.readFileSync(new URL('./fixtures/chiamata-1579.json', import.meta.url)));
const TAGLIE = [{ w: 384, h: 758, t: 0 }, { w: 360, h: 640, t: 30 }, { w: 384, h: 758, t: 0, fuori: true }];
/* il terzo caso e' la stessa chiamata giocata IN TRASFERTA (la convocazione salvata con isHome:false): e' l'ordine che la riga sbagliava */
const lsFuori = Object.fromEntries(Object.entries(ls0).map(([k, v]) => [k, typeof v === 'string' ? v.replace('"oppN":"FC Leonessa","isHome":true', '"oppN":"FC Leonessa","isHome":false') : v]));
if (lsFuori['cpm-v3'] === ls0['cpm-v3']) { console.log('fixture cambiata: convocazione non trovata'); process.exit(2); }
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const mot = []; let viste = 0;
try {
  for (const T of TAGLIE) {
    const ctx = await b.newContext({ viewport: { width: T.w, height: T.h }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, serviceWorkers: 'block' });
    const page = await ctx.newPage(); await installCdnRoutes(page); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
    await page.addInitScript(([ls, r, t]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G2753 = 1; localStorage.setItem('cpm-intro-seen', '1'); for (const k in ls) localStorage.setItem(k, ls[k]);
      if (t) document.addEventListener('DOMContentLoaded', () => { document.documentElement.style.webkitTextSizeAdjust = (100 + t) + '%'; document.documentElement.style.textSizeAdjust = (100 + t) + '%'; }); }, [T.fuori ? lsFuori : ls0, ROSSO, T.t]);
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }).catch(() => {});
    await page.getByText('CONTINUA →').first().click({ timeout: 90000 }).catch(() => {}); /* sul banco la carriera si riapre dal tasto, come al telefono */
    await page.waitForFunction(() => document.querySelector('[data-cpm="prossima-v2"]') && window.__CPM_CAREER, null, { timeout: 90000 }).catch(() => {}); await sleep(2500);
    const m = await page.evaluate(() => {
      const card = document.querySelector('[data-cpm="prossima-v2"]'); if (!card) return null;
      const ch = window.__CPM_CAREER.chiamata912 ? window.__CPM_CAREER.chiamata912() : null;
      const nomi = [...card.querySelectorAll('[data-cpm="squadra-nome106"]')].map(e => e.innerText.trim());
      const riga = (card.querySelector('[data-cpm="chiamata912-prossima"]') || {}).innerText || '';
      const pill = [...card.querySelectorAll('span')].map(e => e.innerText.trim()).find(t => /^(SETT\. \d+ · )?(CASA|TRASFERTA)$/i.test(t)) || '';
      const pv = window.__CPM_CAREER.snapshot(); const md = (pv.calendar || []).find(x => x.week === pv.week);
      return { ch, nomi, riga, pill, prim: md ? md.opponentName : null, testo: card.innerText.replace(/\s+/g, ' ') };
    });
    if (T.w === 384 && !T.fuori) await page.locator('[data-cpm="prossima-v2"]').screenshot({ path: `out/prossima-2753${ROSSO ? '-rosso' : ''}.png` }).catch(() => {});
    await ctx.close();
    const tag = `${T.w}x${T.h}${T.t ? '+' + T.t : ''}${T.fuori ? ' trasferta' : ''}`;
    if (!m || !m.ch || !/convocato in prima squadra/i.test(m.riga)) { console.log(`  ${tag}: non e' la settimana della chiamata`, JSON.stringify(m && { ch: m.ch, riga: m.riga })); continue; }
    viste++;
    const casa = m.ch.isHome ? m.ch.club : m.ch.opp, fuori = m.ch.isHome ? m.ch.opp : m.ch.club;
    const up = s => (s || '').toUpperCase();
    const p = [];
    if (!(m.nomi.length === 2 && up(m.nomi[0]) === up(casa) && up(m.nomi[1]) === up(fuori))) p.push(`stemmi «${m.nomi.join(' - ')}» invece di «${casa} - ${fuori}»`);
    if (!new RegExp((m.ch.isHome ? 'CASA' : 'TRASFERTA') + '$', 'i').test(m.pill)) p.push(`pillola «${m.pill}» con la chiamata ${m.ch.isHome ? 'in casa' : 'in trasferta'}`);
    if (!m.riga.includes(`${casa} - ${fuori}`)) p.push(`riga «${m.riga.slice(0, 90)}» non dice ${casa} - ${fuori}`);
    const fuoriRiga = m.testo.replace(m.riga.replace(/\s+/g, ' '), '');
    if (m.prim && fuoriRiga.toUpperCase().includes(up(m.prim).replace(/ PRIMAVERA$/, ''))) p.push(`nome della Primavera (${m.prim}) nella card`);
    if (err.length) p.push('errori: ' + err[0]);
    console.log(`  ${tag}: stemmi «${m.nomi.join(' - ')}» · pillola ${m.pill} · chiamata ${m.ch.club} vs ${m.ch.opp} ${m.ch.isHome ? 'casa' : 'fuori'} · Primavera vs ${m.prim} → ${p.length ? p.join(' · ') : 'ok'}`);
    if (p.length) mot.push(tag + ': ' + p.join(' · '));
  }
} finally { await b.close(); srv.close(); }
if (viste < TAGLIE.length) { console.log(`NON GIUDICATO: chiamata vista in ${viste} taglie su ${TAGLIE.length}`); process.exit(2); }
if (!ROSSO) { console.log(mot.length ? 'VERDE: CADE' : 'VERDE: PASSA'); process.exit(mot.length ? 1 : 0); }
console.log(mot.length ? 'ROSSO: CADE come atteso' : 'ROSSO: NON CADE'); process.exit(mot.length ? 0 : 1);
