#!/usr/bin/env node
/* [giro 2508 · PO-2735, Antonio 25/12 «prendi spunto dalla vera città se puoi nelle scenografie fuori dallo stadio», «voglio anche Salerno, è la citta per me più
   importante», «anche nella parate ed altre scene 3D in cui ha senso»] GUARDIANO: LA CITTA' VERA DIETRO LE SCENE ALL'APERTO.
   (A) ogni club ha la sua citta' (o il paesaggio della sua regione) e si disegna alle tre ore: monti o case visibili, un terzo della tela almeno e' cielo, ogni segno
   esiste, giorno e notte diversi, in tempo; (B) le tre scene (parata, arrivo del pullman, autografi) col club di Salerno: il panorama c'e', e' quello di Salerno,
   sta nel quadro; col rosso (window.__CPM_NO_G2508) non c'e'; (C) COSTO a camera ferma, stessa inquadratura: triangoli non oltre +2%, chiamate non oltre +4,
   disegno non oltre +15%, punti delle tele della scena non oltre +4%. CPM_CLUB=<id> prova un altro club. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser(), ID = process.env.CPM_CLUB || 'sal';
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
async function pagina(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }), page = await ctx.newPage(); await installCdnRoutes(page); page.pe = [];
  await page.addInitScript(r => { if (r === true) window.__CPM_NO_G2508 = 1; let _s = 2508; Math.random = () => ((_s = (_s * 16807) % 2147483647) - 1) / 2147483646;/* stesso sorteggio nei due bracci: abiti e gesti della gente cambiavano i punti delle tele di 1 Mpx */ if (r === true || !r) window.__CPM_FERMA1020 = 0.5; if (r === 3) window.__CPM_NO_G2601 = 1; }, rosso);
  page.on('pageerror', e => page.pe.push(String(e.message).slice(0, 160))); page.on('console', m => { if (/^(parata1755|pullman1180|aut1184|aereo1181|uff1771)/.test(m.text())) page.pe.push(m.text().slice(0, 160)); });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(400); return page;
}
/* inquadratura ferma, uguale nei due bracci: [camera, mira, fov] */
const SCENE = { parata: ['ParataBus3D', [[12.5, 8.8, 25], [0, 4.9, -2.5], 52], 'club'], pullman: ['Pullman1020', [[-17, 3, 10.5], [14.4, 2.4, -6.3], 74], 'opp'], autografi: ['AutografiStage883', null, 'club'],
  presentazione: ['PresentationStage3D', null, 'club', { youth: true, beat: 2, total: 6, seed: 7 }], aereo: ['Aereo1348', null, 'opp'], ufficio: ['UfficioStage862', null, 'club', { coachName: 'Rinaldi', tema: 'fiducia' }],/* [giro 2512] */
  scuola: ['ImpegnoStage863', null, 'club', { tipo: 'scuola', nome: 'Marco Ferrante', stagione: 1 }],/* [giro 2599] */
  /* [giro 2602 · PO-2829] le scene della vita (npm run citta-vita-2602): il club sta dentro player; la camera e' quella d'apertura sul telefono */
  comune: ['NozzeStage2571', [[1.7, 2.6, 9.4], [-2.4, 3.4, -8], 68], 'player', { nome: 'Giulia' }], chiesa: ['NozzeStage2571', [[1.7, 2.6, 9.4], [-1, 3.4, -8], 68], 'player', { nome: 'Chiara' }],
  casa: ['AcquistoStage2573', [[2.5, 3.2, 8.4], [-1.2, 3.3, -6], 68], 'player', { k: 'casa' }], villa: ['AcquistoStage2573', [[0.9, 3.3, 8.4], [1.2, 2.6, -9], 68], 'player', { k: 'casa2' }],
  presidente: ['DiscorsoStage2588', null, 'club', { dati: { tipo: 'natale', testata: 'Sala', chi: 'Presidente', frase1: 'Buone feste.', frase2: 'A gennaio.', brindisi: 'Auguri' }, heroName: 'Marco Ferrante', mister: { name: 'Carlo Bruni' }, compagni: ['Marin', 'Costa', 'Sala'].map((n, i) => ({ name: 'A. ' + n, num: i + 1 })), trofei: [] }] };
