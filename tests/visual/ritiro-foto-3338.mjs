#!/usr/bin/env node
/* [giro 3338 · PO-3565 «cura tutte le scene 3d»] TRE PAGINE DEL RITIRO GUARDATE DA VICINO, dal percorso vero:
   FOTO     sguardo di ognuno verso l'obiettivo: verde |gradi| <= 8 per tutti; rosso almeno 6 teste chine oltre 15 gradi. Chi sta in piedi ha le caviglie entro 34 cm.
   STRETCH  esercizio della coscia: il braccio libero scende entro 30 gradi dalla verticale (rosso: oltre 35).
   PAUSA    i due che parlano, visti dalla camera, non si coprono: distanza a schermo fra i bacini oltre 1,5 volte la larghezza delle spalle (misurato 2,2; rosso 0,95).
   Uso: node ritiro-foto-3338.mjs [stagioni] ; CPM_SOLO=verde|rosso ; CPM_FOTO=cartella */
import fs from 'node:fs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriRitiro, attendiPronta, clicca, SAVE489 } from './misura-489.mjs';
const ST = (process.argv[2] || '6,9').split(',').map(Number), SOLO = process.env.CPM_SOLO || '', FOTO = process.env.CPM_FOTO || ''; if (FOTO) fs.mkdirSync(FOTO, { recursive: true });
const misura = () => { const T = window.THREE, D = window.__CPM_R481_DBG, sc = (window.__CPM_R518 || {}).scena, V = () => new T.Vector3(); if (!D || !D.uomini) return null;
  return { sc, L: D.uomini.filter(u => u.av.visible && u.av.position.y > -5).map(u => { const O = {}; u.av.traverse(o => { if (o.isBone && !O[o.name]) O[o.name] = o; }); const W = n => O[n].getWorldPosition(V());
    const giu = s => { const d = W('hand_' + s).sub(W('upperarm_' + s)); return Math.round(Math.acos(Math.max(-1, Math.min(1, -d.y / d.length()))) * 180 / Math.PI); };
    const piede = Math.abs(W('foot_l').y - W('foot_r').y), larghe = W('foot_l').setY(0).distanceTo(W('foot_r').setY(0)), P = D.cam ? W('pelvis').project(D.cam) : null, sp = W('upperarm_l').distanceTo(W('upperarm_r'));
    return { n: ((u.o && (u.o.ruolo || u.o.slot)) + ''), g: window.sguardo564 ? window.sguardo564(u.av, u.av) : null, siede: u.av.position.y < -0.3, piede, larghe, br: [giu('l'), giu('r')], sx: P && P.x * D.cam.aspect, z: P && D.cam.position.distanceTo(W('pelvis')), sp }; }), fov: D.cam && D.cam.fov }; };
const srv = await startServer(), b = await launchBrowser(); let ko = 0;
const giro = async (st, rosso) => { const save = JSON.parse(JSON.stringify(SAVE489)); save.player.season = st;
  const { ctx, page, err } = await apriRitiro(b, srv.address().port, { __CPM_GLB: true, __CPM_TOD: 'day', __CPM_G2794: 1, ...(rosso ? { __CPM_NO_G3338: 1 } : {}) }, { viewport: { width: 384, height: 758 } }, save); await attendiPronta(page); const M = {};
  for (let k = 0; k < 14; k++) { for (let j = 0; j < 2; j++) { await page.evaluate(() => { window.__CPM_R518 = null; }); await page.waitForFunction(() => window.__CPM_R518, null, { timeout: 30000 }); } /* il testimone si riscrive ogni 12 fotogrammi: due riscritture dopo il tocco = la pagina nuova */
    const sc = await page.evaluate(() => window.__CPM_R518.scena); if (/^(foto|stretching|riposo)$/.test(sc)) { await sleep(4500); M[sc] = await page.evaluate(misura); if (FOTO) await page.screenshot({ path: `${FOTO}/${rosso ? 'rosso' : 'verde'}-${st}-${sc}.png` }); }
    if (sc === 'riposo' || !(await clicca(page, '^Avanti'))) break; }
  await ctx.close(); return { M, err }; };
const lavori = []; for (const st of ST) for (const rosso of [false, true]) if (!SOLO || (SOLO === 'rosso') === rosso) lavori.push([st, rosso]);
const es = []; for (let i = 0; i < lavori.length; i += 2) es.push(...await Promise.all(lavori.slice(i, i + 2).map(async ([st, rosso]) => ({ st, rosso, ...(await giro(st, rosso)) }))));
for (const r of es) { const { foto: F, stretching: S, riposo: Q } = r.M, dice = (n, ok, t) => { if (!ok) ko++; console.log(`${ok ? '✓' : '✗'} ${r.rosso ? 'ROSSO' : 'verde'} stagione ${r.st} ${n}: ${t}`); };
  if (r.err.length) dice('errori', false, r.err[0]);
  if (!F || F.L.length < 10 || F.L.some(x => x.g == null)) dice('foto', false, 'NON GIUDICATA'); else { const g = F.L.map(x => Math.round(x.g)), chini = F.L.filter(x => x.g > 15).length, storti = F.L.filter(x => Math.abs(x.g) > 8).length, larghi = Math.max(...F.L.filter(x => !x.siede).map(x => x.larghe)); dice('foto', r.rosso ? chini >= 6 : !storti && larghi <= 0.34, `sguardo in gradi ${g.join(' ')} · chini ${chini} · piedi in piedi al massimo ${larghi.toFixed(2)} m`); }
  const q = S ? S.L.filter(x => x.piede > 0.25) : []; if (q.length < 5) dice('stretching', false, `NON GIUDICATA (${q.length} con la gamba alzata)`); else { const lib = q.map(x => Math.max(...x.br)); dice('stretching', r.rosso ? lib.filter(x => x > 35).length >= 5 : lib.every(x => x <= 30), `braccio libero in gradi dalla verticale ${lib.join(' ')}`); }
  const p = Q ? Q.L.filter(x => !x.siede && x.sx != null).sort((a, c) => a.z - c.z).slice(0, 2) : []; if (p.length < 2) dice('pausa', false, 'NON GIUDICATA'); else { const z = (p[0].z + p[1].z) / 2, d = Math.abs(p[0].sx - p[1].sx) * z * Math.tan(Q.fov * Math.PI / 360), k = d / p[0].sp; dice('pausa', r.rosso ? k < 1.5 : k >= 1.5, `i due che parlano (${p.map(x => x.n).join(', ')}) distano a schermo ${k.toFixed(2)} spalle`); } }
await b.close(); srv.close(); console.log(ko ? '✗ ritiro-foto-3338' : '✅ ritiro-foto-3338'); process.exit(ko ? 1 : 0);
