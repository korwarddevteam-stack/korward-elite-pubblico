#!/usr/bin/env node
/* [giro 1029 · PO-1219, Antonio 16/12 23:19 «Perche' l'eroe muove sempre all'impazzata piedi e gambe?» «In tutti gli highlights» «Anche dopo un cross o dopo un gol, mentre aspetta un passaggio»: SOLO L'EROE, per fase.] Derivata da passi-partita-1029: Antonio 16/12 10:15 «molte scene 3D, compresi gli highlights, hanno i giocatori o i personaggi 3D che si muovono
   sul posto senza alcun senso ... verificare a tappeto»] SONDA DEI PASSI SUL POSTO NELLA PARTITA VERA. Carriera dal salvataggio di prova,
   partita giocata in automatico coi corpi accesi, costruzione dell'azione e teatro accesi (__CPM_CINE, __CPM_PRESENT), 412x915.
   Dopo ogni disegno 3D (fuori dal gioco fluido, che e' 2D) si leggono per ogni scheletro visibile bacino e piedi in coordinate di mondo
   e la fase (__CPM_PHASE). Su finestre di W secondi reali: «passo sul posto» = bacino quasi fermo (netto < 0,15) ma un piede che fa
   strada (> 0,25) o si alza due volte (> 4 cm). Si sommano i secondi-corpo per fase, con il corpo sullo schermo, e si annotano i casi
   peggiori (fase, minuto, chi). Uso: node passi-partita-1029.mjs [secondi reali, default 420]. Esito out/passi-1029/partita.json. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/eroe-gambe-1029/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const TMAX = +(process.argv[2] || 420) * 1000, W = 1.5;
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(); const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
await page.addInitScript(([s, r, re]) => { window.__CPM_GLB = true; window.__CPM_CINE = 1; if (r) window.__CPM_NO_G1029P = 1; if (re) window.__CPM_NO_G1029E = 1; window.__CPM_PRESENT = 1; window.__CPM_REALWAIT = 1; try { localStorage.setItem('cpm-v3', s); localStorage.setItem('cpm-match-speed', '2'); } catch (e) {} }, [JSON.stringify(save), !!process.env.CPM_ROSSO1029, !!process.env.CPM_ROSSOE]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1000);
await page.evaluate(() => {
  const P = window.__P1029 = { sk: new Map(), flag: {}, casi: [], tot: {} }; const O = THREE.WebGLRenderer; const v = new THREE.Vector3(), pr = new THREE.Vector3();
  const N = function (o) { const r = new O(o); const R = r.render.bind(r); r.render = (s, c) => { const x = R(s, c); try {
    const ph = window.__CPM_PHASE ? window.__CPM_PHASE() : '?'; if (!s || !s.isScene || ph === 'playing') return x; const t = performance.now() / 1000;
    P.tot[ph] = (P.tot[ph] || 0); const vis0 = new Set();
    s.traverse(m => { if (!m.isSkinnedMesh || !m.skeleton) return; const B = m.skeleton.bones, k = B[0] && B[0].uuid; if (!k || vis0.has(k)) return; vis0.add(k);
      for (let p = m; p; p = p.parent) if (p.visible === false) return;
      { const GA = window.__CPM_AV1029 && window.__CPM_AV1029(); const H = GA && (GA.find(x => x && x.proc && x.proc._isHero) || GA[0]); let ok = false; if (H && H.root) for (let x = m, j = 0; x && j < 14; x = x.parent, j++) if (x === H.root) { ok = true; break; } if (!ok) return; P.H = H;
        try { const mt = H.mx ? H.mx.time : 0; const S = P.S || (P.S = {}); const r = S[ph] || (S[ph] = { sec: 0, passi: 0, fermo: 0, passiFermo: 0, why: {}, clipP: {} });
          const dm = P.mt0 != null ? mt - P.mt0 : 0; P.mt0 = mt; if (dm > 0 && dm < 0.2) { r.sec += dm; const p4 = H._p469; const fm = p4 && p4.why === ''; if (fm) r.fermo += dm; if (p4) { r.why[p4.why] = (r.why[p4.why] || 0) + dm; p4.f.forEach((F, i) => { if (F.st && F.st !== (P.lst || (P.lst = []))[i]) { r.passi++; if (fm) r.passiFermo++; const acts = (H.mx._actions || []).filter(q => q.isRunning() && q.getEffectiveWeight() > 0.15).map(q => q.getClip().name + (q.timeScale !== 1 ? 'x' + q.timeScale.toFixed(2) : '')).join(','); r.clipP[acts] = (r.clipP[acts] || 0) + 1; } P.lst[i] = F.st; }); }
            if (dm > 0 && dm < 0.2 && H.root && H._footL && H._footR) { const rp = H.root.position; const C = P.C || (P.C = { pr: null, up: [false, false], ym: [9, 9] }); const sp = C.pr ? Math.hypot(rp.x - C.pr.x, rp.z - C.pr.z) / dm : 0; C.pr = C.pr || new THREE.Vector3(); C.pr.copy(rp);
              const vb = sp < 0.6 ? 'lento' : sp < 2 ? 'medio' : 'veloce'; const K = (r.cad || (r.cad = {}))[vb] || (r.cad[vb] = { sec: 0, alz: 0, clip: {} }); K.sec += dm; const vv = new THREE.Vector3();
              [H._footL, H._footR].forEach((f, i) => { f.getWorldPosition(vv); const h = vv.y - rp.y; C.ym[i] = Math.min(C.ym[i] + dm * 0.02, h); const d = h - C.ym[i]; if (!C.up[i] && d > 0.05) { C.up[i] = true; K.alz++; const acts = (H.mx._actions || []).filter(q => q.isRunning() && q.getEffectiveWeight() > 0.3).map(q => q.getClip().name + (q.timeScale !== 1 ? 'x' + q.timeScale.toFixed(2) : '')).join(','); K.clip[acts] = (K.clip[acts] || 0) + 1; } else if (C.up[i] && d < 0.02) C.up[i] = false; }); } } } catch (_e) {} }
      let e = P.sk.get(k); if (!e) { const f = n => B.find(bb => bb.name === n); e = { pel: f('pelvis') || f('Hips') || f('mixamorigHips'), fl: f('foot_l') || f('LeftFoot') || f('mixamorigLeftFoot'), fr: f('foot_r') || f('RightFoot') || f('mixamorigRightFoot'), q: [], ult: 0 }; P.sk.set(k, e); }
      if (!e.pel || !e.fl || !e.fr) return; const row = [t]; for (const bb of [e.pel, e.fl, e.fr]) { v.setFromMatrixPosition(bb.matrixWorld); row.push(v.x, v.y, v.z); }
      pr.setFromMatrixPosition(e.pel.matrixWorld).project(c); const sch = Math.abs(pr.x) < 1 && Math.abs(pr.y) < 1 && pr.z < 1;
      if (e.q.length && t - e.q[e.q.length - 1][0] > 1) e.q.length = 0; e.q.push(row); while (e.q.length > 2 && t - e.q[0][0] > 1.5) e.q.shift();
      if (t - e.q[0][0] < 1.2 || !sch) return; const a = e.q[0], z = row; const net = Math.hypot(z[1] - a[1], z[3] - a[3]);
      let st = [0, 0], al = [0, 0]; const ym = [Infinity, Infinity], su = [false, false]; for (const r of e.q) { ym[0] = Math.min(ym[0], r[5]); ym[1] = Math.min(ym[1], r[8]); }
      for (let i = 1; i < e.q.length; i++) for (let p = 0; p < 2; p++) { const o = 4 + p * 3; st[p] += Math.hypot(e.q[i][o] - e.q[i - 1][o], e.q[i][o + 2] - e.q[i - 1][o + 2]); const h = e.q[i][o + 1] - ym[p]; if (!su[p] && h > 0.04) { su[p] = true; al[p]++; } else if (su[p] && h < 0.015) su[p] = false; }
      const dt = z[0] - e.ult; e.ult = z[0]; P.tot[ph] += Math.min(dt, 0.5);
      /* [giro 3602 · PO-3829] SOLO I PASSI FATTI DURANTE LA CLIP. La finestra di 1,5 s contava al disappunto la rincorsa e il calcio di un attimo prima (misurato: 1,8 s di falso rosso, tutti nei primi istanti della
         clip). Il giudizio guarda i fotogrammi da quando conduzione o disappunto comandano il corpo (peso oltre 0,8), almeno 0,6 s: stesse soglie di prima. */
      { const A = (P.H && P.H.mx && P.H.mx._actions || []).find(q => q.isRunning() && q.getEffectiveWeight() > 0.8 && /dribble|disappunto/.test(q.getClip().name)); const n = A ? A.getClip().name : null; if (n !== P.vn || ph !== P.vph) { P.vn = n; P.vph = ph; P.dal = t; }
        if (n && t - P.dal >= 0.6) { const Q = e.q.filter(r => r[0] >= P.dal); if (Q.length > 2) { const a0 = Q[0], s2 = [0, 0], a2 = [0, 0], y2 = [Infinity, Infinity], u2 = [false, false]; for (const r of Q) { y2[0] = Math.min(y2[0], r[5]); y2[1] = Math.min(y2[1], r[8]); }
          for (let i = 1; i < Q.length; i++) for (let p = 0; p < 2; p++) { const o = 4 + p * 3; s2[p] += Math.hypot(Q[i][o] - Q[i - 1][o], Q[i][o + 2] - Q[i - 1][o + 2]); const h = Q[i][o + 1] - y2[p]; if (!u2[p] && h > 0.04) { u2[p] = true; a2[p]++; } else if (u2[p] && h < 0.015) u2[p] = false; }
          const V = P.V || (P.V = {}), K = V[ph + ' ' + n] || (V[ph + ' ' + n] = { sec: 0, vuoto: 0, strada: 0 }), d2 = Math.min(dt, 0.5); K.sec += d2; K.strada = Math.max(K.strada, s2[0], s2[1]); if (Math.hypot(z[1] - a0[1], z[3] - a0[3]) < 0.15 && (Math.max(s2[0], s2[1]) > 0.25 || Math.max(a2[0], a2[1]) >= 2)) K.vuoto += d2; } } }
      if (net < 0.15 && (Math.max(st[0], st[1]) > 0.25 || Math.max(al[0], al[1]) >= 2)) { P.flag[ph] = (P.flag[ph] || 0) + Math.min(dt, 0.5); try { const mx = P.H && (P.H.mx); const acts = mx && mx._actions ? mx._actions.filter(q => q.isRunning() && q.getEffectiveWeight() > 0.15).map(q => q.getClip().name + ':' + q.getEffectiveWeight().toFixed(2) + (q.timeScale !== 1 ? 'x' + q.timeScale.toFixed(2) : '')) : null; const kk = ph + ' ' + (acts ? acts.join(',') : '?'); P.clip = P.clip || {}; P.clip[kk] = (P.clip[kk] || 0) + Math.min(dt, 0.5); } catch (_e) {}
        if (P.casi.length < 400) P.casi.push({ ph, min: window.__CPM_CLOCK ? window.__CPM_CLOCK() : null, sit: window.__CPM_CURSIT ? (o => o && typeof o === 'object' ? String(o.text || o.intent || o.gi || '') + (o.gi != null ? ' gi' + o.gi : '') : String(o))(window.__CPM_CURSIT()).slice(0, 60) : null, chi: (()=>{const GA=window.__CPM_AV1029&&window.__CPM_AV1029();if(!GA)return null;let A=null,i=-1;for(let p=m;p&&!A;p=p.parent){i=GA.findIndex(g=>g&&g.root===p);if(i>=0)A=GA[i];}if(!A)return {i:-1};const w=x=>x&&x.getEffectiveWeight?+x.getEffectiveWeight().toFixed(2):null;const pc=A.proc||{};return {i,eroe:!!pc._isHero,lato:pc._side!=null?pc._side:(pc.userData&&pc.userData.side),gk:!!(pc._isGK||pc._gk),g:A._gName||null,run:w(A.run),idle:w(A.idle),runNome:A.run&&A.run.getClip?A.run.getClip().name:null,att:(A.mx&&A.mx._actions||[]).filter(a=>a.getEffectiveWeight()>0.15).map(a=>a.getClip().name+':'+a.getEffectiveWeight().toFixed(2)+(a.paused?'p':'')+(a.timeScale!==1?'x'+a.timeScale.toFixed(2):'')).join(' '),vel:pc._spd!=null?+(+pc._spd).toFixed(2):null};})(),alt:+(()=>{const hb=B.find(bb=>bb.name==='head');if(!hb)return 0;v.setFromMatrixPosition(hb.matrixWorld);return v.y-Math.min(row[5],row[8]);})().toFixed(2), net: +net.toFixed(2), strada: +Math.max(st[0], st[1]).toFixed(2), alz: al, sch: [+pr.x.toFixed(2), +pr.y.toFixed(2)] }); } });
  } catch (_e) {} return x; }; return r; };
  N.prototype = O.prototype; THREE.WebGLRenderer = N;
});
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 });
try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
await page.evaluate(() => window.__CPM_CAREER.playMatch());
let auto = false, fotoFatta = false, tScelta = 0, piazzati = 0; const t0 = Date.now(), fasi = []; let ult = '';
/* [rossi del treno 23/12, corsa 51283292527] SI ASPETTA LA MISURA, NON UN TEMPO: sul runner (due core, piu' pagine insieme) in secondi di scelta+esito
   la sonda chiudeva con 0-26 s misurati dopo il suo tempo fisso, e il guardiano usciva non giudicato. Con CPM_MIS_MIN la partita continua
   oltre il tempo dato finche' la misura non e' arrivata, al piu' due volte quel tempo. */