/* cio' che la citta' ha SOSTITUITO e che il braccio rosso non rimette: dal giro 2559 la serata di giorno non disegna piu' il paese dipinto (2048x256) */
const PRIMA = { presentazione: 2048 * 256 / 1e6 };
const VITA = ['comune', 'chiesa', 'casa', 'villa'];
async function braccio(scena, rosso) {
  const page = await pagina(rosso), [comp, camera, chi, extra] = SCENE[scena];
  await page.evaluate(({ comp, chi, id, extra }) => {
    const W = window.__W2508 = { n: 0 }, Orig = THREE.WebGLRenderer;
    const N = function (o) { const rr = new Orig(o), Or = rr.render.bind(rr); rr.render = function (s, c) { if (W.stop) return; const x = Or(s, c); if (s && s.isScene && c && c.isPerspectiveCamera && s.children.length > 8) { W.n++; W.sc = s; W.cam = c; W.rr = rr; W.or = Or; } return x; }; return rr; };
    N.prototype = Orig.prototype; THREE.WebGLRenderer = N; document.getElementById('root').style.display = 'none';
    const club = eval('CLUBS').find(c => c.id === id), altro = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
    const props = chi === 'player' ? { k: extra.k, player: { name: 'Marco Ferrante', season: 6, week: 4, avatarId: 3, club, teammates: [{ name: 'Luca Bassani' }, { name: 'Tiago Moreira' }, { name: 'Jonas Keller' }], life: { stage: 'sposato', name: extra.nome || 'Giulia', since: { s: 4, w: 1 } } } } : chi === 'opp' ? { club: altro, opp: club, stadio: 'Stadio' } : { club, avatarId: 3, heroNum: 9, euroWin: false, ...(extra || {}) };
    const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(eval(comp), props));
  }, { comp, chi, id: ID, extra });
  await page.waitForFunction(q => window.__W2508.n > 6 && (q !== 'parata' || (window.__CPM_PARATA && window.__CPM_PAR1755)) && (q !== 'presidente' || (window.__CPM_G2588 && window.__CPM_G2588.pronta))/* le persone arrivano dopo: senza, un braccio si misurava vuoto */, scena, { timeout: 90000 }); await sleep(scena === 'presidente' ? 700 : scena === 'pullman' || scena === 'aereo' ? 2500 : scena === 'parata' || scena === 'autografi' ? 9000 : 6000);
  /* il velo nero d'apertura (giri 1029, 2052, 2716) sospende i disegni finche' arrivano i volti: misurare li' sotto dava 0,5 ms e i conti di un disegno di prima */
  await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return !v || v.rivelate >= v.velate; }, null, { timeout: 60000 }); await sleep(300);
  const R = await page.evaluate(async camera => {
    const W = window.__W2508, s = W.sc, g = W.rr.getContext(), px = new Uint8Array(4), T = []; W.stop = 1; let c = W.cam.clone()/* una camera sua: il velo non la ferma mai */; c.updateMatrixWorld(true); W.rr.setRenderTarget(null); { const via = s.children.filter(q => q.isGroup).sort((x, y) => y.children.length - x.children.length)[0]; if (camera && via && via.children.length > 60) via.position.z = 0; }/* la via che scorre ferma allo stesso punto nei due bracci */
    if (camera) { c.fov = camera[2]; c.position.set(...camera[0]); c.lookAt(...camera[1]); c.updateProjectionMatrix(); c.updateMatrixWorld(true); }
    for (let j = 0; j < 9; j++) { if (!j) { W.or(s, c); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); }/* il primo compila */ const t0 = performance.now(); W.or(s, c); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); T.push(performance.now() - t0); await new Promise(r => setTimeout(r, 20)); }
    const m = (s.getObjectByName('citta2508') || s.getObjectByName('paese2054')), tele = new Set(); let mpx = 0, mf = 0; s.traverse(o => { for (const q of [].concat(o.material || [])) for (const k of ['map', 'emissiveMap']) { const t = q[k]; if (t && t.image && !tele.has(t.image)) { tele.add(t.image); const q1 = (t.image.width * t.image.height || 0) / 1e6; mpx += q1; if (!o.isSkinnedMesh) mf += q1; } } });
    let quadro = null; if (m) { const v = new THREE.Vector3(), P = m.geometry.attributes.position; quadro = 0; for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld).project(c); if (v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1) quadro++; } }
    /* triangoli e chiamate SENZA i corpi: il loro dettaglio (vicino/lontano) dipende dal momento e sposta da solo il conto del 3% fra due giri dello stesso braccio */
    const tot = W.rr.info.render.triangles, pelle = []; s.traverse(o => { if (o.isSkinnedMesh && o.visible) { o.visible = false; pelle.push(o); } }); W.or(s, c); const I = W.rr.info.render, con = [I.triangles, I.calls]; let solo = null; if (m) { m.visible = false; W.or(s, c); solo = [con[0] - I.triangles, con[1] - I.calls]; m.visible = true; }/* il peso della sola citta', accesa e spenta nello stesso istante */ pelle.forEach(o => { o.visible = true; });
    /* quanto schermo occupa davvero la citta', tolto cio' che le sta davanti: una griglia di raggi */
    let vista = null; if (m && m.name === 'citta2508' && camera) { const rc = new THREE.Raycaster(), L = []; s.traverse(o => { if (o.isMesh && !o.isSkinnedMesh && !o.isInstancedMesh && o.visible) L.push(o); }); let n = 0, k = 0; for (let i = 0; i < 20; i++) for (let j = 0; j < 40; j++) { rc.setFromCamera({ x: (i + .5) / 10 - 1, y: (j + .5) / 20 - 1 }, c); const q = rc.intersectObjects(L, false)[0]; n++; if (q && q.object === m) k++; } vista = +(k / n).toFixed(3); }
    /* [giro 2828] in parata il tempo si giudica come triangoli e chiamate: fondo, monumenti e piazze accesi e spenti A TURNO nello stesso istante. Fra due bracci cambia la folla
       nel quadro (fino a 60.000 triangoli): misurato, i monumenti ne aggiungono meno di 400 e 1-3 chiamate, ma il tempo dei due bracci differiva di 40 ms */
    let msSenza = null, msCon = null; if (m && camera) { const C = [], off = []; s.traverse(o => { if (['citta2508', 'monumento2758', 'piazza2758'].includes(o.name) && o.visible) C.push(o); }); const a = [], z = [], conta = on => { C.forEach(o => { o.visible = on; }); W.or(s, c); return [I.triangles, I.calls]; }; off[0] = conta(false); off[1] = conta(true);/* i conti nello stesso istante, senza lasciare girare la scena in mezzo */
      for (let j = 0; j < 12; j++) { const on = j % 2; C.forEach(o => { o.visible = !!on; }); const t0 = performance.now(); W.or(s, c); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); (on ? a : z).push(performance.now() - t0); await new Promise(r => setTimeout(r, 20)); }
      C.forEach(o => { o.visible = true; }); msCon = +Math.min(...a).toFixed(1); msSenza = +Math.min(...z).toFixed(1); solo = [off[1][0] - off[0][0], off[1][1] - off[0][1]]; }
    return { t: window.__CPM_CITTA2508 || null, msCon, msSenza, quadro, vista, solo, calls: con[1], tri: con[0], tot, mpx: +mpx.toFixed(2), mf: +mf.toFixed(2), ms: +Math.min(...T).toFixed(1) };
  }, camera);
  R.pe = page.pe; await page.context().close(); console.log(scena, rosso ? 'ROSSO' : 'verde', JSON.stringify(R)); return R;
}
try {
  const p = await pagina(false), A0 = await p.evaluate(() => {
    const F = eval('citta2508'), C = {}, S = eval('SEGNI2508'), pan = eval('panorama2508'), club = new Set(eval('CLUBS').map(c => c.id)), out = [], manca = []; for (const id of club) { const q = F({ id }); if (q) C[id] = q; else manca.push(id); } const visti = new Set(); for (const id of Object.keys(C)) { if (visti.has(C[id])) { delete C[id]; continue; } visti.add(C[id]); }/* due squadre della stessa citta' si disegnano una volta */
    for (const id of Object.keys(C)) { const r = { id, club: club.has(id), segni: [].concat(C[id].segni || [], C[id].davanti || [], (C[id].extra && C[id].extra.davanti) || []).filter(s => !S[s[0]]).map(s => s[0]), ore: {} };
      for (const ora of ['day', 'dusk', 'night']) { const c = document.createElement('canvas'); c.width = 768; c.height = 144; const g = c.getContext('2d', { willReadFrequently: true }), t = performance.now(); pan(g, 768, 144, C[id], ora, { az0: -48, az1: 48, el0: -1, seme: 7 }); const d = g.getImageData(0, 0, 768, 144).data, ms = performance.now() - t; let n = 0, l = 0; for (let i = 3; i < d.length; i += 16) if (d[i] > 40) { n++; l += d[i - 3] + d[i - 2] + d[i - 1]; } r.ore[ora] = [+(n / (d.length / 16)).toFixed(2), Math.round(l / n / 3), Math.round(ms)]; }
      out.push(r); } return { out, manca }; });
  if (p.pe.length) no('A errore di pagina ' + p.pe[0]); await p.context().close();
  if (A0.manca.length) no(`A club senza citta': ${A0.manca}`); const A = A0.out;
  for (const r of A) { const o = r.ore; if (!r.club) no(`A ${r.id}: nessun club con questo id`); if (r.segni.length) no(`A ${r.id}: segni inesistenti ${r.segni}`); for (const h in o) if (!(o[h][0] > .15 && o[h][0] < .9)) no(`A ${r.id} ${h}: coperto ${o[h][0]}`); if (o.day[1] - o.night[1] < 35) no(`A ${r.id}: giorno e notte uguali (${o.day[1]}/${o.night[1]})`); if (Math.max(...Object.values(o).map(v => v[2])) > 400) no(`A ${r.id}: disegno in ${JSON.stringify(o)}`); }
  console.log(`A: ${A.length} citta' · ` + A.slice(0, 6).map(r => r.id + ' ' + JSON.stringify(r.ore)).join(' '));
  /* (F) [giro 2598 · PO-2825] CIO' CHE E' STATO VERIFICATO SULLE FONTI NON SI PERDE (docs/sviluppo/RAPPORTO-giro2598.md): da che parte sta il mare (-1 sinistra, +1 destra) e
     l'ordine dei monumenti da sinistra a destra. Il rosso e' la stessa tabella letta allo specchio: deve bocciare ogni riga. */
  { const FATTI = { napoli: [1], pal: [1, 'cupoleRosse'], marse: [1], sal: [-1], gen: [-1, 'faro', 'castello'], cag: [-1], bar: [-1, 'castello', 'sagrada'], bol: [0, 'dueTorri', 'campanile', 'sanLuca'], cre: [0, 'campanile', 'battistero'], par: [0, 'battistero', 'campanile', 'cupola'],
      ver: [0, 'campanile', 'castello'], udi: [0, 'campanile', 'palazzo'], bvb: [0, 'torreU', 'gotica', 'torreTv'], che: [0, 'cupola', 'grattacieli', 'ruota', 'bigBen'], bsc: [0, 'torreTv', 'cupola'], liv: [0, 'liver', 'cupola', 'gotica'], hbu: [0, 'gru', 'campanile', 'gotica'], por: [0, 'clerigos', 'ponteArco'], gal: [0, 'minareti', 'galata', 'ponteSospeso'] };
    const q = await pagina(false), F = await q.evaluate(FATTI => { const C = eval('CITTA2508'), out = []; for (const sp of [1, -1]) for (const id in FATTI) { const c = C[id], [mare, ...ord] = FATTI[id], m = c.mare, riva = !m || m[0] <= -90 && m[1] >= 90 ? 0 : m[0] <= -90 ? -1 : 1, az = {}; for (const s of [...(c.segni || []), ...(c.davanti || [])]) if (!(s[0] in az)) az[s[0]] = s[1] * sp;
      out.push({ sp, id, ok: riva * sp === mare && ord.every((k, i) => k in az && (!i || az[ord[i - 1]] < az[k])) }); } return out; }, FATTI); await q.context().close();
    for (const r of F) if (r.sp === 1 && !r.ok) no(`F ${r.id}: mare o monumenti non stanno piu' dove dicono le fonti`); else if (r.sp === -1 && r.ok && !(FATTI[r.id][0] === 0 && FATTI[r.id].length < 3)) no(`F ${r.id}: allo specchio passa lo stesso, il controllo e' cieco`);
    console.log(`F: ${F.filter(r => r.sp === 1 && r.ok).length}/${Object.keys(FATTI).length} citta' come le fonti · allo specchio ${F.filter(r => r.sp === -1 && r.ok).length}`); }
  const NOME = await (async () => ID)();
  /* (P) [giro 2601 · PO-2828] la ripresa del pullman per intero: il centro della citta' resta nel quadro oltre meta' dell'arrivo (rosso __CPM_NO_G2601) */
  if ((process.env.CPM_SOLO || 'pullman').includes('pullman')) { const fino = {}; for (const m of [2, 3]) { const p = await pagina(m); await p.evaluate(id => { document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
      ReactDOM.createRoot(el).render(React.createElement(eval('Pullman1020'), { club: { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' }, opp: eval('CLUBS').find(c => c.id === id), stadio: 'Stadio' })); }, ID);
      const q = await p.waitForFunction(() => { const G = window.__CPM_G1020; return G && (G.nero || G.fineS) ? { fino: G.finoCitta2601 || 0, ins: (G.insFermo || []).length } : null; }, null, { timeout: 90000, polling: 50 }).then(h => h.jsonValue()); fino[m] = q; if (p.pe.length) no('P errore di pagina ' + p.pe[0]); await p.context().close(); }
    if (!(fino[2].fino >= 4)) no(`P la citta' esce dal quadro a ${fino[2].fino} s`); if (!(fino[2].ins >= 3)) no(`P insegna vista in ${fino[2].ins} campioni`); if (!(fino[3].fino < 3.7)) no(`P il rosso la tiene fino a ${fino[3].fino} s`); console.log(`P: citta' nel quadro fino a ${fino[2].fino} s (rosso ${fino[3].fino}) · insegna in ${fino[2].ins} campioni`); }
  for (const s of (process.env.CPM_SOLO || 'parata,pullman,autografi,presentazione,aereo,ufficio,scuola').split(',')) {
    const r1 = await braccio(s, true), v1 = await braccio(s, false), v2 = await braccio(s, false), r2 = await braccio(s, true), v = { ...v1, ms: Math.min(v1.ms, v2.ms), mpx: Math.min(v1.mpx, v2.mpx), mf: Math.min(v1.mf, v2.mf), tri: Math.min(v1.tri, v2.tri) }, r = { ...r1, ms: Math.min(r1.ms, r2.ms), mpx: Math.min(r1.mpx, r2.mpx), mf: Math.min(r1.mf, r2.mf), tri: Math.max(r1.tri, r2.tri) };
    for (const x of [r1, v1]) if (x.pe.length) no(`${s}: errore di pagina ${x.pe[0]}`);
    if (!v.t) no(`B ${s}: il panorama di ${NOME} non c'e'`); else { if (v.t.scena !== s) no(`B ${s}: testimone di ${v.t.scena}`); if (VITA.includes(s) && !(v1.vista >= .03)) no(`B ${s}: la citta' occupa solo ${v1.vista} dello schermo`); if (s !== 'ufficio' && s !== 'presidente' && !(v.quadro > 1)) no(`B ${s}: panorama fuori dal quadro`); if (ID === 'sal' && (v.t.citta !== 'Salerno' || !v.t.segni.includes('arechi'))) no(`B ${s}: non e' Salerno (${JSON.stringify(v.t)})`); }
    if (r.t) no(`B ${s}: il rosso non spegne`);
    /* in parata folla e accessori cambiano dettaglio da soli (fino a 6.500 triangoli fra due corse uguali, margine 6.000): li' si giudica la sola citta' */
    const dT = s === 'parata' && v.solo ? v.solo[0] : v.tri - r.tri, dC = s === 'parata' && v.solo ? v.solo[1] : v.calls - r.calls;
    if (dT > r.tot * .02) no(`C ${s}: triangoli +${dT}, ${v.tri} contro ${r.tri} (scena intera ${r.tot})`); if (dC > 4) no(`C ${s}: chiamate +${dC}, ${v.calls} contro ${r.calls}`); if (v.mf - r.mf > Math.max(r.mpx * .04, VITA.includes(s) ? .25 : 0) + (PRIMA[s] || 0)/* scene leggere: un quarto di milione di punti, 1 MB */) no(`C ${s}: tele della scena ${v.mf} contro ${r.mf} Mpx (tutte ${r.mpx})`); const [mv, mr] = v1.msCon != null ? [Math.min(v1.msCon, v2.msCon), Math.min(v1.msSenza, v2.msSenza)] : [v.ms, r.ms]; if (mv > mr * 1.15 + 1) no(`C ${s}: disegno ${mv} contro ${mr} ms`);
    console.log(`C ${s}: ${v.calls}/${r.calls} ch · ${v.tri}/${r.tri} tri · ${v.mf}/${r.mf} Mpx senza corpi (tutte ${r.mpx}) · sola citta' ${v.solo} · ${mv}/${mr} ms (${v1.msCon != null ? 'con e senza la citta\'' : 'verde/rosso'})`);
  }
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close(); console.log(ok ? 'citta-2508: VERDE' : 'citta-2508: ROSSO'); process.exit(ok ? 0 : 1);
