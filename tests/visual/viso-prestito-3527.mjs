#!/usr/bin/env node
/* [giro 3527 · PO-3754, Antonio 28/12 «Il viso del pacchetto … non deve mai comparire» e «i player si annoiano»] FUORI PARTITA NESSUNO SPARISCE MENTRE ASPETTA IL SUO VISO.
   Coi file dei volti pronti negati (telefono senza rete) il pullman della parata restava mezzo vuoto: 12 compagni su 18 spenti per oltre 20 secondi. Ora portano un viso in prestito.
   Carriera vera (fixtures/save-1533-fine-st3.json portata al primo posto), processore 2 volte piu' lento: premiazioni, LEGGE secondi di gala, parata; verde e rosso insieme.
     P · quando la parata si vede, e per i 4 s dopo, sul pullman non manca nessuno (spenti dal 3397) e nessuno ha il viso del pacchetto
     E · l'eroe porta il suo viso, e nessun altro porta il suo
     R · chi riceve il suo viso restituisce il prestito
   Rosso: __CPM_NO_G3527 (mancano almeno 5). Se tutti i volti sono pronti da soli non c'e' niente da giudicare = rosso. */
import fs from 'node:fs'; if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const LEGGE = +(process.env.CPM_LEGGE || 18), srv = await startServer(), b = await launchBrowser(), SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1533-fine-st3.json', import.meta.url)));
{ const p = SAVE.player || SAVE, io = p.club.id; p.standings = (p.standings || []).map(r => (r.id === io ? { ...r, pts: 99, gd: 80 } : { ...r, pts: Math.min(r.pts || 0, 60) })); }
async function giro(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); await ctx.route('**/pronte/*.bin', r => r.abort());
  const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  try {
    await page.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'night', __CPM_DISCO502: 1 }); if (r) window.__CPM_NO_G3527 = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); }, [JSON.stringify(SAVE), rosso]);
    await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
    await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 40000 }); await page.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.apriFine302, null, { timeout: 60000 }); await sleep(3000);
    /* testimone: chi la regola 3397 spegne in questo disegno, solo sul pullman */
    await page.evaluate(() => { const f = _viso3397; window.__VIA = null; _viso3397 = function (r, s) { const U = f(r, s), P = window.__CPM_PARATA; if (P && P.bus && s && s.isScene && P.bus.parent) { let q = P.bus; while (q.parent) q = q.parent; if (q === s) window.__VIA = U ? U.via.filter(o => { let k = o; while (k && k !== P.bus) k = k.parent; return !!k; }).length : 0; } return U; }; });
    await (await ctx.newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: 2 });
    await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss(); C.apriFine302('stagione'); C.apriGala(); });
    const tasto = page.locator('[data-cpm="salta-gala"]').first(); await tasto.waitFor({ timeout: 60000 }); await sleep(LEGGE * 1000); await tasto.click({ timeout: 20000 });
    const bil = page.locator('button').filter({ hasText: /Vai al bilancio della stagione/ }).first(); await bil.waitFor({ timeout: 6000 }).then(() => bil.click()).catch(() => {});
    await page.waitForFunction(() => window.__VIA != null, null, { timeout: 45000, polling: 100 });
    const stato = () => page.evaluate(() => { const R = { n: 0, pronti: 0, prestati: 0, spenti: window.__VIA, pacchetto: 0, resti: 0, eroe: null, suEroe: 0 }, L = []; window.__CPM_PARATA.bus.traverse(o => { if (o.userData && o.userData.testa470 && o.userData.chi240) L.push(o); });
      const h = L.find(o => o.userData.chi240.ruolo === 'eroe'), he = h && h.userData.testa470.n + ''; R.eroe = !!h && !!h.userData.testa470.pronta && !h.userData.pres3470;
      for (const o of L) { const u = o.userData; R.n++; if (u.testa470.pronta) { R.pronti++; if (u.pres3470) R.resti++; } if (u.pres3470) { R.prestati++; if (u.pres3470.da === he) R.suEroe++; let k = 0; o.traverse(m => { if (m.isSkinnedMesh && m.visible && _pacchetto3397(m)) k = 1; }); R.pacchetto += k; } } return R; });
    const T = []; for (let k = 0; k < 6; k++) { T.push(await stato()); if (k === 0 && process.env.CPM_FOTO) await page.screenshot({ path: `${process.env.CPM_FOTO}/prestito-${rosso ? 'rosso' : 'verde'}.png` }); await sleep(800); }
    return { T, err };
  } catch (e) { return { errore: String(e.message).slice(0, 200), err }; } finally { await ctx.close(); }
}
const [v, r] = await Promise.all([giro(false), giro(true)]); await b.close(); srv.close();
for (const [k, q] of [['verde', v], ['rosso', r]]) console.log(k, JSON.stringify(q.T ? { apre: q.T[0], dopo: q.T[q.T.length - 1], spenti: q.T.map(x => x.spenti), err: q.err } : q));
const max = (q, c) => Math.max(...q.T.map(x => x[c])), valido = q => q.T && q.T[0].n >= 15 && q.T[0].pronti <= q.T[0].n - 5;
const mv = !valido(v) ? 'non giudicato' : v.err.length ? 'errore' : max(v, 'spenti') ? `mancano ${max(v, 'spenti')} compagni` : max(v, 'pacchetto') ? 'viso del pacchetto' : !v.T.every(x => x.eroe) ? 'eroe senza il suo viso' : max(v, 'suEroe') ? 'viso dell\'eroe prestato' : max(v, 'resti') ? 'il prestito resta addosso' : '';
const mr = !valido(r) ? 'non giudicato' : r.T[0].spenti >= 5 ? '' : 'CIECO';
console.log(`verde: ${mv || `tutti e ${v.T[0].n} sul pullman, ${v.T[0].prestati} con un viso in prestito`} · rosso: ${mr || `ne mancano ${r.T[0].spenti} su ${r.T[0].n}`}`); console.log(mv || mr ? '❌ viso-prestito-3527' : '✅ viso-prestito-3527'); process.exit(mv || mr ? 1 : 0);
