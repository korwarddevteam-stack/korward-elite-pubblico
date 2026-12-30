#!/usr/bin/env node
/* [giro 3959 · PO-4186, Antonio 30/12 «deve spronare i compagni e uscire insieme ai compagni dalla porta»] GUARDIANO dell'uscita dallo spogliatoio prima della partita.
   Tre scene (mister, cerchio, capitano), corpi accesi, passo fisso di 0,05 s guidato dal banco (non dipende dalla velocita' della macchina):
     PAROLA   la battuta dell'eroe col suo nome nel riquadro, prima dell'uscita
     IN PIEDI tutti i compagni (bacino sopra 0,8 m) prima dello stacco sul tunnel
     INSIEME  quando arriva il nero hanno passato la porta l'eroe e almeno 3 compagni, e nessuno passa a meno di 0,3 m dallo stipite
     VARCO    la parete ha il buco: un raggio dalla stanza al tunnel, ad altezza d'uomo, non trova niente
     CORPI    distanza fra i centri >= 0,45 m dallo stacco dell'eroe in poi
     SALTI    mani, piedi e testa sotto 9 m/s fuori dagli stacchi · suola a terra (piedi.n 0)
     TEMPO    la scena finisce da sola, al massimo 1 s piu' lunga di prima · PESO il fotogramma piu' carico resta sotto quello che la scena aveva gia' (le medie salgono di poco:
              dove prima si vedeva l'eroe solo contro il muro ora c'e' il gruppo): chiamate <= 100 e triangoli <= 125 mila
   Rosso window.__CPM_NO_G3959 (l'eroe esce da solo): INSIEME e VARCO devono cadere. Uso: node uscita-3959.mjs · CPM_SCENE=mister,cerchio */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs'; import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const CLUB = { id: 'parm', n: 'FC Parmense', a: 'PAR', p: 62, c: '#1d4ed8', c2: '#f8fafc', nat: '🇮🇹', lg: 'Lega A' }, PRIMA = { mister: 14.4, cerchio: 16.4, capitano: 17.6 };
