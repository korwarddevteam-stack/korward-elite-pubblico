#!/usr/bin/env node
/* [giro 2002 · PO-2229, coordinatore 24/12 «fine carriera»] GUARDIANO fine-2002 — la cerimonia del ritiro di una carriera VERA
   (fixtures/ritiro-2002.json: Renato Valli, 4 stagioni al FC Felsineo da 32 a 35 anni, giocata da misura-racconti-1480 ETA=32 ADDIO=35):
   (A) «Momenti indimenticabili» non ripete un trofeo gia' in elenco (prima: «Coppa · FC Felsineo · S.3» e «Campione di Coppa
       Nazionale! · S.3», lo stesso trofeo due volte); (B) la lettera dice «va ad Aurora» (era «va a Aurora»);
   (C) i numeri del riepilogo sono quelli del salvataggio (presenze, gol, stagioni, trofei). Rosso window.__CPM_NO_G2002 (A e B tornano). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const P = JSON.parse(fs.readFileSync(new URL('./fixtures/ritiro-2002.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
async function braccio(rosso) {
  const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([Q, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G2002 = 1; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: Q })); }, [P, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1500);
  const testi = [];
  for (const re of [/RIVIVI IL FINALE/i, /^\s*Continua/i, /Rivivi la carriera/i]) {
    await page.waitForFunction((s) => [...document.querySelectorAll('button')].some(b => new RegExp(s, 'i').test(b.innerText)), re.source, { timeout: 15000 }).catch(() => {});
    await page.evaluate((s) => { const b = [...document.querySelectorAll('button')].find(b => new RegExp(s, 'i').test(b.innerText)); if (b) b.click(); }, re.source); await sleep(1800);
    testi.push(await page.evaluate(() => document.body.innerText)); }
  await page.close(); return { testi, err };
}
const V = await braccio(false), R = await braccio(true);
const doppio = t => /Coppa\nFC Felsineo · S\.3/.test(t) && /vince la Coppa · S\.3/.test(t);
const fail = [];
const lettera = V.testi[1] || '', riep = V.testi[2] || '';
if (doppio(riep)) fail.push('A: lo stesso trofeo (Coppa S.3) due volte nei momenti');
if (!/va ad Aurora/.test(lettera)) fail.push('B: la lettera non dice «va ad Aurora»: ' + (lettera.match(/grazie più grande[^.:]*/) || [''])[0]);
const num = (lbl) => { const m = riep.match(new RegExp('(\\d+)\\n' + lbl + '\\n')); return m ? +m[1] : null; };
const att = { PRESENZE: P.totalMatches, GOL: P.totalGoals, STAGIONI: (P.history || []).length, TROFEI: (P.trophies || []).length };
for (const k of Object.keys(att)) if (num(k) !== att[k]) fail.push(`C: ${k} ${num(k)} invece di ${att[k]}`);
if (V.err.length) fail.push('errori in pagina: ' + V.err.join(' · '));
console.log('verde', JSON.stringify({ doppio: doppio(riep), ad: /va ad Aurora/.test(lettera), num: Object.fromEntries(Object.keys(att).map(k => [k, num(k)])) }));
const rossoVede = doppio(R.testi[2] || '') && /va a Aurora/.test(R.testi[1] || '');
console.log(rossoVede ? 'braccio rosso: rileva (trofeo doppio e «va a Aurora»)' : 'braccio rosso: NON rileva');
await br.close(); srv.close();
if (fail.length || !rossoVede) { console.log('❌ fine-2002 ROSSO\n' + fail.join('\n')); process.exit(1); }
console.log('✅ fine-2002 VERDE'); process.exit(0);
