#!/usr/bin/env node
/* [giro 2246 · PO-2473] GUARDIANO «se non sei fra i primi tre di nessun premio, il galà si salta col tasto principale».
   Stagione vera (fixtures/gala-1354.json: eroe 2° nell'MVP) montata in SeasonAwardsScreen:
   A  eroe tolto da tutti i podi: «Salta il galà» è un tasto largo, sopra «Apri la busta», tutto a schermo; un tocco solo porta ai premi
   B  eroe sul podio: resta la serata di prima, tasto principale «Apri la busta» e «Salta» piccolo in fondo
   C  anche fuori dal podio la serata si può ancora aprire
   Verde a 384 e 360 (testo 130 %). Rosso (--rosso, __CPM_NO_G2246): A deve cadere. CPM_FOTO=1 = foto coi corpi accesi. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso'), OUT = 'out/gala-2246'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const FX = JSON.parse(fs.readFileSync(new URL('./fixtures/gala-1354.json', import.meta.url), 'utf8'));
const srv = await startServer(); const b = await launchBrowser(); const err = [];
async function serata(w, h, pc, fuori) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: process.env.CPM_FOTO ? 2 : 1, isMobile: true, hasTouch: true }); await installCdnRoutes(page); page.on('pageerror', e => err.push(e.message.slice(0, 160)));
  await page.addInitScript(() => { window.__CPM_NO_G2388 = 1; });/* [giro 2388] il foglio unico dei vincitori ha il suo guardiano (fine-2388): qui la schermata del 2246 */
  if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G2246 = 1; });
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(600);
  await page.evaluate(({ fx, fuori, pc }) => {
    const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st);
    const aw = JSON.parse(JSON.stringify(fx.aw)); if (fuori) for (const k of Object.keys(aw)) { const t = aw[k] && aw[k].top3; if (Array.isArray(t)) t.forEach(r => { if (r.isPlayer) { r.isPlayer = false; r.name = 'Carlo Vinci'; } }); }
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.id = 'banco'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(SeasonAwardsScreen, { awards: aw, player: fx.player, season: fx.player.season, club: fx.player.club, onContinue: () => {} }));
  }, { fx: FX, fuori, pc });
  await page.waitForSelector('[data-cpm="gala51"]', { timeout: 30000 }); await sleep(process.env.CPM_FOTO ? 9000 : 1500);
  const m = await page.evaluate(() => { const F = document.querySelector('[data-cpm="gala51-fascia"]'); const q = [...F.querySelectorAll('button')].map(x => { const r = x.getBoundingClientRect(); return { t: x.innerText.trim(), w: Math.round(r.width), h: Math.round(r.height), top: Math.round(r.top), giu: Math.round(r.bottom), bg: getComputedStyle(x).backgroundColor }; }); return { q, alto: Math.round(F.getBoundingClientRect().top), testo: F.innerText.replace(/\s+/g, ' '), H: innerHeight }; });
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}-${fuori ? 'fuori' : 'podio'}.png` });
  /* C: su una pagina la serata si apre, poi si salta; altrimenti si salta subito e si contano i tocchi */
  let aperta = null; if (fuori && w === 360) { await page.locator('[data-cpm="gala51"] button', { hasText: 'Apri la busta' }).click(); await sleep(500); aperta = !!(await page.$('[data-cpm="busta199"]')); }
  await page.locator('[data-cpm="salta-gala"]').click(); await sleep(700); const premi = await page.evaluate(() => !document.querySelector('[data-cpm="gala51"]') && /Premi della stagione/i.test(document.getElementById('banco').innerText)); await page.close();
  return { ...m, premi, aperta };
}
let ok = true, cadeA = 0;
for (const [w, h, pc] of [[384, 758, 100], [360, 640, 130]]) {
  const [A, B] = await Promise.all([serata(w, h, pc, true), serata(w, h, pc, false)]);
  const iS = A.q.findIndex(x => /salta/i.test(x.t)), iB = A.q.findIndex(x => /apri la busta/i.test(x.t)), S = A.q[iS];
  const a = A.q.length === 2 && iS === 0 && iB === 1 && S.w >= w * 0.8 && S.h >= 44 && S.bg !== A.q[iB].bg && A.alto >= 0 && A.q.every(x => x.giu <= A.H) && A.premi && A.aperta !== false;
  const c = B.q.length === 2 && /apri la busta/i.test(B.q[0].t) && /salta/i.test(B.q[1].t) && B.q[1].w < w * 0.8 && B.premi;
  if (!a) cadeA++; if (!a || !c) ok = false;
  console.log(`${w}/${pc}% fuori dal podio: ${JSON.stringify(A.q)} · serata apribile ${A.aperta} · premi dopo il salto ${A.premi} · «${A.testo.slice(0, 110)}» ${a ? '✓' : '✗'}\n   sul podio: ${B.q.map(x => x.t + ' ' + x.w + 'px').join(' | ')} ${c ? '✓' : '✗'}`);
}
await b.close(); srv.close(); if (err.length) { ok = false; console.log('errori di pagina: ' + err.join(' | ')); }
if (ROSSO) { console.log(cadeA === 2 ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(cadeA === 2 ? 0 : 1); }
console.log(ok ? 'VERDE: PASSA' : 'VERDE: CADE'); process.exit(ok ? 0 : 1);
