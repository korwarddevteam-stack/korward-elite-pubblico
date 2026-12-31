#!/usr/bin/env node
/* [bug 30/12 · foto di Antonio, Derby MCR-MCH] GUARDIANO «il colore di un club resta il suo» — `npm run colori-club-3012`.
   La tavolozza unica del giro 2943 rimappa i colori scritti a mano negli stili (azzurrini e gialli → oro). Ma il colore di un club non e' scritto
   a mano: MCH (#93c5fd) usciva giallo nell'intestazione e nel possesso, azzurro nello stemma e nelle pedine. Pagina del banco, nessuna partita:
   per OGNI colore di club e nazionale (c e c2) si disegna un riquadro con quel colore come fondo e come bordo, e si legge il colore calcolato.
     verde: tutti identici al colore del club; e i colori a mano che NON sono di nessun club restano rimappati (la tavolozza 2943 vive ancora);
     rosso window.__CPM_NO_GCLUB3012: i colori dei club tornano rimappati (almeno uno diverso). Uscita 0 solo se verde E rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser(), ko = [];
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
async function misura(rosso) {
  const page = await b.newPage(); await installCdnRoutes(page);
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_GCLUB3012 = 1; });
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => typeof CLUBS !== 'undefined' && typeof NAT_CLUB_DATA !== 'undefined' && window.React && window.ReactDOM, null, { timeout: 90000 });
  const r = await page.evaluate(async () => {
    const hex = h => { const s = String(h).replace('#', ''); const f = s.length === 3 ? s.split('').map(c => c + c).join('') : s; return 'rgb(' + [0, 2, 4].map(i => parseInt(f.slice(i, i + 2), 16)).join(', ') + ')'; };
    const col = new Set(); for (const c of CLUBS) { if (c && c.c) col.add(c.c.toLowerCase()); if (c && c.c2) col.add(c.c2.toLowerCase()); }
    for (const d of Object.values(NAT_CLUB_DATA)) { if (d && d.c) col.add(d.c.toLowerCase()); if (d && d.c2) col.add(d.c2.toLowerCase()); }
    const L = [...col].filter(h => /^#[0-9a-f]{3}([0-9a-f]{3})?$/.test(h)); const host = document.createElement('div'); document.body.appendChild(host);
    const altri = ['#bfdbfe', '#c4b5fd', '#fcd34d'].filter(h => !col.has(h));/* colori a mano della tavolozza 2943 che non sono di nessun club */
    const R = ReactDOM.createRoot(host); R.render(React.createElement('div', null, [...L, ...altri].map(h => React.createElement('div', { key: h, 'data-h': h, style: { background: h, border: '2px solid ' + h, width: 4, height: 4 } }))));
    await new Promise(r => setTimeout(r, 400));
    const diversi = [], fermi = [];
    for (const el of host.querySelectorAll('[data-h]')) { const h = el.getAttribute('data-h'), cs = getComputedStyle(el), atteso = hex(h);
      const same = cs.backgroundColor === atteso && cs.borderTopColor === atteso;
      if (altri.includes(h)) { if (same) fermi.push(h); } else if (!same) diversi.push(h + ' → ' + cs.backgroundColor + '/' + cs.borderTopColor); }
    R.unmount(); host.remove(); return { n: L.length, diversi, altri: altri.length, fermi };
  });
  await page.close(); return r;
}
try {
  const v = await misura(false), r = await misura(true);
  ok('club', v.n > 50 && v.diversi.length === 0, `${v.n} colori di club e nazionali: ${v.diversi.length} cambiati dalla tavolozza${v.diversi.length ? ' · ' + v.diversi.slice(0, 6).join(' · ') : ''}`);
  ok('tavolozza', v.altri > 0 && v.fermi.length === 0, `i colori a mano che non sono di nessun club restano rimappati (${v.altri - v.fermi.length}/${v.altri})`);
  ok('rosso', r.diversi.length > 0, `col rosso ${r.diversi.length} colori di club rimappati (es. ${r.diversi.slice(0, 3).join(' · ')})`);
} catch (e) { ko.push('sonda'); console.log('  ✗ errore della sonda: ' + String(e && e.message || e).slice(0, 300)); }
await b.close(); srv.close(); console.log(ko.length ? `FAIL ${ko.join()}` : 'PASS il colore di un club resta il suo'); process.exit(ko.length ? 1 : 0);
