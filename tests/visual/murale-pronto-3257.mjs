#!/usr/bin/env node
/* [giro 3257 · PO-3484, Antonio 26/12 «Nelle scene 3D i volti devono essere già caricati!» e 27/12 «ottimizza le prestazioni di caricamento delle scene 3D»]
   I TIFOSI DEL MURALE HANNO IL VISO PRIMA CHE LA SCENA SI APRA. Con un salvataggio di carriera vero (popolarita' 60, murale mai visto) giudica:
     A  nella lista della Home i cinque tifosi vengono prima dei compagni in campo;
     B  l'invito («wi_murale») e' collegato al preparatore, nel sorgente;
     C  il preparatore dell'invito li porta tutti e cinque pronti, e il murale li ritrova con lo stesso nome.
   ROSSO (__CPM_NO_G3257): in fondo alla lista, e l'invito non chiede niente. Uso: node murale-pronto-3257.mjs. Uscita 0 = verde. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const SAVE = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8'), SRC = f => fs.readFileSync(new URL('../../src/' + f, import.meta.url), 'utf8');
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser();
async function braccio(rosso) {
  const x = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), p = await x.newPage(); await installCdnRoutes(x);
  try {
    await p.addInitScript(r => Object.assign(window, { __CPM_GLB: true, __CPM_G2794: 1, __CPM_DISCO502: 1, __CPM_NO_G3257: r }), rosso);
    await p.goto(url, { waitUntil: 'load', timeout: 90000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0 && typeof persone3013 === 'function', null, { timeout: 60000 });
    await p.evaluate(() => voltiPronti225(9000, false));
    const a = await p.evaluate(s => { const S = JSON.parse(s), q = { ...(S.player || S), popularity: 60, impulseSeen: {} }; window.__P = q; const poi = persone3013(q).poi, cid = String(q.club.id || q.club.n), t = [0, 1, 2, 3, 4].map(i => poi.indexOf('tifoso-murale/' + cid + '/' + i));
      let R = generateTeamRoster(q.club, q.season || 1); R = rosaInCampo914(R, q) || R; const c = R.slice(0, 11).map(z => poi.indexOf(String(z.name).trim())).filter(i => i >= 0); return { t, primoCompagno: Math.min(...c) }; }, SAVE);
    const c = await p.evaluate(async () => { const L = await scaldaMurale3257(window.__P); if (!L) return { L: 0 }; const k = L.slice(1).map(n => aspettoFigurina225(n).n + ''), t0 = performance.now(); while (performance.now() - t0 < 60000 && k.some(q => !_PRE502.stato[q] || _PRE502.stato[q] === 'coda')) await new Promise(r => setTimeout(r, 200)); return { L: L.length - 1, pronti: k.filter(q => TESTE470.rit[q] && TESTE470.rit[q].tex).length, s: Math.round((performance.now() - t0) / 100) / 10 }; });
    return { a, c };
  } catch (e) { return { err: String(e.message || e).slice(0, 160) }; } finally { await x.close(); } }
const [v, r] = await Promise.all([braccio(false), braccio(true)]); await b.close(); srv.close();
if (v.err || r.err) { console.log('❌ murale-pronto-3257: NON GIUDICATO · ' + (v.err || r.err)); process.exit(1); }
const s18 = SRC('18-career-app.jsx'), s16 = SRC('16-scene-3d-cerimonie.jsx'), prima = q => q.a.t.every(i => i >= 0 && i < q.a.primoCompagno);
const B = /impId==='wi_murale';[^\n]*\n\s*useEffect\(\(\)=>\{if\(inv3257[^\n]*scaldaMurale3257\(player\)/.test(s18), nomi = /A\.persona\('tifoso-murale\/'\+cid\+'\/'\+i/.test(s16);
const ok = prima(v) && B && nomi && v.c.L === 5 && v.c.pronti === 5, rosso = !prima(r) && r.c.L === 0;
console.log(`  verde: tifosi ai posti ${v.a.t.join(',')}, primo compagno ${v.a.primoCompagno} · invito collegato ${B ? 'sì' : 'NO'} · pronti ${v.c.pronti} su ${v.c.L} in ${v.c.s} s\n  rosso: tifosi ai posti ${r.a.t.join(',')}, primo compagno ${r.a.primoCompagno} · chiesti ${r.c.L}`);
console.log(`${ok && rosso ? '✅' : '❌'} murale-pronto-3257: ${ok ? 'i tifosi del murale sono pronti prima' : 'TIFOSI IN RITARDO'} · rosso ${rosso ? 'separa' : 'NON SEPARA'}`); process.exit(ok && rosso ? 0 : 1);
