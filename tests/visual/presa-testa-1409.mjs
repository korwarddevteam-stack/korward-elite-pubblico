#!/usr/bin/env node
/* [giro 1409 PO-1636] GUARDIANO: il colpo di testa parato «comodo» (riquadro «Tiro centrale, la prende lui» / «Tiro debole, para comodo»)
   il portiere lo prende e lo tiene. Misurato prima (corpi accesi, gi7 «Colpo di testa», esito parato): riflesso col corpo (gk_block), mani a
   0,7 u dal pallone senza toccarlo e pallone che rimbalzava e rotolava a 13 u davanti alla porta, mentre il riquadro diceva che l'ha preso.
   Misura (indipendente dal codice nuovo): ogni ~80 ms il pallone (mesh, __CPM_BALL) e il portiere avversario (mani e clip del mixer).
   VERDE: il pallone arriva entro 0,7 u dalle mani, una clip di presa pesa > 0,5 prima dell'arrivo, e dall'arrivo a fine scena il pallone
   non si allontana mai oltre 1,0 u dalle mani.
   ROSSO window.__CPM_NO_G1409: il pallone si allontana oltre 3 u dalle mani dopo il contatto. «Non giudicato» (pallone mai vicino) = rosso.
   Uso: node presa-testa-1409.mjs (CPM_BRACCI=verde|rosso, CPM_GI=7) */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const BR = (process.env.CPM_BRACCI || 'verde,rosso').split(','); const GIS = (process.env.CPM_GI || '7').split(',').map(Number);
const why = []; const ok = (c, m) => { console.log((c ? 'ok   ' : 'NO   ') + m); if (!c) why.push(m); return c; };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const prepara = async p => { await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'day'; window.__CPM_FORCE_INTRO = 1; window.__CPM_NO_ESIT2112 = 1; /* giro 1325: il timer di scelta e' di parete, sul runner lento scade prima della sonda (ActionTimeout) */ if (r) window.__CPM_NO_G1409 = 1; }, rosso); };
  const ap = await apriPartita780(b, port, { name: rosso ? 'Testa1409r' : 'Testa1409' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  const page = ap.page; const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 140)));
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 }).catch(() => {});
  const R = [];
  for (const gi of GIS) {
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi);
    await page.waitForFunction(() => window.__CPM_PHASE() === 'hl_intro', null, { timeout: 40000 }).catch(() => {});
    await page.waitForFunction(g => { try { return window.__CPM_CURSIT().gi === g && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, gi, { timeout: 60000 }).catch(() => {});
    await sleep(600);
    await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'saved'; window.__CPM_RESOLVE(0); });
    const S = []; const t0 = Date.now();
    while (Date.now() - t0 < 90000) {/* giro 1325: si aspetta la FINE della scena (fase playing), il tetto di parete e solo una sicurezza: a 14 s la scena lenta veniva tagliata col pallone ancora in volo */
      const s = await page.evaluate(() => { try { const bb = window.__CPM_BALL(); const B = { x: bb.x - 50, y: bb.worldY, z: (bb.y - 50) * 0.68 };
        const g = window.__CPM_GLBPOSE675().gk; const k = window.__CPM_AV1029()[g.i]; const v = new k.root.position.constructor(); let hd = 1e9, hy = -9;
        (k.visualRoot || k.root).traverse(o => { if (o.isBone && /^hand_[lr]$/i.test(o.name)) { o.getWorldPosition(v); hy = Math.max(hy, v.y); hd = Math.min(hd, Math.hypot(v.x - B.x, v.y - B.y, v.z - B.z)); } });
        let cw = 0; const cn = []; try { k.mx._actions.forEach(a => { const n = a.getClip().name; if (/catch/i.test(n) && a.getEffectiveWeight() > 0.05) { cw = Math.max(cw, a.getEffectiveWeight()); cn.push(n); } }); } catch (e) {}
        return { ph: window.__CPM_PHASE(), by: +B.y.toFixed(2), hd: +hd.toFixed(2), hy: +hy.toFixed(2), cw: +cw.toFixed(2), cn, kind: (window.__CPM_TIMELINE() || []).filter(e => e.type === 'ActionResolved').slice(-1).map(e => e.key)[0] }; } catch (e) { return null; } });
      if (s) S.push(s); if (s && s.ph === 'playing' && S.length > 5) break; await sleep(80);
    }
    const res = S.filter(s => s.ph === 'hl_result'); const i0 = res.findIndex(s => s.hd <= 0.7);
    const prima = i0 >= 0 ? Math.max(0, ...res.slice(0, i0 + 1).map(s => s.cw)) : 0; const dopo = i0 >= 0 ? res.slice(i0) : [];
    R.push({ gi, n: res.length, kind: res.length ? res[res.length - 1].kind : null, arrivo: i0 >= 0, presa: prima, lontano: dopo.length ? Math.max(...dopo.map(s => s.hd)) : null, campioniDopo: dopo.length });
  }
  await page.close(); return { R, errors };
}
const out = {};
for (const br of BR) out[br] = await braccio(br === 'rosso');
await Promise.race([b.close(), sleep(5000)]); srv.close();
if (out.verde) { for (const r of out.verde.R) { console.log('verde', JSON.stringify(r));
    ok(r.n >= 10 && r.kind === 'saved' && r.arrivo && r.campioniDopo >= 10, `VERDE gi${r.gi} giudicato: ${r.n} campioni, esito ${r.kind}, pallone alle mani ${r.arrivo}, ${r.campioniDopo} campioni dopo`);
    ok(r.presa > 0.5, `VERDE gi${r.gi} presa prima dell'arrivo: peso ${r.presa} (> 0,5)`);
    ok(r.lontano != null && r.lontano <= 1.0, `VERDE gi${r.gi} pallone tenuto fino a fine scena: al massimo ${r.lontano} u dalle mani (<= 1,0)`); }
  ok(!out.verde.errors.length, `VERDE pageerror ${out.verde.errors.length}`); }
if (out.rosso) { let cade = 0; for (const r of out.rosso.R) { console.log('rosso', JSON.stringify(r)); if (r.n >= 10 && (r.arrivo === false || (r.lontano != null && r.lontano > 3))) cade++; }
  ok(cade >= 1, `ROSSO cade: ${cade} scene su ${out.rosso.R.length} col pallone lontano dal portiere dopo il contatto (> 3 u)`); }
const tutti = BR.includes('verde') && BR.includes('rosso');
console.log(why.length ? '\n❌ PRESA-TESTA-1409: FALLITO' : '\n✅ PRESA-TESTA-1409: verde e rosso come attesi');
console.log(`BRACCI ${BR.join('+')} · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}${tutti ? '' : ' · corsa PARZIALE: non vale come verdetto'}`);
process.exit(tutti && !why.length ? 0 : 1);
