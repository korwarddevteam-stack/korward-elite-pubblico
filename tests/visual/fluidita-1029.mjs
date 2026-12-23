#!/usr/bin/env node
/* [giro 1029 · PO-1219, Antonio 16/12 «fluidita' dei movimenti»] SONDA (non guardiano): SCATTI DELLE POSE in ogni scena 3D fuori dagli
   highlights. Pagina nuova per scena, 412x915, corpi accesi, 12 s. A ogni fotogramma disegnato, per le ossa grandi di ogni corpo visibile
   (bacino, schiena, collo, testa, clavicole, braccia, mani, gambe, piedi): rotazione locale rispetto al fotogramma prima, in gradi e in
   gradi per secondo di SCENA (dt passato al mixer; 0,05 se la scena non ha mixer). Scatto = piu' di 25° in un fotogramma E oltre 900°/s.
   I fotogrammi con un taglio di camera (camera spostata > 1,2 m o girata > 20°) non si giudicano: li' un cambio di posa e' montaggio.
   ⚠️ Esito 16/12: gli unici «scatti» sono (1) spogliatoio: sit-to-stand messo in pausa e portato avanti col tempo di PARETE (performance.now),
   non col dt del mixer: sul banco a ~6 fps salta 0,13 s di clip per fotogramma, sul telefono a 60 fps no (456°/s: un braccio che si alza);
   (2) firma f49: tutti i corpi cambiano posa insieme dietro allo stacco nero (seduti -> in piedi per la foto); (3) autografi: battito di mani.
   Nessun difetto: si giudica col tempo della scena, non col dt di questa sonda.
   Uso: node fluidita-1029.mjs [scena1,scena2]. Esito out/fluidita-1029/fluidita.json. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/fluidita-1029/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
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
  await page.addInitScript(() => { window.__CPM_FIRMA1019 = 1; window.__CPM_INFERMERIA1018 = 1; });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const mont = await page.evaluate(([comp, props]) => { try {
    const S = window.__FL = { fot: 0, misure: 0, tagli: 0, scatti: 0, peggio: [] };
    const RE = /^(pelvis|spine_0[1-3]|neck_01|head|clavicle_[lr]|upperarm_[lr]|lowerarm_[lr]|hand_[lr]|thigh_[lr]|calf_[lr]|foot_[lr]|bip01_(pelvis|spine1?|neck|head|[lr]_(upperarm|forearm|thigh|calf|hand|foot|clavicle)))$/i;
    const prev = new Map(); let dtAcc = 0; const cp = new THREE.Vector3(), cd = new THREE.Vector3(); let camP = null, camD = null;
    const up = THREE.AnimationMixer.prototype.update; const MX = new Set(); THREE.AnimationMixer.prototype.update = function (t) { MX.add(this); if (t > dtAcc) dtAcc = t; return up.call(this, t); };
    const clipDi = (sk) => { for (const mx of MX) { let dentro = false; mx.getRoot().traverse(o => { if (o.isSkinnedMesh && o.skeleton === sk) dentro = true; }); if (dentro) { const a = mx._actions.filter(x => x.getEffectiveWeight() > 0.05).map(x => x.getClip().name + ':' + x.getEffectiveWeight().toFixed(2) + (x.paused ? 'P' : '') + '@' + x.time.toFixed(2)); return a.join('+'); } } return ''; };
    const misura = (scene, cam) => { S.fot++; const dt = dtAcc || 0.05; dtAcc = 0;
      cam.getWorldPosition(cp); cam.getWorldDirection(cd); let taglio = false;
      if (camP && (camP.distanceTo(cp) > 1.2 || camD.angleTo(cd) > 0.35)) taglio = true; camP = (camP || new THREE.Vector3()).copy(cp); camD = (camD || new THREE.Vector3()).copy(cd);
      if (taglio) S.tagli++;
      const visti = new Set();
      scene.traverse(o => { if (!o.isSkinnedMesh || !o.skeleton) return; let vis = true; for (let p = o; p; p = p.parent) if (!p.visible) { vis = false; break; } const sk = o.skeleton; if (visti.has(sk)) return; visti.add(sk);
        for (const bn of sk.bones) { if (!RE.test(bn.name)) continue; const k = bn;/* [mani e fluidita' 23/12] chiave = l'osso stesso: nella presentazione corpi diversi hanno ossa con lo stesso uuid (misurato: 38 gradi = la differenza fra le teste di due giocatori, non uno scatto) */ const q = bn.quaternion; const pv = prev.get(k);
          if (pv && vis && !taglio && pv.f === S.fot - 1) { const dot = Math.min(1, Math.abs(pv.x * q.x + pv.y * q.y + pv.z * q.z + pv.w * q.w)); const deg = 2 * Math.acos(dot) * 57.2958; const v = deg / dt; S.misure++;
            if (deg > 25 && v > 900) { S.scatti++; if (S.peggio.length < 12 || deg > S.peggio[S.peggio.length - 1].deg) { S.peggio.push({ osso: bn.name, deg: +deg.toFixed(1), v: Math.round(v), dt: +dt.toFixed(3), f: S.fot, clip: clipDi(sk) }); S.peggio.sort((a, b) => b.deg - a.deg); S.peggio.length = Math.min(12, S.peggio.length); } } }
          prev.set(k, { x: q.x, y: q.y, z: q.z, w: q.w, f: S.fot }); } }); };
    const O = THREE.WebGLRenderer; const N = function (o) { const r = new O(o); const R = r.render.bind(r); r.render = (s, cm) => { const x = R(s, cm); try { if (s && s.isScene) misura(s, cm); } catch (_e) {} return x; }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
    const C = window[comp] || eval(comp); document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(C, props)); return true; } catch (e) { return String(e && e.message || e); } }, [comp, props]);
  if (mont === true) { await sleep(12000); ris[nome] = await page.evaluate(() => window.__FL); } else ris[nome] = { mont };
  ris[nome].pe = pe; console.log(nome, JSON.stringify(ris[nome])); await ctx.close();
}
fs.writeFileSync(new URL('fluidita.json', OUT), JSON.stringify(ris, null, 1)); await b.close(); srv.close();