const MISMIN = +(process.env.CPM_MIS_MIN || 0);
const misura0 = () => page.evaluate(() => { const P = window.__P1029; return P ? (P.tot.hl_choose||0)+(P.tot.hl_result||0) : 0; }).catch(() => 0);
while (Date.now() - t0 < (MISMIN ? 2 * TMAX : TMAX)) {
  if (MISMIN && Date.now() - t0 >= TMAX && await misura0() >= MISMIN) break;
  const ph = await page.evaluate(() => window.__CPM_PHASE ? window.__CPM_PHASE() : null).catch(() => null);
  if (ph !== ult) { fasi.push(`${Math.round((Date.now() - t0) / 1000)}s:${ph}`); ult = ph; }
  if (!auto && ph && await page.evaluate(() => typeof window.__CPM_AUTOPLAY === 'function').catch(() => false)) { await page.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 11, policy: 'mano', tickMs: 150 })).catch(() => {}); auto = true; }
  if (ph === 'hl_choose' && !fotoFatta) { fotoFatta = true; await sleep(3500); await page.screenshot({ path: new URL(`scelta-${process.env.CPM_ROSSO1029 ? 'rosso' : 'verde'}.jpg`, OUT).pathname, type: 'jpeg', quality: 82 }); }
  /* [rossi del treno grande 23/12] dalla 7.999.460 i piazzati li batte il compagno della gerarchia e la loro scheda non ha il tempo che
     scade: con la politica «mano» nessuno preme e la partita restava ferma sulla prima punizione (misurato: scelta dal 105° secondo
     al 330°, 18 s di esito in tutto, rosso a 1,7 s «non riprodotto»). Dopo 20 s sulla stessa scheda di un piazzato la sonda la risolve
     come misura-304 (giro 1226); le schede normali le chiude il gioco. */
  if (ph === 'hl_choose') { if (!tScelta) tScelta = Date.now(); else if (Date.now() - tScelta > 20000) { const it = await page.evaluate(() => { try { const c = window.__CPM_CURSIT && window.__CPM_CURSIT(); return c && c.intent; } catch (e) { return null; } }).catch(() => null);
    if (/^(freekick|penalty|corner)$/.test(it || '')) { piazzati++; await page.evaluate(() => { setTimeout(() => { try { window.__CPM_RESOLVE && window.__CPM_RESOLVE(0); } catch (e) {} }, 0); }).catch(() => {}); } tScelta = Date.now(); } } else tScelta = 0;
  if (ph === 'ended') break; await sleep(1000);
}
console.log(`piazzati risolti dalla sonda: ${piazzati}`);
console.log('fasi (secondi reali:fase)', fasi.join(' '));
const R = await page.evaluate(() => { const P = window.__P1029; return { tot: P.tot, flag: P.flag, casi: P.casi, clip: P.clip || {}, V: P.V || {}, S: P.S || {} }; });
await page.screenshot({ path: new URL('partita-fine.jpg', OUT).pathname, type: 'jpeg', quality: 70 });
R.fasi = fasi; R.pageerror = pe; R.rosso = !!process.env.CPM_ROSSO1029; R.idle1029 = await page.evaluate(() => window.__CPM_IDLE1029 || null).catch(() => null); fs.writeFileSync(new URL(process.env.CPM_ROSSOE ? 'partita-rossoE.json' : process.env.CPM_ROSSO1029 ? 'partita-rosso.json' : 'partita.json', OUT), JSON.stringify(R, null, 1));
const per = {}; for (const c of R.casi) { const k = c.ph + ' · ' + (c.sit || '') ; per[k] = (per[k] || 0) + 1; }
console.log('secondi-corpo misurati per fase', JSON.stringify(Object.fromEntries(Object.entries(R.tot).map(([k, x]) => [k, +x.toFixed(1)]))));
console.log('secondi-corpo SUL POSTO per fase', JSON.stringify(Object.fromEntries(Object.entries(R.flag).map(([k, x]) => [k, +x.toFixed(1)]))));
console.log('clip dell eroe quando e fermo e muove le gambe', JSON.stringify(Object.entries(R.clip).sort((a, b) => b[1] - a[1]).slice(0, 14).map(([k, x]) => k + ' ' + x.toFixed(1))));
console.log('PASSI eroe per fase (secondi di scena)', JSON.stringify(Object.fromEntries(Object.entries(R.S).map(([k, r]) => [k, { sec: +r.sec.toFixed(1), passi: r.passi, alSec: +(r.passi / Math.max(r.sec, 0.01)).toFixed(2), fermo: +r.fermo.toFixed(1), why: Object.fromEntries(Object.entries(r.why).map(([a, b]) => [a, +b.toFixed(1)])), clip: Object.entries(r.clipP).sort((a, b) => b[1] - a[1]).slice(0, 6), cad: Object.fromEntries(Object.entries(r.cad || {}).map(([a, K]) => [a, { sec: +K.sec.toFixed(1), alzSec: +(K.alz / Math.max(K.sec, 0.01)).toFixed(2), clip: Object.entries(K.clip).sort((x, y) => y[1] - x[1]).slice(0, 5) }])) }])), null, 1));
console.log('casi per fase/scena', JSON.stringify(per));
await b.close(); srv.close();
/* GIUDIZIO (guardiano eroe-gambe-1029): secondi dell'eroe fermo con le gambe a vuoto mentre suona la conduzione di palla o il disappunto,
   nella scelta e nell'esito. Verde: <= 1,0 s e nessun errore di pagina. Rosso __CPM_NO_G1029E (CPM_ROSSOE=1): >= 3,0 s (misurato 15,6 s). */
console.log('conduzione e disappunto da soli', JSON.stringify(R.V));
const _bad = Object.entries(R.V).filter(([k]) => /^hl_(choose|result) /.test(k)).reduce((a, [, x]) => a + x.vuoto, 0);
const _cop = (R.tot.hl_choose || 0) + (R.tot.hl_result || 0);
console.log(`eroe-gambe-1029 ${process.env.CPM_ROSSOE ? 'ROSSO' : 'VERDE'}: gambe a vuoto con conduzione/disappunto ${_bad.toFixed(1)} s su ${_cop.toFixed(0)} s di scelta+esito, errori di pagina ${R.pageerror.length}`);
if (_cop < 60) { console.log('NON GIUDICATO: meno di 60 s di scelta+esito'); process.exit(2); }
if (process.env.CPM_ROSSOE) { if (_bad < 3) { console.log('ROSSO non riprodotto: il guardiano non vede il difetto'); process.exit(1); } console.log('ok: il rosso riproduce il difetto'); }
else { if (_bad > 1 || R.pageerror.length) { console.log('ROSSO: l eroe fermo muove le gambe a vuoto'); process.exit(1); } console.log('VERDE'); }
