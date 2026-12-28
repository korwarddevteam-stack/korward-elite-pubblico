/* [giro 3246] gli abbracci della convocazione non attraversano i corpi, e il bimbo ha le braccia di un bimbo.
   Antonio 27/12: «gli abbracci attraversano il corpo dell'eroe, bimbo con braccia lunghissime».
   Nei passaggi fra un gesto e l'altro (dieci istanti al secondo attorno a «Convocato!», allo scatto e all'ingresso nell'abbraccio) le mani si disegnano intere
   (il taglio che nasconde le gambe sotto la gonna le cancellava) e nessun polso si piega oltre i 55 gradi.
   L'eroe si alza dal divano con le mani ancora alla testa e ci mette almeno mezzo secondo (prima: mani sulle ginocchia e in piedi in un quarto di secondo).
   Il CT tiene la lista per i bordi (Antonio 28/12: «Le mani del CT che attraversano il foglio»): dita distese sul retro, pollice sulla facciata che legge, nessun triangolo
   di mano che taglia il foglio mentre legge, alza gli occhi e respira. Rosso: la presa di prima, senza dita guidate.
   Sul salotto montato da solo, a orologio fermo, conta i punti di mani e avambracci affondati piu' di 3,5 cm in busto, spalle, testa e gambe di un altro
   (una mano appoggiata su una felpa sta entro i 3 cm). Rosso: le stesse prese spinte 6 cm dentro, e le braccia del bimbo tese come nella clip. */
