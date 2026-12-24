#!/usr/bin/env node
/* [giri 1981-1983 · PO-2208/2209/2210, coordinatore 24/12 «ripetizioni»] GUARDIANO testi-1981 — tre testi che tornavano identici in
   3 carriere x 3 stagioni (misura-racconti-1480 + /tmp/an/rip.mjs, rapporto RAPPORTO-giro1981):
   (A) confronto col procuratore: apertura e domanda girano su 4 varianti, diverse fra due confronti consecutivi (~18 settimane).
       Rosso __CPM_NO_G1981 (sempre «Abbiamo fatto parecchia strada…» / «Dimmi sinceramente: sei felice qui?»).
   (B) rilancio dell'intervista: se la risposta del rilancio che uscirebbe e' ancora nel diario recente, ne esce un altro.
       Rosso __CPM_NO_G1982.
   (D) [giro 1984 · PO-2211] dodici interviste di fila: due rilanci uguali stanno ad almeno 6 interviste (rosso __CPM_NO_G1984 con 1982:
       i 5 rilanci per tono di prima, che tornano prima).
   (C) momento dello spogliatoio del «Rivale Interno»: tre settimane di fila col momento forzato danno tre frasi diverse, con le stesse
       due scelte. Rosso __CPM_NO_G1983 (la stessa frase tre volte). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
let P = JSON.parse(fs.readFileSync(new URL('./fixtures/italia-s5-1868.json', import.meta.url))); P = P.player || P;
const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
async function braccio(rosso) {
  const Q = { ...P, week: 3, weekLived: false, injured: false, teammates: (P.teammates || []).filter(t => t.archetype === 'conflittuale') };
  const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([Q, r]) => { window.__CPM_GLB = false; if (r) { window.__CPM_NO_G1981 = 1; window.__CPM_NO_G1982 = 1; window.__CPM_NO_G1983 = 1; window.__CPM_NO_G1984 = 1; } localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: Q })); }, [Q, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(800);
  const AB = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot();
    const ck = [[1, 2], [1, 20], [1, 38], [2, 18], [2, 36]].map(([s, w]) => { const a = agentCheckinAsk({ ...p, season: s, week: w }, p.agent); return a.apertura + ' | ' + a.domanda; });
    const seed = 'Cosa ti ha detto il mister?|5|3'; const r0 = rilancio24('diretto', seed, null, false, []);
    const log = (r0.a || []).filter(x => x.tone).map(x => `🎙️ [${x.tone}] "${x.txt}"`); const r1 = rilancio24('diretto', seed, null, false, log);
    /* (D) dodici interviste di fila col tono diretto, il diario tiene le ultime 6 risposte: distanza minima fra due rilanci uguali */
    let lg = [], last = {}, gap = 99;
    for (let k = 0; k < 12; k++) { const r = rilancio24('diretto', 'Domanda ' + (k % 3) + '|' + (1 + Math.floor(k / 4)) + '|' + (3 * k + 2), null, false, lg);
      if (last[r.q] != null) gap = Math.min(gap, k - last[r.q]); last[r.q] = k; const d = (r.a || []).find(x => x.tone === 'diretto'); lg = [`🎙️ [diretto] "${d.txt}"`, ...lg].slice(0, 6); }
    return { ck, r0: r0.q, r1: r1.q, gap }; });
  const C = [];
  for (let i = 0; i < 3; i++) {
    await page.evaluate(() => window.__CPM_CAREER.patch({ weekLived: false, smLast: null, smSeen: {} })); await sleep(500);
    const st = await page.evaluate(() => { const R = Math.random; let i = 0; Math.random = () => (i++ === 0 ? 0.5 : 0.05);/* la vita della settimana (<0,15) passa, il momento dello spogliatoio (<0,12) esce */ try { return window.__CPM_CAREER.step(); } finally { Math.random = R; } }); await sleep(900);
    if (process.env.DBG) console.log('step', st, await page.evaluate(() => document.body.innerText.slice(0, 600).replace(/\n/g, ' / ')));
    C.push(await page.evaluate(() => { const t = document.body.innerText; const m = t.match(/[^\n]*(un'ora in più|tirare in porta quando|altri scatti)[^\n]*/); return m ? m[0].trim() : null; }));
    await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find(x => /Sorridi e torni/.test(x.innerText)); if (b) b.click(); }); await sleep(600);
    await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(300);
  }
  await page.close(); return { ...AB, C, err };
}
const V = await braccio(false), R = await braccio(true);
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
const fail = [];
const consec = a => a.every((x, i) => !i || x !== a[i - 1]);
if (!consec(V.ck) || new Set(V.ck).size < 3) fail.push(`A: confronti col procuratore ${new Set(V.ck).size} diversi su 5, consecutivi diversi ${consec(V.ck)}`);
if (!(V.r1 && V.r1 !== V.r0)) fail.push(`B: col diario che contiene la risposta, il rilancio resta «${V.r1}»`);
if (!(V.C.every(Boolean) && new Set(V.C).size === 3)) fail.push(`C: momenti del rivale ${JSON.stringify(V.C)}`);
if (!(V.gap >= 6)) fail.push(`D: due rilanci uguali a ${V.gap} interviste di distanza (servono almeno 6)`);
if (V.err.length) fail.push('errori in pagina: ' + V.err.join(' · '));
const rossoVede = new Set(R.ck).size === 1 && R.gap < 6 && R.r1 === R.r0 && R.C.every(Boolean) && new Set(R.C).size === 1;
console.log(rossoVede ? 'braccio rosso: rileva (testi identici come prima)' : 'braccio rosso: NON rileva');
await br.close(); srv.close();
if (fail.length || !rossoVede) { console.log('❌ testi-1981 ROSSO\n' + fail.join('\n')); process.exit(1); }
console.log('✅ testi-1981 VERDE'); process.exit(0);
