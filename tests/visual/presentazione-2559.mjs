#!/usr/bin/env node
/* [giro 2559 · PO-2786, Antonio 25/12 «Data di presentazione non deve essere sempre uguale, anche nella stessa squadra, anno per anno deve essere un po' diversa, non
   sempre i soliti fuochi d'artificio. … più il club è piccolo o grande, più la presentazione deve essere in pompa magna oppure più semplice, con più o meno spettatori»]
   GUARDIANO. (A) su tutti i club e otto stagioni: mai lo stesso tema dell'anno prima, almeno quattro temi in quattro anni, fuochi solo ai grandi e al massimo una volta su
   quattro, spettatori piccolo < medio < grande, frasi con l'articolo giusto; (B) la scena vera, tre club: tema, sagome in tribuna crescenti e mai piu' degli spettatori
   detti, pubblico fuori quota del rosso; (C) COSTO contro il rosso (la scena di prima), stessa posa di camera: triangoli e punti delle tele non oltre +2%, chiamate non
   oltre +6 (+26 al piccolo, che di triangoli ne ha quasi meta'), disegno non oltre +15%; (D) nella carriera (percorso apriPresentazione) i nomi chiamati sono 3/4/5 e il testo dell'evento segue l'ora.
   Rosso: window.__CPM_NO_G2559. CPM_SOLO=A,B,D */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser(), SOLO = (process.env.CPM_SOLO || 'A,B,D').split(',');
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
async function pagina(rosso, save) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }), page = await ctx.newPage(); await installCdnRoutes(page); page.pe = [];
  await page.addInitScript(([r, s]) => { window.__CPM_GLB = true; window.__CPM_TOD = 'night'; if (r) window.__CPM_NO_G2559 = 1; if (s) { localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-intro-seen', '1'); } }, [rosso, save || null]);
  page.on('pageerror', e => page.pe.push(String(e.message).slice(0, 160))); page.on('console', m => { if (/pres2559/.test(m.text())) page.pe.push(m.text().slice(0, 160)); });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(400); return page;
}
async function scena(id, sn, rosso) {
  const page = await pagina(rosso);
  await page.evaluate(([id, sn]) => {
    const W = window.__W = { n: 0 }, Orig = THREE.WebGLRenderer, N = function (o) { const rr = new Orig(o), Or = rr.render.bind(rr); rr.render = function (s, c) { if (W.stop) return; const x = Or(s, c); if (s && s.isScene && s.children.length > 8) { W.n++; W.sc = s; W.cam = c; W.rr = rr; W.or = Or; } return x; }; return rr; }; N.prototype = Orig.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;left:0;top:0;width:384px;height:758px;background:#000'; document.body.appendChild(el);
    const club = CLUBS.find(c => c.id === id), nc = typeof tema2559 === 'function' && !window.__CPM_NO_G2559 ? CHIAMATI2559[tema2559(club, sn).lv] : 5, nomi = ['Marco Rossi', 'Luca Bianchi', 'Ivo Neri', 'Ugo Verdi', 'Leo Gallo'].slice(0, nc).concat('Eroe Prova');
    ReactDOM.createRoot(el).render(React.createElement(PresentationStage3D, { club, stagione: sn, beat: 1, total: nc + 3, seed: 7, avatarId: 3, heroNum: 9, nomi }));
  }, [id, sn]);
  await page.waitForFunction(() => window.__CPM_PRES200 && window.__CPM_PRES200.cg > 0 && (window.__CPM_PRES142 || {}).el > 4 && window.__W.n > 6, null, { timeout: 120000 }).catch(() => page.pe.push('corpi mai arrivati')); await sleep(6000);/* le trame dei corpi arrivano dopo */
  /* [giro 3390] si aspetta che non arrivino piu' tele (ferme per 3 s): con un tempo fisso un braccio aveva una tela dei capelli in piu' dell'altro */
  for (let k = 0, fermo = 0, prima = -1; k < 20 && fermo < 3; k++) { const n = await page.evaluate(() => { const S = new Set(); window.__W.sc.traverse(o => { for (const q of [].concat(o.material || [])) for (const j in q) if (q[j] && q[j].isTexture && q[j].image) S.add(q[j].image); }); return S.size; }); fermo = n === prima ? fermo + 1 : 0; prima = n; await sleep(1000); }
  const R = await page.evaluate(async () => {
    const W = window.__W, s = W.sc, g = W.rr.getContext(), px = new Uint8Array(4), T = []; W.stop = 1; const c = W.cam.clone(); c.fov = 46; c.position.set(8, 6, 34); c.lookAt(0, 5, 0); c.updateProjectionMatrix(); c.updateMatrixWorld(true);/* posa uguale nei due bracci */
    for (let j = 0; j < 9; j++) { const t0 = performance.now(); W.or(s, c); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); T.push(performance.now() - t0); await new Promise(r => setTimeout(r, 20)); }
    const tele = new Set(); let mpx = 0; s.traverse(o => { for (const q of [].concat(o.material || [])) for (const k in q) { const t = q[k]; if (t && t.isTexture && t.image && !tele.has(t.image)) { tele.add(t.image); mpx += (t.image.width * t.image.height || 0) / 1e6; } } });
    /* [giro 3773] le chiamate si contano SENZA i corpi della squadra: prima erano sparsi su 23 metri e la posa di prova ne vedeva la meta', ora sono un gruppo e li vede tutti
       (otto disegni per uomo). Il controllo e' sull'arredo, e il limite resta lo stesso; triangoli e tempo di disegno restano coi corpi. */
    const tri = W.rr.info.render.triangles, corpi = window.__CPM_PRES142.men; corpi.forEach(m => m.visible = false); W.or(s, c); const calls = W.rr.info.render.calls; corpi.forEach(m => m.visible = true);
    return { calls, tri, mpx: +mpx.toFixed(2), ms: +Math.min(...T).toFixed(1), folla: (window.__CPM_PRES225 || {}).sagome || 0, t: window.__CPM_PRES2559 || null }; });
  R.pe = page.pe; await page.context().close(); console.log(id, sn, rosso ? 'ROSSO' : 'verde', JSON.stringify(R)); return R;
}
try {
  if (SOLO.includes('A')) {
    const p = await pagina(false), R = await p.evaluate(() => { const out = { n: 0, uguali: [], vario: [], fuochi: [0, 0, 0], tot: [0, 0, 0], sp: [[], [], []], voci: new Set(), brutte: [] };
      for (const c of CLUBS) { out.n++; const T = [1, 2, 3, 4, 5, 6, 7, 8].map(s => tema2559(c, s)); T.forEach((t, i) => { out.tot[t.lv]++; if (t.fuochi) out.fuochi[t.lv]++; if (i && T[i - 1].id === t.id) out.uguali.push(c.id); out.sp[t.lv].push(t.spettatori); const nome = getStadiumName(c), v = voce2559(c, i + 1, false, nome); out.voci.add(v.nome); if (/\b(al|allo) [AEIOU]/i.test(v.a + ' ' + nome) || /al Stadi|undefined|null/.test(v.a + ' ' + nome + v.b)) out.brutte.push(v.a + ' ' + nome); if (/Buonasera|sera/.test(v.a) && t.ora === 'day') out.brutte.push('di giorno: ' + v.a); });
        if (new Set(T.slice(0, 4).map(t => t.id)).size < 4) out.vario.push(c.id); }
      out.sp = out.sp.map(L => [Math.min(...L), L.sort((x, y) => x - y)[L.length >> 1], L[L.length - 1]]); out.voci = [...out.voci]; return out; });
    console.log('A', JSON.stringify(R)); if (p.pe.length) no('A errore di pagina ' + p.pe[0]);
    if (R.uguali.length) no(`A stesso tema dell'anno prima: ${R.uguali.slice(0, 5)}`); if (R.vario.length) no(`A meno di quattro temi in quattro anni: ${R.vario.slice(0, 5)}`);
    if (R.fuochi[0] || R.fuochi[1] || !R.fuochi[2] || R.fuochi[2] > R.tot[2] / 4) no(`A fuochi ${R.fuochi} su ${R.tot}`); if (!(R.sp[0][2] < R.sp[1][0] && R.sp[1][1] < R.sp[2][1])) no(`A spettatori ${JSON.stringify(R.sp)}`);
    if (R.brutte.length) no(`A frasi: ${R.brutte.slice(0, 3).join(' | ')}`); await p.context().close();
  }
  if (SOLO.includes('B')) { const V = [];
    for (const [id, sn] of [['sal', 1], ['gen', 1], ['juve', 1]]) {
      const r1 = await scena(id, sn, true), v1 = await scena(id, sn, false), v2 = await scena(id, sn + 1, false), r2 = await scena(id, sn + 1, true);/* [giro 3390] ogni stagione col suo rosso: da un anno all'altro cambiano le teste */ V.push(v1);
      for (const x of [r1, v1, v2, r2]) if (x.pe.length) no(`B ${id}: ${x.pe[0]}`); if (r1.t) no(`B ${id}: il rosso non spegne`); if (!v1.t || !v2.t) { no(`B ${id}: testimone assente`); continue; }
      if (v1.t.tema === v2.t.tema) no(`B ${id}: due anni uguali (${v1.t.tema})`);
      for (const [v, r] of [[v1, r1], [v2, r2]]) { const q = `C ${id} ${v.t.tema}`; if (v.folla > v.t.spettatori) no(`B ${id}: ${v.folla} sagome per ${v.t.spettatori} spettatori`); if (v.tri > r.tri * 1.02) no(`${q}: triangoli ${v.tri} contro ${r.tri}`); if (v.calls > r.calls + (v.t.lv ? 6 : 26)) no(`${q}: chiamate ${v.calls} contro ${r.calls}`); if (v.mpx > r.mpx * 1.02) no(`${q}: tele ${v.mpx} contro ${r.mpx}`);
        if (v.ms > r.ms * 1.15) { // macchina contesa: una sola rimisura, dei due bracci di fila
          const a = v === v1 ? sn : sn + 1, rr = await scena(id, a, true), w = await scena(id, a, false); console.log(`${q}: rimisurato ${w.ms} contro ${rr.ms} ms (prima ${v.ms} contro ${r.ms})`);
          if (w.ms > rr.ms * 1.15) no(`${q}: disegno ${w.ms} contro ${rr.ms} ms`); } } }
    if (!(V[0].folla * 2 < V[1].folla && V[1].folla < V[2].folla)) no(`B sagome ${V.map(v => v.folla)}`);
  }
  if (SOLO.includes('D')) for (const [id, attesi] of [['sal', 3], ['gen', 4], ['juve', 5]]) for (const rosso of [false, true]) {
    const p0 = await pagina(false), club = await p0.evaluate(i => CLUBS.find(c => c.id === i), id); await p0.context().close();
    const page = await pagina(rosso, { phase: 'career', player: { name: 'Presenta Prova', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 4, week: 1, age: 24, ovr: 80, tutorialDone: true, campDone: true, jerseyNum: 9, jerseyNumSeason: 4, presidentModalSeason: 4, drawSeen: 4, mercatoSeen: 4, coachPactSeason: 4, presentedClub: id, presentSeason: 4, club, stats: { 'velocità': 78, tecnica: 78, fisico: 76, 'mentalità': 76, tiro: 80, passaggio: 76, dribbling: 79, posizionamento: 78 }, form: 80, morale: 72, fatigue: 25, coachTrust: 70, teamChemistry: 60, popularity: 45, bankBalance: 1e6, goals: 0, assists: 0, matches: 0, matchHistory: [], contract: { duration: 3, wage: 400000, expiresAtSeason: 8 } } });
    await sleep(900); await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }).catch(() => {}); await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 25000 }); await sleep(800);
    const testi = []; await page.evaluate(() => window.__CPM_CAREER.apriPresentazione(0)); await sleep(1500);
    await page.waitForFunction(() => !/caricamento dei giocatori/i.test(document.body.innerText || ''), null, { timeout: 60000 }).catch(() => no(`D ${id}: il caricamento non finisce`)); // il cartello copriva la riga dello speaker
    for (let k = 0; k < 9; k++) { testi.push(await page.evaluate(() => (document.body.innerText || '').replace(/\s+/g, ' ').slice(0, 420))); const av = page.getByRole('button', { name: /^Avanti/i }).first(); if (!(await av.count())) break; await av.click({ timeout: 8000 }); await sleep(700); }
    const chiamati = testi.length - 3; console.log('D', id, rosso ? 'ROSSO' : 'verde', chiamati, '·', testi[0], '·', testi[1]);
    if (page.pe.length) no(`D ${id}: ${page.pe[0]}`); if (chiamati !== (rosso ? 5 : attesi)) no(`D ${id} ${rosso ? 'rosso' : 'verde'}: ${chiamati} chiamati`); if (!rosso && !/\d\.\d{3} SPETTATORI/.test(testi[0])) no(`D ${id}: niente spettatori all'apertura`); if (rosso && !/SERATA DI PRESENTAZIONE/.test(testi[0])) no(`D ${id}: rosso senza la riga di prima`); await page.context().close(); }
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close(); console.log(ok ? 'presentazione-2559: VERDE' : 'presentazione-2559: ROSSO'); process.exit(ok ? 0 : 1);
