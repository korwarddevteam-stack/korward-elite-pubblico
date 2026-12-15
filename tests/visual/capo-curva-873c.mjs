#!/usr/bin/env node
/* [giro 873c] GUARDIANO «OGNI CLUB HA IL SUO CAPO CURVA» — non-gate, promessa ai tifosi (patto 872).
 * Verde: tutti i 252 club hanno un capo curva, tutti diversi fra loro, nessuno e' piu' uno dei dodici nomi della vecchia lista unica,
 * il nome non cambia chiamandolo due volte ne' riaprendo la pagina (scelto solo dall'id del club), e la proposta del patto
 * (pattoProposta872) porta il capo del club del giocatore.
 * CPM_PROVA_ROSSO=1 → __CPM_NO_G873C (lista unica di prima): deve uscire ROSSO (nomi ripetuti).
 * Esempi per il rapporto: out/capo-curva-873c/esempi.txt */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const ROSSO = !!process.env.CPM_PROVA_ROSSO;
const OUT = new URL('./out/capo-curva-873c/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const browser = await launchBrowser();
async function leggi() {
  const page = await (await browser.newContext()).newPage(); await installCdnRoutes(page);
  await page.addInitScript((r) => { if (r) window.__CPM_NO_G873C = true; }, ROSSO);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => window.__CPM_CLUBS232 && window.__CPM_PATTO872, null, { timeout: 90000 });
  const r = await page.evaluate(() => {
    const P = window.__CPM_PATTO872, cl = window.__CPM_CLUBS232();
    const righe = cl.map(c => ({ id: c.id, n: c.n, nat: c.nat, lg: c.lg, capo: P.capo(c.id), capo2: P.capo(c.id) }));
    const prop = P.proposta({ proStatus: 'pro', season: 1, week: 6, name: 'Luca Prova', club: cl[0], calendar: [] });
    return { righe, prop: prop && { capo: prop.capo, id: cl[0].id } };
  });
  await page.context().close(); return r;
}
const a = await leggi(); const b = await leggi(); const errori = [];
const VECCHI = ['Tamburo','il Professore','Baffo','il Lungo','il Generale','Megafono','il Biondo','Nonno Bandiera','il Marinaio','Ricciolo','il Fornaio','Sirena'];
if (a.righe.length < 250) errori.push('club trovati ' + a.righe.length);
const visti = new Map();
for (const r of a.righe) { if (!r.capo) errori.push(r.id + ': nessun capo'); if (r.capo !== r.capo2) errori.push(r.id + ': due chiamate diverse');
  if (VECCHI.includes(r.capo)) errori.push(r.id + ': ancora un nome della lista unica (' + r.capo + ')');
  if (visti.has(r.capo)) errori.push(r.id + ' e ' + visti.get(r.capo) + ': stesso capo «' + r.capo + '»'); else visti.set(r.capo, r.id); }
for (let i = 0; i < a.righe.length; i++) if (a.righe[i].capo !== b.righe[i].capo) errori.push(a.righe[i].id + ': cambia fra due aperture');
if (!a.prop || a.prop.capo !== a.righe[0].capo) errori.push('la proposta del patto non porta il capo del club: ' + JSON.stringify(a.prop));
const ES = ['juve','napoli','roma','gen','rma','bar','ath','liv','bay','kol','psg','marse','ben','ajax','club','gal'];
fs.writeFileSync(new URL('esempi.txt', OUT), a.righe.filter(r => ES.includes(r.id)).map(r => `${r.n} (${r.nat} ${r.lg}): ${r.capo}`).join('\n') + '\n');
console.log(`club ${a.righe.length} · nomi diversi ${visti.size} · errori ${errori.length}`); errori.slice(0, 8).forEach(e => console.log('  -', e));
await browser.close(); srv.close();
const ok = errori.length === 0;
if (ROSSO) { console.log(ok ? '❌ il braccio rosso e\' uscito VERDE: il guardiano non vede niente' : '✅ rosso come previsto'); process.exit(ok ? 1 : 0); }
console.log(ok ? '✅ PASS capo-curva-873c' : '❌ FAIL capo-curva-873c'); process.exit(ok ? 0 : 1);
