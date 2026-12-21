#!/usr/bin/env node
/* [giro 1105 · PO-1335, Antonio 16/12 «Occhio sempre nelle scene 3D alle mani, al numero di dita e alla fluidita' dei movimenti»] SONDA
   (non guardiano): PRIMI PIANI DELLE MANI in ogni scena fuori partita. Stesso montaggio di mani-1029 (sotto, la sua intestazione); a 5 s
   dal primo disegno, dentro il disegno della scena, fino a 6 mani nel quadro si rifotografano con una camera a 0,55 m dalla mano lungo lo
   sguardo della camera del gioco (la mano come la vede il giocatore, ma grande): out/mani-1105/<scena>-<k>.png, 412 px di lato.
   Uso: node mani-primo-piano-1105.mjs [scena1,scena2] */
/* (intestazione di mani-1029) [giro 1029 · PO-1219, Antonio 16/12 «Occhio sempre nelle scene 3D alle mani, al numero di dita e alla fluidita' dei movimenti»] SONDA
   (non guardiano): MANI E SCATTI IN OGNI SCENA 3D fuori dagli highlights. Ogni scena si monta da sola sul banco (?cpmtest=1, corpi accesi,
   412x915), pagina nuova. Per 8 s, a ogni fotogramma disegnato, sui corpi con le ossa delle dita (solo quelli nel quadro):
   - piega: angolo fra due falangi consecutive (e fra mano e prima falange); oltre 115° = dito dentro il palmo (un pugno vero piega 90-110°);
   - dita fuse: distanza fra le punte (falange _03) di due dita vicine, in frazione della lunghezza del palmo (mano -> middle_01);
     sotto 0,12 le due dita si leggono come una (il «numero di dita» sbagliato);
   - scatti: spostamento della mano RISPETTO AL BACINO (il mondo della parata scorre) fra due fotogrammi oltre il 25% dell'altezza del corpo (il passo di scena e' tagliato a 0,05 s:
     sono 5 m/s di mano o piu', un salto, non un gesto).
   Uso: node mani-1029.mjs [scena1,scena2]. Esito out/mani-1029/mani.json (con CPM_ROSSO_DITA=1: rosso __CPM_NO_G1029D, mani-rosso.json). */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/mani-1105/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const OPP = { id: 'opp1029', n: 'Real Montebruno', a: 'RMB', c: '#1d4ed8', c2: '#ffffff', p: 66, lg: 'ita', nat: '🇮🇹' };
