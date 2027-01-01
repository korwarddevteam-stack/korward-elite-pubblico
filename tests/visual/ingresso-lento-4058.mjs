#!/usr/bin/env node
/* [giro 4058 · PO-4285] GUARDIANO: L'INGRESSO IN CAMPO SU UN TELEFONO LENTO (Antonio 1/1 «con A21s, ingresso in campo scatta sempre»).
   Conta e confronta, non cronometra. Tre bracci sulla stessa partita:
   verde   telefono lento: i bambini condividono la posa (>= 10 copie per fotogramma), sono tutti in campo, mano nella mano e coi piedi a terra come nel braccio normale;
   normale telefono buono (la misura resta in silenzio): nessuna copia, ogni bambino si calcola da se';
   rosso   __CPM_NO_G4058G: nessuna copia nemmeno sul telefono lento (il controllo A deve bocciarlo).
   In piu' la misura: 60 e 12 fotogrammi al secondo non accendono niente, 7 accende la posa condivisa, 2 anche la qualita' ridotta dalla prima azione (ritirata __CPM_NO_G4058Q).
   Uso: cd tests/visual && npm run ingresso-lento-4058 */
import fs from 'node:fs'; if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const SAVE = fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url), 'utf8');
const srv = await startServer(), b = await launchBrowser();
async function braccio(nome) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), p = await ctx.newPage(), err = [];
  p.on('pageerror', e => err.push(String(e.message).slice(0, 140))); await installCdnRoutes(p);
  await p.addInitScript(o => {
    Object.assign(window, { __CPM_PRESENT: 1, __CPM_WALKTEST74: 1, __CPM_GLB: true, __CPM_TOD: 'night', __CPM_SI4058: 1, __CPM_Q1632_ON: 1, __CPM_Q1632_FPS: 60 }); if (o.n === 'rosso') window.__CPM_NO_G4058G = 1;
    localStorage.setItem('cpm-v3', o.s);
    const S = window.__R4058 = { f: 0, kid: 0, c0: null, c1: 0, mano: [], piede: [], q: null }; let u = -1;
    (function giro() { requestAnimationFrame(giro); try { const I = window.__CPM_I4058; if (!I) return;
      if (!S.q && I.misura && window.__CPM_Q1632) { const f = ms => { const J = { li: false, n: 0, L: [], ms: 0 }; for (let i = 0; i < 20; i++) I.misura(ms, J); return J.li; }; S.q = 1; const Q = window.__CPM_Q1632, l0 = Q.liv, d0 = Q.da; S.q = { liv0: l0, on: Q.on, b60: f(1 / 60), b12: f(1 / 12), b7: f(1 / 7), dopo7: Q.liv, b2: f(0.5), dopo2: Q.liv, da: Q.da }; Q.liv = l0; Q.da = d0; }
      I.fine = true; I.li = o.n !== 'normale';
      const fase = window.__CPM_PHASE && window.__CPM_PHASE(), L = (window.__CPM_HYPER_MASCOT_LIST || []).filter(m => m.glb911 && m.glb911.rig1108 && m.glb911.root.visible);
      if (fase !== 'walkout' || L.length < 15) return; const n = I.copiati + I.propri; if (n === u) return; u = n;
      if (S.c0 == null) { S.c0 = I.copiati; S.f = 0; return; } S.f++; S.c1 = I.copiati; S.kid = Math.max(S.kid, L.length);
      for (const q of window.__CPM_MANO2150 || []) if (q && q[2] > 0.99) S.mano.push(q[0]);
      for (const m of L) { let y = 9; m.glb911.rig1108.kid.traverse(o => { if (o.isBone && /(toe|ball|foot)/i.test(o.name)) y = Math.min(y, o.matrixWorld.elements[13]); }); if (y < 9) S.piede.push(y); }
    } catch (e) { S.e = String(e); } })();
  }, { s: SAVE, n: nome });
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1&cpmwx=partly`, { waitUntil: 'load', timeout: 120000 }); await sleep(1500);
  await p.getByText('Continua', { exact: false }).first().click({ timeout: 60000 });
  await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 90000 }); await sleep(1000); await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.playMatch(); });
  const t0 = Date.now(); let visto = false;
  while (Date.now() - t0 < 170000) { const f = await p.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null); if (f === 'walkout') visto = true; else if (visto) break;
    else await p.evaluate(() => { const x = [...document.querySelectorAll('button')].filter(b => b.offsetParent).find(b => /Vedi le formazioni|Ingresso in campo|Diplomatico|Siamo pronti|Continua/i.test(b.textContent || '')); if (x) x.click(); }).catch(() => {});
    await sleep(500); }
  const r = await p.evaluate(() => { const S = window.__R4058, o = (a, k) => { const q = a.slice().sort((x, y) => x - y); return q.length ? +q[Math.floor((q.length - 1) * k)].toFixed(3) : null; };
    return { f: S.f, bambini: S.kid, copie: +((S.c1 - S.c0) / Math.max(1, S.f)).toFixed(1), manoN: S.mano.length, mano50: o(S.mano, .5), mano95: o(S.mano, .95), piede5: o(S.piede, .05), piede50: o(S.piede, .5), misura: S.q, e: S.e }; });
  await ctx.close(); return { ...r, err };
}
const V = await braccio('verde'), N = await braccio('normale'), R = await braccio('rosso'); await b.close(); srv.close();
for (const [k, v] of Object.entries({ verde: V, normale: N, rosso: R })) console.log(k, JSON.stringify(v));
const C = [], ok = (n, v) => { C.push(v); console.log((v ? 'ok   ' : 'NO   ') + n); }, M = V.misura || {}, MR = R.misura || {};
ok('copertura: almeno 10 fotogrammi e 15 bambini per braccio', [V, N, R].every(x => x.f >= 10 && x.bambini >= 15 && !x.err.length && !x.e));
ok(`A telefono lento: pose condivise (${V.copie} copie a fotogramma)`, V.copie >= 10);
ok(`A telefono buono: nessuna (${N.copie})`, N.copie === 0);
ok(`A rosso bocciato (${R.copie})`, !(R.copie >= 10));
ok(`B stessi bambini in campo (${V.bambini} e ${N.bambini})`, V.bambini === N.bambini);
ok(`B mano nella mano (95%: ${V.mano95} contro ${N.mano95})`, V.manoN > 20 && V.mano95 <= N.mano95 + 0.03);
ok(`B piedi a terra (5%: ${V.piede5} contro ${N.piede5})`, V.piede5 != null && Math.abs(V.piede5 - N.piede5) < 0.03 && Math.abs(V.piede50 - N.piede50) < 0.04);
ok('C la misura: 60 e 12 al secondo niente, 7 posa condivisa, 2 anche qualita ridotta', M.on === true && M.liv0 === 'piena' && !M.b60 && !M.b12 && M.b7 && M.dopo7 === 'piena' && M.b2 && M.dopo2 === 'ridotta' && M.da === 'ingresso');
ok('C rosso: la misura non tocca niente', MR.dopo2 === 'piena' && !MR.b2);
console.log(C.every(Boolean) ? 'VERDE' : 'ROSSO'); process.exit(C.every(Boolean) ? 0 : 1);
