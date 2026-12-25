#!/usr/bin/env node
/* [giro 1914 · PO-2141] SONDA: LE SCENE 3D FUORI PARTITA SU ALTRI SCHERMI. Monta ogni scena del censimento 1029 da sola (corpi
   accesi, ?cpmtest=1) e la guarda a piu' misure di schermo nella stessa pagina (setViewportSize, attesa 2 s per il ridisegno):
   384x758 (telefono di Antonio, riferimento) · 360x640 · 412x915 · 820x1180 (tablet) · 915x412 (orizzontale).
   Per ogni misura: le persone (uno scheletro = una persona, ossa proiettate con la camera del fotogramma disegnato):
   quante in quadro / tagliate / fuori, teste fuori dal quadro, altezza della persona piu' grande in frazione dello schermo,
   e il rettangolo che contiene tutte le persone (vuoti ai bordi). Foto in out/inquadra-1914/<scena>-<misura>.jpg, esito in
   out/inquadra-1914/esito.json. Uso: node inquadra-1914.mjs [scena1,scena2]; CPM_VPS="384x758,915x412" per le misure. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const src = fs.readFileSync(new URL('./censimento-scene-1029.mjs', import.meta.url), 'utf8').split('\n');
const blocco = src.slice(src.findIndex(l => l.startsWith('const CLUB')), src.findIndex((l, i) => i > 12 && l.startsWith('};')) + 1).join('\n');
const SCENE = new Function(blocco + '\nreturn SCENE;')();
/* CPM_INV=1: le scene che il gioco apre dentro un involucro (titolo, voce, «Salta») si montano con l'involucro, come in apertura-1343 */
const PL = { name: 'Marco Ferrante', avatarId: 3, jerseyNum: 9, season: 1 };
if (process.env.CPM_INV) { const C = SCENE.impegno[1].club; PL.club = C; Object.assign(SCENE, {
  firma: ['FirmaScena1019', { firma: { club: C, tipo: 'trasferimento', anni: 3 }, player: PL }],
  impegno: ['ImpegnoScena863', { imp: { tipo: 'spot' }, player: PL }], ospedale: ['ImpegnoScena863', { imp: { tipo: 'ospedale' }, player: PL }],
  scuola: ['ImpegnoScena863', { imp: { tipo: 'scuola' }, player: PL }], infermeria: ['InfermeriaScena1018', { inf: { tipo: 'visita', club: C, label: 'Visita' }, player: PL }],
  fisio: ['InfermeriaScena1018', { inf: { tipo: 'fisio', club: C, label: 'Fisioterapia' }, player: PL }],
  autografi: ['AutografiScena883', { aut: { gradino: 2 }, player: PL }], parata: ['ParataCompleta198', { club: C, avatarId: 3, heroNum: 9 }],
  bordocampo: ['BordoCampo876', { compito: null, club: C, coachName: 'Rinaldi' }] }); }
{ const { SCENE: Z } = await import('./zfight-scene-1241.mjs'); if (Z.ritiro) SCENE.ritiro = [Z.ritiro[0], Z.ritiro[1]]; if (Z.festa) SCENE.festa = [Z.festa[0], Z.festa[1]]; }
const OUT = new URL('./out/inquadra-1914' + (process.env.CPM_SUF || '') + '/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const VPS = (process.env.CPM_VPS || '384x758,360x640,412x915,820x1180,915x412').split(',').map(s => s.split('x').map(Number));
const scelte = process.argv[2] ? process.argv[2].split(',') : Object.keys(SCENE).filter(n => n !== 'intervista');
const fileEsito = new URL('esito.json', OUT); const ris = fs.existsSync(fileEsito) ? JSON.parse(fs.readFileSync(fileEsito)) : {};
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
for (const nome of scelte) {
  const [comp, props] = SCENE[nome];
  const ctx = await b.newContext({ viewport: { width: VPS[0][0], height: VPS[0][1] } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  if (process.env.CPM_HMAX) await page.addInitScript(v => { window.__HMAX1914 = v; }, +process.env.CPM_HMAX);
  if (process.env.CPM_FLAGS) await page.addInitScript(f => Object.assign(window, f), JSON.parse(process.env.CPM_FLAGS));
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const mont = await page.evaluate(([comp, props]) => { try {
    const C = window[comp] || (typeof eval(comp) === 'function' ? eval(comp) : null); if (!C) return 'manca ' + comp;
    const W = window.__R1914 = { n: 0, sc: null, cam: null, rr: null }; const Orig = THREE.WebGLRenderer;
    const Nuovo = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { W.n++; if (s && s.isScene && c && c.isCamera) { W.sc = s; W.cam = c; W.rr = rr; } return Or(s, c); }; return rr; };
    Nuovo.prototype = Orig.prototype; THREE.WebGLRenderer = Nuovo;
    document.getElementById('root').style.display = 'none';
    const el = document.createElement('div'); el.id = 'banco1914'; el.style.cssText = 'position:fixed;inset:0;background:#000;overflow:hidden';
    document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(C, props)); return true; } catch (e) { return String(e && e.message || e); } }, [comp, props]);
  const R = { comp, mont, vp: {} };
  if (mont === true) {
    await page.waitForFunction(() => window.__R1914 && window.__R1914.n > 3, null, { timeout: 90000 }).catch(() => {});
    await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return !v || !v.velate || v.rivelate >= v.velate; }, null, { timeout: 40000 }).catch(() => {}); await sleep(+(process.env.CPM_ATT || 4000));
    /* NUMERI: tutte le misure NELLO STESSO ISTANTE (le scene vanno avanti da sole: fra due foto la camera si sposta). Il riquadro
       del banco prende la misura, l'evento resize fa ricalcolare alla scena aspetto e ottica in modo sincrono, le ossa sono
       quelle dell'ultimo fotogramma disegnato; poi si torna a 384x758. */
    R.ist = await page.evaluate((VPS) => { const W = window.__R1914; if (!W.sc || !W.cam) return null; const el = document.getElementById('banco1914'); const o = {};
      const misura = (vw, vh) => { const cam = W.cam; cam.updateMatrixWorld(true); cam.updateProjectionMatrix();
        const sk = new Map(); W.sc.traverse(q => { if (q.isSkinnedMesh && q.skeleton) { let v = true; for (let p = q; p; p = p.parent) if (p.visible === false) { v = false; break; } if (v && !sk.has(q.skeleton.bones[0])) sk.set(q.skeleton.bones[0], q.skeleton); } });
        const V = new THREE.Vector3(); const pers = [];
        for (const s of sk.values()) { let x0 = 9, x1 = -9, y0 = 9, y1 = -9, dentro = 0, tot = 0, testa = null; const mani = [], spalle = [];
          for (const bn of s.bones) { bn.getWorldPosition(V); V.project(cam); if (V.z > 1) continue; tot++; const inn = Math.abs(V.x) <= 1 && Math.abs(V.y) <= 1; if (inn) dentro++;
            x0 = Math.min(x0, V.x); x1 = Math.max(x1, V.x); y0 = Math.min(y0, V.y); y1 = Math.max(y1, V.y); if (/head$/i.test(bn.name)) testa = inn; if (/^(hand_[lr]|[lr]_?hand|.*hand)$/i.test(bn.name) && !/thumb|index|middle|ring|pinky/i.test(bn.name)) { mani.push(inn); } if (/^(upperarm|clavicle|shoulder).*|.*(upperarm|clavicle|shoulder)$/i.test(bn.name) && !/twist/i.test(bn.name)) spalle.push(inn); }
          if (tot) pers.push({ dentro, tot, testa, mani, spalle, alt: (y1 - y0) / 2, x0, x1 }); }
        const vis = pers.filter(p => p.dentro > 0);
        return { fov: +cam.fov.toFixed(1), asp: +cam.aspect.toFixed(3), persone: pers.length, inQuadro: pers.filter(p => p.dentro === p.tot).length, tagliate: pers.filter(p => p.dentro > 0 && p.dentro < p.tot).length,
          fuori: pers.filter(p => p.dentro === 0).length, testeFuori: vis.filter(p => p.testa === false).length, altMax: +Math.max(0, ...vis.map(p => p.alt)).toFixed(3),
          largo: vis.length ? +((Math.min(1, Math.max(...vis.map(p => p.x1))) - Math.max(-1, Math.min(...vis.map(p => p.x0)))) / 2).toFixed(2) : null, /* [giro 2040] i protagonisti (alti almeno meta' del piu' grande e per meta' dentro): testa, mani, spalle fuori dal quadro */
          ...(() => { const am = Math.max(0, ...vis.map(p => p.alt)); const pr = vis.filter(p => p.alt >= am * 0.5 && p.dentro >= p.tot * 0.5);
            return { prot: pr.length, protTesta: pr.filter(p => p.testa === false).length, protMani: pr.filter(p => p.mani.some(x => !x)).length, protSpalle: pr.filter(p => p.spalle.some(x => !x)).length, protDett: pr.filter(p => p.testa === false || p.mani.some(x => !x) || p.spalle.some(x => !x)).map(p => [+p.x0.toFixed(2), +p.x1.toFixed(2), +p.alt.toFixed(2), p.testa ? 1 : 0]) }; })(),
          nomi: pers.map(p => p.dentro === p.tot ? 'q' : p.dentro ? 't' : 'f').join('') }; };
      const HMAX = +(window.__HMAX1914 || 0);
      const conRegola = (vw, vh) => { const cam = W.cam, f0 = cam.fov, a = cam.aspect, hf = 2 * Math.atan(Math.tan(f0 * Math.PI / 360) * a) * 180 / Math.PI;
        if (!(HMAX && a > 1 && hf > HMAX)) return null; cam.fov = 2 * Math.atan(Math.tan(HMAX * Math.PI / 360) / a) * 180 / Math.PI; const m = misura(vw, vh); cam.fov = f0; cam.updateProjectionMatrix(); return m; };
      for (const [w, h] of VPS) { el.style.inset = 'auto'; el.style.left = '0'; el.style.top = '0'; el.style.width = w + 'px'; el.style.height = h + 'px'; window.dispatchEvent(new Event('resize')); o[w + 'x' + h] = misura(w, h); const rg = conRegola(w, h); if (rg) o[w + 'x' + h + '+regola'] = rg; }
      el.style.cssText = 'position:fixed;inset:0;background:#000;overflow:hidden'; window.dispatchEvent(new Event('resize')); return o; }, VPS);
    /* FOTO NELLO STESSO ISTANTE (CPM_FERMO=1): tempo virtuale fermo, a ogni misura se ne lascia scorrere un poco (CPM_PASSO ms)
       perche' la scena ridisegni; fra la prima e l'ultima foto la scena avanza di 5 passi, non di 12 s. */
    const cdp = process.env.CPM_FERMO ? await ctx.newCDPSession(page) : null; const PASSO = +(process.env.CPM_PASSO || 250);
    const avanza = async () => { await new Promise(res => { cdp.once('Emulation.virtualTimeBudgetExpired', res); cdp.send('Emulation.setVirtualTimePolicy', { policy: 'advance', budget: PASSO }); }); };
    if (cdp) await cdp.send('Emulation.setVirtualTimePolicy', { policy: 'pause' });
    for (const [w, h] of VPS) {
      await page.setViewportSize({ width: w, height: h }); if (cdp) await avanza(); else await sleep(2500);
      const k = w + 'x' + h; await page.screenshot({ path: new URL(`${nome}-${k}.jpg`, OUT).pathname, type: 'jpeg', quality: 70 });
      R.vp[k] = await page.evaluate(() => { const W = window.__R1914; if (!W.sc || !W.cam) return null;
        { const L = []; for (const e of document.querySelectorAll('body *')) { if (e.tagName === 'CANVAS' || e.tagName === 'SCRIPT' || e.tagName === 'STYLE') continue;
            const tasto = e.matches('button,[role=button]'); const testo = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
            if (!tasto && !testo) continue; if (e.checkVisibility && !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
            const et = (tasto ? 'tasto: ' : '') + (e.innerText || '').replace(/\s+/g, ' ').slice(0, 40); const rs = tasto ? [e.getBoundingClientRect()] : [...e.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()).flatMap(n => { const g = document.createRange(); g.selectNodeContents(n); return [...g.getClientRects()]; });/* il testo vero, non la scatola del blocco */ for (const r of rs) if (r.width >= 2 && r.height >= 2) L.push([r.left, r.top, r.right, r.bottom, et]); continue; L.push([0, 0, 0, 0, (e.innerText || '').replace(/\s+/g, ' ').slice(0, 40)]); }
          window.__TXT2038 = L; }
        const cam = W.cam, cv = W.rr.domElement, rc = cv.getBoundingClientRect(); cam.updateMatrixWorld(true);
        /* l'ottica del giro 1914 vale solo durante il disegno: per misurare cio' che si vede la si rimette */ const f1914 = (typeof _oriz1914 === 'function') ? _oriz1914(W.sc, cam) : null;
        const sk = new Map(); W.sc.traverse(o => { if (o.isSkinnedMesh && o.skeleton) { let v = true; for (let p = o; p; p = p.parent) if (p.visible === false) { v = false; break; } if (v && !sk.has(o.skeleton.bones[0])) sk.set(o.skeleton.bones[0], o.skeleton); } });
        const V = new THREE.Vector3(); const pers = []; let ux0 = 9, ux1 = -9, uy0 = 9, uy1 = -9;
        const vw = innerWidth, vh = innerHeight;
        for (const s of sk.values()) { let x0 = 9, x1 = -9, y0 = 9, y1 = -9, dentro = 0, tot = 0, testa = null, dietro = false, tp = null;
          for (const bn of s.bones) { bn.getWorldPosition(V); V.project(cam); if (V.z > 1) { dietro = true; continue; }
            /* in pixel dello SCHERMO (la tela puo' non coprirlo tutto) */
            const px = rc.left + (V.x + 1) / 2 * rc.width, py = rc.top + (1 - V.y) / 2 * rc.height;
            tot++; const inn = px >= 0 && px <= vw && py >= 0 && py <= vh; if (inn) dentro++;
            x0 = Math.min(x0, px / vw); x1 = Math.max(x1, px / vw); y0 = Math.min(y0, py / vh); y1 = Math.max(y1, py / vh);
            if (/head$/i.test(bn.name) && !/end|top|nub/i.test(bn.name)) { testa = inn; if (inn) tp = [px, py]; } }
          let cop = null; if (tp) { /* [giro 2038] il viso = cerchio attorno all'osso della testa, raggio = tratto collo->testa sullo schermo;
            coperto se il rettangolo VERO di un testo o di un tasto visibile lo tocca (elementFromPoint non vede gli strati senza puntatore) */
            const nk = s.bones.find(x => /^neck|neck$/i.test(x.name)); let rr = 14; if (nk) { nk.getWorldPosition(V); V.project(cam); const nx = rc.left + (V.x + 1) / 2 * rc.width, ny = rc.top + (1 - V.y) / 2 * rc.height; rr = Math.max(6, Math.hypot(nx - tp[0], ny - tp[1])); }
            const fx0 = tp[0] - rr * 0.8, fx1 = tp[0] + rr * 0.8, fy0 = tp[1] - rr * 1.6, fy1 = tp[1] + rr * 0.2;
            for (const r of (window.__TXT2038 || [])) if (r[0] < fx1 && r[2] > fx0 && r[1] < fy1 && r[3] > fy0) { cop = r[4] + ' @' + tp.map(Math.round) + ' r' + Math.round(rr); break; } }
          if (!tot) continue; pers.push({ dentro, tot, testa, alt: +(y1 - y0).toFixed(3), x0, x1, y0, y1, dietro, cop });
          if (dentro > 0) { ux0 = Math.min(ux0, x0); ux1 = Math.max(ux1, x1); uy0 = Math.min(uy0, y0); uy1 = Math.max(uy1, y1); } }
        const vis = pers.filter(p => p.dentro > 0); if (f1914 !== null) { cam.fov = f1914; cam.updateProjectionMatrix(); }
        return { fov1914: f1914 !== null ? +cam.fov.toFixed(1) : null, tela: [Math.round(rc.width), Math.round(rc.height)], persone: pers.length, inQuadro: pers.filter(p => p.dentro === p.tot).length,
          tagliate: pers.filter(p => p.dentro > 0 && p.dentro < p.tot).length, fuori: pers.filter(p => p.dentro === 0).length,
          testeFuori: vis.filter(p => p.testa === false).length, altMax: +Math.max(0, ...vis.map(p => p.alt)).toFixed(3),
          coperte: vis.filter(p => p.cop).map(p => p.cop), gruppo: vis.length ? [ux0, uy0, ux1, uy1].map(v => +Math.max(0, Math.min(1, v)).toFixed(2)) : null }; });
    }
  }
  R.pageerror = pe; ris[nome] = R; console.log(nome, JSON.stringify(R.ist), 'coperte', JSON.stringify(Object.fromEntries(Object.entries(R.vp).map(([k, v]) => [k, v && v.coperte]))));
  fs.writeFileSync(fileEsito, JSON.stringify(ris, null, 1)); await ctx.close();
}
await b.close(); srv.close();
