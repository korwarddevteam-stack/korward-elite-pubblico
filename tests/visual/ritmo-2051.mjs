#!/usr/bin/env node
/* [giro 2051 · PO-2278] GUARDIANO E SONDA DEL RITMO delle scene 3D fuori dal campo (Antonio 24/12 «Troppo tempo perso a zoomare»): la scena com'e' nel gioco
   (involucro, scritte e «Salta» compresi) con l'orologio finto di braccia-passi-1610, una foto a ogni secondo dal velo alzato alla chiusura.
   GUARDIANO (senza CPM_PASSO): durata di ogni scena, nel verde e nel rosso, e «Salta» toccabile (elementFromPoint) appena c'e' la scena.
   SONDA: node ritmo-2051.mjs scena[,scena] · CPM_PASSO secondi fra le foto · CPM_FLAG=__X · CPM_ETI. Esito out/ritmo-2051/<scena><eti>-<s>.jpg */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SCENE as Z } from './zfight-scene-1241.mjs';
import { orologio1610 } from './braccia-passi-1610.mjs';
const OUT = new URL('./out/ritmo-2051/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = Z.firma[1].club, PL = { name: 'Marco Ferrante', avatarId: 3, jerseyNum: 9, club: CLUB, season: 1 };
export const INV = { ...Object.fromEntries(['spogliatoio', 'festa', 'pullman', 'aereo', 'sorteggio'].map(k => [k, Z[k]])),
  sconfitta: ['Spogliatoio854', { ...Z.spogliatoio[1], dopo: { io: 0, lo: 4, frase: 'Stasera fa male. Da domani si riparte, tutti insieme.', capNome: 'Luca Ferri', capRuolo: 'Capitano', club: CLUB.n } }],
  fascia: ['Spogliatoio854', { ...Z.spogliatoio[1], dopo: { f434: 1, frase: 'Questa fascia adesso è tua. Portala come hai sempre giocato.', capNome: 'Luca Ferri', capRuolo: 'Capitano uscente', club: CLUB.n } }],
  firma: ['FirmaScena1019', { firma: { club: CLUB, tipo: 'trasferimento', anni: 3 }, player: PL }], autografi: ['AutografiScena883', { aut: { gradino: 2 }, player: PL }],
  infermeria: ['InfermeriaScena1018', { inf: { tipo: 'visita', club: CLUB }, player: PL }], fisio: ['InfermeriaScena1018', { inf: { tipo: 'fisio', club: CLUB, label: 'Affaticamento muscolare' }, player: PL }],
  ...Object.fromEntries(['spot', 'ospedale', 'scuola', 'beneficenza'].map(t => [t, ['ImpegnoScena863', { imp: { tipo: t }, player: PL }]])) };
/* apre la scena, aspetta (in tempo vero) che sia pronta e senza velo, poi la porta avanti a passi: restituisce i secondi alla chiusura */
export async function ritmo(b, porta, nome, { flag = [], foto = 0, eti = '', max = 22, props = {}, lento = 0, blocco = 0 } = {}) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 } }), page = await ctx.newPage(); await installCdnRoutes(page); if (lento) await page.route(/\.glb(\?|$)/, async x => { await sleep(lento); await x.continue().catch(() => {}); }); const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(f => { window.__CPM_GLB = true; for (const k of f) window[k] = 1; }, flag); await page.addInitScript(orologio1610);
  await page.goto(`http://localhost:${porta}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000, polling: 200 }); await sleep(800);
  const [comp, pr] = INV[nome];
  await page.evaluate(() => { const O = THREE.WebGLRenderer, N = function (o) { const r = new O(o), R = r.render.bind(r); r.render = (s, c) => { const P = window.__P1610; P.s = s; P.r = r; if (P.auto && !P.mano) { P.mano = true; P.su = performance.now(); } if (!P.salta) return R(s, c); }; return r; }; N.prototype = O.prototype; try { THREE.WebGLRenderer = N; } catch (_e) {} if (THREE.WebGLRenderer !== N) Object.defineProperty(THREE, 'WebGLRenderer', { value: N, configurable: true }); });
  const corpi = !['pullman', 'aereo', 'sorteggio'].includes(nome);/* senza corpi non c'e' velo: l'orologio finto parte dal primo disegno, cosi' il carico del banco non conta */
  await page.evaluate(([comp, props, auto, blocco]) => { const C = window[comp] || eval(comp); document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.id = 'el2051'; document.body.appendChild(el); window.__FINE2051 = null; const P = window.__P1610, r = ReactDOM.createRoot(el);
    const fine = () => { window.__FINE2051 = P.t; setTimeout(() => r.render(null), 0); }; P.auto = auto; P.monta = performance.now(); r.render(React.createElement(C, { ...props, onFine: fine })); if (blocco) { const c = new MessageChannel(), pn = Date.now, W = () => { if (!document.querySelector('#el2051 canvas')) return c.port2.postMessage(0); const t = pn(); while (pn() - t < blocco); }; c.port1.onmessage = W; c.port2.postMessage(0); }/* il telefono occupato appena la scena si apre */ }, [comp, { ...pr, ...props }, !corpi, blocco]);
  let salta = -1; const vediSalta = () => page.evaluate(() => { const bt = [...document.querySelectorAll('#el2051 button')].find(x => /^Salta/.test(x.textContent.trim())); if (!bt) return -1; const q = bt.getBoundingClientRect(), e = document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2); return e && bt.contains(e) ? 1 : -1; });
  /* pronta = la tela disegna, i corpi (se la scena ne ha) ci sono e il velo e' alzato */
  const t0 = Date.now(); let su = false;
  while (Date.now() - t0 < 60000 && !su) { su = await page.evaluate(corpi => { const P = window.__P1610; if (!P.s || !P.r) return false; let n = 0; P.s.traverseVisible(o => { if (o.isSkinnedMesh) n++; }); const cv = P.r.domElement, st = (cv.style.filter || '') + (cv.parentElement && cv.parentElement.style.filter || ''); if (corpi && (!n || /brightness/.test(st) || (typeof _veloAttivo1029 === 'function' && _veloAttivo1029()))) return false; if (!P.mano) { P.mano = true; P.su = performance.now(); } return true; }, corpi); if (!su) await sleep(20); if (salta < 0) salta = await vediSalta(); }
  let k = 0, chiusa = null; const N = max * 20; const ff = Math.round(foto * 20);
  while (su && k < N && chiusa == null) { if (ff && k % ff === 0) { await sleep(80); fs.writeFileSync(new URL(`${nome}${eti}-${(k / 20).toFixed(1)}.jpg`, OUT), await page.screenshot({ type: 'jpeg', quality: 85 })); }
    const n = ff || 20; await page.evaluate(async ([n]) => { const P = window.__P1610; for (let i = 0; i < n && window.__FINE2051 == null; i++) { P.salta = i < n - 1; P.passo(50); await new Promise(r => { const m = new MessageChannel(); m.port1.onmessage = r; m.port2.postMessage(0); }); } }, [n]); k += n; chiusa = await page.evaluate(() => window.__FINE2051 == null ? null : +((window.__FINE2051 - window.__P1610.su) / 1000).toFixed(2)); }
  /* st = quanto la scena e' rimasta aperta senza velo, dal suo montaggio (solo infermeria: ha il testimone del giro 1213) */
  const st = await page.evaluate(() => { const s = window.__CPM_INF1018, A = window.__CPM_INF1213; if (!s || !s.tFine || !A || !A.velo) return null; const velo = A.velo() - A.velo0; return { velo: Math.round(velo), vista: Math.round(s.tFine - A.tApre - velo) }; }).catch(() => null);
  const att = nome === 'pullman' ? await page.evaluate(() => (window.__CPM_G1020 || {}).attesa2535 || 0) : 0; if (att && chiusa != null) chiusa = +(chiusa - att / 1000).toFixed(2);/* [giro 3398] l'attesa della gente in primo piano (giro 2535, fino a 1,4 s) viene prima della cronologia: non e' durata della scena */
  if (st && chiusa != null) chiusa = +(st.vista / 1000).toFixed(2);/* [giro 2055] dove la scena scrive i suoi tempi si usano quelli: il ritardo con cui la sonda la vede aperta non conta */
  await ctx.close(); return { nome, su, chiusa, salta, pe, st }; }
/* durata massima e minima (s dal velo alzato) nel verde; il rosso (__CPM_NO_G2051) deve durare almeno 1 s in piu'. Minima = resta il tempo di leggere */
/* [giro 3959] spogliatoio fino a 13,8 (era 13,2): l'uscita col gruppo dura 0,6 s in piu' */ const ATTESE = { spogliatoio: [10, 13.8], pullman: [6, 7.4], aereo: [6, 7.4], sorteggio: [7, 8.6], firma: [9, 10.8], autografi: [7, 8.7], infermeria: [6, 7], spot: [6, 7.2], beneficenza: [6, 7.2] };
if (process.argv[1] && process.argv[1].endsWith('ritmo-2051.mjs')) { const E = process.env, srv = await startServer(), b = await launchBrowser(), p = srv.address().port; const no = [];
  const fl = (E.CPM_FLAG || '').split(',').filter(Boolean), scelte = (process.argv[2] || Object.keys(ATTESE).join(',')).split(',');
  if (E.CPM_PASSO) for (const n of scelte) { const r = await ritmo(b, p, n, { flag: fl, foto: +E.CPM_PASSO, eti: E.CPM_ETI || '' }); console.log(`${n}: ${r.su ? 'si chiude da sola dopo ' + r.chiusa + ' s' : 'MAI PRONTA'}`); }
  else { const coda = [...scelte]; const giro = async () => { while (coda.length) { const n = coda.shift(), [min, max] = ATTESE[n]; const V = await ritmo(b, p, n, { flag: fl }), R = await ritmo(b, p, n, { flag: ['__CPM_NO_G2051'] });
      const g = []; if (!V.su || !R.su) g.push('scena mai pronta'); if (!(V.chiusa >= min && V.chiusa <= max)) g.push(`dura ${V.chiusa} s, attesi ${min}-${max}`); if (!(R.chiusa >= V.chiusa + 1)) g.push(`il rosso non dura di piu' (${R.chiusa})`); if (V.salta !== 1) g.push('«Salta» non toccabile a scena aperta'); if (V.pe.length) g.push(V.pe[0]);
      console.log(`${g.length ? '✗' : '✓'} ${n.padEnd(12)} ${V.chiusa} s (prima ${R.chiusa}) · «Salta» ${V.salta === 1 ? 'toccabile' : 'NO'}${g.length ? ' · ' + g.join(' · ') : ''}`); if (g.length) no.push(n); } };
    await Promise.all([giro(), giro()]); console.log(no.length ? 'ritmo-2051: ROSSO ' + no.join(',') : 'ritmo-2051: VERDE'); process.exitCode = no.length ? 1 : 0; }
  await b.close(); srv.close(); }
