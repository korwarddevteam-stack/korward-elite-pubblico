#!/usr/bin/env node
/* [giro 2354 · PO-2581] GUARDIANO: LA PELLE DELLA MANO SI LEGGE SENZA SCORRERE TUTTO IL CORPO. _pelleMano1882 (le mani posate: seduti in
   panchina via _maniSu1884, firma, spogliatoio) leggeva a ogni chiamata tutti i vertici di ogni maglia e tutte le ossa del corpo; misurato
   sul percorso vero (sito, processore x2) 6,3 s dei 35 s del velo d'ingresso. Banco, corpi accesi: su 8 corpi in scena, per le due mani,
   piano e coscia disegnata (_coscia1884): A il risultato con la scorciatoia e' IDENTICO a quello di prima (__CPM_NO_G2354), cifra per
   cifra · B tre giri di quote della coscia (la parte che costava) costano al piu' 0,5 volte i tre di prima. Rosso: CPM_ROSSO2354=1 (la scorciatoia spenta anche nel
   braccio nuovo) deve fallire su B. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO2354 === '1', braccio = ROSSO ? 'rosso' : 'verde';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const prepara = async p => { await p.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_TOD = 'night';
  const iv = setInterval(() => { if (!window.THREE || !THREE.WebGLRenderer) return; clearInterval(iv); const O = THREE.WebGLRenderer;
    const N = function (x) { const rr = new O(x); const R = rr.render.bind(rr); rr.render = (sc, c) => { if (sc && sc.isScene && sc.children.length > 20) window.__SC2354 = sc; return R(sc, c); }; return rr; }; N.prototype = O.prototype; THREE.WebGLRenderer = N; }, 5); }); };
let esito = 1, motivo = '';
try {
  const { page } = await apriPartita780(b, port, { name: 'Mani2354' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  await page.waitForFunction(() => { const S = window.__SC2354; if (!S) return false; let n = 0; S.traverse(o => { if (o.isSkinnedMesh && o.visible && o.skeleton && o.skeleton.bones.some(b => b.name === 'hand_r')) n++; }); return n >= 4; }, null, { timeout: 180000 }).catch(() => {});
  await sleep(1500);
  const r = await page.evaluate(rosso => { const S = window.__SC2354; if (!S) return { scena: false };
    const radici = new Set(); S.traverse(o => { if (!o.isSkinnedMesh || !o.visible || !o.skeleton || !o.skeleton.bones.some(b => b.name === 'hand_r')) return; let r0 = o; while (r0.parent && r0.parent !== S) r0 = r0.parent; radici.add(r0); });
    const tutte = [...radici], sed = tutte.filter(R => R.userData && R.userData.m1884), corpi = sed.concat(tutte.filter(R => !sed.includes(R))).slice(0, 8), casi = []; const vx = corpi.map(R => { let n = 0; R.traverse(o => { if (o.isSkinnedMesh && o.visible) n += o.geometry.attributes.position.count; }); return n; }); for (const R of corpi) { for (const l of ['l', 'r']) { casi.push([R, l]); } }
    const punti = []; for (const R of corpi) { let V = []; try { V = _verti1884(R, /^Hyper(Shorts|Leg)/); } catch (e) {} for (let k = 0; k < V.length; k += 3 * 23) for (const [ox, oz] of [[0, 0], [0.021, -0.013], [-0.037, 0.044]]) punti.push([R, V[k] + ox, V[k + 2] + oz]); }
    const giro = vecchio => { window.__CPM_NO_G2354 = vecchio ? 1 : (rosso ? 1 : undefined); const out = []; const Q = new Map(); let t = performance.now();
      for (const R of corpi) Q.set(R, _coscia1884(R)); t = performance.now(); for (let r = 0; r < 3; r++) for (const [R, x, z] of punti) { const y = Q.get(R)(x, z); if (!r) out.push(y); } const ms = performance.now() - t; for (const [R, l] of casi) out.push(JSON.stringify(_pelleMano1882(R, l, null, Q.get(R))));
      return { out, ms }; };
    const v = giro(true), n = giro(false); delete window.__CPM_NO_G2354;
    let diversi = 0, vuoti = 0; for (let i = 0; i < v.out.length; i++) { if (!Object.is(v.out[i], n.out[i])) diversi++; if (v.out[i] === 'null') vuoti++; }
    const sopra = v.out.filter(y => typeof y === 'number' && y > -9).length;
    return { scena: true, corpi: corpi.length, casi: casi.length, punti: punti.length, sopra, diversi, vuoti, msV: Math.round(v.ms), msN: Math.round(n.ms), es: String(n.out[n.out.length - 1]).slice(0, 120), sed: sed.length, vx }; }, ROSSO);
  const rap = r.msV ? +(r.msN / r.msV).toFixed(2) : null;
  console.log(`  corpi ${r.corpi} · punti della coscia ${r.punti} (sopra la gamba ${r.sopra}) · mani ${r.casi} · risultati diversi ${r.diversi} · vuoti ${r.vuoti} · prima ${r.msV} ms, ora ${r.msN} ms (rapporto ${rap}) · seduti ${r.sed} · vertici ${r.vx}`);
  if (!r.scena || r.corpi < 4 || r.sopra < 50 || r.vuoti === r.casi) motivo = 'corpi con le mani non trovati: non giudicato';
  else { const A = r.diversi === 0, B = rap <= 0.5; motivo = [A ? '' : `A ${r.diversi} risultati diversi da prima`, B ? '' : `B costo ${rap} di prima (tetto 0,5)`].filter(Boolean).join(' · '); }
  if (ROSSO) { esito = /B costo/.test(motivo) && !/^A /.test(motivo) ? 0 : 1; console.log(esito === 0 ? `PASS [rosso] senza 2354 il guardiano boccia (${motivo})` : `FAIL [rosso] ${motivo || 'il gioco senza 2354 passa: il guardiano non vede'}`); }
  else { esito = motivo ? 1 : 0; console.log(motivo ? `FAIL [verde] ${motivo}` : `PASS [verde] quote della coscia e pelle della mano identiche, al ${rap} del costo di prima`); }
} catch (e) { console.log(`FAIL [${braccio}] errore della sonda: ${String(e.message).slice(0, 200)}`); esito = 1; }
await b.close(); srv.close(); process.exit(esito);
