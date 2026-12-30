#!/usr/bin/env node
/* [giro 3862 · PO-4089] GUARDIANO: i convocabili della Nazionale si preparano a tratti dietro la Home e sono gli stessi di prima.
     U · quattro stagioni, con l'eroe in un club diverso: preparati a tratti, tratti interrotti a meta' e finiti in un colpo, fatti in un colpo = identici;
     C · se a meta' cambia il club dell'eroe la passata riparte da capo e da' i convocabili giusti;
     P · nella Home, a schermo fermo, i convocabili diventano pronti da soli in piu' tratti;
     T · il tocco su «Nazionale» non rifa' le rose dei club (rose generate durante il tocco).
   Uso: npm run conv-3862 · CPM_ROSSO=1 deve far cadere P e T. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 412, height: 915 }, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
const p = await ctx.newPage(), testo = fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url), 'utf8'), err = []; p.on('pageerror', e => err.push(e.message.slice(0, 120)));
await p.addInitScript(([s, r]) => { if (r) window.__CPM_NO_G3862 = 1; window.__CPM_GLB = false; window.__CPM_G2794 = 1; try { localStorage.setItem('cpm-v3', s); } catch (e) {} }, [testo, ROSSO]);
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
const cont = p.locator('button,[role=button]').filter({ hasText: /Continua/ }).first(); await cont.waitFor({ timeout: 60000 });
const u = await p.evaluate(() => { const J = JSON.stringify, era = _EROE947, O = { male: [], tratti: [], n: 0 }, svuota = () => { _CAND947.clear(); _INC3862 = null; }; const club = CLUBS.filter(c => !c.isU18);
  [1, 4, 12, 19].forEach((ss, i) => { eroeClubNaz947(club[i * 17].id); svuota(); const a = J(_candidati947(ss)); svuota(); let n = 0; while (!scaldaConv3862(ss, 0) && n < 5000) n++; O.tratti.push(n); const c = J(_candidati947(ss)); svuota(); for (let k = 0; k < 40; k++) scaldaConv3862(ss, 0); const d = J(_candidati947(ss)); O.n += a.length; if (a !== c) O.male.push('tratti S' + ss); if (a !== d) O.male.push('interrotti S' + ss); });
  svuota(); eroeClubNaz947(club[3].id); for (let k = 0; k < 30; k++) scaldaConv3862(7, 0); eroeClubNaz947(club[60].id); while (!scaldaConv3862(7, 0)); const x = J(_candidati947(7)); svuota(); O.cambio = x === J(_candidati947(7)); svuota(); _EROE947 = era; return O; });
await p.evaluate(() => { const g = generateTeamRoster; window.__R62 = 0; generateTeamRoster = function (...a) { window.__R62++; return g.apply(this, a); }; });
await cont.click(); const t0 = Date.now(); let pronti = 0; while (Date.now() - t0 < 45000 && !(pronti = await p.evaluate(() => window.__CPM_CONV3862 | 0))) { if (ROSSO && Date.now() - t0 > 15000) break; await sleep(500); }
const tocca = re => p.evaluate(s => { const r = new RegExp(s), e = [...document.querySelectorAll('button,[role=button],[role=tab]')].find(x => r.test((x.textContent || '').trim()) && x.getBoundingClientRect().height > 8); if (!e) return false; e.click(); return true; }, re);
await tocca('Che viaggio'); await sleep(600); const tu = await tocca('^Tu$'); await sleep(1200); await p.evaluate(() => { window.__R62 = 0; }); const naz = await tocca('^Nazionale'); await sleep(1500);
const r = await p.evaluate(() => ({ rose: window.__R62, vede: /Nazionale/.test(document.body.innerText) })); await b.close(); srv.close();
const E = [['U', !u.male.length && u.n > 100000 && Math.min(...u.tratti) > 100, `diversi ${JSON.stringify(u.male)}, tratti ${u.tratti.join('/')}, ${u.n} caratteri confrontati`], ['C', u.cambio, `cambio di club a meta' della preparazione: ${u.cambio ? 'convocabili giusti' : 'SBAGLIATI'}`], ['P', pronti > 0, `pronti da soli nella Home: ${pronti ? 'si' : 'no'}`], ['T', tu && naz && r.vede && r.rose < 30, `tocco ${tu && naz ? 'arrivato' : 'NON arrivato'}, rose generate ${r.rose} (massimo 30)`], ['E', !err.length, `errori ${JSON.stringify(err)}`]];
for (const [n, ok, d] of E) console.log(`  ${ok ? '✓' : '✗'} ${n} · ${d}`); const V = E.every(e => e[1]); console.log(`${V ? '✅' : '❌'} conv-3862 [${ROSSO ? 'rosso' : 'verde'}]`); process.exit(V ? 0 : 1);
