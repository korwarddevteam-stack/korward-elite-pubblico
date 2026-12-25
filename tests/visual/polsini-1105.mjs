#!/usr/bin/env node
/* [giro 1105 · PO-1335, Antonio 16/12 «Occhio sempre nelle scene 3D alle mani»] GUARDIANO polsini-1105 (npm run polsini-1105): il bordo
   della manica lunga (tuta del mister, maglie a maniche lunghe) corre DRITTO attorno al polso, non a denti di sega.
   Misura nello spazio del corpo, non a occhio: per ogni corpo vestito, sulla maschera della pelle della trama delle braccia (esposta solo
   sul banco con window.__CPM_T1105) si prendono i texel di confine pelle/manica dentro i triangoli dell'avambraccio e della mano e per
   ognuno la distanza dal polso lungo l'avambraccio (posa di legame, in frazioni dell'avambraccio). DENTI = ampiezza fra il 10o e il 90o
   percentile di quella distanza, per braccio: un bordo dritto ha tutti i punti alla stessa distanza.
   VERDE: ogni corpo misurato ha DENTI (media dei due polsi) <= SOGLIA_V, almeno MIN corpi. ROSSO (window.__CPM_NO_G1105, il bordo per triangoli interi di
   prima): mediana dei DENTI >= SOGLIA_R, altrimenti la misura e' cieca. Uso: node polsini-1105.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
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
const SCELTE = ['firma', 'bordocampo', 'infermeria', 'autografi'], MIN = 4; /* MIN corpi con entrambi i polsi misurati */
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
async function braccio(rosso) { const denti = [], pe = [], morb = [];
  for (const nome of SCELTE) { const [comp, props] = SCENE[nome];
    const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page); page.on('pageerror', e => pe.push(nome + ': ' + String(e.message).slice(0, 140)));
    await page.addInitScript(r => { window.__CPM_FIRMA1019 = 1; window.__CPM_INFERMERIA1018 = 1; window.__CPM_T1105 = 1; if (r === 1) window.__CPM_NO_G1105 = 1; if (r === 2) window.__CPM_NO_G1105B = 1; }, rosso);
    await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
    await page.evaluate(([comp, props]) => { const O = THREE.WebGLRenderer; const N = function (o) { const r = new O(o); const R = r.render.bind(r); r.render = (s, cm) => { window.__S1105 = s; return R(s, cm); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
      const C = window[comp] || eval(comp); document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(C, props)); }, [comp, props]);
    await sleep(nome === 'autografi' ? 5500 : 9000);/* [25/12] dal giro 2051 la fila degli autografi dura 8,5 s: a 9 s la scena era gia' chiusa e i corpi misurati restavano 3 */
    let r = await page.evaluate(() => { const out = [], visti = new Set(); const S0 = window.__S1105; if (!S0) return out; out.mb = [0, 0]; const gt = ['getX', 'getY', 'getZ', 'getW'];
      S0.traverse(m => { if (!m.isSkinnedMesh || !m.skeleton) return; const mats = Array.isArray(m.material) ? m.material : [m.material]; const T = mats.map(x => x && x.map && x.map.userData && x.map.userData.mano1105).find(Boolean); if (!T || visti.has(m.geometry.uuid + T.S)) return; visti.add(m.geometry.uuid + T.S);
        const G = m.geometry, uv = G.attributes.uv, si = G.attributes.skinIndex, sw = G.attributes.skinWeight, pos = G.attributes.position, ix = G.index, B = m.skeleton.bones, S = T.S, M = T.M;
        const ax = {}; ['l', 'r'].forEach(sd => { const iH = B.findIndex(x => x.name === 'hand_' + sd), iE = B.findIndex(x => x.name === 'lowerarm_' + sd); if (iH < 0 || iE < 0) return; const H = new THREE.Vector3().setFromMatrixPosition(m.skeleton.boneInverses[iH].clone().invert()), E = new THREE.Vector3().setFromMatrixPosition(m.skeleton.boneInverses[iE].clone().invert()); const L = H.distanceTo(E); ax[sd] = { H, L, u: H.clone().sub(E).divideScalar(L) }; });
        const sideV = new Int8Array(uv.count).fill(-1), tv = new Float32Array(uv.count), v = new THREE.Vector3();
        for (let i = 0; i < uv.count; i++) { let bb = 0, bw = -1; for (let k = 0; k < 4; k++) { const w = sw[gt[k]](i); if (w > bw) { bw = w; bb = si[gt[k]](i); } } const nm = B[bb] ? B[bb].name : '', mm = /^(hand|lowerarm|lowerarm_twist_\d+|(?:thumb|index|middle|ring|pinky)_\w+?)_(l|r)$/.exec(nm); if (!mm || !ax[mm[2]]) continue; const A = ax[mm[2]]; sideV[i] = mm[2] === 'l' ? 0 : 1; v.fromBufferAttribute(pos, i).applyMatrix4(m.bindMatrix); tv[i] = v.sub(A.H).dot(A.u) / A.L; }
        const per = [[], []], nT = ix ? ix.count / 3 : uv.count / 3;
        /* [giro 2113] i texel coperti dalla maglia: il bordo vero e' fra manica e pelle, non dove finisce il ritaglio della trama */
        const C = new Uint8Array(S * S); { const cv = document.createElement('canvas'); cv.width = cv.height = S; const x = cv.getContext('2d'); x.fillStyle = '#fff'; for (let t = 0; t < nT; t++) { const I = k => ix ? ix.getX(3 * t + k) : 3 * t + k; x.beginPath(); [0, 1, 2].forEach(k => x.lineTo(uv.getX(I(k)) * S, uv.getY(I(k)) * S)); x.closePath(); x.fill(); } const D = x.getImageData(0, 0, S, S).data; for (let q = 0; q < S * S; q++) C[q] = D[4 * q + 3] > 200 ? 1 : 0; }
        for (let t = 0; t < nT; t++) { const a = ix ? ix.getX(3 * t) : 3 * t, b2 = ix ? ix.getX(3 * t + 1) : 3 * t + 1, c = ix ? ix.getX(3 * t + 2) : 3 * t + 2; const sd = sideV[a]; if (sd < 0 || sideV[b2] !== sd || sideV[c] !== sd) continue;
          const axx = uv.getX(a) * S, ayy = uv.getY(a) * S, bx = uv.getX(b2) * S, by = uv.getY(b2) * S, cx = uv.getX(c) * S, cy = uv.getY(c) * S, den = (by - cy) * (axx - cx) + (cx - bx) * (ayy - cy); if (Math.abs(den) < 1e-6) continue;
          for (let yy = Math.max(1, Math.floor(Math.min(ayy, by, cy))); yy <= Math.min(S - 2, Math.ceil(Math.max(ayy, by, cy))); yy++) for (let xx = Math.max(1, Math.floor(Math.min(axx, bx, cx))); xx <= Math.min(S - 2, Math.ceil(Math.max(axx, bx, cx))); xx++) {
            const X = xx + 0.5, Y = yy + 0.5, l1 = ((by - cy) * (X - cx) + (cx - bx) * (Y - cy)) / den, l2 = ((cy - ayy) * (X - cx) + (axx - cx) * (Y - cy)) / den, l3 = 1 - l1 - l2; if (l1 < 0 || l2 < 0 || l3 < 0) continue;
            const q = yy * S + xx, k0 = M[q]; if (!C[q] || ![q - 1, q + 1, q - S, q + S].some(n => C[n] && M[n] !== k0)) continue; out.mb[1]++; if (T.F && T.F[q]) out.mb[0]++; per[sd].push(l1 * tv[a] + l2 * tv[b2] + l3 * tv[c]); } }
        per.forEach((p, sd) => { if (p.length < 20) return; p.sort((x, y) => x - y); const q = f => p[Math.floor(f * (p.length - 1))]; out.push({ lato: sd ? 'r' : 'l', d: q(0.9) - q(0.1) }); }); }); return { out, mb: out.mb || [0, 0] }; });
    const mb = r.mb; morb.push({ scena: nome, q: mb[1] ? +(mb[0] / mb[1]).toFixed(3) : null }); { const r0 = r; r = r0.out; }
    { const L = r.filter(x => x.lato === 'l'), R2 = r.filter(x => x.lato === 'r'); /* le braccia sono due maglie separate: si appaiano per scena */ for (let k = 0; k < Math.min(L.length, R2.length); k++) denti.push({ scena: nome, l: +L[k].d.toFixed(3), r: +R2[k].d.toFixed(3), denti: +((L[k].d + R2[k].d) / 2).toFixed(3) }); } await ctx.close(); }
  return { denti, pe, morb }; }
