#!/usr/bin/env node
/* [giro 1029 · PO-1219, Antonio 16/12 10:15 «molte scene 3D, compresi gli highlights, hanno i giocatori o i personaggi 3D che si muovono
   sul posto senza alcun senso ... verificare a tappeto»] SONDA DEI PASSI SUL POSTO NELLA PARTITA VERA. Carriera dal salvataggio di prova,
   partita giocata in automatico coi corpi accesi, costruzione dell'azione e teatro accesi (__CPM_CINE, __CPM_PRESENT), 412x915.
   Dopo ogni disegno 3D (fuori dal gioco fluido, che e' 2D) si leggono per ogni scheletro visibile bacino e piedi in coordinate di mondo
   e la fase (__CPM_PHASE). Su finestre di W secondi reali: «passo sul posto» = bacino quasi fermo (netto < 0,15) ma un piede che fa
   strada (> 0,25) o si alza due volte (> 4 cm). Si sommano i secondi-corpo per fase, con il corpo sullo schermo, e si annotano i casi
   peggiori (fase, minuto, chi). Uso: node passi-partita-1029.mjs [secondi reali, default 420]. Esito out/passi-1029/partita.json. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/passi-1029/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const TMAX = +(process.argv[2] || 420) * 1000, W = 1.5;
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(); const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
const PASSO = !!+(process.env.CPM_MIS_MIN || 0); if (PASSO) { await page.clock.install(); await page.addInitScript(() => { window.__CPM_NO_ESIT2112 = 1; }); }
await page.addInitScript(([s, r, r2]) => { window.__CPM_GLB = true; window.__CPM_CINE = 1; if (r === 1) window.__CPM_NO_G1029P = 1; if (r === 2) window.__CPM_NO_G1501 = 1; window.__CPM_PRESENT = 1; window.__CPM_REALWAIT = 1; window.__CAD1029 = +(r2 || 0); try { localStorage.setItem('cpm-v3', s); localStorage.setItem('cpm-match-speed', '2'); } catch (e) {} }, [JSON.stringify(save), process.env.CPM_ROSSO_ARB ? 2 : process.env.CPM_ROSSO1029 ? 1 : 0, process.env.CPM_CAD1029 || 0]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1000);
await page.evaluate(() => {
  const P = window.__P1029 = { sk: new Map(), flag: {}, casi: [], tot: {} }; const O = THREE.WebGLRenderer; const v = new THREE.Vector3(), pr = new THREE.Vector3();
  const N = function (o) { const r = new O(o); const R = r.render.bind(r); r.render = (s, c) => { const x = R(s, c); try {
    const ph = window.__CPM_PHASE ? window.__CPM_PHASE() : '?'; if (!s || !s.isScene || ph === 'playing') return x; const t = performance.now() / 1000; if (window.__CAD1029 && window.__CAD1029 > 0) { if (t - (P.ultCad || 0) < window.__CAD1029) return x; P.ultCad = t; }/* [giro 1238] CPM_CAD1029: cadenza minima simulata (s) fra due campioni, per riprodurre sul banco il runner lento (mediana 0,245 s) */
    P.tot[ph] = (P.tot[ph] || 0); const vis0 = new Set();
    /* [25/12] il sobbalzo dell'arbitro alla fonte: con le camere di oggi in scelta l'arbitro non e' quasi mai disegnato e la misura sui corpi a schermo leggeva 0 anche col rosso. Quota del suo corpo guida: escursione nella fase. */
    try { if (ph === 'hl_choose') { const ar = (window.__CPM_AV1029 ? window.__CPM_AV1029() || [] : []).find(g => g && g._isRef && g.proc); if (ar) { const y = ar.proc.position.y, A = P.arbY = P.arbY || { n: 0, min: y, max: y, guida: false, disegnato: 0 }; A.n++; A.min = Math.min(A.min, y); A.max = Math.max(A.max, y); A.guida = !!ar.proc._glbDriven; if (ar.root && ar.root.visible) A.disegnato++; } } } catch (_e) {}
    /* intervallo fra due fotogrammi in scelta (diagnosi sul runner: la misura dei passi dipende dalla cadenza) */ if (ph === 'hl_choose') { if (P.uf != null) { const d = t - P.uf; if (d < 5) (P.fi = P.fi || []).length < 4000 && P.fi.push(d); } P.uf = t; } else P.uf = null;
    s.traverse(m => { if (!m.isSkinnedMesh || !m.skeleton) return; const B = m.skeleton.bones, k = B[0] && B[0].uuid; if (!k || vis0.has(k)) return; vis0.add(k);
      for (let p = m; p; p = p.parent) if (p.visible === false) return;
      let e = P.sk.get(k); if (!e) { const f = n => B.find(bb => bb.name === n); e = { pel: f('pelvis') || f('Hips') || f('mixamorigHips'), fl: f('foot_l') || f('LeftFoot') || f('mixamorigLeftFoot'), fr: f('foot_r') || f('RightFoot') || f('mixamorigRightFoot'), q: [], ult: 0 }; P.sk.set(k, e); }
      if (!e.pel || !e.fl || !e.fr) return; const row = [t]; for (const bb of [e.pel, e.fl, e.fr]) { v.setFromMatrixPosition(bb.matrixWorld); row.push(v.x, v.y, v.z); }
      /* [giro 3761] verso del corpo: chi si gira di piu' di mezzo radiante nella finestra fa passi veri (misurato: l'avversario in guardia che si volta di 140 gradi in 1,2 s) */
      let vy = 0; for (let p = m; p; p = p.parent) if (p.parent === s) { const w = p.matrixWorld.elements; vy = Math.atan2(w[8], w[10]); } row.push(vy);
      pr.setFromMatrixPosition(e.pel.matrixWorld).project(c); const sch = Math.abs(pr.x) < 1 && Math.abs(pr.y) < 1 && pr.z < 1;
      if (e.q.length && t - e.q[e.q.length - 1][0] > 1) e.q.length = 0; e.q.push(row); while (e.q.length > 2 && t - e.q[0][0] > 1.5) e.q.shift();
      if (t - e.q[0][0] < 1.2 || !sch) return; const a = e.q[0], z = row; const net = Math.hypot(z[1] - a[1], z[3] - a[3]);
      let st = [0, 0], al = [0, 0]; const ym = [Infinity, Infinity], su = [false, false]; for (const r of e.q) { ym[0] = Math.min(ym[0], r[5]); ym[1] = Math.min(ym[1], r[8]); }
      for (let i = 1; i < e.q.length; i++) for (let p = 0; p < 2; p++) { const o = 4 + p * 3; st[p] += Math.hypot(e.q[i][o] - e.q[i - 1][o], e.q[i][o + 2] - e.q[i - 1][o + 2]); const h = e.q[i][o + 1] - ym[p]; if (!su[p] && h > 0.04) { su[p] = true; al[p]++; } else if (su[p] && h < 0.015) su[p] = false; }
      const dt = z[0] - e.ult; e.ult = z[0]; P.tot[ph] += Math.min(dt, 0.5);
      /* [giro 3761] a parte i corpi fermi nella clip d'attesa: molti avversari oggi aspettano in guardia, dove la regola 1029 non agisce, e diluivano il braccio rosso */
      let inAtt = false, inG = false; try { const GA = window.__CPM_AV1029 && window.__CPM_AV1029(); for (let p = m; p && GA; p = p.parent) { const A = GA.find(g => g && g.root === p); if (A) { inG = (A.mx._actions || []).some(q => q.getEffectiveWeight() > 0.5 && /defend-ready/.test(q.getClip().name)); inAtt = !!A.idle && A.idle.getEffectiveWeight() > 0.9 && !(A.mx._actions || []).some(q => q !== A.idle && q.getEffectiveWeight() > 0.15); break; } } } catch (_e) {}
      if (inAtt) { P.totI = P.totI || {}; P.totI[ph] = (P.totI[ph] || 0) + Math.min(dt, 0.5); if (net < 0.15) { const A = P.strI = P.strI || {}; (A[ph] = A[ph] || []).length < 4000 && A[ph].push(+Math.max(st[0], st[1]).toFixed(3)); } }
      /* [giro 3823] chi aspetta IN GUARDIA (mx-defend-ready) sta di proposito sulle punte: si conta a parte, con la strada dei piedi */
      if (inG) { P.totG = P.totG || {}; P.totG[ph] = (P.totG[ph] || 0) + Math.min(dt, 0.5); const A = P.strG = P.strG || {}; if (net < 0.15) (A[ph] = A[ph] || []).length < 4000 && A[ph].push(+Math.max(st[0], st[1]).toFixed(3)); }
      let gir = 0; for (const q of e.q) gir = Math.max(gir, Math.abs(Math.atan2(Math.sin(q[10] - z[10]), Math.cos(q[10] - z[10]))));
      if (net < 0.15 && gir < 0.5 && (Math.max(st[0], st[1]) > 0.25 || Math.max(al[0], al[1]) >= 2)) { P.flag[ph] = (P.flag[ph] || 0) + Math.min(dt, 0.5); if (inG) { P.flagG = P.flagG || {}; P.flagG[ph] = (P.flagG[ph] || 0) + Math.min(dt, 0.5); } if (inAtt) { P.flagI = P.flagI || {}; P.flagI[ph] = (P.flagI[ph] || 0) + Math.min(dt, 0.5); } try { const GA = window.__CPM_AV1029 && window.__CPM_AV1029(); if (GA) { let arb = false; for (let p = m; p && !arb; p = p.parent) arb = GA.some(g => g && g._isRef && g.root === p); if (arb) { P.flagArb = P.flagArb || {}; P.flagArb[ph] = (P.flagArb[ph] || 0) + Math.min(dt, 0.5); } } } catch (_e) {}
        if (P.casi.length < 400) P.casi.push({ ph, min: window.__CPM_CLOCK ? window.__CPM_CLOCK() : null, sit: window.__CPM_CURSIT ? String(window.__CPM_CURSIT()).slice(0, 40) : null, chi: (()=>{const GA=window.__CPM_AV1029&&window.__CPM_AV1029();if(!GA)return null;let A=null,i=-1;for(let p=m;p&&!A;p=p.parent){i=GA.findIndex(g=>g&&g.root===p);if(i>=0)A=GA[i];}if(!A)return {i:-1};const w=x=>x&&x.getEffectiveWeight?+x.getEffectiveWeight().toFixed(2):null;const pc=A.proc||{};return {i,eroe:!!pc._isHero,lato:pc._side!=null?pc._side:(pc.userData&&pc.userData.side),gk:!!(pc._isGK||pc._gk),g:A._gName||null,run:w(A.run),idle:w(A.idle),runNome:A.run&&A.run.getClip?A.run.getClip().name:null,att:(A.mx&&A.mx._actions||[]).filter(a=>a.getEffectiveWeight()>0.15).map(a=>a.getClip().name+':'+a.getEffectiveWeight().toFixed(2)+(a.paused?'p':'')+(a.timeScale!==1?'x'+a.timeScale.toFixed(2):'')).join(' '),vel:pc._spd!=null?+(+pc._spd).toFixed(2):null};})(),alt:+(()=>{const hb=B.find(bb=>bb.name==='head');if(!hb)return 0;v.setFromMatrixPosition(hb.matrixWorld);return v.y-Math.min(row[5],row[8]);})().toFixed(2), net: +net.toFixed(2), strada: +Math.max(st[0], st[1]).toFixed(2), alz: al, sch: [+pr.x.toFixed(2), +pr.y.toFixed(2)] }); } });
  } catch (_e) {} return x; }; return r; };
  N.prototype = O.prototype; THREE.WebGLRenderer = N;
});
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 });
try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
await page.evaluate(() => window.__CPM_CAREER.playMatch());
let scelte = 0, auto = false, fotoFatta = false; const t0 = Date.now(), fasi = []; let ult = '';
/* [rossi del treno 23/12, corsa 51283292527] SI ASPETTA LA MISURA, NON UN TEMPO: sul runner (due core, piu' pagine insieme) in secondi-corpo in scelta
   la sonda chiudeva con 0-26 s misurati dopo il suo tempo fisso, e il guardiano usciva non giudicato. Con CPM_MIS_MIN la partita continua
   oltre il tempo dato finche' la misura non e' arrivata, al piu' due volte quel tempo. */
