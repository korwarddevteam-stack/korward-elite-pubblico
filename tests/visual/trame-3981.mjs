#!/usr/bin/env node
/* [giri 3981-3982 · PO-4208-4209, Antonio 31/12 00:15 «Errore caricamento scena 3d»] GUARDIANO: IL TELEFONO BUTTA LA GRAFICA, LE SCENE RESTANO INTERE.
   Passando a un'altra app Android chiude il processo grafico del browser: i <canvas> 2D gia' dipinti (volti, maglie, arredi) si svuotano e il gioco li riusava vuoti. Qui il processo si chiude
   davvero (Browser.crashGpuProcess): WEBGL_lose_context non basta, le tele 2D restano piene. La scena resta ferma al secondo 3 (?cpmtest=1), con la rete del 3D accesa.
     APERTA    spogliatoio aperto, perdita: nessuna trama vuota, quadro non piu' scuro di prima
     RIAPERTA  chiuso, perdita, riaperto: nessuna trama vuota (volti compresi) e la rete non interviene
     PAGINA    una tela creata dal codice e' una OffscreenCanvas; 'CANVAS' resta un elemento della pagina
     ROSSO     __CPM_NO_G3981 + __CPM_NO_G3982: trame vuote e quadro nero (il difetto di Antonio)
     RETE      solo __CPM_NO_G3981: la grafica si perde mentre la scena si prepara: non si scopre e va avanti da sola con «Salta»
   Uso: npm run trame-3981 · CPM_FOTO=<cartella> salva i quadri */
import fs from 'node:fs'; import path from 'node:path';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const src = fs.readFileSync(new URL('./censimento-scene-1029.mjs', import.meta.url), 'utf8'), pezzo = src.slice(src.indexOf('const CLUB'), src.indexOf('const scelte'));
const { SCENE } = await import('data:text/javascript;base64,' + Buffer.from(pezzo + '\nexport {SCENE};').toString('base64'));
const srv = await startServer(); let ec = 0; const dico = (ok, t) => { if (!ok) ec = 1; console.log(`  ${ok ? '✓' : '✗'} ${t}`); };
async function giro(nome, no) { const b = await launchBrowser(), page = await (await b.newContext({ viewport: { width: 384, height: 758 } })).newPage(), o = {}; const err = []; page.on('pageerror', e => err.push(e.message.slice(0, 120)));
  try { await installCdnRoutes(page); await page.addInitScript(no => { window.__CPM_GLB = true; window.__CPM_FERMA854 = 3; window.__CPM_RETE3707 = 1; for (const k of no) window[k] = 1; }, no);
    await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
    await page.evaluate(() => { document.getElementById('root').style.display = 'none'; });
    o.tela = await page.evaluate(() => [document.createElement('canvas') instanceof OffscreenCanvas, document.createElement('CANVAS') instanceof HTMLElement, document.createElement('canvas') instanceof HTMLCanvasElement, /^data:image\/png/.test(document.createElement('canvas').toDataURL())].join());
    o.elenchi = await page.evaluate(() => { const f = no => { window.__CPM_NO_G3982B = no; const x = { numeri: [[1, 2], [3, 'a']], corpi: [[new THREE.Object3D()]] }; _spoglia2482(x); return [!!x.numeri, !!x.corpi].join(); }; const r = [f(0), f(1)]; window.__CPM_NO_G3982B = 0; return r.join(' / '); });
    const apri = () => page.evaluate(([comp, props]) => { const el = document.createElement('div'); el.id = 'b3981'; el.style.cssText = 'position:fixed;inset:0;background:#000;z-index:9999'; document.body.appendChild(el); const f = () => {}; window.__SALTI = 0; el.addEventListener('click', e => { if (/^Salta/.test((e.target.closest('button') || {}).textContent || '')) window.__SALTI++; }, true);
      window.__RR = ReactDOM.createRoot(el); window.__RR.render(React.createElement(eval(comp), { ...props, onDone: f, onClose: f, onFine: f, onContinue: f, onChiudi: f })); }, SCENE.spogliatoio);
    const vista = () => page.waitForFunction(() => { const c = document.querySelector('#b3981 canvas'), r = c && [..._R3707].filter(x => x.domElement === c).pop(); return !!r && (r.__n3707 | 0) >= 20 && r.__velo1029.fatto; }, null, { timeout: 120000, polling: 200 });
    const conta = () => page.evaluate(() => { const c = document.querySelector('#b3981 canvas'), r = [..._R3707].filter(x => x.domElement === c).pop(), T = new Set(); for (const s of r.__velo1029.S3398 || []) s.traverseVisible(m => { if (m.isMesh) for (const x of [].concat(m.material)) if (x && !x.transparent && !(x.alphaTest > 0) && x.map && x.map.image) T.add(x.map.image); }); const L = [...T]; return [L.length, L.filter(_vuota3982).length]; });
    const luce = async n => { const p = await page.locator('#b3981').screenshot(); if (process.env.CPM_FOTO) fs.writeFileSync(path.join(process.env.CPM_FOTO, `trame-${nome}-${n}.png`), p); return page.evaluate(async u => { const i = new Image(); i.src = u; await i.decode(); const c = document.createElement('CANVAS'); c.width = 48; c.height = 96; const x = c.getContext('2d'); x.drawImage(i, 0, 0, 48, 96); const d = x.getImageData(0, 0, 48, 96).data; let k = 0; for (let j = 0; j < d.length; j += 4) if (d[j] + d[j + 1] + d[j + 2] < 45) k++; return Math.round(100 * k / (48 * 96)); }, 'data:image/png;base64,' + p.toString('base64')); };
    const cdp = await b.newBrowserCDPSession(), perdi = async () => { await cdp.send('Browser.crashGpuProcess').catch(() => {}); await sleep(300); };
    const torna = async () => { await page.waitForFunction(() => { const c = document.querySelector('#b3981 canvas'), r = c && [..._R3707].filter(x => x.domElement === c).pop(); if (!r || r.getContext().isContextLost()) return false; if (window.__n3981 === undefined) window.__n3981 = r.__n3707; return r.__n3707 >= window.__n3981 + 3; }, null, { timeout: 60000, polling: 100 }); };
    if (nome === 'rete') { await apri(); await page.waitForFunction(() => { const c = document.querySelector('#b3981 canvas'), r = c && [..._R3707].filter(x => x.domElement === c).pop(); let n = 0; if (r) for (const s of r.__velo1029.S3398 || []) s.traverseVisible(m => { if (m.isMesh && m.material && m.material.map && m.material.map.image) n++; }); return n >= 25; }, null, { timeout: 90000, polling: 50 });
      o.velo = await page.evaluate(() => { const c = document.querySelector('#b3981 canvas'), r = [..._R3707].filter(x => x.domElement === c).pop(); return !r.__velo1029.fatto; }); await perdi();
      o.salta = await page.waitForFunction(() => window.__CPM_G3707.log.some(x => x.perche === 'trame vuote' && /^Salta/.test(x.tasto)), null, { timeout: 60000, polling: 200 }).then(() => true, () => false); o.scoperta = await page.evaluate(() => { const c = document.querySelector('#b3981 canvas'), r = c && [..._R3707].filter(x => x.domElement === c).pop(); return !!(r && r.__velo1029.fatto); });
      o.rete = await page.evaluate(() => window.__CPM_G3707.log.map(x => x.perche).join() || 'mai') + ' · ' + JSON.stringify(await page.evaluate(() => window.__CPM_G3982)); await b.close(); return o; }
    await apri(); await vista(); o.neroPrima = await luce('prima'); await perdi(); await torna(); o.aperta = await conta(); o.nero = await luce('aperta');
    await page.evaluate(() => { window.__RR.unmount(); document.getElementById('b3981').remove(); window.__CPM_G3707.log.length = 0; }); await sleep(600); await perdi();
    await apri(); await vista(); o.riaperta = await conta(); o.neroR = await luce('riaperta');
    o.rete = await page.evaluate(() => window.__CPM_G3707.log.map(x => x.perche).join() || 'mai');
  } catch (e) { o.errore = String(e.message).slice(0, 200); } o.err = err; await b.close(); return o; }
