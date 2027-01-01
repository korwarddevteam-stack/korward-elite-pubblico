#!/usr/bin/env node
/* [giri 1761-1764 PO-1988..1991] GUARDIANO «GOL, PALO E BARRIERA SUI CALCI PIAZZATI DELL'EROE». Corpi accesi, 412x915, orologio della pagina a passi di 60 ms (20 ms sul palo).
   R rete (gi5, rigore segnato)      il pallone, oltre la linea, non torna verso il centro piu' di 0,2 u        rosso __CPM_NO_G1761: > 1,2 u
     [giro 3270] conta solo lo spostamento contro il verso del tiro: dal giro 2957 il pallone continua la sua diagonale fino alla rete di lato (0,4 u)
   P palo (gi5, rigore sul legno)    arriva a meno di 0,45 u dal piano dei pali e la quota non cade (> 0,45 u    rosso __CPM_NO_G1763: si ferma prima (> 0,6 u)
                                     in 60 ms)      mentre va verso la porta                                       e la quota cade
   A attesa (gi161 senza apertura) [giro 3369] provocata uguale nei due bracci (__CPM_PROV1762: il volo si ferma a 0,05 s): nelle 190 scene il caso non nasce piu' da solo
                                    il tiro parte entro 4 s di scena [3888: rincorsa] dall'armo                                    rosso __CPM_NO_G1762: resta in attesa
   B barriera (gi161 con apertura)   nessuno dei quattro si sposta di oltre 1 u in pianta nel secondo e mezzo      rosso __CPM_NO_G1764: > 2,5 u
                                     dopo il contatto
   Uso: node legno-rete-1761.mjs · CPM_SOLO=verde|rosso · CPM_CASI=R,P,A,B */
import { startServer, launchBrowser, sleep, apriPartita780 } from './lib/harness.mjs';

/* [giro 3888 · PO-4115] chi batte la punizione prende la rincorsa (passi indietro, pausa, corsa): dalla scelta al tocco 2,15 s, 3,4 s nel caso peggiore (rapporto 3888). Il tetto passa da 3 a 4 s;
   il rosso (__CPM_NO_G1762: il tiro non parte mai, 6,6 s di attesa) resta lontano. */