import { installCdnRoutes, sleep } from './harness.mjs';
import { contatti3246, braccia3246, giunti3246, maniTagliate3246, alzata3246, lista3246 } from './contatti-3246.mjs';
export const TEMPI = [15.3, 15.95, 16.6, 17.3, 18.6, 20], TETTO = 120, PASSAGGI = [13.4, 13.5, 13.6, 13.7, 13.8, 13.9, 14, 14.1, 14.9, 15, 15.1, 15.2, 15.4, 16.9, 17, 17.1, 17.2, 17.3], POLSO = 55;
export async function abbracci3246(b, srv, caso, rosso) {
  const c = await b.newContext({ viewport: { width: 300, height: 300 } }), page = await c.newPage(); await installCdnRoutes(page); const O = { caso, fondi: 0, dove: [], gomito: null, braccio: null, polso: 0, tagliate: 0 };
  try {
    if (rosso) await page.addInitScript(() => { window.__CPM_ROSSO_MANI3246 = true; });
    await page.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_G2794 = 1; window.__CPM_TIENI1095 = 1; window.__CPM_TETTO1050 = 90000; window.__CPM_T3246 = 0.5; });
    await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
    await page.evaluate(caso => { document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;z-index:9999'; document.body.appendChild(el);
      const p = { name: 'Marco Ferrante', avatarId: 3, nation: 'Italia', position: 'Attaccante', season: 9, age: 24, jerseyNum: 9, club: CLUBS[0], nationalCaps: 7, matches: 31, goals: 14, life: caso === 'genitori' ? {} : { name: 'Giulia', stage: 'genitore', since: { s: 1, w: 1 } } };
      ReactDOM.createRoot(el).render(React.createElement(Salotto3246, { player: p, sc: scena2461(p, { opp: 'Belgio' }, { torneo: 'Mondiale', host: 'Germania', gruppo: ['Belgio', 'Croazia', 'Scozia'] }), onFine: () => {} })); }, caso);
    await page.waitForFunction(() => { const v = window.__CPM_VELO1029, s = window.__CPM_VITA2570; return s && s.pronta && v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 100000 });
    if (rosso) await page.evaluate(() => { const H = window.__CPM_P3246.stretti; for (const g of [H.coppia, H.mamma]) for (const k of ['e', 'd']) for (const l of ['l', 'r']) g[k][l].s = -0.06; for (const m of [H.padre.r, H.figlio.l_, H.figlio.r_]) m.s = -0.06; H.tese = true; window.__CPM_P3246.lista.molle = 1; });
    { O.taglia = 0; O.pollice = 0; O.ditaZ = 0; for (const t of [4.95, 5.6, 6.3, 7, 7.7, 8.4, 9.1, 9.8, 12.2, 12.6, 13.2]) { await page.evaluate(t => { window.__CPM_T3246 = t; }, t); await sleep(500); const R = await page.evaluate(lista3246); O.taglia = Math.max(O.taglia, R.taglia);
      for (const l of ['l', 'r']) { const p = R.dita['thumb_' + l]; if (!p || p[1] > 1 || p[1] < -15) O.pollice++; for (const d of ['index', 'middle', 'ring', 'pinky']) { const q = R.dita[d + '_' + l]; if (!q || q[0] < -1 || q[0] > 20) O.ditaZ++; } } } }
    { const A = []; for (const t of [14.82, 15.05, 15.5]) { await page.evaluate(t => { window.__CPM_T3246 = t; }, t); await sleep(900); A.push(await page.evaluate(alzata3246)); } O.maniTesta = A[0].mani; O.salita = Math.round((A[1].alta - A[0].alta) / (A[2].alta - A[0].alta) * 100); }
    for (const t of TEMPI) { await page.evaluate(t => { window.__CPM_T3246 = t; }, t); await sleep(1600); const R = await page.evaluate(contatti3246, {});
      for (const [k, v] of Object.entries(R)) if (/^[^.]*\.(mano|avambraccio)/.test(k) && v.fondi) { O.fondi += v.fondi; O.dove.push(`${t}: ${k} ${v.cm} cm (${v.fondi})`); }
      if (caso === 'figlio' && t === 15.95) Object.assign(O, await page.evaluate(() => { const T = window.THREE, u = window.__CPM_VITA2570._chi.b, n = {}; u.rig.kid.traverse(o => { if (o.isBone && !n[o.name]) n[o.name] = o; }); const w = k => n[k].getWorldPosition(new T.Vector3());
        return { gomito: Math.max(...['L', 'R'].map(l => { const G = w(l + '_Forearm'); return Math.round(w(l + '_Upperarm').sub(G).angleTo(w(l + '_Hand').sub(G)) * 57.3); })) }; })); }
    for (const t of PASSAGGI) { await page.evaluate(t => { window.__CPM_T3246 = t; }, t); await sleep(700); const J = await page.evaluate(giunti3246), Z = await page.evaluate(maniTagliate3246);
      for (const [k, v] of Object.entries(J)) if (v.polso > O.polso) { O.polso = v.polso; O.quale = `${k} a ${t}`; } for (const k in Z) O.tagliate = Math.max(O.tagliate, Z[k][0]); }
    if (caso === 'figlio') { const B = (await page.evaluate(braccia3246)).b; O.braccio = +(Math.max(...['S', 'D'].map(l => B[l].omero + B[l].avambraccio + B[l].mano)) / B.alto).toFixed(3); }
  } catch (e) { O.err = String(e.message || e).slice(0, 200); }
  await c.close().catch(() => {}); return O; }
export function motiviAbbracci(O) { const m = []; if (O.err) return ['errore: ' + O.err]; if (O.fondi > TETTO) m.push(`mani e braccia dentro i corpi: ${O.fondi} punti (tetto ${TETTO})`);
  if (O.tagliate > 0) m.push(`mani disegnate a meta': ${O.tagliate} triangoli cancellati`); if (!(O.polso > 0 && O.polso <= POLSO)) m.push(`polso piegato di ${O.polso}° (${O.quale})`);
  if (!(O.taglia === 0)) m.push(`mani del CT attraverso il foglio: ${O.taglia} triangoli`); if (O.pollice || O.ditaZ) m.push(`presa del foglio persa: pollice ${O.pollice}, dita ${O.ditaZ}`);
  if (!(O.maniTesta <= 32)) m.push(`si alza con le mani a ${O.maniTesta} cm dalla testa`); if (!(O.salita <= 50)) m.push(`si alza di scatto: ${O.salita}% della salita in un quarto di secondo`);
  if (O.caso === 'figlio') { if (!(O.gomito <= 138)) m.push(`braccia del bimbo tese nel salto: gomito ${O.gomito}°`); if (!(O.braccio >= 0.30 && O.braccio <= 0.42)) m.push(`braccio del bimbo ${O.braccio} della statura`); } return m; }