const COMP = [['Luca Ferri', 1], ['Marco Bassi', 2], ['Davide Conti', 4], ['Paolo Greco', 5], ['Andrea Riva', 3], ['Simone Leone', 8], ['Matteo Sala', 6], ['Nicola Testa', 7], ['Fabio Neri', 11], ['Enrico Villa', 10]].map(([name, num]) => ({ name, num }));
const srv = await startServer(), b = await launchBrowser(), SCENE = (process.env.CPM_SCENE || 'mister,cerchio,capitano').split(',');
async function giro(sc, no) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }), page = await ctx.newPage(); await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(e.message.slice(0, 140)));
  await page.addInitScript(([sc, no]) => { window.__CPM_GLB = true; window.__CPM_SCENA_pre = sc; window.__CPM_PASSO854 = 0.05; if (no) window.__CPM_NO_G3959 = 1; localStorage.setItem('cpm-intro-seen', '1');
    const raf = window.requestAnimationFrame.bind(window); let q = []; window.__TIENI = false; window.requestAnimationFrame = f => window.__TIENI ? (q.push(f), 1e9 + q.length) : raf(t => window.__TIENI ? q.push(f) : f(t)); window.__PASSO = () => { const l = q; q = []; for (const f of l) f(performance.now()); return new Promise(r => raf(() => r())); }; }, [sc, no]);
  try {
    await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => window.__CPM_APRI854, null, { timeout: 90000 }); await sleep(800);
    await page.evaluate(p => { document.getElementById('root').style.display = 'none'; window.__CPM_FERMA854 = 0.05; window.__CPM_APRI854(p); }, { club: CLUB, avatarId: 2, heroNum: 9, heroName: 'Giro Prova', compagni: COMP, mister: { name: 'Mister Valli', style: 'Pressing' }, tipo: 'derby', cap854: sc === 'capitano' ? 'Paolo Greco' : null });
    await page.waitForFunction(() => { const D = window.__CPM_G854_DBG; return D && D.uomini.length && D.uomini.every(u => u.av.userData.testa470 && u.av.userData.testa470.pronta); }, null, { timeout: 300000, polling: 500 }); await sleep(1000);
    await page.evaluate(() => { window.__TIENI = true; }); await sleep(300);
    const r = await page.evaluate(async () => { window.__CPM_FERMA854 = null; const G = window.__CPM_G854, D = window.__CPM_G854_DBG, { uomini, S, scene, cam, renderer } = D, v = new THREE.Vector3(), O = uomini.map(u => ['hand_l', 'hand_r', 'foot_l', 'foot_r', 'head', 'pelvis'].map(n => u.av.getObjectByName(n)));
      const o = { parola: null, inPiedi: null, dMin: 9, salti: [], calls: 0, cMax: 0, tri: 0, n: 0, passati: 0, eroePassato: false, ms: [] }; let pre = null, pCam = cam.position.clone(), via = false, su = null;
      for (let k = 0; k < 600; k++) { const t0 = performance.now(); await window.__PASSO(); o.ms.push(performance.now() - t0); const s = G.tScena, stacco = cam.position.distanceTo(pCam) > 0.6; pCam.copy(cam.position);
        const P = O.map(l => l.map(x => x.getWorldPosition(new THREE.Vector3())));
        if (pre && !stacco && s > 0.6) P.forEach((l, i) => l.forEach((p, j) => { const q = p.distanceTo(pre[i][j]) / 0.05; if (q > 9) o.salti.push([s, i, j, +q.toFixed(1)]); })); pre = P;
        const t = document.querySelector('[data-cpm="frase854"]'); if (t && G.beat === 2 && t.textContent.includes('Giro Prova') && !o.parola) o.parola = t.textContent;
        const io = uomini.indexOf(S.eroe); if (G.beat < 3) su = uomini.filter((u, i) => u !== S.mister && P[i][5].y > 0.8).length;
        if (G.beat < 3) o.inPiedi = [su, uomini.length - (S.mister ? 1 : 0)];
        if (G.beat < 4) { o.passati = P.filter((l, i) => i !== io && l[5].z > 3.6).length; o.eroePassato = P[io][5].z > 3.6; }
        if (G.beat >= 2) for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) o.dMin = Math.min(o.dMin, Math.hypot(P[i][5].x - P[j][5].x, P[i][5].z - P[j][5].z));
        o.calls += renderer.info.render.calls; o.cMax = Math.max(o.cMax, renderer.info.render.calls); o.tri = Math.max(o.tri, renderer.info.render.triangles); o.n++; if (G.fine) break; }
      const ray = new THREE.Raycaster(new THREE.Vector3(3.4, 1.2, 1.4), new THREE.Vector3(0, 0, 1), 0, 3.5), fissi = []; scene.traverse(x => { if (x.isMesh && !x.isSkinnedMesh && x.visible) { let p = x, c = false; while (p) { if (uomini.some(u => u.av === p)) c = true; p = p.parent; } if (!c) fissi.push(x); } });
      o.varco = !ray.intersectObjects(fissi, false).length; o.calls = Math.round(o.calls / o.n); o.dMin = +o.dMin.toFixed(2); o.ms.sort((a, b) => a - b); o.msMed = Math.round(o.ms[o.ms.length >> 1]); delete o.ms; o.geo = renderer.info.memory.geometries; o.tex = renderer.info.memory.textures; o.prog = renderer.info.programs.length;
      o.insieme = G.insieme; o.piedi = G.piedi; o.fineS = G.fineS; o.fine = G.fine && G.fine.come; o.errore = G.errore || G.err3601 || G.err1884 || null; o.nSalti = o.salti.length; o.salti = o.salti.slice(0, 12); return o; });
    r.errs = errs; return r;
  } catch (e) { return { errore: String(e.message).slice(0, 200), errs }; } finally { await ctx.close(); }
}
let ok = true; for (const sc of SCENE) { const V = await giro(sc, 0), R = await giro(sc, 1), I = V.insieme || {}; const L = [
  ['PAROLA', !!V.parola, V.parola], ['IN PIEDI', V.inPiedi && V.inPiedi[0] === V.inPiedi[1], V.inPiedi], ['INSIEME', V.eroePassato && V.passati >= 3 && I.varcoMin >= 0.3, `eroe ${V.eroePassato} + ${V.passati} compagni · stipite ${I.varcoMin} m`], ['VARCO', V.varco, V.varco],
  ['CORPI', V.dMin >= 0.45, V.dMin], ['SALTI', V.nSalti === 0 && V.piedi && V.piedi.n === 0, `${V.nSalti} ${JSON.stringify(V.salti)} · suola ${JSON.stringify(V.piedi)}`], ['TEMPO', V.fine === 'fine' && V.fineS <= PRIMA[sc] + 1, `${V.fineS} s (prima ${R.fineS})`],
  ['PESO', V.cMax <= Math.max(100, R.cMax) && V.tri <= 125000, `chiamate max ${V.cMax} (prima ${R.cMax}), medie ${V.calls} (${R.calls}) · triangoli max ${V.tri} (${R.tri}) · geometrie ${V.geo} (${R.geo}) · texture ${V.tex} (${R.tex}) · programmi ${V.prog} (${R.prog}) · ms a fotogramma ${V.msMed} (${R.msMed})`],
  ['ERRORI', !V.errore && !(V.errs || []).length, `${V.errore || ''} ${(V.errs || []).join(' | ')}`], ['ROSSO', !R.errore && R.passati === 0 && !R.varco, `senza la modifica: ${R.passati} compagni fuori, varco ${R.varco}, salti ${R.nSalti} ${R.errore || ''}`]];
  console.log('\n' + sc.toUpperCase()); for (const [n, x, m] of L) { if (!x) ok = false; console.log(`  ${x ? 'OK' : 'NO'} ${n.padEnd(9)} ${typeof m === 'string' ? m : JSON.stringify(m)}`); } }
await b.close(); srv.close(); console.log(ok ? '\nuscita-3959: VERDE' : '\nuscita-3959: ROSSO'); process.exit(ok ? 0 : 1);
