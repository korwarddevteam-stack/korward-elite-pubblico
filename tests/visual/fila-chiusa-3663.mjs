/* [giro 3663 · PO-3890] CHIUSA UNA SCENA, I SUOI VOLTI NON SI PREPARANO PIU'.
   Si apre la parata, si chiude appena si vede e non si apre altro (si torna alla Home). VERDE: dopo la chiusura non si comincia piu' di un volto della parata
   e la fila e' vuota entro 6 s. ROSSO (window.__CPM_NO_G3663): se ne cominciano almeno tre, e fino alla fine la scena chiusa resta in memoria.
   Si prova la strada di riserva (__CPM_NO_G3396, volti cotti sul telefono: senza rete o col file che non arriva); coi file gia' pronti la fila si svuota subito in tutti e due i bracci.
   Con un'altra scena aperta subito dopo non cambia niente: la fila da' gia' la precedenza a chi e' in scena (misurato, 12,7 contro 12,8 s).
   Uso: npm run fila-chiusa-3663 · CPM_BRACCIO=verde|rosso */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const src = (await import('node:fs')).readFileSync(new URL('./censimento-scene-1029.mjs', import.meta.url), 'utf8'), pezzo = src.slice(src.indexOf('const CLUB'), src.indexOf('const scelte'));
const { SCENE } = await import('data:text/javascript;base64,' + Buffer.from(pezzo + '\nexport {SCENE};').toString('base64'));
const BR = process.env.CPM_BRACCIO;
const srv = await startServer(), URLP = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html`;
async function braccio(rosso) {
  const b = await launchBrowser(), page = await (await b.newContext({ viewport: { width: 384, height: 758 } })).newPage(), err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 160))); await installCdnRoutes(page);
  await page.addInitScript(r => { Object.assign(window, { __CPM_GLB: true, __CPM_G2794: 1, __CPM_SCENE2569: 1, __CPM_NO_G3396: 1 }); if (r) window.__CPM_NO_G3663 = 1; }, rosso);
  await page.goto(URLP, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
  await page.evaluate(() => { document.getElementById('root').style.display = 'none';
    /* testimone: ogni ritratto letto dalla fila, con l'ora e la scena del corpo che lo chiede */
    window.__L = []; window.__fase = 1; const o = _turno496; _turno496 = (j, p) => { const f = window.__fase, w = q => { const e = { n: j._n3014, f, a: performance.now(), l: 0 }; window.__L.push(e); window.__E = e; j(q); }; w._n3014 = j._n3014; return o(w, p); }; const l = _leggi470; _leggi470 = function (...A) { if (window.__E) window.__E.l = 1; return l.apply(this, A); }; });
  const apri = n => page.evaluate(([comp, props]) => { const el = document.createElement('div'); el.id = 'b3663'; el.style.cssText = 'position:fixed;inset:0;background:#000;z-index:9999'; document.body.appendChild(el); window.__R = ReactDOM.createRoot(el); window.__T = performance.now();
    const f = () => {}; window.__R.render(React.createElement(typeof comp === 'string' ? eval(comp) : comp, { onDone: f, onClose: f, onFine: f, onContinue: f, onChiudi: f, ...props })); }, SCENE[n]);
  const visto = () => page.waitForFunction(() => !!document.querySelector('#b3663 canvas') && performance.now() - window.__T > 1500 && !_veloAttivo1029() && performance.now() - window.__T, null, { timeout: 60000, polling: 100 }).then(h => h.jsonValue());
  await apri('parata'); await visto();
  await page.evaluate(() => { window.__R.unmount(); document.getElementById('b3663').remove(); window.__fase = 2; window.__C = performance.now(); });
  await page.waitForFunction(() => !_TURNO496.vivo || performance.now() - window.__C > 20000, null, { timeout: 40000, polling: 200 });
  const R = await page.evaluate(() => ({ vecchi: window.__L.filter(e => e.f === 1 && e.a > window.__C && e.l).length, fila: +((performance.now() - window.__C) / 1000).toFixed(1) }));
  await b.close(); return { err, ...R };
}
const fa = [BR === 'rosso' ? null : false, BR === 'verde' ? null : true], [V, X] = await Promise.all(fa.map(r => r === null ? null : braccio(r))); srv.close(); let ok = true;
for (const [t, B] of [['verde', V], ['rosso', X]]) if (B) { const c = t === 'verde' ? B.vecchi <= 1 && B.fila <= 6 && !B.err.length : B.vecchi >= 3; ok = ok && c; console.log(`${c ? '✓' : '✗'} [${t}] volti della parata preparati dopo la chiusura: ${B.vecchi} · fila vuota dopo ${B.fila} s${B.err.length ? ' · ERRORI ' + B.err.join(' | ') : ''}`); }
console.log(`${ok ? 'VERDE' : 'ROSSO'} fila-chiusa-3663`); process.exit(ok ? 0 : 1);
