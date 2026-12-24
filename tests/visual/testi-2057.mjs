#!/usr/bin/env node
/* [giri 2057-2059 · PO-2284-2286] GUARDIANO testi-2057 — testi fuori dal campo che tornavano identici in tre stagioni, sulle funzioni VERE
   del gioco caricato: (A) confronto col procuratore: risposte, repliche e lettura cambiano forma col momento (stessi id, stessi effetti),
   la forma «felice» contiene sempre «Sto benissimo qui.»; (B) riabilitazione di contusione/stiramento: piu' forme dello stesso passo,
   stessi effetti; (C) statico: l'assist «cena» ha tre forme, «La piazza mormora» quattro e «La risposta del campo» tre (giro 2060, rosso __CPM_NO_G2060). Rossi window.__CPM_NO_G2057 (procuratore) e __CPM_NO_G2058 (riabilitazione). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const fail = [];
const src = n => fs.readFileSync(new URL('../../src/' + fs.readdirSync(new URL('../../src/', import.meta.url)).find(f => f.startsWith(n)), import.meta.url), 'utf8');
const s18 = src('18-'), s16 = src('16-');
if (!s16.includes('Stagione senza premi individuali')) fail.push('C: «premi andati ad altri» con una forma sola (giro 2064)');
if ((s18.match(/assist tuoi nelle ultime gare/g) || []).length < 3) fail.push('C: assist «cena» con una forma sola');
for (const t of ['Terza partita di fila a secco', 'Tre gare senza gol e la piazza', 'il digiuno è finito']) if (!s18.includes(t)) fail.push('C: «La piazza mormora» / «La risposta del campo» senza la forma «' + t + '» (giro 2060)');
if (!s18.includes('agentReply2057(_ci377Sel,player,player.agent)')) fail.push('C: la replica del procuratore non passa da agentReply2057');
const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
async function braccio(rosso) {
  const page = await br.newPage(); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = false; if (r) { window.__CPM_NO_G2057 = 1; window.__CPM_NO_G2058 = 1; window.__CPM_NO_G2064 = 1; } }, rosso);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => typeof agentCheckinAsk === 'function' && typeof rehab1481 === 'function', null, { timeout: 90000 }); await sleep(300);
  const r = await page.evaluate(() => {
    const ag = { name: 'Rossi' }, lab = new Set(), rep = new Set(), let_ = new Set(), felice = [], ids = new Set();
    for (let s = 1; s <= 4; s++) for (const w of [1, 14, 27]) {
      const p = { season: s, week: w, agent: ag, contract: {}, stats: {}, ovr: 70, form: 60, morale: 60 };
      let q; try { q = agentCheckinAsk(p, ag); } catch (e) { continue; }
      if (!q) continue; let_.add(q.lettura);
      for (const o of q.opzioni) { ids.add(o.id); lab.add(o.label); if (o.id === 'felice') felice.push(o.label); }
      rep.add(agentReply2057('felice', p, ag));
    }
    const ef = new Set(), tx = new Set();
    for (let sem = 0; sem < 12; sem++) for (const [t, w] of [['contusione', 1], ['stiramento', 1]]) { const x = rehab1481(t, w, w, sem); tx.add(t + x.txt); ef.add(t + JSON.stringify(x.ef)); }
    const lungo = new Set(); for (let w = 2; w <= 13; w++) lungo.add(rehab1481('distorsione', w, 14).txt.replace(/\d+ settiman[ae]/, 'N'));
    return { lungo: lungo.size, lab: lab.size, rep: rep.size, ids: [...ids].sort().join(','), felice, tx: tx.size, ef: ef.size };
  });
  await page.close(); return r;
}
const V = await braccio(false), R = await braccio(true);
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
if (V.ids !== 'felice,guardo,ruolo,via') fail.push('A: id delle risposte cambiati: ' + V.ids);
if (V.lab < 8) fail.push('A: risposte al procuratore con poche forme: ' + V.lab);
if (V.rep < 2) fail.push('A: replica del procuratore sempre uguale');
if (V.felice.some(t => !t.includes('Sto benissimo qui.'))) fail.push('A: forma «felice» senza «Sto benissimo qui.»');
if (V.tx < 5) fail.push('B: riabilitazione con poche forme: ' + V.tx);
if (V.lungo < 7) fail.push('D: infortunio lungo con poche forme: ' + V.lungo);
if (V.ef !== 2) fail.push('B: gli effetti della riabilitazione cambiano con la forma');
if (R.lungo >= V.lungo || R.lab !== 4 || R.rep !== 1 || R.tx !== 2) fail.push('rosso: col rosso i testi dovevano tornare quelli di prima ' + JSON.stringify(R));
await br.close(); srv.close();
if (fail.length) { console.log('❌ testi-2057\n - ' + fail.join('\n - ')); process.exit(1); }
console.log('✅ testi-2057: procuratore e riabilitazione con più forme, stessi effetti; rosso torna al testo unico');