const SCENE = {
  intervista: ['InterviewStage3D', { avatarId: 3, club: CLUB, ctx: 'win', seed: 7, jName: 'Laura Benni' }],
  presentazione: ['PresentationStage3D', { club: CLUB, beat: 2, total: 6, seed: 7, avatarId: 3, heroNum: 9 }],
  parata: ['ParataBus3D', { club: CLUB, euroWin: false, avatarId: 3, heroNum: 9 }],
  gala: ['GalaStage3D', { beat: 2, heroWins: true, avatarId: 3, seed: 7, act: 0 }],
  ritiro: ['RitiroStage481', { club: CLUB, avatarId: 3, idea: 'tiri', modo: 'vivo', stagione: 1, heroNum: 9 }],
  spogliatoio: ['Spogliatoio854', { club: CLUB, avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'derby' }],
  pullman: ['Pullman1020', { club: CLUB, opp: OPP, stadio: 'Stadio Valdora' }],
  sorteggio: ['Sorteggio1021', { forma: 'girone', club: CLUB, avv: [OPP, { ...OPP, id: 'o2', n: 'Sporting Lirea', a: 'SPL', c: '#059669' }, { ...OPP, id: 'o3', n: 'FK Dravo', a: 'FKD', c: '#7c3aed' }], comp: 'UCL', turno: 'Fase a gironi' }],
  ufficio: ['UfficioStage862', { club: CLUB, coachName: 'Rinaldi', tema: 'fiducia' }],
  impegno: ['ImpegnoStage863', { tipo: 'spot', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }],
  ospedale: ['ImpegnoStage863', { tipo: 'ospedale', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }],
  scuola: ['ImpegnoStage863', { tipo: 'scuola', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }],
  infermeria: ['InfermeriaStage1018', { tipo: 'visita', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9 }],
  firma: ['FirmaStage1019', { club: CLUB, tipo: 'trasferimento', nome: 'Marco Ferrante', avatarId: 3, heroNum: 9 }],
  bordocampo: ['BordoCampoStage876', { club: CLUB, coachName: 'Rinaldi' }],
  autografi: ['AutografiStage883', { club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1, gradino: 2 }],
};
const scelte = process.argv[2] ? process.argv[2].split(',') : Object.keys(SCENE);
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
for (const nome of scelte) {
  const [comp, props] = SCENE[nome];
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(() => { window.__CPM_FIRMA1019 = 1; window.__CPM_INFERMERIA1018 = 1; });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const mont = await page.evaluate(([comp, props]) => { try {
    const S = window.__P1105 = { t0: 0, fatto: false, foto: [] };
    const scatta = (r, R, scene, cam) => { const V = () => new THREE.Vector3(), h = V(), c = V(), dir = V(), fr = new THREE.Frustum(), M = new THREE.Matrix4(); cam.updateMatrixWorld(true);
      M.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); fr.setFromProjectionMatrix(M); const mani = [], visti = new Set();
      scene.traverse(o => { if (!o.isSkinnedMesh || !o.visible || !o.skeleton) return; for (let p = o; p; p = p.parent) if (!p.visible) return; const sk = o.skeleton; if (visti.has(sk)) return; visti.add(sk);
        for (const bn of sk.bones) if (/^hand_[lr]$/.test(bn.name)) { bn.getWorldPosition(h); if (fr.containsPoint(h)) mani.push([h.clone(), bn.name]); } });
      cam.getWorldPosition(c); mani.sort((x, y) => x[0].distanceTo(c) - y[0].distanceTo(c));
      const cv = r.domElement, cam2 = new THREE.PerspectiveCamera(32, cv.width / cv.height, 0.05, 50);
      for (const [p, n] of mani.slice(0, 6)) { dir.subVectors(p, c).normalize(); cam2.position.copy(p).addScaledVector(dir, -0.55); cam2.lookAt(p); cam2.updateMatrixWorld(true);
        R(scene, cam2); const L = Math.min(cv.width, cv.height), o2 = document.createElement('canvas'); o2.width = o2.height = 412; o2.getContext('2d').drawImage(cv, (cv.width - L) / 2, (cv.height - L) / 2, L, L, 0, 0, 412, 412);
        S.foto.push({ n, url: o2.toDataURL('image/png') }); } };
    const O = THREE.WebGLRenderer; const N = function (o) { const r = new O(o); const R = r.render.bind(r); r.render = (s, cm) => { const x = R(s, cm); try { const t = performance.now(); if (!S.t0) S.t0 = t; if (!S.fatto && t - S.t0 > 5000 && s.isScene) { S.fatto = true; scatta(r, R, s, cm); R(s, cm); } } catch (e) { S.err = String(e && e.message || e); } return x; }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
    const C = window[comp] || eval(comp); document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(C, props)); return true; } catch (e) { return String(e && e.message || e); } }, [comp, props]);
  let n = 0, err = null;
  if (mont === true) { for (let i = 0; i < 40; i++) { await sleep(500); if (await page.evaluate(() => window.__P1105.fatto)) break; } await sleep(300);
    const r = await page.evaluate(() => ({ foto: window.__P1105.foto, err: window.__P1105.err || null })); err = r.err;
    r.foto.forEach((f, k) => { fs.writeFileSync(new URL(`${nome}-${k}-${f.n}.png`, OUT), Buffer.from(f.url.split(',')[1], 'base64')); n++; }); }
  console.log(nome, mont === true ? `mani fotografate ${n}` : `non montata: ${mont}`, err ? 'errore ' + err : '', pe.length ? 'pagina: ' + pe.join(' | ') : ''); await ctx.close();
}
await b.close(); srv.close();