const MISMIN = +(process.env.CPM_MIS_MIN || 0);
const misura0 = () => page.evaluate(() => { const P = window.__P1029; return P ? (P.tot.hl_choose||0) : 0; }).catch(() => 0);
while (Date.now() - t0 < (MISMIN ? 4 * TMAX : TMAX)) {
  if (MISMIN && !PASSO && Date.now() - t0 >= TMAX && await misura0() >= MISMIN) break;
  const ph = await page.evaluate(() => window.__CPM_PHASE ? window.__CPM_PHASE() : null).catch(() => null);
  if (ph !== ult) { fasi.push(`${Math.round((Date.now() - t0) / 1000)}s:${ph}`); ult = ph; }
  if (!auto && ph && await page.evaluate(() => typeof window.__CPM_AUTOPLAY === 'function').catch(() => false)) { await page.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 11, policy: 'mano', tickMs: 150 })).catch(() => {}); auto = true; }
  /* [giro 3701] LA SCELTA SI MISURA A PASSO FISSO. Sul runner lento un fotogramma ogni 1-1,7 s azzerava le code: 5 secondi-corpo misurati su 60 in cinque minuti (corsa 52649445627).
     Ora in scelta il pilota automatico si ferma e l'orologio della pagina va avanti di 50 ms per fotogramma, 5 s per scena (circa 200 secondi-corpo): stessa misura su ogni macchina. */
  if (PASSO && ph === 'hl_choose') {
    await page.evaluate(() => window.__CPM_AUTOPLAY(false)).catch(() => {});
    for (let k = 0; k < 8; k++) { try { await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now()) + 100 + k * 300)); break; } catch { /* l'orologio e' andato avanti */ } }
    for (let i = 0; i < 100 && (i % 20 || await page.evaluate(() => window.__CPM_PHASE()) === 'hl_choose'); i++) await page.clock.runFor(50);
    scelte++; if (await misura0() >= MISMIN ) break;
    await page.clock.resume(); await page.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 11, policy: 'mano', tickMs: 150 })).catch(() => {});
    for (let i = 0; i < 100 && await page.evaluate(() => window.__CPM_PHASE()) === 'hl_choose'; i++) await sleep(300); continue; }
  if (ph === 'hl_choose' && !fotoFatta) { fotoFatta = true; await sleep(3500); await page.screenshot({ path: new URL(`scelta-${process.env.CPM_ROSSO_ARB ? 'arb' : process.env.CPM_ROSSO1029 ? 'rosso' : 'verde'}.jpg`, OUT).pathname, type: 'jpeg', quality: 82 }); }
  if (ph === 'ended') break; await sleep(PASSO ? 150 : 1000);
}
const R = await page.evaluate(() => { const P = window.__P1029; return { tot: P.tot, flag: P.flag, flagArb: P.flagArb || {}, totI: P.totI || {}, flagI: P.flagI || {}, strI: P.strI || {}, totG: P.totG || {}, flagG: P.flagG || {}, strG: P.strG || {}, arbY: P.arbY || null, casi: P.casi }; });
await page.screenshot({ path: new URL('partita-fine.jpg', OUT).pathname, type: 'jpeg', quality: 70 });
R.fasi = fasi; R.pageerror = pe; R.rosso = !!process.env.CPM_ROSSO1029; R.idle1029 = await page.evaluate(() => window.__CPM_IDLE1029 || null).catch(() => null); fs.writeFileSync(new URL(process.env.CPM_ROSSO_ARB ? 'partita-arb.json' : process.env.CPM_ROSSO1029 ? 'partita-rosso.json' : 'partita.json', OUT), JSON.stringify(R, null, 1));
const per = {}; for (const c of R.casi) { const k = c.ph + ' · ' + (c.sit || '') ; per[k] = (per[k] || 0) + 1; }
console.log('secondi-corpo misurati per fase', JSON.stringify(Object.fromEntries(Object.entries(R.tot).map(([k, x]) => [k, +x.toFixed(1)]))));
{ const fi = await page.evaluate(() => (window.__P1029 && window.__P1029.fi) || []).catch(() => []); const q = f => { const a = [...fi].sort((x, y) => x - y); return a.length ? +a[Math.floor(f * (a.length - 1))].toFixed(3) : null; }; console.log(`cadenza in scelta: fotogrammi ${fi.length} · mediana ${q(0.5)} s · p90 ${q(0.9)} s · oltre 1 s ${fi.filter(x => x > 1).length}`); }
console.log('secondi-corpo SUL POSTO per fase', JSON.stringify(Object.fromEntries(Object.entries(R.flag).map(([k, x]) => [k, +x.toFixed(1)]))));
console.log('fasi', fasi.join(' '));
console.log('casi per fase/scena', JSON.stringify(per));
await b.close(); srv.close();
