#!/usr/bin/env node
/* [giro 1342 · PO-1569, coordinatore 22/12 «mani, dita e compenetrazioni nelle scene fuori partita, solo difetti che riproduci»] SONDA:
   COMPENETRAZIONI nelle scene 3D fuori partita. Monta ogni scena da sola sul banco (corpi accesi, 412x915, pagina nuova, come mani-1029) e per
   8 s, ogni due fotogrammi disegnati, su ogni scheletro nel quadro misura:
   - mano nel mobile: polso, punte di indice/medio dentro un solido a scatola fermo (tavolo, scrivania, panca), piu' di 2 cm sotto la faccia;
   - mano nel busto: polso a meno di 0,05·H dall'asse bacino→collo del proprio corpo (H = altezza dello scheletro): la mano e' DENTRO il petto;
   - corpi fusi: bacini di due corpi a meno di 0,12·H o teste a meno di 0,06·H (un abbraccio vero tiene le teste a 0,12-0,18·H).
   Uso: node compenetrazioni-1342.mjs [scena1,scena2] · CPM_FLAGS='{...}'. Esito out/compenetrazioni-1342/esito.json */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/compenetrazioni-1342/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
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
  gala3: ['GalaStage3D', { beat: 3, heroWins: true, avatarId: 3, seed: 7, act: 0 }],
};
import { SCENE as Z1241 } from './zfight-scene-1241.mjs';
for (const [k, v] of Object.entries(Z1241)) if (!SCENE[k] && k !== 'intro' && Array.isArray(v)) SCENE[k] = [v[0], v[1]];/* le scene del giro 1241 che qui mancano (fisio, aereo, spot, beneficenza, festa, compagni, ritiro in campo) */
SCENE.ritiro = [Z1241.ritiro[0], Z1241.ritiro[1]];/* il ritiro vero e' il campo vivo (giro 489) */
const scelte = process.argv[2] ? process.argv[2].split(',') : Object.keys(SCENE).filter(k => k !== 'intervista');
const FLAGS = process.env.CPM_FLAGS ? JSON.parse(process.env.CPM_FLAGS) : null;
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const ris = {};
for (const nome of scelte) {
  const [comp, props] = SCENE[nome];
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(f => { window.__CPM_FIRMA1019 = 1; window.__CPM_INFERMERIA1018 = 1; window.__CPM_GLB = true; if (f) Object.assign(window, f); }, FLAGS);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const mont = await page.evaluate(([comp, props]) => { try {
    const S = window.__CMP = { fot: 0, campioni: 0, corpi: 0, mobili: 0, nelMobile: 0, maxMobile: 0, nelBusto: 0, minBusto: 9, coppie: 0, fusi: 0, minBacini: 9, minTeste: 9, nellaGamba: 0, vicinoMobile: 9, minGamba: 9, nelAltro: 0, minAltro: 9, esempi: [] };
    const T = THREE, V = () => new T.Vector3(), a = V(), b = V(), c = V(), q = V(), M = new T.Matrix4(), fr = new T.Frustum(), inv = new T.Matrix4();
    const es = (k, x) => { if (S.esempi.length < 12) S.esempi.push({ k, ...x }); };
    const segDist = (p, A, B) => { c.subVectors(B, A); const L = c.lengthSq() || 1; const t = Math.max(0, Math.min(1, q.subVectors(p, A).dot(c) / L)); return q.copy(A).addScaledVector(c, t).distanceTo(p); };
    const misura = (scene, cam) => { S.fot++; if (S.fot % 2 || S.fot < 20) return; M.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); fr.setFromProjectionMatrix(M); S.campioni++;
      const corpi = [], visti = new Set(), box = [];
      scene.traverse(o => { let vis = true; for (let p = o; p; p = p.parent) if (!p.visible) { vis = false; break; } if (!vis) return;
        if (o.isMesh && !o.isSkinnedMesh && o.geometry && o.geometry.type === 'BoxGeometry' && !(o.material && o.material.transparent)) { const g = o.geometry.parameters; if (Math.min(g.width, g.height, g.depth) > 0.02 && Math.max(g.width, g.height, g.depth) < 6) box.push(o); }
        if (!o.isSkinnedMesh || !o.skeleton) return; const sk = o.skeleton; if (visti.has(sk)) return; visti.add(sk); const B = {}; for (const bn of sk.bones) B[bn.name] = bn; if (B.Bip01_Pelvis) { const D = ['thumb', 'index', 'middle', 'ring', 'pinky']; const al = { pelvis: 'Bip01_Pelvis', head: 'Bip01_Head', neck_01: 'Bip01_Neck', foot_l: 'Bip01_L_Foot', foot_r: 'Bip01_R_Foot' }; for (const s of ['l', 'r']) { const S2 = s.toUpperCase(); al['hand_' + s] = `Bip01_${S2}_Hand`; D.forEach((f, i) => { al[`${f}_01_${s}`] = `Bip01_${S2}_Finger${i}`; al[`${f}_02_${s}`] = `Bip01_${S2}_Finger${i}1`; al[`${f}_03_${s}`] = `Bip01_${S2}_Finger${i}2`; }); } for (const k in al) if (!B[k] && B[al[k]]) B[k] = B[al[k]]; } /* [giro 1342] corpi del galà: scheletro Biped (Bip01_*) */
        if (!B.pelvis || !B.head || !B.hand_r || !B.neck_01) return; const P = n => { const v = V(); B[n].getWorldPosition(v); return v; };
        const pel = P('pelvis'), head = P('head'), neck = P('neck_01'); if (!fr.containsPoint(pel) && !fr.containsPoint(head)) return;
        const foot = B.foot_l ? P('foot_l') : pel.clone().setY(pel.y - 0.9); const gambe = []; for (const [t, cv] of [['thigh_l', 'calf_l'], ['thigh_r', 'calf_r'], ['Bip01_L_Thigh', 'Bip01_L_Calf'], ['Bip01_R_Thigh', 'Bip01_R_Calf']]) if (B[t] && B[cv]) gambe.push([P(t), P(cv)]); const H = Math.max(0.5, head.y - Math.min(foot.y, pel.y - 0.5) + 0.1);
        const mani = []; for (const l of ['l', 'r']) { if (!B['hand_' + l]) continue; const h = P('hand_' + l); const tips = ['index_03_', 'middle_03_'].filter(n => B[n + l]).map(n => P(n + l)); mani.push({ l, h, tips }); }
        corpi.push({ sk, pel, head, neck, H, mani, gambe, nome: (o.parent && o.parent.name) || o.name || '' }); });
      S.corpi += corpi.length; S.mobili = Math.max(S.mobili, box.length);
      for (const k of corpi) for (const m of k.mani) {
        const dB = segDist(m.h, k.pel, k.neck) / k.H; if (dB < S.minBusto) S.minBusto = +dB.toFixed(3); if (dB < 0.05) { S.nelBusto++; es('busto', { mano: m.l, d: +dB.toFixed(3), H: +k.H.toFixed(2), chi: k.nome }); }
        for (const [t, cv] of k.gambe) { const dg = segDist(m.h, t, cv) / k.H; if (dg < S.minGamba) S.minGamba = +dg.toFixed(3); if (dg < 0.03) { S.nellaGamba++; es('gamba', { mano: m.l, d: +dg.toFixed(3), chi: k.nome }); } }
        for (const k2 of corpi) { if (k2 === k) continue; const dA = segDist(m.h, k2.pel, k2.neck) / k2.H; if (dA < S.minAltro) S.minAltro = +dA.toFixed(3); if (dA < 0.04) { S.nelAltro++; es('altro', { mano: m.l, d: +dA.toFixed(3), chi: k.nome, in: k2.nome }); } }
        for (const o of box) { const g = o.geometry.parameters; inv.copy(o.matrixWorld).invert();
          for (const p of [m.h, ...m.tips]) { a.copy(p).applyMatrix4(inv); const ex = [g.width / 2 - Math.abs(a.x), g.height / 2 - Math.abs(a.y), g.depth / 2 - Math.abs(a.z)]; { const bb = new T.Box3(new T.Vector3(-g.width / 2, -g.height / 2, -g.depth / 2), new T.Vector3(g.width / 2, g.height / 2, g.depth / 2)).applyMatrix4(o.matrixWorld); const dv = bb.distanceToPoint(p); if (dv < S.vicinoMobile) S.vicinoMobile = +dv.toFixed(3); } if (ex[0] <= 0 || ex[1] <= 0 || ex[2] <= 0) continue;
            b.set(1, 0, 0).applyMatrix4(o.matrixWorld).sub(c.setFromMatrixPosition(o.matrixWorld)); const sc = [b.length()]; b.set(0, 1, 0).applyMatrix4(o.matrixWorld).sub(c); sc.push(b.length()); b.set(0, 0, 1).applyMatrix4(o.matrixWorld).sub(c); sc.push(b.length());
            const pen = Math.min(ex[0] * sc[0], ex[1] * sc[1], ex[2] * sc[2]); if (pen > S.maxMobile) S.maxMobile = +pen.toFixed(3); if (pen > 0.02) { S.nelMobile++; es('mobile', { mano: m.l, pen: +pen.toFixed(3), box: [g.width, g.height, g.depth].map(v => +v.toFixed(2)), col: o.material && o.material.color && o.material.color.getHexString(), chi: k.nome }); } } } }
      for (let i = 0; i < corpi.length; i++) for (let j = i + 1; j < corpi.length; j++) { const A = corpi[i], Bk = corpi[j], H = Math.min(A.H, Bk.H); S.coppie++;
        const dp = A.pel.distanceTo(Bk.pel) / H, dh = A.head.distanceTo(Bk.head) / H; if (dp < S.minBacini) S.minBacini = +dp.toFixed(3); if (dh < S.minTeste) S.minTeste = +dh.toFixed(3);
        if (dp < 0.12 || dh < 0.06) { S.fusi++; es('fusi', { dp: +dp.toFixed(3), dh: +dh.toFixed(3), a: A.nome, b: Bk.nome }); } } };
    const O = THREE.WebGLRenderer; const N = function (o) { const r = new O(o); const R = r.render.bind(r); r.render = (s, cm) => { const x = R(s, cm); try { if (s && s.isScene && cm && cm.isPerspectiveCamera) misura(s, cm); } catch (_e) { S.err = String(_e.message); } return x; }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
    const C = window[comp] || eval(comp); document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(C, props)); return true; } catch (e) { return String(e && e.message || e); } }, [comp, props]);
  if (mont === true) { await sleep(+(process.env.CPM_WAIT || 10000)); ris[nome] = await page.evaluate(() => window.__CMP); } else ris[nome] = { errore: mont };
  ris[nome].pe = pe; const r = ris[nome];
  console.log(`${nome}: campioni ${r.campioni} corpi ${r.corpi} · mano nel mobile ${r.nelMobile} (max ${r.maxMobile} m, la piu' vicina a ${r.vicinoMobile} m, ${r.mobili} solidi) · mano nel busto ${r.nelBusto} (min ${r.minBusto} H) · mano nella gamba ${r.nellaGamba} (min ${r.minGamba} H) · mano dentro un altro ${r.nelAltro} (min ${r.minAltro} H) · corpi fusi ${r.fusi} (bacini ${r.minBacini} H, teste ${r.minTeste} H)${r.err ? ' ERR ' + r.err : ''}${r.errore ? ' ERRORE ' + r.errore : ''}` + (r.esempi || []).slice(0, 4).map(x => '\n   ' + JSON.stringify(x)).join(''));
  await ctx.close();
}
fs.writeFileSync(new URL('esito.json', OUT), JSON.stringify(ris, null, 1)); await b.close(); srv.close();
