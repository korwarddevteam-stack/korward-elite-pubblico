#!/usr/bin/env node
/* [giro 1407 PO-1634] GUARDIANO: il tiro «deviato in angolo» lo devia il portiere, e il pallone esce oltre il palo e la linea di fondo.
   Misurato prima (corpi accesi, esito corner forzato, gi9 volee e gi64 colpo di testa): riquadro «Respinta in corner» / «Deviata in angolo»,
   ma il portiere restava fermo (nessun tuffo) e il pallone si fermava a x 48,4 accanto al palo, DAVANTI alla linea di porta (48,6).
   Misura (indipendente dal codice nuovo): ogni ~80 ms il pallone (mesh, __CPM_BALL) e il portiere avversario (clip del mixer, mani).
   VERDE, su ogni scena: il portiere suona un tuffo (clip «dive»/«diving» con peso > 0,5); la mano piu' vicina passa entro 1,8 u dal pallone;
   nel punto piu' avanzato il pallone e' oltre la linea di porta (x mondo > 48,9) e fuori dai pali (|z| > 3,9); mai dentro lo specchio oltre la linea.
   ROSSO window.__CPM_NO_G1407: su almeno 2 scene nessun tuffo o pallone fermo davanti alla linea. «Non giudicato» (scena senza campioni) = rosso.
   Uso: node angolo-portiere-1407.mjs (CPM_BRACCI=verde|rosso, CPM_GI=9,64,13) */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const BR = (process.env.CPM_BRACCI || 'verde,rosso').split(','); const GIS = (process.env.CPM_GI || '9,64,13').split(',').map(Number);
const why = []; const ok = (c, m) => { console.log((c ? 'ok   ' : 'NO   ') + m); if (!c) why.push(m); return c; };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const prepara = async p => { await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'day'; window.__CPM_FORCE_INTRO = 1; if (r) window.__CPM_NO_G1407 = 1; }, rosso); };
  const ap = await apriPartita780(b, port, { name: rosso ? 'Ang1407r' : 'Ang1407' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  const page = ap.page; const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 140)));
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 }).catch(() => {});
  const R = [];
  for (const gi of GIS) {
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi);
    await page.waitForFunction(() => window.__CPM_PHASE() === 'hl_intro', null, { timeout: 40000 }).catch(() => {});
    await page.waitForFunction(g => { try { return window.__CPM_CURSIT().gi === g && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, gi, { timeout: 60000 }).catch(() => {});
    await sleep(600);
    await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'corner'; window.__CPM_RESOLVE(0); });
    const S = []; const t0 = Date.now();
    let sc0 = null; while (Date.now() - t0 < 120000) { /* [giro 3650] 4 s di scena dall'esito, non 14 s veri: sul runner lento si leggeva il pallone ancora in volo */
      const s = await page.evaluate(() => { try { const bb = window.__CPM_BALL(); const B = { x: bb.x - 50, y: bb.worldY, z: (bb.y - 50) * 0.68 };
        const g = window.__CPM_GLBPOSE675().gk; const k = window.__CPM_AV1029()[g.i]; const v = new k.root.position.constructor(); let hd = 1e9;
        (k.visualRoot || k.root).traverse(o => { if (o.isBone && /^hand_[lr]$/i.test(o.name)) { o.getWorldPosition(v); hd = Math.min(hd, Math.hypot(v.x - B.x, v.y - B.y, v.z - B.z)); } });
        let dv = 0; try { k.mx._actions.forEach(a => { if (/div/i.test(a.getClip().name)) dv = Math.max(dv, a.getEffectiveWeight()); }); } catch (e) {}
        return { st: window.__CPM_SCENET, ph: window.__CPM_PHASE(), bx: +B.x.toFixed(2), bz: +B.z.toFixed(2), hd: +hd.toFixed(2), dv: +dv.toFixed(2), kind: (window.__CPM_TIMELINE() || []).filter(e => e.type === 'ActionResolved').slice(-1).map(e => e.key)[0] }; } catch (e) { return null; } });
      if (s) S.push(s); if (s && s.ph === 'hl_result') { if (sc0 == null) sc0 = s.st; else if ((s.st - sc0 > 4 && s.bx > 48.9 /* [giro 3650+] si aspetta l'evento: il pallone fuori dalla linea; sul runner lento a 4 s di scena era ancora a 45,3 */ || s.st - sc0 > 12) && Date.now() - t0 > 8000) break; } if (s && s.ph === 'playing' && S.length > 5) break; await sleep(80);
    }
    const res = S.filter(s => s.ph === 'hl_result');
    const fin = res.length ? res.reduce((a, c) => c.bx > a.bx ? c : a) : null; const rete = res.filter(s => s.bx > 48.6 && Math.abs(s.bz) < 3.66).length;
    const dbg = process.env.DBG ? await page.evaluate(() => JSON.stringify({ g: window.__CPM_G1407, w: (window.__CPM_W1165 || []).slice(-1) })) : null; if (dbg) console.log('dbg', dbg);
    R.push({ gi, n: res.length, kind: fin && fin.kind, tuffo: Math.max(0, ...res.map(s => s.dv)), mano: res.length ? Math.min(...res.map(s => s.hd)) : null, fx: fin && fin.bx, fz: fin && fin.bz, rete });
  }
  await page.close(); return { R, errors };
}
const out = {};
for (const br of BR) out[br] = await braccio(br === 'rosso');
await Promise.race([b.close(), sleep(5000)]); srv.close();
if (out.verde) { for (const r of out.verde.R) { console.log('verde', JSON.stringify(r));
    ok(r.n >= 10 && r.kind === 'corner', `VERDE gi${r.gi} giudicato: ${r.n} campioni, esito ${r.kind}`);
    ok(r.tuffo > 0.5, `VERDE gi${r.gi} tuffo del portiere: peso ${r.tuffo}`);
    ok(r.mano != null && r.mano <= 1.8, `VERDE gi${r.gi} mano al pallone: ${r.mano} u (<= 1,8: campioni ogni ~80 ms col pallone a 10-15 u/s)`);
    ok(r.fx != null && r.fx > 48.9 && Math.abs(r.fz) > 3.9 && !r.rete, `VERDE gi${r.gi} pallone oltre la linea e fuori dai pali: x ${r.fx} z ${r.fz}, campioni in porta ${r.rete}`); }
  ok(!out.verde.errors.length, `VERDE pageerror ${out.verde.errors.length}`); }
if (out.rosso) { let cade = 0; for (const r of out.rosso.R) { console.log('rosso', JSON.stringify(r)); if (r.n >= 10 && (r.tuffo <= 0.5 || r.fx < 48.6)) cade++; }
  ok(cade >= 2, `ROSSO cade: ${cade} scene su ${out.rosso.R.length} senza tuffo o col pallone davanti alla linea (>= 2)`); }
const tutti = BR.includes('verde') && BR.includes('rosso');
console.log(why.length ? '\n❌ ANGOLO-PORTIERE-1407: FALLITO' : '\n✅ ANGOLO-PORTIERE-1407: verde e rosso come attesi');
console.log(`BRACCI ${BR.join('+')} · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}${tutti ? '' : ' · corsa PARZIALE: non vale come verdetto'}`);
process.exit(tutti && !why.length ? 0 : 1);