const TETTO_A = 4.6; /* [giro 4040] col 3890 (tiro a giro: due passi in piu, corsa curva) 4,1 s su GitHub; il rosso non parte mai in 6,6 s */
const CASI = { R: { gi: 5, kind: 'goal', no: 1761 }, P: { gi: 5, kind: 'post', no: 1763, passo: 20 }, A: { gi: 161, kind: 'post', no: 1762, prov: true }, B: { gi: 161, kind: 'post', no: 1764, intro: true } };
const SOLO = process.env.CPM_SOLO || '', SCELTI = (process.env.CPM_CASI || 'R,P,A,B').split(',');
const srv = await startServer(); const port = srv.address().port;
async function scena(c, rosso) {
  const b = await launchBrowser(); try {
    const { page } = await apriPartita780(b, port, { name: 'Tiri367' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara: async p => { await p.clock.install(); if (c.prov) await p.addInitScript(() => { window.__CPM_PROV1762 = 1; }); await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; if (r) window['__CPM_NO_G' + r] = 1; if (r === 1762) window.__CPM_NO_G3211 = 1; if (r === 1764) { window.__CPM_NO_G2318 = 1; window.__CPM_NO_G2313 = 1; } /* dal giro 3211 il pallone e' gia' al piede e il caso non capita piu' */ }, rosso ? c.no : 0); } });
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 }).catch(() => {});
    await page.evaluate(([g, i]) => { if (i) window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_SIT(g, true); }, [c.gi, !!c.intro]);
    if (c.intro) { await page.waitForFunction(() => /hl_(intro|move)/.test(window.__CPM_PHASE()), null, { timeout: 30000 }); await page.waitForFunction(() => window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }); await sleep(2500); } else await sleep(3500);
    for (let k = 0; k < 8; k++) { try { await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now()) + 100 + k * 300)); break; } catch (e) { if (k === 7) throw e; } }
    for (let k = 0; k < 40 && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; k++) { await page.clock.runFor(132); if (await page.evaluate(() => window.__CPM_PHASE()) === 'hl_choose') await page.clock.runFor(1000); }/* [giro 4074] sul banco carico l'introduzione era ancora in corso: la scelta veniva scartata e la scena restava «non giudicata» */
    await page.evaluate(k => { window.__CPM_FROZEN = false; window.__CPM_GK229 = []; window.__CPM_REC229 = 1; if (k === 'goal') window.__CPM_FORCE_OUTCOME = 'success'; else { window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = k; } window.__CPM_RESOLVE(0); }, c.kind);
    const S = []; let dopo = 0;
    for (let n = 0; n < 6600 / (c.passo || 60) && dopo < 2160 / (c.passo || 60); n++) {
      await page.clock.runFor(c.passo || 60);
      const x = await page.evaluate(() => { const R = window.__CPM_GK229 || [], L = R[R.length - 1] || {}; const m = []; for (const a of window.__CPM_AV1029()) if (a && a.proc && a.proc._muro1760) m.push([a.proc.position.x, a.proc.position.z]); return { at: L.at, t: L.aT, x: L.bx, y: L.by, z: L.bz, m }; });
      if (x.at || dopo) { S.push(x); if (x.t >= 0) dopo++; }
    }
    return S;
  } finally { await b.close().catch(() => {}); }
}
const giudica = { /* → [non giudicato?, misura, verde?, rosso?] */
  R: S => { const d = S.filter(s => s.x > 48.65); if (d.length < 8) return [`oltre la linea solo ${d.length} campioni`]; const g = Math.sign(d[0].z) || 1, L = d.map(s => g * (s.z - d[0].z)), v = Math.max(0, ...L.map(q => -q)), fuori = Math.max(...L); return [null, `ritorno verso il centro in rete ${v.toFixed(2)} u · avanti sulla diagonale ${fuori.toFixed(2)} u (entrato a z ${d[0].z})`, v <= 0.2 && fuori <= 0.6, v > 1.2]; },
  P: S => { const d = S.filter(s => s.t >= 0); if (d.length < 20) return [`campioni dal calcio ${d.length}`]; const i = d.reduce((a, s, k) => s.x > d[a].x ? k : a, 0); let cade = 0; for (let k = 3; k <= i; k++) cade = Math.max(cade, d[k - 3].y - d[k].y); const m = 48.6 - d[i].x; return [null, `distanza minima dal piano dei pali ${m.toFixed(2)} u · caduta massima di quota in 60 ms ${cade.toFixed(2)} u`, m < 0.45 && cade <= 0.45, m > 0.6 && cade > 0.6]; },
  A: S => { if (S.length < 20) return [`campioni ${S.length}`]; const i = S.findIndex(s => s.t >= 0); return [null, i < 0 ? `tiro mai partito in ${(S.length * 0.06).toFixed(1)} s` : `tiro partito dopo ${(i * 0.06).toFixed(1)} s`, i >= 0 && i * 0.06 <= TETTO_A, i < 0]; },
  B: S => { const d = S, dopo = S.filter(s => s.t >= 0).length; /* [giro 3762] dal momento in cui il tiro si prepara: l'uomo esce durante la rincorsa e al calcio aveva gia' fatto 6 u */ if (dopo < 25 || d.some(s => s.m.length !== 4)) return [`campioni ${d.length}, uomini ${[...new Set(d.map(s => s.m.length))].join('/')}`]; const v = Math.max(...[0, 1, 2, 3].map(k => Math.max(...d.map(s => Math.hypot(s.m[k][0] - d[0].m[k][0], s.m[k][1] - d[0].m[k][1]))))); return [null, `spostamento massimo di un uomo della barriera ${v.toFixed(2)} u`, v <= 1, v > 2.5]; },
};
const LAV = []; for (const k of SCELTI) { if (SOLO !== 'rosso') LAV.push([k, false]); if (SOLO !== 'verde') LAV.push([k, true]); }
let ok = true;
await Promise.all([0, 1].map(async () => { while (LAV.length) { const [k, rosso] = LAV.shift(), c = CASI[k]; const nome = `${rosso ? 'rosso' : 'verde'} · ${k} gi${c.gi} ${c.kind}`;
  let r; try { r = giudica[k](await scena(c, rosso)); } catch (e) { r = [String(e).slice(0, 160)]; }
  if (r[0]) { console.log(`❌ ${nome}: NON GIUDICATO (${r[0]})`); ok = false; continue; }
  const pass = rosso ? r[3] : r[2]; ok = ok && pass; console.log(`${pass ? '✅' : '❌'} ${nome}: ${r[1]}`); } }));
srv.close(); console.log(ok ? '✅ legno-rete-1761: VERDE' : '❌ legno-rete-1761: ROSSO'); process.exit(ok ? 0 : 1);
