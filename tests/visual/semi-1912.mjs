#!/usr/bin/env node
/* [giro 1912 · PO-2139] GUARDIANO (npm run semi-1912; giudica presentazione, impegni e galà, il resto e' censimento): CENSIMENTO DEI SEMI CHE NON CAMBIANO FRA STAGIONI. Stessa causa del ritiro (giro 1911):
   hashStr di stringhe che differiscono solo nell'ultima cifra (stagione, settimana) differisce di pochi bit bassi; letto coi bit alti
   (generatore R=n=>LCG(seme+n*K)/2^32, seed%10000/10000) o come seme di un generatore lineare, da' quasi lo stesso numero ogni anno.
   Per ogni sorteggio: valori su 10 stagioni (2..11) e quota di scelte uguali. Si chiamano le funzioni VERE della pagina dove esistono;
   CPM_ROSSO=1 = __CPM_NO_G1912. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apriRitiro, SAVE489 } from './misura-489.mjs';
const srv = await startServer(); const b = await launchBrowser(); const { ctx, page } = await apriRitiro(b, srv.address().port, process.env.CPM_ROSSO ? { __CPM_NO_G1912: true } : {}, { viewport: { width: 384, height: 758 } });
const out = await page.evaluate((club) => {
  const SN = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11], res = [];
  const Rf = (seme) => (n) => (((Math.imul((seme + Math.imul(n, 2654435761)) >>> 0, 1664525) + 1013904223) >>> 0) / 4294967296);
  const spread = (nome, semeDi) => { let tot = 0; for (let n = 1; n <= 40; n++) { const v = SN.map(sn => Rf(semeDi(sn) >>> 0)(n)); tot += Math.max(...v) - Math.min(...v); } res.push({ nome, tipo: 'R', ampiezza: +(tot / 40).toFixed(3) }); };
  const distinti = (nome, f) => { const v = SN.map(f); res.push({ nome, tipo: 'scelte', diverse: new Set(v.map(String)).size, su: SN.length, v: v.join(' ') }); };
  const W = (w) => SN.map(sn => w(sn));
  for (const wk of [3, 12, 25]) distinti(`meteo settimana ${wk}`, sn => meteoSede775(club, club, wk, sn, 'day', false).id);
  for (const wk of [3, 12, 25]) distinti(`ora partita settimana ${wk}`, sn => oraSettimana775(wk, sn));
  spread('presentazione (seme)', sn => _semeVario1912(Math.abs(hashStr((club.id || 'x') + 'pres' + sn))));
  spread('impegni i863 spot', sn => _semeVario1912(Math.abs(hashStr(club.id + '|i863|spot|' + sn))));
  spread('galà 3D (seme)', sn => _semeGala1912('Marco Ferrante', sn));
  spread('autografi a883', sn => Math.abs(hashStr(club.id + '|a883|1|' + sn + '|Marco Ferrante')));
  for (const wk of [3, 12]) distinti(`folla e coreografia settimana ${wk}`, sn => { const c = computeCrowdContext({ club, week: wk, season: sn, ctx: 'league', isHome: true }); return JSON.stringify(c).length + ':' + Math.abs(hashStr(JSON.stringify(c))) % 997; });
  { const ad = sn => (Math.abs(hashStr(club.id + '|ads|' + sn + '|🇮🇹'))) >>> 0; let tot = 0; for (let k = 0; k < 20; k++) { const v = SN.map(sn => { let sd = ((ad(sn) ^ 0x206206) >>> 0) || 7; let r = 0; for (let i = 0; i <= k; i++) { sd = (sd * 1664525 + 1013904223) >>> 0; r = sd / 4294967296; } return r; }); tot += Math.max(...v) - Math.min(...v); } res.push({ nome: 'cartelloni pubblicita (adSeed)', tipo: 'R', ampiezza: +(tot / 20).toFixed(3) }); }
  for (const L of [5, 8, 12]) { distinti(`frase fine stagione mister (pool ${L})`, sn => Math.abs(hashStr('Marco Ferrante' + String(sn))) % L); distinti(`frase firma (pool ${L})`, sn => Math.abs(hashStr(club.n + '|' + sn + '|rinnovo')) % L); }
  distinti('mister di prima: stile (k>>3)', sn => { const k = Math.abs(hashStr('ps153|mister|' + club.id + '|' + sn)); return (k >> 3) % 6; });
  spread('ritiro r481 (fatto, 1911)', sn => _semeRitiro1911(club.id, 'r481', sn));
  return res; }, SAVE489.player.club);
for (const r of out) console.log(r.tipo === 'R' ? `${r.nome.padEnd(30)} ampiezza media dei numeri su 10 stagioni ${r.ampiezza} (sano ~0,75; uguale ogni anno < 0,1)` : `${r.nome.padEnd(30)} ${r.diverse}/${r.su} diverse · ${r.v}`);
await ctx.close(); await b.close(); srv.close();
const ROSSO = !!process.env.CPM_ROSSO, giud = out.filter(r => /^(presentazione|impegni|gal)/.test(r.nome));
const ok = ROSSO ? giud.every(r => r.ampiezza < 0.6) : giud.every(r => r.ampiezza >= 0.7);
console.log(ok ? `semi-1912: VERDE (${ROSSO ? 'rosso: i tre semi restano quasi uguali fra le stagioni' : 'presentazione, impegni e galà cambiano ogni stagione'})` : `semi-1912: ROSSO ${JSON.stringify(giud)}`);
process.exit(ok ? 0 : 1);
