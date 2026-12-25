// [giro 2067 · PO-2294] TESTER DISTRATTO: l'app si chiude a meta' partita e si riapre. La ripresa del giro 7.150 riportava in campo al
// minuto giusto col punteggio giusto, ma tiri, tiri in porta, possesso, passaggi e xG ripartivano da zero (l'istantanea portava solo i gol,
// giro 117). Ora l'istantanea porta tutte le statistiche di squadra e la ripresa le rimette nel tabellino del motore nuovo.
// Pagina vera (non di collaudo: la ripresa e' spenta sotto ?cpmtest=1), 360x640, testo +30%, carriera fixtures/ripresa-2067.json (S1 W1,
// partita di Primavera da giocare). Si gioca fino al minuto >= 10, si ricarica la pagina senza alcun evento di uscita (app uccisa), si tocca
// «Riprendi» e si confronta il tabellino del motore con quello di prima.
// VERDE: si rientra in campo a un minuto >= quello salvato, i passaggi non calano e tiri/xG non calano. ROSSO (--rosso, __CPM_NO_G2067):
// il tabellino riparte da zero → CADE.
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const ROSSO = process.argv.includes('--rosso');
const LS = JSON.parse(fs.readFileSync(new URL('./fixtures/ripresa-2067.json', import.meta.url), 'utf8'));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, serviceWorkers: 'block' });
const page = await ctx.newPage(); await installCdnRoutes(page);
const err = []; page.on('pageerror', e => err.push(e.message.slice(0, 160)));
await page.addInitScript(([ls, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G2067 = 1; if (!sessionStorage.getItem('__i2067')) { localStorage.clear(); for (const k in ls) localStorage.setItem(k, ls[k]); localStorage.setItem('cpm-testo-grande', '30'); sessionStorage.setItem('__i2067', '1'); } }, [LS, ROSSO]);
const apri = async () => { await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 }).catch(() => {}); await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(3000); };
const tocca = (re) => page.evaluate((s) => { const R = new RegExp(s, 'i'); const vis = b => { const r = b.getBoundingClientRect(); if (!(r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight)) return false; const e = document.elementFromPoint(r.left + r.width / 2, Math.min(Math.max(r.top + r.height / 2, 1), innerHeight - 1)); return !!e && (e === b || b.contains(e)); };
  const x = [...document.querySelectorAll('button,[role=button]')].filter(vis).find(b => !b.disabled && R.test((b.innerText || b.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim())); if (x) { x.click(); return (x.innerText || x.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 40); } return null; }, re.source);
const clock = () => page.evaluate(() => { const c = [...document.querySelectorAll('canvas')].some(c => c.getBoundingClientRect().width > 200); const m = ((document.body.innerText || '').match(/\b(\d{1,2})['’]/) || [])[1]; return c && m ? +m : null; });
const tab = () => page.evaluate(() => { try { const t = window.__CPM_MOTORE_OBJ().tabellino(); const f = x => ({ tiri: x.tiri | 0, xg: +(+x.xg).toFixed(3), pass: x.passaggi | 0 }); return { h: f(t.home), a: f(t.away) }; } catch (e) { return null; } });
await apri();
let guasto = null, prima = null, ckPrima = null;
// verso la partita: Gioca, poi i passi che la sonda tocca come un giocatore
for (let i = 0; i < 90 && ckPrima == null; i++) {
  const ck = await clock();
  if (ck != null && ck >= 10) { const snap = await page.evaluate(() => { try { return JSON.parse(localStorage.getItem('cpm-match-resume') || 'null'); } catch (e) { return null; } }); if (snap && snap.clock >= 8) { prima = await tab(); ckPrima = snap.clock; break; } }
  const t = await tocca(/^⚽ GIOCA VS|Tocca per continuare|^Continua|^CONTINUA|GIOCA LA PARTITA|INGRESSO IN CAMPO|Entra in campo|Ho capito|^Ok$/);
  await sleep(ck != null ? 2500 : 1500);
}
if (ckPrima == null) { console.log(`NON GIUDICATO [${ROSSO ? 'rosso' : 'verde'}]: la partita non e' arrivata al 10' con l'istantanea`); await b.close(); srv.close(); process.exit(1); }
// prima di ricaricare: il tabellino dell'istantanea (quello che la ripresa deve ritrovare)
const snapT = await page.evaluate(() => { try { const s = JSON.parse(localStorage.getItem('cpm-match-resume')); const g = s.g117 && s.g117.st2067; return g ? { h: { tiri: g.home.tiri, xg: g.home.xg, pass: g.home.passaggi }, a: { tiri: g.away.tiri, xg: g.away.xg, pass: g.away.passaggi } } : null; } catch (e) { return null; } });
console.log('prima', ckPrima + "'", JSON.stringify(prima), 'istantanea', JSON.stringify(snapT));
await apri(); await sleep(5000);
const ckDopo0 = await clock();
for (let j = 0; j < 5; j++) { await tocca(/Riprendi|Tocca per continuare|Ho capito|^Ok$/); await sleep(1800); }
await sleep(3000);
const dopo = await tab(); const ckDopo = await clock();
console.log('dopo', (ckDopo0 ?? '-') + "' → " + (ckDopo ?? '-') + "'", JSON.stringify(dopo));
if (process.env.CPM_FOTO) await page.screenshot({ path: `out/ripresa-2067-${ROSSO ? 'rosso' : 'verde'}.png` });
const rif = snapT || prima;
if (ckDopo0 == null || ckDopo0 < ckPrima) guasto = `dopo il riavvio non si rientra in campo al minuto salvato (${ckPrima}', poi ${ckDopo0})`;
else if (!dopo) guasto = 'motore non leggibile dopo la ripresa';
else { const sp = rif.h.pass + rif.a.pass, dp = dopo.h.pass + dopo.a.pass;
  if (dp < sp) guasto = `passaggi di squadra calati: ${sp} prima, ${dp} dopo`;
  else if (dopo.h.tiri < rif.h.tiri || dopo.a.tiri < rif.a.tiri) guasto = `tiri calati: ${rif.h.tiri}-${rif.a.tiri} prima, ${dopo.h.tiri}-${dopo.a.tiri} dopo`;
  else if (dopo.h.xg + 1e-6 < rif.h.xg || dopo.a.xg + 1e-6 < rif.a.xg) guasto = `xG calati`; }
if (err.length) guasto = (guasto ? guasto + ' · ' : '') + 'errori di pagina: ' + err.slice(0, 2).join(' | ');
await b.close(); srv.close();
if (ROSSO) { if (guasto) { console.log(`✅ ripresa-2067 [rosso] CADE come deve: ${guasto}`); process.exit(0); } console.log('❌ ripresa-2067 [rosso]: il difetto non si vede'); process.exit(1); }
if (guasto) { console.log(`❌ ripresa-2067 [verde]: ${guasto}`); process.exit(1); }
console.log('✅ ripresa-2067 [verde]: dopo il riavvio la partita riparte al suo minuto con tiri, passaggi e xG di prima');
