// [giro 1546 · PO-1773] Formazioni prima dell'ingresso: a 360x640 col testo grande (+30%) le due formazioni spingevano «Ingresso in
// campo» e «Salta l'ingresso» sotto il bordo dello schermo (668-750 px su 640). Ora i due tasti restano attaccati al fondo visibile.
// Partita di carriera vera (salvataggio S12): prepartita → «Gioca la partita» → formazioni; a 360x640 testo +30% e a 412x915 testo
// normale il tasto «Ingresso in campo» e' dentro lo schermo e scoperto. Rosso CPM_ROSSO=1 (__CPM_NO_G1546): a 360x640 fuori.
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', FOTO = !!process.env.CPM_FOTO, OUT = 'out/formaz-1546'; if (FOTO) fs.mkdirSync(OUT, { recursive: true });
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const CASI = [[360, 640, '30'], [412, 915, '0']];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const err = [], esiti = [];
for (const [W, H, TG] of CASI) {
  const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); page.on('pageerror', e => err.push(e.message));
  await page.addInitScript(([s, tg, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1546 = 1; localStorage.setItem('cpm-match-speed', '2'); localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-testo-grande', tg); }, [save, TG, ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }).catch(() => {}); await sleep(2000);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  let m = null;
  for (let i = 0; i < 20 && !m; i++) { await sleep(1500);
    const ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE());
    if (ph === 'formations') { await sleep(1500);
      m = await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => /^ingresso in campo$/i.test((b.innerText || '').replace(/\s+/g, ' ').trim())); if (!x) return null;
        const q = x.getBoundingClientRect(); const su = yy => { const e = document.elementFromPoint(q.left + q.width / 2, yy); return !!(e && x.contains(e)); };
        return { top: Math.round(q.top), bot: Math.round(q.bottom), vista: q.bottom <= innerHeight && su(q.top + q.height / 2) && su(q.bottom - 4) }; });
      if (FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${W}x${H}-t${TG}.png` }); break; }
    if (ph === 'playing') break;
    await page.evaluate(() => { const x = [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null).find(b => /^GIOCA LA PARTITA/i.test((b.innerText || '').trim()) || /Diplomatico|Siamo pronti|Continua|Chiudi|Prosegui/i.test(b.textContent || '')); x && x.click(); });
  }
  await ctx.close(); esiti.push({ caso: `${W}x${H} testo ${TG}`, m }); console.log(`${W}x${H} testo ${TG}: ${JSON.stringify(m)}`);
}
await b.close(); srv.close(); if (err.length) console.log('errori: ' + err.slice(0, 2).join(' | '));
const giud = esiti.every(e => e.m), [g, n] = esiti; const verde = giud && g.m.vista && n.m.vista && !err.length;
console.log(`[${ROSSO ? 'rosso' : 'verde'}] formaz-1546: ${giud ? (verde ? 'Ingresso in campo a vista' : 'tasto fuori dallo schermo') : 'NON GIUDICATO'} → ${verde ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? ((giud && !g.m.vista && n.m.vista) ? 0 : 1) : (verde ? 0 : 1));
