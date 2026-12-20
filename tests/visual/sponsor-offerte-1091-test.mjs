#!/usr/bin/env node
/* [giro 1091 · PO-1321] GUARDIANO — LO SPONSOR DI MAGLIA SI RINNOVA CON DUE OFFERTE. Funzioni pure sul gioco aperto (sponsorOfferte1091 / sponsorRinnovo1091):
   contratto non scaduto → nessuna offerta; scaduto (stesso club) → due offerte «sicuro» (annuo piu basso, 4 stagioni) e «ricco» (annuo piu alto, 2 stagioni,
   altro marchio); offerte rimaste senza scelta → entra il sicuro con log; altro club o Primavera → niente. Piu: il tab Club ha i due tasti (sorgente).
   CPM_ROSSO=1 → __CPM_NO_G1091: nessuna offerta, il test deve accorgersene. */
import fs from 'fs';
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const E = []; page.on('pageerror', e => E.push(e.message));
await page.addInitScript(r => { if (r) window.__CPM_NO_G1091 = 1; }, ROSSO);
await openMatch(page, port, { skipLoadAll: true, name: 'Offerte1091' }); await sleep(3000);
const r = await page.evaluate(() => {
  const club = { id: 'prova-fc', n: 'Prova FC', p: 70, lg: 'x' }; const cs = genClubSponsor(club, 1, 70);
  const p = { proStatus: 'pro', clubSponsor: cs, club };
  const noScad = sponsorRinnovo1091(p, cs.until, club);
  const scad = sponsorRinnovo1091(p, cs.until + 1, club);
  const off = scad.clubSponsorOffers && scad.clubSponsorOffers.offers;
  const auto = sponsorRinnovo1091({ ...p, clubSponsorOffers: scad.clubSponsorOffers }, cs.until + 2, club);
  const altro = sponsorRinnovo1091(p, cs.until + 1, { id: 'altro', n: 'Altro', p: 60 });
  const u18 = sponsorRinnovo1091({ ...p, proStatus: 'u18' }, cs.until + 1, club);
  return { noScad: Object.keys(noScad).length, off, auto: { nome: auto.clubSponsor && auto.clubSponsor.name, until: auto.clubSponsor && auto.clubSponsor.until, offerte: auto.clubSponsorOffers, log: auto._sponsorLog1091 }, altro: Object.keys(altro).length, u18: Object.keys(u18).length };
});
await b.close(); srv.close();
const src = fs.readFileSync('../../src/18-career-app.jsx', 'utf8'); const ui = src.includes('sponsor-offerte-1091') && src.includes('sponsorRinnovo1091(p,newSeason');
console.log(JSON.stringify(r), 'ui', ui, 'errori pagina', E.length);
if (ROSSO) { const ok = !r.off; console.log(ok ? '✅ ROSSO come atteso: senza il 1091 nessuna offerta' : '❌ il rosso non riproduce'); process.exit(ok ? 0 : 1); }
const f = []; const o = r.off || [];
if (r.noScad) f.push('offerte a contratto non scaduto'); if (o.length !== 2) f.push('non due offerte');
else { const [s, ri] = o; if (!(ri.annual > s.annual)) f.push('il ricco non paga di piu'); if (!(ri.until - ri.since < s.until - s.since)) f.push('il ricco non e piu corto'); if (s.name === ri.name) f.push('stesso marchio'); }
if (r.auto.nome !== (o[0] && o[0].name) || r.auto.offerte !== null || !r.auto.log) f.push('senza scelta non entra il sicuro con log');
if (r.altro || r.u18) f.push('offerte per altro club o Primavera'); if (!ui) f.push('manca il blocco nel tab Club'); if (E.length) f.push('errori pagina: ' + E[0]);
console.log(f.length ? '❌ FAIL sponsor-offerte-1091\n  ' + f.join('\n  ') : '✅ PASS sponsor-offerte-1091'); process.exit(f.length ? 1 : 0);
