#!/usr/bin/env node
/* [giri 3435-3436 · PO-3662/3663] GLI ABITI DIPINTI A PARTE E PRONTI DALLA HOME (Antonio 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D
   perché il caricamento è molto lento, a volte diversi secondi»). Quattro giudizi, a contatore e non a tempo (non dipendono dalla macchina):
     1 il codice consegnato al processo a parte contiene tutto cio' che il pittore chiama (statico: chi aggiunge una funzione la aggiunge a _codice3435);
     2 le trame dipinte a parte sono identiche punto per punto a quelle dipinte nella pagina, un abito per stile;
     3 percorso vero: salvataggio, Continua, Home. La Home prepara gli abiti; le scene dello staff e del matrimonio si aprono senza dipingerne nessuno;
     4 a gioco riaperto, con una versione del gioco diversa, gli abiti ci sono ancora.
   npm run abiti-3435 · rosso npm run abiti-3435:rosso (__CPM_NO_G3435 + __CPM_NO_G3436: deve bocciare 2, 3 e 4). */
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { launchBrowser, startServer, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', FLAGS = ROSSO ? { __CPM_NO_G3435: 1, __CPM_NO_G3436: 1 } : {};
const SAVE = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
let rossi = 0; const ok = (c, t) => { if (!c) rossi++; console.log((c ? '  ok   ' : '  NO   ') + t); };

/* 1 · statico */
{ const B = createRequire(import.meta.url)('@babel/standalone'), S = new URL('../../src/', import.meta.url), tutto = fs.readdirSync(S).filter(f => /\.jsx$/.test(f)).sort().map(f => fs.readFileSync(new URL(f, S), 'utf8')).join('\n');
  const fuori = (testo, solo) => { const out = new Set(), usa = {}; B.transform(testo, { presets: ['react'], code: false, compact: false, plugins: [() => ({ visitor: { Program(p) { p.traverse({ ReferencedIdentifier(q) {
    const n = q.node.name; let dentro = null; for (let z = q.parentPath; z; z = z.parentPath) if (z.isFunction()) { const v = z.parentPath.isVariableDeclarator() ? z.parentPath.node.id.name : z.node.id && z.node.id.name; if (v && v !== 'kitCG489') dentro = v; }
    if (q.scope.hasBinding(n, true)) { if (dentro) (usa[dentro] = usa[dentro] || new Set()).add(n); return; } (usa['!' + dentro] = usa['!' + dentro] || new Set()).add(n); if (!solo) out.add(n); } }); } } })] });
    if (solo) { const visti = new Set(), giro = f => { if (visti.has(f)) return; visti.add(f); (usa['!' + f] || []).forEach(n => out.add(n)); (usa[f] || []).forEach(giro); }; solo.forEach(giro); } return out; };
  const pezzo = n => { let i = tutto.indexOf(`\nfunction ${n}(`), j; if (i < 0) { i = tutto.indexOf(`\nconst ${n}=`); if (i < 0) return null; } j = tutto.slice(i + 1).search(/\n(function |const |let |\/\* \[)/); return tutto.slice(i + 1, i + 1 + j); };
  const lista = (tutto.match(/function _codice3435\(\)\{[^;]*;const F=\{([^}]*)\}/) || [])[1]; const F = (lista || '').split(',').map(x => x.trim());
  const FATTI = new Set([...'window document THREE _CPM_TEST _PROCESSO3435 _chiave3034 _prendi3034 _chiedi3435 _metti3034 performance Math Map WeakMap Set Float32Array Float64Array Uint8Array Int8Array Object String Array parseInt Infinity undefined null'.split(' '), ...F]), mancano = new Set();
  for (const n of F) { const t = pezzo(n); if (!t) { mancano.add(n + ' (non trovata)'); continue; } for (const x of fuori(t, n === 'kitCG489' ? ['_giaccaTex573'] : null)) if (!FATTI.has(x)) mancano.add(`${x} (da ${n})`); }
  ok(F.length > 5 && !mancano.size, `il processo a parte ha tutto il codice del pittore: ${F.length} pezzi${mancano.size ? ', mancano ' + [...mancano].join(', ') : ''}`); }

const srv = await startServer(), SITO = `http://localhost:${srv.address().port}/`, browser = await launchBrowser(), ctx = await browser.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const errori = [];
const apri = async vers => { const page = await ctx.newPage(); page.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
  await installCdnRoutes(page); await page.addInitScript(f => { Object.assign(window, { __CPM_PRESENT: 1, __CPM_GLB: true, __CPM_TOD: 'night', __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_SCENE2569: 1, __CPM_TIENI1095: 1 }, f); }, FLAGS);
  if (vers) await page.route(/localhost:\d+\/\?/, async r => { const x = await r.fetch(); let t = await x.text(); t = t.replace(/(const |var |,)GAME_VERSION\s*=\s*"[^"]*"/, '$1GAME_VERSION="9.9.9"'); await r.fulfill({ response: x, body: t }); });
  await page.goto(SITO + '?cpmtest=1', { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1500); return page; };
const conti = page => page.evaluate(() => ({ dip: __CPM_G3034.dipinte | 0, rip: __CPM_G3034.riprese | 0, chi: (window.__CPM_G3435 || {}).chiesti | 0, qui: (window.__CPM_G3435 || {}).qui | 0, err: (window.__CPM_G3435 || {}).err, hom: (window.__CPM_G3436 || {}).chiesti | 0, fine: (window.__CPM_G3436 || {}).fine | 0, ram: _M3034.ram.size, v: GAME_VERSION }));
const scena = async (page, nome) => { const a = await conti(page); await page.evaluate(([c, s]) => { const [fam, k] = c.split('.'), el = document.createElement('div'); el.id = 'b3435'; el.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#000'; document.body.appendChild(el); el._r = ReactDOM.createRoot(el); el._r.render(React.createElement(window.__CPM_P2569.Scelta, { sc: { fam, k, variante: 0, tipo: k.replace(/\d+$/, ''), liv: 2 }, player: JSON.parse(s).player, onFine: () => {} })); }, [nome, SAVE]);
  /* si aspetta il fatto: tutti gli abiti della scena sono arrivati (dipinti, ripresi o fatti a parte) e la schermata d'attesa se n'e' andata */
  const attesi = nome.startsWith('vita') ? 4 : 2, q0 = Date.now(); let b; do { await sleep(700); b = await conti(page); } while (Date.now() - q0 < 90000 && (b.dip - a.dip) + (b.rip - a.rip) + (b.chi - a.chi) < attesi); await sleep(1500); b = await conti(page);
  await page.evaluate(() => { const e = document.getElementById('b3435'); e._r.unmount(); e.remove(); }); await sleep(1500); return { ripresi: b.rip - a.rip, dipinti: b.dip - a.dip, chiesti: b.chi - a.chi, qui: b.qui - a.qui, attesi }; };

/* 2 · punti identici */
let page = await apri();
{ const R = await page.evaluate(async rosso => { const pkg = await loadGLB('./assets/cgtrader-review-lod1-kit-adapter.glb'); let g = null; pkg.scene.traverse(o => { if (!g && o.isMesh && (Array.isArray(o.material) ? o.material : [o.material]).some(m => m && m.name === 'HyperShirt')) g = o.geometry; });
    const club = { c: '#dc2626', c2: '#f5f5f5' }, base = (typeof abitiClub3436 === 'function' ? abitiClub3436(club) : []), stili = {}, out = []; for (const a of base.concat([{ stile: 'camicia', shirt: '#9dbfd8', c2: '#9dbfd8', camicia: '#c3dbea', pantaloni: '#c9b48e' }, { stile: 'giacca', shirt: '#2d3038', camicia: '#fbfbf8', cravatta: '#7a2430', lontano: true }])) stili[a.stile + (a.cura ? '-cura' : '') + (a.lontano ? '-lontano' : '') + (a.banda ? '-banda' : '')] = a;
    for (const [n, c, d] of [['tuta', '#dc2626', '#f5f5f5'], ['tuta nera', '#0f0f0f', '#f5f5f5'], ['tuta gialla', '#facc15', '#1d4ed8']]) stili[n] = { shirt: c, c2: d };/* [giro 3489] la tuta del club, senza «stile» */
    const punti = async v => { const b = await createImageBitmap(v.png), c = document.createElement('canvas'); c.width = c.height = v.S; const x = c.getContext('2d'); x.drawImage(b, 0, 0); return x.getImageData(0, 0, v.S, v.S).data; };
    for (const n in stili) { const C = coloriAbito573('tuta', stili[n]); let A = null, err = null; try { if (rosso) throw new Error('spento'); A = await _dipingi3435('prova|' + n, C, g); } catch (e) { err = String(e && e.message || e); }
      window.__CPM_NO_G3435 = 1; const t = kitCG489(new Map())._giaccaTex573(C, 'tuta', g); if (!rosso) delete window.__CPM_NO_G3435; const Q = t.image.getContext('2d').getImageData(0, 0, t.image.width, t.image.width).data; let d = -1; if (A) { const P = await punti(A); d = P.length === Q.length ? 0 : 1e9; if (!d) for (let i = 0; i < P.length; i++) if (P[i] !== Q[i]) d++; } out.push([n, d, t.image.width, err]); }
    _M3034.ram.clear(); _M3034.kb = 0; return out; }, ROSSO);
  for (const [n, d, S, err] of R) ok(d === 0, `abito «${n}» a ${S}: ${d < 0 ? 'non dipinto a parte (' + err + ')' : d + ' valori diversi'}`); ok(R.length >= 11, `stili provati ${R.length}`); }
await page.close();

/* 3 · percorso vero */
{ const p = await ctx.newPage(); await installCdnRoutes(p); await p.goto(SITO, { waitUntil: 'load' }); await p.evaluate(async s => { localStorage.setItem('cpm-v3', s); await new Promise(r => { const q = indexedDB.deleteDatabase('cpm-abiti3034'); q.onsuccess = q.onerror = q.onblocked = r; }); }, SAVE); await p.close(); }
page = await apri(); await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 30000 });
{ const q0 = Date.now(); let c; do { await sleep(1000); c = await conti(page); } while (Date.now() - q0 < (ROSSO ? 25000 : 120000) && !c.fine); ok(c.fine > 0 && c.hom >= 10 && c.dip === 0, `la Home ha preparato ${c.hom} abiti a parte, dipinti dalla pagina ${c.dip}${c.err ? ' · ' + c.err : ''}`);
  await page.evaluate(() => scaldaAbiti3436(abitiNozze3436()));
  for (const n of ['staff.trainer2', 'staff.prep1', 'vita.matrimonio']) { const r = await scena(page, n); ok(r.ripresi >= r.attesi && !r.dipinti && !r.chiesti, `${n}: abiti trovati pronti ${r.ripresi} su ${r.attesi}, dipinti dalla pagina ${r.dipinti}, chiesti a parte ${r.chiesti}`); }
  await sleep(1500); await page.close(); }

/* 4 · un'altra versione del gioco */
page = await apri(true); { const q0 = Date.now(); let c; do { await sleep(500); c = await conti(page); } while (Date.now() - q0 < 15000 && !c.ram); ok(c.v === '9.9.9', `versione cambiata per la prova: ${c.v}`); ok(c.ram >= 10, `dopo un aggiornamento restano ${c.ram} abiti pronti`);
  const r = await scena(page, 'staff.trainer2'); ok(r.ripresi >= 2 && !r.dipinti && !r.chiesti, `staff.trainer2 dopo l'aggiornamento: ripresi ${r.ripresi}, dipinti ${r.dipinti}, chiesti ${r.chiesti}`); }
ok(!errori.length, `errori di pagina ${errori.length}${errori.length ? ': ' + errori[0] : ''}`);
await browser.close(); srv.close();
console.log(rossi ? `ROSSO: ${rossi} controlli non passati` : 'VERDE: gli abiti si dipingono a parte, identici, e le scene li trovano pronti'); process.exit(rossi ? 1 : 0);
