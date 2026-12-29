#!/usr/bin/env node
/* [giro 3637 · PO-3864] GUARDIANO — GLI ABITI SUL TELEFONO SI BUTTANO SOLO QUANDO CAMBIA CHI LI DIPINGE

   DA DOVE VIENE. Richiesta del PO del 28/12 («il caricamento e' molto lento»). L'impronta del 3436 prendeva tutto kitCG489: 11 cambi in 40 versioni, il
   pittore degli abiti 4. A ogni cambio la prima scena dopo l'aggiornamento ridipinge le giacche.

   COSA GIUDICA.
     S · (statico) tutte le funzioni di modulo e tutti i pezzi di kitCG489 che il pittore degli abiti usa stanno nell'impronta, o fra i neutri dichiarati;
     A · nel gioco vero, cambiato un pezzo che NON dipinge abiti (_vesti573g, _applyHyperKit), l'impronta resta quella;
     B · cambiato uno qualsiasi dei pezzi del pittore, l'impronta cambia; lo stesso per trame, calzettoni e gesti del 3636.
   «Non giudicato» = rosso. BRACCIO ROSSO (CPM_ROSSO=1): __CPM_NO_G3637 acceso, A fallisce.
     CPM_CHROME=… node firme-3637.mjs [CPM_ROSSO=1]                                                                                           */
import fs from 'node:fs'; import { createRequire } from 'node:module';
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', KO = [], require = createRequire(import.meta.url), html = fs.readFileSync(new URL('../../CARRIER-MANAGER-AV.html', import.meta.url), 'utf8');
const NEUTRI = '_chiave3034 _prendi3034 _chiedi3435 _CPM_TEST THREE _metti3034', LOCALI = '_abitoTex573 _shirtGeoMap _liscia581 _hexRGB _shirtGeoMapCache _lisce581 _lisceY76';
if (!ROSSO) { const B = require('@babel/standalone'), a = html.indexOf('<script type="text/babel"'), code = html.slice(html.indexOf('>', a) + 1, html.lastIndexOf('</script>'));
  B.registerPlugin('dip3637', () => ({ visitor: { Program(p) { const top = p.scope.bindings, trova = R => { let q = top[R] && top[R].path; if (!q) p.traverse({ VariableDeclarator(d) { if (d.node.id.name === R) { q = d; d.stop(); } } }); return q; };
    const M = new Set(), L = new Set(), firma = new Set(), visti = new Set(), N = new Set(NEUTRI.split(' ')); trova('_firma3636').traverse({ ReferencedIdentifier(r) { firma.add(r.node.name); } });
    const segui = q => q.traverse({ ReferencedIdentifier(r) { const n = r.node.name, bd = r.scope.getBinding(n); if (!bd) return; if (bd === top[n]) { M.add(n); if (!N.has(n) && !visti.has(n)) { visti.add(n); segui(top[n].path); } } else if (!bd.path.findParent(x => x === q) && bd.path.node !== q.node && bd.scope !== r.scope) { let f = bd.path.findParent(x => x.isFunctionDeclaration()); if (f && f.node.id && f.node.id.name === 'kitCG489') L.add(n); } } });
    for (const R of ['_giaccaTexG573', '_shirtGeoMap', '_liscia581']) segui(trova(R));
    const fM = [...M].filter(n => !firma.has(n) && !N.has(n)), fL = [...L].filter(n => !LOCALI.split(' ').includes(n)); console.log(`  S · ${M.size} nomi di modulo e ${L.size} pezzi di kitCG489 usati, fuori dall'impronta ${fM.length + fL.length}`); if (M.size < 8 || L.size < 4) KO.push('S · non giudicato: pittore non letto'); if (fM.length + fL.length) KO.push('S · fuori dall\'impronta: ' + [...fM, ...fL].join(' ')); } } }));
  B.transform(code, { plugins: ['dip3637'], presets: ['react'], code: false, compact: false }); }
