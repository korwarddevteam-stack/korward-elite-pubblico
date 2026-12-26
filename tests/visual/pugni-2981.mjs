#!/usr/bin/env node
/* GUARDIANO giro 2981 (PO-3208, Antonio 26/12 «Occhio a braccia e mani, sembra offeso l'eroe»): chi esulta ha i pugni chiusi e le braccia raccolte. Corpo CGTrader, dopo la regola delle spalle:
   A · urlo coi pugni (pugni577) dal 20% alla fine: dita chiuse (nocca piu' seconda falange >= 150 gradi), gomiti entro 0,34 m dal centro, pugni davanti al corpo (>= 8 cm) ed entro 0,34 m di lato;
   B · fiato dopo un gol (fiato577): mani davanti al corpo, non sui fianchi dietro la schiena; la posa sui fianchi resta solo a chi ha sbagliato (sconforto577);
   C · applauso (applauso577): le mani si incontrano (meno di 22 cm fra i polsi) e stanno sotto le spalle;
   D · abbraccio di gruppo: pugno alto chiuso col gomito piegato (>= 50 gradi), l'altro pugno chiuso davanti al petto, e dopo _dis1025 le dita tornano com'erano.
   Rosso: CPM_ROSSO=1 (window.__CPM_NO_G2981) deve uscire 1. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), page = await b.newPage(); await installCdnRoutes(page);
if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G2981 = 1; });
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { try { return typeof loadGLB === 'function' && typeof corpoCG23 === 'function' && typeof _esulta577 === 'function'; } catch (e) { return false; } }, null, { timeout: 90000 });
const R = await page.evaluate(async () => {
  const T = THREE, pkg = await loadGLB('./assets/cgtrader-review-lod0-kit-adapter.glb'), idle = pkg.animations.find(c => c.name === 'idle'), G = 180 / Math.PI;
  const corpo = () => { const av = corpoCG23(pkg, { shirt: '#c22', shorts: '#eee', socks: '#c22', altezza: 1.8 }), B = {}; av.traverse(o => { if (o.isBone && !B[o.name]) B[o.name] = o; }); return { av, B }; };
  const misura = ({ av, B }) => { av.updateMatrixWorld(true); const P = n => B[n].getWorldPosition(new T.Vector3()).applyMatrix4(av.matrixWorld.clone().invert()).multiply(av.getWorldScale(new T.Vector3())), an = (a, b, c) => b.clone().sub(a).angleTo(c.clone().sub(b)) * G; const o = {};
    for (const l of ['l', 'r']) { const U = P('upperarm_' + l), E = P('lowerarm_' + l), H = P('hand_' + l), a = P('middle_01_' + l), c = P('middle_02_' + l), d = P('middle_03_' + l); o[l] = { dita: an(H, a, c) + an(a, c, d), gomito: an(U, E, H), gomLato: Math.abs(E.x), lato: Math.abs(H.x), avanti: H.z - U.z, su: H.y - U.y }; }
    o.polsi = P('hand_l').distanceTo(P('hand_r')); return o; };
  const clip = (nome, us) => { const k = corpo(), c = _esulta577(idle, k.av, nome); if (!c) return null; const mx = new T.AnimationMixer(k.av), a = mx.clipAction(c); a.setLoop(T.LoopOnce, 1); a.clampWhenFinished = true; a.play(); return us.map(u => { mx.setTime(u * c.duration * 0.999); k.av.updateMatrixWorld(true); _spalle146(_ossa23(k.av)); return misura(k); }); };
  const us = [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1], out = { pugni: clip('pugni577', us), fiato: clip('fiato577', us.slice(1)), applauso: clip('applauso577', us.concat([0.36, 0.56, 0.76])) };
  const A = corpo(), C = corpo(); C.av.position.set(0.62, 0, 0); for (const k of [A, C]) { const mx = new T.AnimationMixer(k.av); mx.clipAction(_fermo577(idle)).play(); mx.setTime(0.1); k.av.updateMatrixWorld(true); }
  out.prima = misura(A); _cingi2676(C.av, A.av, 1, 'spalla'); const nuova = typeof _petto2981 === 'function' && !window.__CPM_NO_G2981; if (nuova) _petto2981(A.av, C.av, 1); else _cingi2676(A.av, C.av, 1, 'spalla'); _pugno2677(A.av, C.av, 1, 0); out.gruppo = misura(A); _dis1025(A.av); out.dopo = misura(A);
  return out; });
await b.close(); srv.close(); let ko = 0; const dico = (ok, t) => { if (!ok) ko++; console.log((ok ? '  ok  ' : '  NO  ') + t); }; const due = (A, f) => A.flatMap(m => [f(m.l), f(m.r)]), mi = a => Math.min(...a), ma = a => Math.max(...a), n = x => x.toFixed(2);
const p = R.pugni; dico(mi(due(p, x => x.dita)) >= 150, `A pugni chiusi: dita piegate almeno ${mi(due(p, x => x.dita)).toFixed(0)} gradi`); dico(ma(due(p, x => x.gomLato)) <= 0.34, `A gomiti a ${n(ma(due(p, x => x.gomLato)))} m dal centro`); dico(ma(due(p, x => x.lato)) <= 0.34 && mi(due(p, x => x.avanti)) >= 0.08, `A pugni: di lato ${n(ma(due(p, x => x.lato)))} m · davanti ${n(mi(due(p, x => x.avanti)))} m`);
const f = R.fiato; dico(mi(due(f, x => x.avanti)) >= 0.08, `B fiato dopo il gol: mani davanti al corpo ${n(mi(due(f, x => x.avanti)))} m`); dico(ma(due(f, x => x.gomLato)) <= 0.34, `B gomiti a ${n(ma(due(f, x => x.gomLato)))} m dal centro`);
const a = R.applauso; dico(mi(a.map(x => x.polsi)) <= 0.22, `C applauso: polsi a ${n(mi(a.map(x => x.polsi)))} m quando battono`); dico(ma(due(a, x => x.su)) <= -0.08, `C applauso: mani ${n(ma(due(a, x => x.su)))} m rispetto alle spalle`);
const g = R.gruppo, alto = g.l.su > g.r.su ? g.l : g.r, basso = alto === g.l ? g.r : g.l; dico(alto.su > 0.15 && alto.dita >= 150 && alto.gomito >= 50, `D pugno alto: ${n(alto.su)} m sopra la spalla · dita ${alto.dita.toFixed(0)} · gomito ${alto.gomito.toFixed(0)}`); dico(basso.dita >= 150 && basso.avanti >= 0.1 && basso.gomito >= 60, `D altro pugno: davanti ${n(basso.avanti)} m · dita ${basso.dita.toFixed(0)} · gomito ${basso.gomito.toFixed(0)}`);
dico(Math.abs(R.dopo.l.dita - R.prima.l.dita) < 1 && Math.abs(R.dopo.r.dita - R.prima.r.dita) < 1, `D dopo il gesto le dita tornano: ${R.prima.l.dita.toFixed(0)}/${R.prima.r.dita.toFixed(0)} -> ${R.dopo.l.dita.toFixed(0)}/${R.dopo.r.dita.toFixed(0)}`);
console.log(ko ? `pugni-2981 ROSSO (${ko})` : 'pugni-2981 VERDE'); process.exit(ko ? 1 : 0);
