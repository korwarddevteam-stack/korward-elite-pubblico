/* [giri 2660-2662 · PO-2887..2889] DOPO LA RESPINTA IL PORTIERE NON STA A GUARDARE.
   Tre misure sul gioco disegnato (corpi accesi, passo di scena fisso 1/60, posizioni lette dentro il disegno):
   A  gi88 respinta col corpo, pallone libero a 3-5 u: il portiere lo raccoglie entro 2 s dal contatto. Rosso __CPM_NO_G2660: nessuna raccolta.
   B  gi3 respinta in tuffo: in piedi (fine della clip) almeno 0,3 s prima che col rosso __CPM_NO_G2661.
   C  gi3 col difensore messo dietro al portiere, sulla retta del pallone (gancio __CPM_K62): gli gira intorno, mai sotto 0,95 u e senza restare
      li' accanto; rosso __CPM_NO_G2662: gli passa attraverso.
   Una scena per pagina; una scena senza dati (o gi88 mai respinta col corpo in 3 prove) e' rossa. Uso: npm run pallone-libero-2660 (~4 min). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser();
async function scena(g, nome, ...accesi) {
  const prepara = p => p.addInitScript(f => {
    window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day'; window.__CPM_REALWAIT = 1; for (const x of f) if (x) window[x] = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const R = T.WebGLRenderer;
      const W = function (o) { const r = new R(o), orig = r.render.bind(r);
        r.render = (S, C) => { const M = window.__M; if (M && !r.getRenderTarget() && S.isScene) { try { M.tick(S); } catch (e) { M.err = String(e); } return undefined; } return orig(S, C); }; return r; };
      W.prototype = R.prototype; Object.assign(W, R); T.WebGLRenderer = W; }, 2);
  }, accesi);
  const { page } = await apriPartita780(b, srv.address().port, { name: nome }, { pagina: { viewport: { width: 384, height: 480 }, deviceScaleFactor: 1 }, prepara });
  try {
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
    await page.evaluate(g => {
      window.__CPM_FORCE_OUTCOME = 'miss'; window.__CPM_FORCE_KIND = 'saved';
      window.__M = { r: 0, ch: 0, fr: [], tick(S) {
        const M = this, ph = window.__CPM_PHASE(); if (!/^hl_/.test(ph)) return; window.__CPM_DT60 = 1; if (ph === 'hl_choose') M.ch++; if (ph !== 'hl_result') return; M.r++;
        S.updateMatrixWorld(true); const V = new window.THREE.Vector3(), A = window.__CPM_AV1029().filter(a => a && a.proc);
        const bac = a => { if (!a.__bac60) (a.visualRoot || a.root).traverseVisible(o => { if (!a.__bac60 && o.isSkinnedMesh) a.__bac60 = o.skeleton.bones.find(z => /pelvis/.test(z.name)); }); return a.__bac60 ? a.__bac60.getWorldPosition(V).toArray() : null; };
        const av = A.filter(a => a._isGk).sort((x, y) => y.root.position.x - x.root.position.x)[0], pe = av && bac(av); if (!pe) return;
        let pb = null; S.traverse(o => { if (!pb && o.isMesh && o.visible && o.geometry && o.geometry.type === 'SphereGeometry') { const q = o.geometry.parameters.radius; if (q > 0.1 && q < 0.35) pb = o.getWorldPosition(new window.THREE.Vector3()).toArray(); } }); if (!pb) return;
        M.fr.push({ r: M.r, g: av._gName || '', c: av._gAct ? av._gAct.getClip().name : '', d: Math.hypot(pb[0] - pe[0], pb[2] - pe[2]) }); } };
      window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_SIT(g, true);
    }, g);
    const t0 = Date.now();
    while (Date.now() - t0 < 280000) { await sleep(350);
      const s = await page.evaluate(() => { const f = window.__CPM_PHASE(), M = window.__M; if (f === 'hl_result') window.__R = 1; if (!window.__R && f === 'hl_choose' && M.ch >= 40) window.__CPM_RESOLVE(0); return { f, r: M.r }; });
      if (s.f !== 'hl_choose' && s.f !== 'hl_result') await page.mouse.click(200, 300).catch(() => {}); if (s.r > 290 || (s.f === 'playing' && s.r > 30)) break; }
    const F = await page.evaluate(() => window.__M.fr), giro = await page.evaluate(() => window.__CPM_G2662 || null);
    if (F.length < 200) return null;
    /* il contatto = il primo minimo della distanza sotto 2 u */
    const ic = F.findIndex((f, i) => f.d < 2 && F[i + 1] && F[i + 1].d > f.d + 0.02); if (ic < 0) return null;
    const dopo = F.slice(ic), rac = dopo.find(f => /scoop/.test(f.c) && f.g === 'catch'), su = dopo.find(f => f.g !== 'dive');
    return { corpo: F[ic].g === 'block' ? 1 : 0, dp: +Math.max(...dopo.slice(0, 40).map(f => f.d)).toFixed(1), n: F.length, contatto: F[ic].r, raccolta: rac ? rac.r - F[ic].r : null, inPiedi: su ? su.r - F[ic].r : null, giro };
  } catch (e) { return null; } finally { await page.close().catch(() => {}); }
}
const LAV = [['A1', 88, 'Leo'], ['A2', 88, 'Marco'], ['Ar', 88, 'Leo', '__CPM_NO_G2660'], ['B', 3, 'Id'], ['Br', 3, 'Id', '__CPM_NO_G2661'], ['C', 3, 'Id', '__CPM_K62'], ['Cr', 3, 'Id', '__CPM_NO_G2662', '__CPM_K62']], R = {}, coda = LAV.slice();
await Promise.all([0, 1].map(async () => { while (coda.length) { const [k, g, n, ros, anche] = coda.shift(); /* gi88 a volte e' un tuffo (dipende da quanto lontano gli arriva): si ripete, al piu' 3 volte, finche' respinge col corpo; dichiarato nel conto */
  /* [giro 3365] ripetendo con lo stesso nome usciva tre volte lo stesso tuffo: a ogni ripetizione cambia il nome (al piu' 7); e una scena A in cui sul pallone va un compagno (il portiere giustamente lo lascia, lo misura respinta-1686) o C in cui nessuno va sul pallone si rifa' (al piu' 3) */
  const NOMI = g === 88 ? [n, 'Leo', 'Marco', 'Ugo', 'Ezio', 'Dario', 'Elio'].filter((q, i, a) => a.indexOf(q) === i) : [n, n, n], buona = q => q && (g === 88 ? q.corpo && (k === 'Ar' || !q.giro) : k[0] !== 'C' || q.giro);
  for (let i = 0; i < NOMI.length && !buona(R[k]); i++) { const x = await scena(g, NOMI[i], ros, anche, g === 88 && '__CPM_NO_G4142'/* [giro 4142] il pallone libero ora puo' giocarlo prima un difensore o un compagno (respinta-4142): qui si giudica il portiere quando tocca a lui */); if (x) { x.prove = i + 1; R[k] = x; } } console.log(k, 'gi' + g, n, ros || 'verde', JSON.stringify(R[k])); } }));