const srv = await startServer(), b = await launchBrowser(), port = srv.address().port, ctx = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
const page = await ctx.newPage(); await page.addInitScript(r => { if (r) window.__CPM_NO_G3637 = 1; }, ROSSO); let F = null, nota = '';
try { await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => typeof _firma3436 === 'function' && document.getElementById('root').children.length > 0, null, { timeout: 90000 });
  /* le funzioni di modulo e kitCG489 rispondono con un testo cambiato a comando: l'impronta legge solo quello */
  F = await page.evaluate(() => { const V0 = GAME_VERSION, conta = () => { for (const k in _FIR3636) delete _FIR3636[k]; _FIR3436 = null; _COD3435 = null; return { abiti: _firma3436(), trame: _firma3636('trame'), calze: _firma3636('calze'), gesti: _firma3636('gesti') }; };
    const K0 = kitCG489.toString(), base = conta(), R = {}; const dentro = (nome, re) => { const i = K0.search(re); if (i < 0) { R[nome] = null; return; } const t = K0.slice(0, i) + K0.slice(i).replace(/\{/, '{void 3637;'); kitCG489.toString = () => t; R[nome] = conta(); delete kitCG489.toString; };
    dentro('_vesti573g', /_vesti573g\s*=\s*function/); dentro('_applyHyperKit', /_applyHyperKit\s*=/); dentro('_giaccaTexG573', /_giaccaTexG573\s*=/); dentro('_shirtGeoMap', /_shirtGeoMap\s*=\s*\(/); dentro('_liscia581', /_liscia581\s*=/); dentro('_hexRGB', /_hexRGB\s*=/); dentro('_trama573', /_trama573\s*=\s*(\(|function)/); dentro('_socksTex061', /_socksTex061\s*=\s*(\(|function)/);
    for (const [n, f] of [['strati1902', strati1902], ['_cura3333', _cura3333], ['_schiena2926', _schiena2926], ['_lato3435', _lato3435], ['_calza1745', _calza1745], ['_ric3635', _ric3635], ['_lenta2317', _lenta2317]]) { const t = f.toString() + ' '; f.toString = () => t; R[n] = conta(); delete f.toString; }
    return { V0, base, R }; }); } catch (e) { nota = String(e.message).slice(0, 200); }
await b.close(); srv.close(); console.log(`\n=== FIRME 3637${ROSSO ? ' · BRACCIO ROSSO __CPM_NO_G3637' : ''} ===`);
if (!F) KO.push('non giudicato: ' + nota); else { console.log('  impronte:', JSON.stringify(F.base)); for (const k in F.base) if (F.base[k] === F.V0) KO.push(`non giudicato: ${k} e' tornato alla versione del gioco`);
  const V = { _vesti573g: '', _applyHyperKit: '', _giaccaTexG573: 'abiti', _shirtGeoMap: 'abiti', _liscia581: 'abiti', _hexRGB: 'abiti trame calze', _trama573: 'trame', _socksTex061: 'calze', strati1902: 'abiti', _cura3333: 'abiti', _schiena2926: 'abiti', _lato3435: 'abiti', _calza1745: 'calze', _ric3635: 'trame', _lenta2317: 'gesti' };
  for (const n in V) { const r = F.R[n]; if (!r) { KO.push('non giudicato: pezzo non trovato ' + n); continue; } const cam = Object.keys(F.base).filter(k => r[k] !== F.base[k]), att = V[n].split(' ').filter(Boolean); console.log(`  ${n}: cambia ${cam.join(' ') || 'niente'}`);
    const inPiu = cam.filter(k => !att.includes(k)), inMeno = att.filter(k => !cam.includes(k)); if (inPiu.length) KO.push(`A · ${n} non dipinge ${inPiu.join(' ')} e l'impronta cambia`); if (inMeno.length) KO.push(`B · ${n} cambiato, ${inMeno.join(' ')} terrebbe i disegni vecchi`); } }
for (const k of KO) console.log('  ✗ ' + k);
if (ROSSO) { const ok = KO.some(k => /^A · _vesti573g .*abiti/.test(k)) && !KO.some(k => /non giudicato/.test(k)); console.log(ok ? '✅ braccio rosso: fallisce come deve' : '❌ braccio rosso cieco'); process.exit(ok ? 0 : 1); }
console.log(KO.length ? '❌ rosso' : '✅ verde'); process.exit(KO.length ? 1 : 0);
