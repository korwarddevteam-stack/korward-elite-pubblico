#!/usr/bin/env node
/* [giro 1083 · PO-1313] GUARDIANO «alla serata di presentazione i tifosi sono le sagome della partita». Antonio 17/12: «Tifosi vecchia
   maniera, non sono sagome come in partita» (foto: tele dipinte a quadratini). La serata prova a disegnare lo strato delle sagome (giro 225)
   e, se non lascia pixel, ripiega sulla folla dipinta del giro 192. Sul telefono il ripiego scattava perche' l'atlante delle sagome (una tela
   2D di sessione) era stato svuotato: stessa causa degli spalti vuoti in partita (giro 1082, PO-1312). Qui: folla a sagome, atlante creato
   e svuotato come fa la perdita PRIMA della serata, poi la serata.
   verde: tifo «sagome», prova di disegno con pixel, migliaia di sagome. rosso (__CPM_NO_G1312): ripiego «dipinti» = la foto di Antonio.
   Uso: CPM_PROVA_ROSSO=1 node presentazione-1313.mjs */
import fs from 'node:fs'; import path from 'node:path';
import { startServer, launchBrowser, installCdnRoutes, sleep, __dirname } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const OUT = path.join(__dirname, '..', 'out', 'presentazione-1313'); fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const p = await ctx.newPage();
  const err = []; p.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await p.addInitScript(([o, r]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_FOLLA499 = 'sagome'; if (r) window.__CPM_NO_G1312 = window.__CPM_NO_G3907 = 1;/* [giro 3907] la via nuova non ripiega piu' sui dipinti */
    localStorage.setItem('cpm-v3', JSON.stringify(o)); localStorage.setItem('cpm-intro-seen', '1'); }, [SAVE, rosso]);
  await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await p.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await p.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(1200);
  try { await p.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  /* la perdita: l'atlante esiste gia' (sessione lunga) e il telefono ne ha svuotato le tele */
  if (!process.env.CPM_NOWIPE) await p.evaluate(() => { const A = _folla129Atlas();
    /* [giro 1421 · PO-1648] la perdita si simula finche' la tela e' davvero vuota (al massimo tre pulizie, il numero va nel risultato): con
       Chrome 161, quello del runner di GitHub, la prima clearRect su questa tela restava senza effetto (letta subito dopo: alfa 255) e il rosso
       «NON SEPARA» era la sonda; con Chrome 158 del banco basta una pulizia. */
    const svuota = t => { const c = t.getContext('2d'); let k = 0, pieni = 1; while (pieni && k < 3) { c.clearRect(0, 0, t.width, t.height); k++; const d = c.getImageData(0, 0, t.width, t.height).data; pieni = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) { pieni = 1; break; } } return pieni ? -k : k; }; window.__P1421 = [svuota(A.cv), svuota(A.mk)]; });
  await p.evaluate(() => window.__CPM_CAREER.apriPresentazione(1));
  await p.waitForFunction(() => window.__CPM_PRES225 && window.__CPM_PRES225.provaPx != null, null, { timeout: 120000 }).catch(() => {});
  await sleep(1500);
  const r = await p.evaluate(() => { const P = window.__CPM_PRES142; let n = 0; if (P && P.scene) P.scene.traverse(o => { if (o.name === 'folla129') n += o.count; });
    const W = window.__CPM_PRES225 || {}; return { modo: W.tifo || null, provaPx: W.provaPx, sagome: n, ridisegni: window.__CPM_RIDISEGNI1312 | 0, pulizie: window.__P1421 || null }; });
  await p.waitForFunction(() => { const P = window.__CPM_PRES142; const V = P && P.renderer && P.renderer.__velo1029; return !V || V.fatto || !V.velato; }, null, { timeout: 20000, polling: 250 }).catch(() => {}); await sleep(1500);
  await p.screenshot({ path: path.join(OUT, (rosso ? 'rosso' : 'verde') + '.jpg'), type: 'jpeg', quality: 70 }).catch(() => {});
  r.err = err; await ctx.close(); return r;
}
const e = [];
const V = await braccio(false); console.log('verde', JSON.stringify(V));
if (V.modo !== 'sagome') e.push(`verde: tifo «${V.modo}» (atteso sagome)`);
if (!(V.provaPx > 0)) e.push(`verde: prova di disegno ${V.provaPx} pixel`);
if (!(V.sagome > 1000)) e.push(`verde: ${V.sagome} sagome`);
if (V.err.length) e.push('verde: errori ' + V.err.join(' | '));
if (process.env.CPM_PROVA_ROSSO) { const R = await braccio(true); console.log('rosso', JSON.stringify(R));
  if (!process.env.CPM_NOWIPE && !(R.pulizie && R.pulizie[0] > 0 && R.pulizie[1] > 0)) e.push(`rosso: la sonda non riesce a svuotare le tele (${R.pulizie})`);
  if (R.modo !== 'dipinti') e.push(`rosso NON SEPARA: tifo «${R.modo}», prova ${R.provaPx}`); }
await b.close(); srv.close();
if (e.length) { console.log('✗ ' + e.join('\n✗ ')); console.log('presentazione-1313: ROSSO'); process.exit(1); }
console.log('presentazione-1313: VERDE (foto in tests/visual/out/presentazione-1313)'); process.exit(0);
