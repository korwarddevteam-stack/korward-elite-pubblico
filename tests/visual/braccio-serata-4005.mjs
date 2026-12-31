#!/usr/bin/env node
/* [giro 4005 · PO-4232, Antonio 31/12 «tutti i giocatori hanno un braccio all'incontrario, il braccio sinistro»] DOPO L'APPLAUSO LE BRACCIA TORNANO COM'ERANO.
   La serata alterna due saluti (saluto256Scegli): col secondo l'avambraccio sinistro di tutta la fila restava girato. Gli altri controlli provavano solo il primo.
   Serata vera aperta dalla carriera, con ciascuno dei due saluti: posa di riposo alla prima inquadratura, «Avanti», la squadra applaude, poi si confrontano le ossa delle
   due braccia col riposo (massimo TETTO gradi; la vita della fila ne muove pochi). Rosso CPM_ROSSO=1 (__CPM_NO_G4005): il secondo saluto deve bocciare. CPM_FOTO=cartella. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const E = process.env, ROSSO = E.CPM_ROSSO === '1', TETTO = 12, FOTO = E.CPM_FOTO || '';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(), b = await launchBrowser(), ko = [];
for (const clip of (ROSSO ? ['rohr-clap-twice-hand-up'] : ['rohr-clapping-hands-up', 'rohr-clap-twice-hand-up'])) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: FOTO ? 2 : 1, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const p = await ctx.newPage();
  await p.addInitScript(([o, c, r]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CLIP240 = c; if (r) window.__CPM_NO_G4005 = 1; localStorage.setItem('cpm-v3', o); localStorage.setItem('cpm-intro-seen', '1'); }, [JSON.stringify(SAVE), clip, ROSSO]);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(800);
  await p.getByText('Continua', { exact: false }).first().click({ timeout: 20000 });
  await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(600); await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.apriPresentazione(0); });
  await p.waitForFunction(() => { const P = window.__CPM_PRES142; return P && P.el > 3 && P.men && P.men.length >= 4 && P.men.every(m => m.userData.sal240 && m.userData.st225); }, null, { timeout: 90000, polling: 200 });
  const ossa = () => p.evaluate(() => window.__CPM_PRES142.men.map(m => { const o = {}; m.traverse(x => { if (x.isBone && /^(upperarm|lowerarm|hand|upperarm_twist_01|lowerarm_twist_01)_[lr]$/.test(x.name)) o[x.name] = x.quaternion.toArray(); }); return o; }));
  const nome = await p.evaluate(() => window.__CPM_PRES142.men[0].userData.sal240.nome), q0 = await ossa(), visti = new Set();
  await p.evaluate(() => { const t = [...document.querySelectorAll('button')].filter(x => /Avanti/i.test(x.innerText)).pop(); if (t) t.click(); });/* tocco dalla pagina: a computer carico quello del banco scadeva */
  /* tutti hanno applaudito e hanno di nuovo il braccio giu' */
  let fermi = 0; const fine = Date.now() + 90000; while (Date.now() < fine && fermi < 8) { const w = await p.evaluate(() => window.__CPM_PRES142.men.map(m => m.userData.st225.w)); w.forEach((x, i) => { if (x > .9) visti.add(i); }); fermi = visti.size === w.length && w.every(x => x === 0) ? fermi + 1 : 0; await sleep(120); }
  const q1 = await ossa(), ang = q0.map((a, i) => Object.keys(a).map(n => { const c = q1[i][n], d = Math.abs(a[n].reduce((s, v, j) => s + v * c[j], 0)) / (Math.hypot(...a[n]) * Math.hypot(...c)); return [n, 2 * Math.acos(Math.min(1, d)) * 57.2958]; }).sort((x, y) => y[1] - x[1])[0]);
  if (FOTO) { fs.mkdirSync(FOTO, { recursive: true }); await p.screenshot({ path: `${FOTO}/${clip}${ROSSO ? '-rosso' : ''}.jpg`, type: 'jpeg', quality: 92 }); }
  const mx = Math.max(...ang.map(x => x[1])), giud = fermi >= 8 && nome === clip;
  if (!giud) ko.push('non giudicato ' + clip); else if (mx > TETTO) ko.push(clip);
  console.log(`${giud ? (mx > TETTO ? '  ✗' : '  ✓') : '  ?'} ${clip} · ${visti.size}/${q0.length} hanno applaudito · osso piu' lontano dal riposo: ${ang.map(x => x[0] + ' ' + x[1].toFixed(0)).join(' · ')} gradi (tetto ${TETTO})`);
  await ctx.close(); }
await b.close(); srv.close();
const cieco = ko.some(k => k.startsWith('non')), ec = ROSSO ? (ko.length && !cieco ? 0 : 1) : (ko.length ? 1 : 0);
console.log(ROSSO ? (ec ? 'FAIL [rosso] il difetto non si vede' : 'PASS [rosso] il braccio resta girato') : (ec ? 'FAIL [verde] ' + ko.join() : "PASS [verde] dopo l'applauso le braccia tornano a riposo")); process.exit(ec);
