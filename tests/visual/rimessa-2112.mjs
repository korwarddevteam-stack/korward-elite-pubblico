#!/usr/bin/env node
/* [giro highlights credibili 21/12, numero dal treno, pezzo 6] GUARDIANO «la rimessa del compagno si vede: pallone fra le mani,
   lancio a parabola, battitore nel quadro». Prima (censimento del giro): su gi83 «Ricevi la rimessa del compagno!» e gi149
   «Rimessa rapida del compagno — sorpresa!» il pallone nasceva ai piedi dell'eroe, nessuno lo lanciava; con la sola battuta
   arrivava rasoterra e sotto il velo dell'intro. Ora (src/04 ballAt «throw», src/15 battuta della rimessa dopo l'intro, src/12
   blocco _thr2112 + camera di controcampo) il compagno tiene il pallone sopra la testa con due mani, lo lancia, il pallone vola
   all'eroe e la camera tiene battitore ed eroe nel quadro.
   Partita vera, corpi accesi, scena provocata col percorso dell'intro (__CPM_FORCE_INTRO) e teatro acceso (__CPM_PRESENT),
   telefono 412x915. Testimone __CPM_R2112 (src/12) + __CPM_STATE (ndc del battitore) + __CPM_SPOT073 (chi batte).
     verde, per scena: fasi mano → volo → fine; in «mano» dopo l'intro (sotto il velo le mani vanno in presa) mani a <= 0,35 u dal pallone e pallone a >= 1,6 u; in volo il pallone
            sale a >= 2,0 u; a fine volo il pallone e' a <= 1,0 u dall'eroe; battitore nel quadro visibile (|x| <= 1, y fra -0,45
            e 1: sotto c'e' il pannello delle scelte) in almeno l'80% dei campioni di mano/lancio/volo dopo l'intro.
     rosso (__CPM_NO_G2112F, rimessa di prima): in almeno una scena niente lancio (nessuna fase «volo») o battitore fuori quadro.
   Uso: node rimessa-2112.mjs  (CPM_ARMI=verde,rosso · CPM_GI=83,149) */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ARMI = (process.env.CPM_ARMI || 'verde,rosso').split(','), GIS = (process.env.CPM_GI || '83,149').split(',');
