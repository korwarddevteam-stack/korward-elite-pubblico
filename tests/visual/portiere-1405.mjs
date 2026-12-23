#!/usr/bin/env node
/* [giro 1405 PO-1632] GUARDIANO: nelle scene in cui il portiere esce (flag gkOutSit: «Pallonetto su portiere in uscita» gi10, «Scarta il
   portiere in uscita» gi97, «Solo davanti al portiere» gi0, «Lancio lungo! Il portiere esce» gi52) il portiere avversario apre la scena
   DAVANTI all'eroe, fra lui e la porta.
   Misurato prima (sonda f2-hp, teatro attivo): lo scatto di scena metteva il portiere sul bersaglio calcolato dal pallone ancora all'origine
   della costruzione (76,4 su gi10), poi la lettura lo congelava li': portiere a 80 / 82,6 / 85,6 / 83,4 contro l'eroe a 84.
   Verde: in tutte e quattro le scene, nella scelta, portiere almeno 4 u piu' avanti dell'eroe (verso la porta, x logica) e dentro l'area.
   Misurato col rosso: avanti 3,6 / -2 / 5,2 / -2 (dipende da dove nasce la costruzione); col verde 7 / 7 / 7 / 7.
   Rosso (CPM_ROSSO=1 → __CPM_NO_G1405): almeno due scene col portiere a meno di 2 u davanti all'eroe (di fianco o alle spalle).
   «Non giudicato» (scena non arrivata alla scelta) = rosso. Corpi 3D accesi, 412x915, teatro attivo (__CPM_PRESENT=1). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1';
const SCENE = [10, 97, 0, 52];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ris = [];
try {
  const prepara = async p => { await p.addInitScript(ros => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'day';
    window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_INTRO_MS = 1200; if (ros) window.__CPM_NO_G1405 = 1; }, ROSSO); };
  const { page } = await apriPartita780(b, port, { name: 'Uscita1405' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
  for (const gi of SCENE) {
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi);
    await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_intro', null, { timeout: 40000 }).catch(() => {});
    const arr = await page.waitForFunction(g => { try { return window.__CPM_CURSIT().gi === g && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, gi, { timeout: 90000 }).then(() => true).catch(() => false);
    if (!arr) { ris.push({ gi, giudicato: false }); continue; }
    await sleep(900);
    const st = await page.evaluate(() => { const S = window.__CPM_STATE(); const g = (S.players || []).filter(p => p.gk && p.team === 'away')[0]; return { hero: S.hero && [S.hero.x, S.hero.y], gk: g && [g.x, g.y] }; });
    const avanti = st.hero && st.gk ? +(st.gk[0] - st.hero[0]).toFixed(1) : null;
    ris.push({ gi, giudicato: avanti != null, eroe: st.hero, portiere: st.gk, avanti });
    await page.evaluate(() => window.__CPM_RESOLVE(0)); await sleep(2500);
  }
} finally { await b.close(); srv.close(); }
for (const r of ris) console.log(JSON.stringify(r));
const giud = ris.filter(r => r.giudicato);
if (giud.length !== SCENE.length) { console.log(`❌ NON GIUDICATO: ${giud.length}/${SCENE.length} scene arrivate alla scelta`); process.exit(1); }
const davanti = giud.filter(r => r.avanti >= 4 && r.portiere[0] <= 97).length, accanto = giud.filter(r => r.avanti < 2).length;
const ok = ROSSO ? accanto >= 2 : davanti === SCENE.length;
console.log(`${ok ? '✅' : '❌'} portiere-1405 braccio ${ROSSO ? 'ROSSO (deve mostrare il difetto)' : 'VERDE'}: portiere davanti all'eroe ${davanti}/${SCENE.length} · di fianco o dietro ${accanto}/${SCENE.length} (avanti: ${giud.map(r => r.avanti).join(', ')})`);
process.exit(ok ? 0 : 1);