/* SOGLIE fissate DOPO la prima misura (lo dico): verde braccia 0,012 (sinistro) e 0,057 (destro), rosso 0,054 e 0,092. Per braccio i due
   bracci si toccano (0,057 contro 0,054), quindi si giudica la media dei due polsi dello stesso corpo: prima stesura verde 0,035, rosso 0,073; con il piano oltre il polso (c 0,04 L) verde 0,013 (0,012/0,013), rosso 0,073.
   Soglie a meta' strada circa: verde <= 0,045, rosso >= 0,06. */
const SOGLIA_V = 0.045, SOGLIA_R = 0.06;
const V = await braccio(0), R = await braccio(1), RB = await braccio(2); await b.close(); srv.close();
const med = a => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[s.length >> 1] : null; };
const riga = (n, x) => console.log(`${n}: corpi ${x.denti.length} · denti ${x.denti.map(d => d.scena + ' ' + d.denti + ' (' + d.l + '/' + d.r + ')').join(' · ')} · mediana ${med(x.denti.map(d => d.denti))}${x.pe.length ? ' · errori ' + x.pe.join(' | ') : ''}`);
riga('verde', V); riga('rosso', R); const ko = [];
/* [giro 1105 b] BORDO MORBIDO: quota dei texel di bordo del polsino che sfumano manica e pelle (FR1105). Prima misura (lo dico): verde 0,422 (stesso corpo nelle 4 scene), rosso __CPM_NO_G1105B 0. Soglia 0,3. */
const qm = x => { const a = x.morb.map(m => m.q).filter(v => v != null); return a.length ? +(a.reduce((s, v) => s + v, 0) / a.length).toFixed(3) : null; };
console.log(`bordo morbido: verde ${qm(V)} (${V.morb.map(m => m.scena + ' ' + m.q).join(' · ')}) · rosso B ${qm(RB)}`);
if (!(qm(V) >= 0.3)) ko.push(`verde: bordo morbido ${qm(V)} < 0,3`); if (!(qm(RB) < 0.05)) ko.push(`rosso B: bordo morbido ${qm(RB)} >= 0,05: la misura e' cieca`);
if (V.denti.length < MIN) ko.push(`verde: corpi misurati ${V.denti.length} < ${MIN}`); V.denti.filter(d => d.denti > SOGLIA_V).forEach(d => ko.push(`verde: ${d.scena} denti ${d.denti} > ${SOGLIA_V}`)); if (V.pe.length) ko.push('verde: errori di pagina');
if (!(med(R.denti.map(d => d.denti)) >= SOGLIA_R)) ko.push(`rosso: mediana dei denti ${med(R.denti.map(d => d.denti))} < ${SOGLIA_R}: la misura e' cieca`);
console.log(ko.length ? '❌ polsini-1105\n  · ' + ko.join('\n  · ') : '✅ polsini-1105 verde (polsini dritti, il rosso vede i denti)'); process.exit(ko.length ? 1 : 0);