await b.close().catch(() => {}); srv.close();
const no = [];
for (const [k] of LAV) if (!R[k] || (k[0] === 'A' && (!R[k].corpo || (k !== 'Ar' && R[k].giro))/* col 2660 spento il portiere non raccoglie mai e quindi sul pallone va qualcun altro: e' il difetto, non un caso da rifare */)) no.push(`${k} non giudicata`);
if (!no.length) {
  for (const k of ['A1', 'A2']) if (R[k].raccolta == null || R[k].raccolta > 120) no.push(`${k}: pallone libero non raccolto entro 2 s (${R[k].raccolta})`);
  if (R.Ar.raccolta != null) no.push('A rosso: raccoglie anche col 2660 spento, il controllo non separa');
  if (R.B.inPiedi == null || R.Br.inPiedi == null || R.Br.inPiedi - R.B.inPiedi < 18) no.push(`B: in piedi dopo ${R.B.inPiedi} fotogrammi, col rosso ${R.Br.inPiedi} (differenza chiesta 18)`);
  if (!R.C.giro || !R.Cr.giro) no.push('C non giudicata: nessuno e\' andato sul pallone');
  else { if (R.C.giro.min < 0.95 || R.C.giro.dev > 60) no.push(`C: chi va sul pallone passa a ${R.C.giro.min} u dal portiere (minimo 0,95), deviazione ${R.C.giro.dev} fotogrammi (massimo 60)`);
    if (R.Cr.giro.min > 0.75) no.push(`C rosso: passa a ${R.Cr.giro.min} u, il controllo non separa`); }
}
if (no.length) { console.log('❌ pallone-libero-2660: ' + no.join(' · ')); process.exit(1); }
console.log(`✅ pallone-libero-2660: raccolto dopo ${R.A1.raccolta}-${R.A2.raccolta} fotogrammi (rosso mai) · in piedi dopo ${R.B.inPiedi} contro ${R.Br.inPiedi} · difensore a ${R.C.giro.min} u dal portiere contro ${R.Cr.giro.min}`); process.exit(0);
