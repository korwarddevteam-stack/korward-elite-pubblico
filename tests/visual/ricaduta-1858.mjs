#!/usr/bin/env node
/* [giro 1858 · PO-2085] GUARDIANO «la rovesciata si chiude a terra» — `npm run ricaduta-1858`.
   MISURATO (gi1, gi55, gi68, ossa del corpo disegnato): 0,25 s dopo il calcio il gesto moriva e il corpo passava da sdraiato in aria a dritto in
   piedi in 0,3 s, senza mai toccare terra (bacino minimo 0,73 u). Qui: due rovesciate fuori e una in gol (GLB acceso, orologio finto a passi di
   33 ms), dal calcio a 2,6 s dopo.
   VERDE: il bacino scende sotto 0,35 u entro 1 s dal calcio, alla fine e' in piedi (oltre 0,8 u) e si alza di non piu' di 0,16 u per passo; sul
   gol l'esultanza parte con l'eroe gia' in piedi (bacino oltre 0,75 u).
   ROSSO (__CPM_NO_G1858): in nessuna scena il bacino scende sotto 0,6 u.
   «Non giudicato» (contatto non visto, passi mancanti, esultanza attesa e non vista, errore) = rosso.
   Uso: CPM_CHROME=… node ricaduta-1858.mjs · CPM_SOLO=verde|rosso · CPM_SCENE=gi:azione:wide|goal,… */
import { startServer, launchBrowser, sleep, apriPartita780 } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SCENE = (process.env.CPM_SCENE || '1:0:wide,55:1:wide,1:0:goal').split(',');
const srv = await startServer(), port = srv.address().port;
async function scena(c, rosso) {
  const [gi, az] = c.split(':').map(Number), gol = c.endsWith('goal'), b = await launchBrowser(), o = { c };
  try {
    const { page } = await apriPartita780(b, port, { name: 'Porta1765' }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }, prepara: async p => { await p.clock.install(); await p.addInitScript(r => { if (r) window.__CPM_NO_G1858 = 1; window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_FORCE_INTRO = 1; window.__CPM_TOD = 'day'; window.__CPM_CONT121 = []; }, rosso); } });
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 });
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi);
    await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }); await sleep(500);
    for (let k = 0; k < 8; k++) { try { await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now()) + 100 + k * 300)); break; } catch (e) {} }
    await page.clock.runFor(1200);
    for (let k = 0; k < 40 && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; k++) { await page.clock.runFor(132); if (await page.evaluate(() => window.__CPM_PHASE()) === 'hl_choose') await page.clock.runFor(1000); }/* [giro 4074] sul banco carico l'introduzione era ancora in corso: la scelta veniva scartata e la scena restava «non giudicata» */
    await page.evaluate(([a, g]) => { window.__CPM_FROZEN = false; window.__CPM_FORCE_OUTCOME = g ? 'success' : 'fail'; if (!g) window.__CPM_FORCE_KIND = 'wide'; window.__CPM_RESOLVE(a); }, [az, gol]);
    const R = []; let dopo = 0;
    for (let i = 0; i < 240 && dopo < 80; i++) { await page.clock.runFor(33);
      const r = await page.evaluate(() => { const h = window.__CPM_AV1029().find(q => q && q.proc && q.proc._isHero); if (!h) return null; const M = [];
        h.root.traverse(o => { if (!o.isSkinnedMesh) return; for (let p = o; p; p = p.parent) if (!p.visible) return; M.push(o); });
        M.sort((a, b) => b.geometry.attributes.position.count - a.geometry.attributes.position.count); if (!M[0]) return null;
        const y = re => { const b = M[0].skeleton.bones.find(b => re.test(b.name)); return b ? b.matrixWorld.elements[13] : null; };
        return { c: window.__CPM_CONT121.length, pe: y(/pelvis|hips/i), g: h._gName || null }; });
      if (r) { R.push(r); if (r.c) dopo++; } }
    const i0 = R.findIndex(r => r.c); if (i0 < 0 || dopo < 80) throw new Error('contatto non visto o passi ' + dopo);
    const S = R.slice(i0), lift = S.findIndex(r => r.g && r.g !== 'volley' && r.g !== 'kick' && r.g !== 'miss');
    o.min = Math.min(...S.slice(0, 31).map(r => r.pe)); o.fine = S[(gol && lift > 0 ? lift : S.length) - 1].pe; o.sale = 0;
    for (let j = 1; j < (gol && lift > 0 ? lift : S.length); j++) o.sale = Math.max(o.sale, S[j].pe - S[j - 1].pe);
    if (gol && lift < 0) throw new Error('esultanza non vista');
  } catch (e) { o.err = String(e.message).slice(0, 120); }
  await b.close(); return o;
}
let ok = true; const fin = [];
for (const br of process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde', 'rosso']) {
  const L = await Promise.all(SCENE.map(c => scena(c, br === 'rosso')));
  /* [giro 3305] una scena NON GIUDICATA (contatto non visto, runner lento) si rifa' una volta da sola, su pagina nuova; se resta non giudicata e' rosso come prima */
  for (let k = 0; k < L.length; k++) if (L[k].err) { console.log(`  ${br} scena ${L[k].c}: non giudicata (${L[k].err}), la rifaccio`); L[k] = await scena(L[k].c, br === 'rosso'); }
  for (const o of L) console.log(`  ${br} scena ${o.c}: ` + (o.err ? 'NON GIUDICATA ' + o.err : `bacino minimo ${o.min.toFixed(2)} u · alla fine ${o.fine.toFixed(2)} · salita massima per passo ${o.sale.toFixed(3)}`));
  const giud = L.every(o => !o.err), buoni = L.filter(o => !o.err && o.min <= 0.35 && o.fine >= (o.c.endsWith('goal') ? 0.75 : 0.8) && o.sale <= 0.16).length, alti = L.filter(o => !o.err && o.min > 0.6).length;
  const v = giud && (br === 'verde' ? buoni === L.length : alti === L.length); ok = ok && v;
  fin.push(`${br.toUpperCase()} ${v ? 'ok' : giud ? 'KO' : 'NON GIUDICATO'}: ${br === 'verde' ? `${buoni} scene su ${L.length} con la ricaduta e la rialzata` : `${alti} scene su ${L.length} in cui non tocca mai terra`}`);
}
srv.close(); console.log(fin.join('\n')); console.log(ok ? '✅ ricaduta-1858 VERDE' : '❌ ricaduta-1858 ROSSO'); process.exit(ok ? 0 : 1);