const srv = await startServer(); const port = srv.address().port;
const lavori = []; for (const arm of ARMI) for (const gi of GIS) lavori.push({ arm, gi });
const prova = async (L) => {
  const b = await launchBrowser(); const errs = [];
  try {
    const prepara = async p => { p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
      await p.addInitScript((ros) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day';
        window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_INTRO_MS = 1500; if (ros) window.__CPM_NO_G2112F = 1; }, L.arm === 'rosso'); };
    const { page } = await apriPartita780(b, port, { name: 'Rim' + L.gi }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 }).catch(() => {});
    /* CPM_THR=n: processore rallentato n volte (CDP), come i runner del treno: li' a pochi fotogrammi al secondo lo stacco di scena
       arrivava dentro la scelta e rimetteva lo sguardo della regia (battitore nel quadro 3/130; a n=20 sul banco 0/15 e 1/16) */
    if (+process.env.CPM_THR > 1) { const c = await page.context().newCDPSession(page); await c.send('Emulation.setCPUThrottlingRate', { rate: +process.env.CPM_THR }); }
    await page.evaluate(g => { window.__CPM_R2112 = []; window.__CPM_FORCE_SIT(+g, true); }, L.gi);
    const C = []; const t0 = Date.now(); let visto = false;
    while (Date.now() - t0 < 30000) {
      await sleep(150);
      const w = await page.evaluate(() => { const A = window.__CPM_R2112 || []; const S = window.__CPM_STATE && window.__CPM_STATE();
        const sp = window.__CPM_SPOT073 && window.__CPM_SPOT073(); const t = sp && sp.spot && sp.spot.taker; const p = S && t != null && S.players[t];
        return { ph: window.__CPM_PHASE && window.__CPM_PHASE(), f: (A[A.length - 1] || {}).f || null, n: A.length, at: sp && sp.spot && sp.spot.at, nd: p && p.ndc ? [p.ndc.x, p.ndc.y] : null }; });
      if (w.ph === 'hl_intro') visto = true; if (!visto) continue;/* i campioni prima dell'intro sono della scena di prima */
      C.push(w); if (w.f === 'fine' || (w.ph === 'hl_choose' && !w.f && Date.now() - t0 > 12000)) break;
    }
    const A = await page.evaluate(() => window.__CPM_R2112 || []);
    if (process.env.CPM_DUMP || process.env.GITHUB_ACTIONS) console.log(L.arm, L.gi, JSON.stringify(C.map(c => [c.ph, c.f, c.nd && c.nd.map(v => +v.toFixed(2))])), JSON.stringify(A.filter(a => a.f === "mano").map(a => [a.ph[3], a.dm, a.by])));
    return { C, A, errs };
  } finally { await b.close(); }
};
const ris = [];
await Promise.all(lavori.map(async L => { let r; try { r = await prova(L); } catch (e) { r = { err: String(e).slice(0, 200) }; } ris.push({ ...L, ...r }); }));
srv.close();
const g = [];
for (const arm of ARMI) {
  let difetti = 0, giud = 0;
  for (const gi of GIS) {
    const r = ris.find(x => x.arm === arm && x.gi === gi); if (!r || r.err) { console.log(`  ${arm} gi${gi} NON GIUDICATO: ${r && r.err}`); if (arm === 'verde') g.push(`verde gi${gi}: non giudicato`); continue; }
    giud++;
    /* [giro 1238] su un runner lento (2 fps) i pochi fotogrammi in fase «mano» cadono tutti dentro hl_intro: il filtro li scartava e il verde usciva «fasi incomplete» con 76/76 del battitore nel quadro (corsa 51269880805). Si preferiscono i fotogrammi fuori dall'intro (come prima); se non ce ne sono si giudicano quelli dell'intro, che sono della stessa rimessa (distanza mani-pallone 0,12-0,14 contro soglia 0,35). Nessuna soglia cambiata. */
    const manoTutti = r.A.slice(Math.max(0, r.A.findIndex(a => a.ph === 'hl_intro'))).filter(a => a.f === 'mano'), manoFuori = manoTutti.filter(a => a.ph !== 'hl_intro');
    const fasi = [...new Set(r.A.map(a => a.f))], mano = manoFuori.length ? manoFuori : manoTutti, volo = r.A.filter(a => a.f === 'volo'), fine = r.A.filter(a => a.f === 'fine' || a.f === 'petto');
    const dm = mano.length ? Math.max(...mano.map(a => a.dm)) : null, bm = mano.length ? Math.min(...mano.map(a => a.by)) : null;
    const apice = volo.length ? Math.max(...volo.map(a => a.by)) : null, arr = fine.length ? fine[fine.length - 1].dh : null;
    const vis = r.C.filter(c => c.ph !== 'hl_intro' && ['mano', 'lancio', 'volo'].includes(c.f) && c.nd);
    const dentro = vis.filter(c => Math.abs(c.nd[0]) <= 1 && c.nd[1] >= -0.45 && c.nd[1] <= 1).length, quota = vis.length ? dentro / vis.length : null;
    console.log(`  ${arm.padEnd(5)} gi${gi} fasi ${fasi.join('>') || '—'} · mani-pallone max ${dm} · pallone in mano min ${bm} · apice ${apice} · arrivo ${arr} · battitore nel quadro ${dentro}/${vis.length} · errori ${r.errs.length}`);
    if (arm === 'verde') {
      if (!mano.length || !volo.length || !fine.length) g.push(`verde gi${gi}: fasi incomplete (${fasi.join('>')})`);
      else {
        if (dm > 0.35) g.push(`verde gi${gi}: mani lontane dal pallone (${dm})`);
        if (bm < 1.6) g.push(`verde gi${gi}: pallone non sopra la testa (${bm})`);
        if (apice < 2.0) g.push(`verde gi${gi}: lancio rasoterra (apice ${apice})`);
        if (arr > 1.0) g.push(`verde gi${gi}: il pallone non arriva all'eroe (${arr})`);
      }
      if (vis.length < 3) g.push(`verde gi${gi}: battitore non giudicato (${vis.length} campioni)`);
      else if (quota < 0.8) g.push(`verde gi${gi}: battitore nel quadro solo ${dentro}/${vis.length}`);
      if (r.errs.length) g.push(`verde gi${gi}: errori di pagina ${r.errs[0]}`);
    } else if (!volo.length || (vis.length && quota < 0.8)) difetti++;
  }
  if (arm === 'rosso') { if (!giud) g.push('rosso: non giudicato'); else if (!difetti) g.push('rosso: il difetto non si vede (rimessa vera anche col rosso)'); }
}
if (g.length) { console.log('❌ rimessa-2112'); g.forEach(x => console.log('  · ' + x)); process.exit(1); }
console.log('✅ rimessa-2112 (' + ARMI.join(' + ') + ')');
