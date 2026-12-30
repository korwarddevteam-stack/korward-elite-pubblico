#!/usr/bin/env node
/* [giro 1905 · PO-2132, Antonio 24/12 «migliora anche le scene del ritiro pre stagione»] GUARDIANO: IL RITIRO SENZA CORPI TAGLIATI E LA FOTO IN ORDINE.
   Ritiro aperto dal percorso vero (apriRitiro del giro 489), 384 x 758 (telefono di Antonio), corpi accesi, di giorno; si percorrono TUTTE le pagine.
   (A) in ogni scena viva, in cinque momenti (1,5 · 3 · 4,5 · 6 · 7,5 s), nessun corpo alto piu' del 22% del quadro esce dal bordo per piu' del 12% della sua sagoma;
   (B) nella foto di squadra la panca e' quella vera (gruppo panca1905) e nessun oggetto marcato sparsa1905 (palloni sparsi, cassa, sacca) e' visibile.
   (C) [giro 1906] nell'arrivo il pullman del club c'e' ed e' nel quadro (testimone __CPM_R518.bus1906).
   (D) [giro 1907] i test atletici hanno corsie, fotocellule e tabellone; (E) [giro 1908] nella partitella 4 corpi con la pettorina (testimone __CPM_R518.pett1908 + colore nel primo piano).
   Rosso window.__CPM_NO_G1905 + __CPM_NO_G1906 (pullman assente) + __CPM_NO_G1907 + __CPM_NO_G1908: atteso almeno un corpo tagliato, la panca a blocco e gli oggetti sparsi visibili. Foto in out/ritiro-1905/. */