const [V, [R, N]] = await Promise.all([giro('verde', []), (async () => [await giro('rosso', ['__CPM_NO_G3981', '__CPM_NO_G3982']), await giro('rete', ['__CPM_NO_G3981'])])()]);/* due browser alla volta */
dico(!V.errore && !V.err.length, `verde senza errori ${V.errore || ''} ${V.err.join(' | ')}`);
dico(V.tela === 'true,true,true,true', `PAGINA ${V.tela}`);
dico(V.aperta && V.aperta[0] >= 20 && V.aperta[1] === 0 && V.nero <= V.neroPrima + 5, `APERTA trame ${V.aperta && V.aperta[0]}, vuote ${V.aperta && V.aperta[1]} · nero ${V.neroPrima}% -> ${V.nero}%`);
dico(V.riaperta && V.riaperta[0] >= 20 && V.riaperta[1] === 0 && V.rete === 'mai', `RIAPERTA trame ${V.riaperta && V.riaperta[0]}, vuote ${V.riaperta && V.riaperta[1]} · nero ${V.neroR}% · rete ${V.rete}`);
dico(R.elenchi === 'true,false / false,false', `ELENCHI chi pulisce i testimoni lascia i numeri e toglie i corpi: ${R.elenchi} (atteso true,false / false,false col rosso)`);
dico(!R.errore && R.aperta && R.aperta[1] >= 10 && R.nero >= R.neroPrima + 20 && R.riaperta && R.riaperta[1] >= 1, `ROSSO com'era: aperta ${R.aperta} (nero ${R.neroPrima}% -> ${R.nero}%), riaperta ${R.riaperta} ${R.errore || ''}`);
dico(N.salta === true && N.velo && !N.scoperta, `RETE con le trame vuote la scena va avanti senza scoprirsi: ${N.salta}, attesa ${N.velo}, scoperta ${N.scoperta} · ${N.rete} ${N.errore || ''}`);
console.log(ec ? 'trame-3981: ROSSO' : 'trame-3981: VERDE'); srv.close(); process.exit(ec);
