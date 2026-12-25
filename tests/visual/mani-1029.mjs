#!/usr/bin/env node
/* [giro 1029 · PO-1219, Antonio 16/12 «Occhio sempre nelle scene 3D alle mani, al numero di dita e alla fluidita' dei movimenti»] SONDA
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
const OUT = new URL('./out/mani-1029/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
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
const ris = {};
for (const nome of scelte) {
  const [comp, props] = SCENE[nome];
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([r, l]) => { window.__CPM_FIRMA1019 = 1; window.__CPM_INFERMERIA1018 = 1; if (r) window.__CPM_NO_G1029D = 1; for (const k of l) window[k] = 1; }, [!!process.env.CPM_ROSSO_DITA, (process.env.CPM_FLAG || '').split(',').filter(Boolean)]);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const mont = await page.evaluate(([comp, props]) => { try {
    const S = window.__MANI = { fot: 0, corpi: 0, pieghe: 0, giunti: 0, maxPiega: 0, fuse: 0, coppie: 0, minFuse: 9, scatti: 0, passi: 0, peggio: [] };
    const DITA = ['thumb', 'index', 'middle', 'ring', 'pinky'], V = () => new THREE.Vector3();
    const a = V(), c = V(), d = V(), e = V(), h = V(), m = V(), fr = new THREE.Frustum(), M = new THREE.Matrix4(), prev = new Map();
    const ang = (p, q, r) => { a.subVectors(q, p).normalize(); c.subVectors(r, q).normalize(); return Math.acos(Math.max(-1, Math.min(1, a.dot(c)))) * 57.3; };
    const misura = (scene, cam) => { S.fot++; if (S.fot % 2) return; M.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); fr.setFromProjectionMatrix(M); const visti = new Set();
      scene.traverse(o => { if (!o.isSkinnedMesh || !o.visible || !o.skeleton) return; let vis = true; for (let p = o; p; p = p.parent) if (!p.visible) { vis = false; break; } if (!vis) return;
        const sk = o.skeleton; if (visti.has(sk)) return; visti.add(sk); const B = {}; for (const bn of sk.bones) B[bn.name] = bn; if (B.Bip01_Pelvis) { const D = ['thumb', 'index', 'middle', 'ring', 'pinky']; const al = { pelvis: 'Bip01_Pelvis', head: 'Bip01_Head', neck_01: 'Bip01_Neck', foot_l: 'Bip01_L_Foot', foot_r: 'Bip01_R_Foot' }; for (const s of ['l', 'r']) { const S2 = s.toUpperCase(); al['hand_' + s] = `Bip01_${S2}_Hand`; D.forEach((f, i) => { al[`${f}_01_${s}`] = `Bip01_${S2}_Finger${i}`; al[`${f}_02_${s}`] = `Bip01_${S2}_Finger${i}1`; al[`${f}_03_${s}`] = `Bip01_${S2}_Finger${i}2`; }); } for (const k in al) if (!B[k] && B[al[k]]) B[k] = B[al[k]]; } /* [giro 1342] corpi del galà: scheletro Biped (Bip01_*) */ if (!B.hand_r || !B.index_01_r) return;
        for (const l of ['l', 'r']) { const H = B['hand_' + l], M1 = B['middle_01_' + l]; if (!H || !M1) continue; H.getWorldPosition(h); if (!fr.containsPoint(h)) continue; M1.getWorldPosition(m); const palmo = h.distanceTo(m) || 1;
          S.corpi++; const tips = {};
          for (const f of DITA) { const b1 = B[f + '_01_' + l], b2 = B[f + '_02_' + l], b3 = B[f + '_03_' + l]; if (!b1 || !b2 || !b3) continue; const p1 = V(), p2 = V(), p3 = V(); b1.getWorldPosition(p1); b2.getWorldPosition(p2); b3.getWorldPosition(p3); tips[f] = p3;
            for (const g of (f === 'thumb' ? [ang(p1, p2, p3)] : [ang(h, p1, p2), ang(p1, p2, p3)])) { S.giunti++; if (g > S.maxPiega) S.maxPiega = +g.toFixed(1); if (g > 115) { S.pieghe++; S.per = S.per || {}; { const cl = S.clipDi ? S.clipDi(sk) : ''; S.per[cl] = (S.per[cl] || 0) + 1; } if (S.peggio.length < 6) S.peggio.push(f + '_' + l + ' ' + g.toFixed(0) + '° ' + (S.clipDi ? S.clipDi(sk) : '')); } } }
          for (const [x, y] of [['index', 'middle'], ['middle', 'ring'], ['ring', 'pinky']]) if (tips[x] && tips[y]) { S.coppie++; const r = tips[x].distanceTo(tips[y]) / palmo; if (r < S.minFuse) S.minFuse = +r.toFixed(3); if (r < 0.12) S.fuse++; }
          const k = sk.uuid + l, alt = 1.8; const pel = B.pelvis || sk.bones[0]; pel.getWorldPosition(e); d.subVectors(h, e); const pv = prev.get(k); if (pv) { S.passi++; if (pv.distanceTo(d) > 0.25 * alt) S.scatti++; } prev.set(k, d.clone()); } }); };
    const MX = window.__MX1029 = new Set(); const up = THREE.AnimationMixer.prototype.update; THREE.AnimationMixer.prototype.update = function (t) { MX.add(this); return up.call(this, t); };
    S.clipDi = (sk) => { for (const mx of MX) { let dentro = false; mx.getRoot().traverse(o => { if (o.isSkinnedMesh && o.skeleton === sk) dentro = true; }); if (dentro) { const a = mx._actions.filter(x => x.getEffectiveWeight() > 0).sort((x, y) => y.getEffectiveWeight() - x.getEffectiveWeight())[0]; return a ? a._clip.name : '?'; } } return '-'; };
    const O = THREE.WebGLRenderer; const N = function (o) { const r = new O(o); const R = r.render.bind(r); r.render = (s, cm) => { const x = R(s, cm); try { misura(s, cm); } catch (_e) {} return x; }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
    const C = window[comp] || eval(comp); document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(C, props)); return true; } catch (e) { return String(e && e.message || e); } }, [comp, props]);
  if (mont === true) { await sleep(10000); ris[nome] = await page.evaluate(() => Object.assign(window.__MANI, { dita1029: window.__CPM_DITA1029 || null, clipDi: undefined, skel: (() => { const s = new Set(); for (const m of window.__MX1029 || []) s.add(m); return s.size; })() })); } else ris[nome] = { mont };
  ris[nome].pe = pe; console.log(nome, JSON.stringify(ris[nome])); await ctx.close();
}
fs.writeFileSync(new URL(process.env.CPM_ROSSO_DITA ? 'mani-rosso.json' : 'mani.json', OUT), JSON.stringify(ris, null, 1)); await b.close(); srv.close();
