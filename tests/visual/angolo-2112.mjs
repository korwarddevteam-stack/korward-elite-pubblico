#!/usr/bin/env node
/* [giro highlights credibili 21/12, numero dal treno, pezzo 7] GUARDIANO «il calcio d'angolo si batte con l'area piena».
   Prima (sonda del giro, teatro acceso, anche col banco fedele del motore): sui corner offensivi gi6/76/77 in area avversaria stavano
   0-1 compagni e 1-2 avversari, i nostri difensori nella nostra meta' campo, gli avversari sparsi fino a meta' campo.
   Ora (src/12 _ang2112) ogni corpo ha il suo posto. Partita vera, corpi accesi, scena provocata col percorso dell'intro
   (__CPM_FORCE_INTRO) e teatro acceso (__CPM_PRESENT), telefono 412x915; posizioni dei CORPI dal testimone __CPM_STATE in fase di scelta.
     verde, per scena: in area avversaria (x >= 84, |y-50| <= 20) almeno 3 compagni (eroe compreso) e almeno 7 avversari di movimento.
     rosso (__CPM_NO_G2112G, posti di prima): in almeno una scena meno di 4 avversari in area.
   Uso: node angolo-2112.mjs  (CPM_ARMI=verde,rosso · CPM_GI=6,76,77) */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ARMI = (process.env.CPM_ARMI || 'verde,rosso').split(','), GIS = (process.env.CPM_GI || '6,76,77').split(',');
const srv = await startServer(); const port = srv.address().port;
const lavori = []; for (const arm of ARMI) for (const gi of GIS) lavori.push({ arm, gi });
const ris = []; let nx = 0;
await Promise.all(Array.from({ length: 3 }, async () => { while (nx < lavori.length) { const L = lavori[nx++]; const b = await launchBrowser(); const errs = [];
  try {
    const prepara = async p => { p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
      await p.addInitScript((ros) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'night';
        window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_INTRO_MS = 1200; if (ros) window.__CPM_NO_G2112G = 1; }, L.arm === 'rosso'); };
    const { page } = await apriPartita780(b, port, { name: 'Ang' + L.gi }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 }).catch(() => {});
    if (+process.env.CPM_THR > 1) { const c = await page.context().newCDPSession(page); await c.send('Emulation.setCPUThrottlingRate', { rate: +process.env.CPM_THR }); }/* processore rallentato come i runner */
    await page.evaluate(g => window.__CPM_FORCE_SIT(+g, true), L.gi);
    /* prima l'intro della scena NUOVA: subito dopo la forzatura la fase puo' essere ancora la scelta della scena di prima, e a pochi
       fotogrammi al secondo (runner del treno, o CPM_THR) si misurava l'area prima che la scena del corner fosse messa in posto */
    await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_intro', null, { timeout: 40000 }).catch(() => {});
    const ok = await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 40000 }).then(() => true).catch(() => false);
    await sleep(1500);
    const r = await page.evaluate(() => { const S = window.__CPM_STATE(); const inA = p => p.x >= 84 && Math.abs(p.y - 50) <= 20;
      return { hero: !!(S.hero && inA(S.hero)), home: S.players.filter(p => p.team === 'home' && !p.gk && inA(p)).length, away: S.players.filter(p => p.team === 'away' && !p.gk && inA(p)).length }; });
    ris.push({ ...L, ok, ...r, errs });
    console.log(`  ${L.arm.padEnd(5)} gi${L.gi} ${ok ? '' : '(scelta non raggiunta) '}in area: compagni ${r.home + (r.hero ? 1 : 0)} (eroe ${r.hero ? 'dentro' : 'fuori'}) · avversari ${r.away} · errori ${errs.length}`);
  } catch (e) { ris.push({ ...L, err: String(e).slice(0, 160) }); console.log(`  ${L.arm} gi${L.gi} NON GIUDICATO: ${String(e).slice(0, 120)}`); }
  finally { await b.close(); } } }));
srv.close();
const g = [];
for (const arm of ARMI) { const R = ris.filter(r => r.arm === arm && !r.err && r.ok);
  if (R.length < GIS.length) g.push(`${arm}: ${GIS.length - R.length} scene non giudicate`);
  if (arm === 'verde') { for (const r of R) { const h = r.home + (r.hero ? 1 : 0); if (h < 3 || r.away < 7) g.push(`verde gi${r.gi}: area troppo vuota (compagni ${h}, avversari ${r.away})`); if (r.errs.length) g.push(`verde gi${r.gi}: errori di pagina`); } }
  else if (R.length && !R.some(r => r.away < 4)) g.push('rosso: il difetto non si vede (area piena anche col rosso)'); }
if (g.length) { console.log('❌ angolo-2112'); g.forEach(x => console.log('  · ' + x)); process.exit(1); }
console.log('✅ angolo-2112 (' + ARMI.join(' + ') + ')');
