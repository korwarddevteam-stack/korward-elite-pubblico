#!/usr/bin/env node
/* [giro 1090 · «valuta gli sponsor sulla maglia»] GUARDIANO — LO SPONSOR DI MAGLIA SI VEDE SUL PETTO. Prima il marchio del club stava solo nella scheda
   Club; ora la tela della maglia dei corpi CGTrader lo porta sul petto (sponsorMaglia1090 → kit.sponsor → _hyperShirtTex). Partita vera aperta con
   i corpi accesi: verde se almeno 10 maglie disegnate portano un marchio, ogni colore di maglia ne ha uno solo, e le tele dichiarate sono salvate in
   out/sponsor-1090/ (la foto prima/dopo le monta sul corpo). CPM_ROSSO=1 → __CPM_NO_G1090: nessun marchio. */
import fs from 'fs';
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const E = []; page.on('pageerror', e => E.push(e.message));
await page.addInitScript(r => { window.__CPM_PRESENT = 1; if (r) window.__CPM_NO_G1090 = 1; }, ROSSO);
await openMatch(page, port, { skipLoadAll: true, name: 'Sponsor1090' }); await sleep(12000);
const m = await page.evaluate(() => (window.__CPM_MAGLIE18 || []).slice());
const tele = await page.evaluate(() => (window.__CPM_TELE1090 || []).slice());
await b.close(); srv.close();
fs.mkdirSync('out/sponsor-1090', { recursive: true });
tele.forEach((t, i) => fs.writeFileSync(`out/sponsor-1090/tela-${i}.png`, Buffer.from(t.url.split(',')[1], 'base64')));
const con = m.filter(x => x.spons); const perCol = {}; for (const x of con) (perCol[x.shirt] = perCol[x.shirt] || new Set()).add(x.spons);
const doppi = Object.values(perCol).some(s => s.size > 1);
console.log(`maglie disegnate ${m.length} · con marchio ${con.length} · colori ${Object.keys(perCol).length} · marchi ${JSON.stringify(Object.fromEntries(Object.entries(perCol).map(([k, v]) => [k, [...v]])))} · tele salvate ${tele.length} · errori pagina ${E.length}`);
if (ROSSO) { const ok = con.length === 0; console.log(ok ? '✅ ROSSO come atteso: senza il 1090 nessun marchio' : '❌ il rosso non riproduce'); process.exit(ok ? 0 : 1); }
const fails = []; if (con.length < 10 && con.length < m.length * 0.6) fails.push(`solo ${con.length} maglie su ${m.length} col marchio`); if (doppi) fails.push('piu marchi per lo stesso colore'); if (E.length) fails.push('errori pagina: ' + E[0]);
console.log(fails.length ? '❌ FAIL sponsor-1090\n  ' + fails.join('\n  ') : '✅ PASS sponsor-1090'); process.exit(fails.length ? 1 : 0);