import fs from 'node:fs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriRitiro, attendiPronta, clicca } from './misura-489.mjs';
const OUT = new URL('./out/ritiro-1905/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const b = await launchBrowser();
const tagliati = page => page.evaluate(() => { const D = window.__CPM_R481_DBG, T = window.THREE; if (!D || !D.cam || !T) return null; const cam = D.cam; cam.updateMatrixWorld(true); const out = [];
  for (const u of D.uomini) { if (!u.av.visible || (u.o && u.o.quinta3819)) continue;/* [giro 3819c] il mister di quinta nell'arrivo e' tagliato apposta (a mezzo busto sul bordo) */ const bx = new T.Box3().setFromObject(u.av); let x0 = 9, x1 = -9, y0 = 9, y1 = -9, die = false;
    for (const X of [bx.min.x, bx.max.x]) for (const Y of [bx.min.y, bx.max.y]) for (const Z of [bx.min.z, bx.max.z]) { const v = new T.Vector3(X, Y, Z).project(cam); if (v.z > 1) die = true; x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
    if (die || x1 < -1 || x0 > 1 || y1 < -1 || y0 > 1) continue; const h = (y1 - y0) / 2;
    const fx = (Math.max(0, -1 - x0) + Math.max(0, x1 - 1)) / Math.max(x1 - x0, 1e-6), fy = (Math.max(0, -1 - y0) + Math.max(0, y1 - 1)) / Math.max(y1 - y0, 1e-6);
    if (h > 0.22 && (fx > 0.12 || fy > 0.12)) out.push({ slot: u.o && u.o.slot, h: +h.toFixed(2), fx: +fx.toFixed(2), fy: +fy.toFixed(2) }); }
  return out; });
async function braccio(rosso) {
  const { ctx, page, err, ok } = await apriRitiro(b, srv.address().port, { __CPM_GLB: true, __CPM_TOD: 'day', ...(rosso ? { __CPM_NO_G1905: 1, __CPM_NO_G1906: 1, __CPM_NO_G1907: 1, __CPM_NO_G1908: 1, __CPM_NO_G2227: 1, __CPM_NO_G2290: 1, __CPM_NO_G2292: 1, __CPM_NO_G2343: 1, __CPM_NO_G2906: 1 /* le camere nuove curano gli stessi tagli */ } : {}) }, { viewport: { width: 384, height: 758 } });
  const s = await attendiPronta(page); const R = { rosso, ok, pronta: !!(s && s.pronta), scene: [], tagli: [], foto: null, pe: err };
  await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return !v || v.rivelate >= v.velate; }, null, { timeout: 30000 }).catch(() => {});
  for (let k = 0; k < 14; k++) {
    const m = await page.evaluate(() => { const d = document.querySelector('[data-cpm=ritiro489]'); return d ? d.getAttribute('data-modo') : null; });
    const sc = await page.evaluate(() => (window.__CPM_R518 || {}).scena || null);
    if (m === 'foto') { await sleep(2500); R.foto = await page.evaluate(() => { const D = window.__CPM_R481_DBG; if (!D) return null; let sparse = 0; D.scene.traverse(o => { if (o.userData && o.userData.sparsa1905) { let v = true; for (let p = o; p; p = p.parent) if (!p.visible) v = false; if (v) sparse++; } });
        return { panca: !!(D.S.panca && D.S.panca.userData.panca1905), pancaVis: !!(D.S.panca && D.S.panca.visible), sparse }; });
      await page.screenshot({ path: `${OUT}${rosso ? 'rosso' : 'verde'}-foto.png` }); }
    else if (m) { R.scene.push(sc); if (sc === 'arrivo') { await page.waitForFunction(() => { const x = (window.__CPM_R518 || {}).bus1906; return x && x.vis && x.dentro; }, null, { timeout: 8000 }).catch(() => {}); R.bus = await page.evaluate(() => (window.__CPM_R518 || {}).bus1906 || null); }
      if (sc === 'scatti') { await sleep(1500); R.test = await page.evaluate(() => { const D = window.__CPM_R481_DBG, g = D && D.A518 && D.A518.props.scatti; let n = 0; if (g) g.traverse(o => { if (o.isMesh) n += (o.userData.cuci1910 || 1); });/* [giro 1910] i pezzi cuciti contano per quanti erano */ return { pezzi: n, cron: !!(D && D.A518 && D.A518.cron1907) }; }); }
      if (sc === 'partitella') { await page.waitForFunction(() => (window.__CPM_R518 || {}).pett1908, null, { timeout: 6000 }).catch(() => {}); R.pett = await page.evaluate(() => (window.__CPM_R518 || {}).pett1908 || null);
        R.lime = await page.evaluate(() => { const D = window.__CPM_R481_DBG, T = window.THREE; const u = D.uomini.find(x => { let p = false; x.av.traverse(o => { if (o.userData && o.userData.vera1908) p = true; }); return p && x.av.visible; }) || D.uomini.find(x => x.av.visible && x.av.position.z > 14);
          const p = u.av.position, ry = u.av.rotation.y; const c = new T.PerspectiveCamera(30, 0.8, 0.1, 200); c.position.set(p.x + Math.sin(ry) * 3.4, 1.35, p.z + Math.cos(ry) * 3.4); c.lookAt(p.x, 1.05, p.z);
          const r = D.renderer, sz = r.getSize(new T.Vector2()); r.setSize(160, 200, false); r.render(D.scene, c); const gl = r.getContext(), px = new Uint8Array(160 * 200 * 4); gl.readPixels(0, 0, 160, 200, gl.RGBA, gl.UNSIGNED_BYTE, px); r.setSize(sz.x, sz.y, false);
          let n = 0; for (let i = 0; i < px.length; i += 4) { const R = px[i], G = px[i + 1], B = px[i + 2]; if (G > 120 && R > 0.55 * G && R < 0.95 * G && B < 0.45 * G) n++; } return +(n / (160 * 200)).toFixed(4); }); }/* si aspetta un evento, non un tempo: nei primi fotogrammi la scena non e' ancora posata */ for (const t of [1500, 1500, 1500, 1500, 1500])/* [giro 1909] cinque momenti: con tre il braccio rosso a volte cadeva fra due inquadrature e non vedeva il preparatore tagliato */ { await sleep(t); const q = await tagliati(page); if (q === null) R.cieco = true; else if (q.length) R.tagli.push({ sc, q }); }
      await page.screenshot({ path: `${OUT}${rosso ? 'rosso' : 'verde'}-${k}-${sc}.png` }); }
    const prima = await page.evaluate(() => (window.__CPM_R518 || {}).scena || null);
    if (!(await clicca(page, '^Avanti'))) break; await page.waitForFunction(p => ((window.__CPM_R518 || {}).scena || null) !== p, prima, { timeout: 5000 }).catch(() => {}); await sleep(500);/* il testimone si aggiorna a scena posata: senza attesa leggeva la pagina di prima */
  }
  await ctx.close(); console.log(JSON.stringify(R)); return R;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await braccio(false), Rr = await braccio(true);
  for (const x of [V, Rr]) { if (!x.ok || !x.pronta) no('ritiro non aperto'); if (x.pe.length) no('errori di pagina: ' + x.pe[0]); if (x.cieco) no('camera non leggibile (non giudicato)'); if (x.scene.length < 6) no(`scene vive viste ${x.scene.length} < 6 (non giudicato)`); if (!x.foto) no('foto di squadra non raggiunta (non giudicato)'); }
  if (V.tagli.length) no(`A verde: corpi tagliati ${JSON.stringify(V.tagli)}`); else console.log(`A verde: nessun corpo tagliato in ${V.scene.length} scene x 5 momenti`);
  if (!Rr.tagli.length) no('A rosso: nessun corpo tagliato (il guardiano non vede)'); else console.log(`A rosso: ${Rr.tagli.length} momenti con corpi tagliati (${[...new Set(Rr.tagli.map(t => t.sc))].join(', ')})`);
  if (V.foto && !(V.foto.panca && V.foto.pancaVis && V.foto.sparse === 0)) no(`B verde: ${JSON.stringify(V.foto)}`); else if (V.foto) console.log(`B verde: panca vera, oggetti sparsi visibili 0`);
  if (Rr.foto && !(!Rr.foto.panca && Rr.foto.sparse > 0)) no(`B rosso: ${JSON.stringify(Rr.foto)}`); else if (Rr.foto) console.log(`B rosso: panca a blocco, oggetti sparsi visibili ${Rr.foto.sparse}`);
  if (!V.scene.includes('arrivo')) no('C scena arrivo non vista (non giudicato)'); else if (!(V.bus && V.bus.vis && V.bus.dentro)) no(`C verde: pullman ${JSON.stringify(V.bus)}`); else console.log('C verde: il pullman c\'e\' ed e\' nel quadro dell\'arrivo');
  if (!V.test) no('D scena scatti non vista (non giudicato)'); else if (!(V.test.cron && V.test.pezzi >= 25)) no(`D verde: ${JSON.stringify(V.test)}`); else console.log(`D verde: corsie, fotocellule e tabellone (${V.test.pezzi} pezzi)`);
  if (Rr.test && (Rr.test.cron || Rr.test.pezzi >= 25)) no(`D rosso: ${JSON.stringify(Rr.test)}`); else if (Rr.test) console.log(`D rosso: solo coni (${Rr.test.pezzi} pezzi)`);
  if (!V.pett) no(`E verde: pettorine assenti (${V.pett})`); else if (!(V.pett.corpi === 4 && V.pett.maglie >= 4 && V.lime > 0.02)) no(`E verde: ${JSON.stringify(V.pett)} lime ${V.lime}`); else console.log(`E verde: pettorine su ${V.pett.corpi} corpi, colore pettorina ${(V.lime * 100).toFixed(1)}% del primo piano`);
  if (Rr.pett || !(Rr.lime < 0.012)) no(`E rosso: ${JSON.stringify(Rr.pett)} lime ${Rr.lime}`); else console.log(`E rosso: nessuna pettorina (lime ${Rr.lime})`);
  if (Rr.bus) no(`C rosso: pullman ${JSON.stringify(Rr.bus)} (atteso assente)`); else console.log('C rosso: nessun pullman');
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'ritiro-1905: VERDE' : 'ritiro-1905: ROSSO'); process.exit(ok ? 0 : 1);
