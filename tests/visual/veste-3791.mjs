/* [giro 3791 · PO-4018] LA SCENA APERTA SUBITO SI VESTE A PEZZI. Una scena 3D della settimana toccata prima che fosse preparata vestiva tutti in un colpo sotto il caricamento: pagina immobile, «Salta» muto.
   Quattro prove, scena aperta diretta (niente preparazione dietro la Home), stesso salvataggio, stessi bracci:
   P il pezzo piu' lungo del vestire e' al massimo il 60% del vestire tutto insieme (confronto fra bracci, non un tetto in ms) · I le persone sono le stesse (numero dei corpi)
   V finche' ci si veste la schermata di attesa resta su (mai una scena a meta') · S chiusa a meta' vestizione non lascia attese aperte.
   Uso: npm run veste-3791 · il braccio rosso e' __CPM_NO_G3791, dentro la stessa corsa. CPM_ROSSO=1 lo mette al posto del verde: deve uscire rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const CPU = +(process.env.CPM_CPU || 2), QUOTA = 0.6, ROSSO = process.env.CPM_ROSSO === '1', testo = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const srv = await startServer(), b = await launchBrowser(), ko = [], ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
async function apri(rosso, meta) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'night', __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_SCENE2569: 1 }, r ? { __CPM_NO_G3791: 1 } : {}); try { localStorage.setItem('cpm-v3', s); } catch (e) {} }, [testo, rosso]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!window.__CPM_P2569, null, { timeout: 90000 }); await sleep(3000);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const r = await page.evaluate(([s, meta]) => new Promise(fine => {
    const p = JSON.parse(s).player, e = document.createElement('div'); e.style.cssText = 'position:fixed;inset:0;z-index:99999'; document.body.appendChild(e); const R = ReactDOM.createRoot(e), t = performance.now(); let scoperta = 0, visti = 0, su = 0;
   
    R.render(React.createElement(window.__CPM_P2569.Scelta, { sc: { fam: 'staff', k: 'trainer2', variante: 0, tipo: 'trainer', liv: 2 }, player: p, onFine: () => {} }));
    const iv = setInterval(() => { const S = window.__CPM_S2576 || {}, veste = !!S.v3791, q = performance.now() - t; if (_veloAttivo1029()) su = 1; if (veste) { visti++; if (!_veloAttivo1029()) scoperta++; }
      if (meta && veste) { clearInterval(iv); R.unmount(); e.remove(); setTimeout(() => fine({ aperte: _TIENI1521, veste: _VESTE3791, visti }), 4000); return; }
      if (S.pronta && su && !_veloAttivo1029() && !_TIENI1521 || q > 90000) { clearInterval(iv); const W = (window.__CPM_W1521 || {}).staff3575;
        fine({ s: +(q / 1000).toFixed(1), corpi: S.corpi | 0, pronta: !!S.pronta, pezzi: W ? W.pezzi : 1, ms: W ? W.mx : S.fiato3575 || S.fiato3549 || 0, scoperta, visti, err: S.errStaff || '' }); } }, 10); }), [testo, meta]);
  await ctx.close(); return { ...r, errori: err };
}
try {
  const v = await apri(ROSSO, false), r = await apri(true, false);
  console.log('  misure', JSON.stringify(v), JSON.stringify(r));
  ok('P', v.pezzi > 2 && r.pezzi === 1 && r.ms > 0 && v.ms <= QUOTA * r.ms, `vestire: pezzo piu' lungo ${v.ms} ms in ${v.pezzi} pezzi, tutto insieme ${r.ms} ms (massimo ${QUOTA})`);
  ok('I', v.pronta && r.pronta && v.corpi > 0 && v.corpi === r.corpi && !v.errori.length && !v.err, `corpi ${v.corpi}/${r.corpi}, pronte ${v.pronta}/${r.pronta}, aperta dopo ${v.s}/${r.s} s${v.errori.length ? ' · ' + v.errori[0] : ''}`);
  ok('V', v.visti > 0 && v.scoperta === 0, `letture durante il vestire ${v.visti}, con la scena scoperta ${v.scoperta}`);
  if (!ROSSO) { const m = await apri(false, true); ok('S', m.visti > 0 && m.aperte === 0 && m.veste === 0 && !m.errori.length, `chiusa a meta' vestizione: attese rimaste ${m.aperte}, vestizioni rimaste ${m.veste}${m.errori.length ? ' · ' + m.errori[0] : ''}`); }
} catch (e) { ko.push('sonda'); console.log('  ✗ errore della sonda: ' + String(e && e.message || e).slice(0, 300)); }
await b.close(); srv.close(); console.log(ko.length ? `FAIL ${ko.join()}` : 'PASS la scena aperta subito si veste a pezzi'); process.exit(ko.length ? 1 : 0);
