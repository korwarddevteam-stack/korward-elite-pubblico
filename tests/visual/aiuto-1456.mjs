// [giro 1456 · PO-1683] Su un calcio di punizione la riga d'aiuto diceva «Il marcatore sta arrivando» per tutta la scena: sui piazzati
// il pressing e' fermo (7.186) e la barra non si muove, quindi la frase restava scritta per sempre (misurato nel provino: 5 minuti
// sulla stessa punizione). Ora sul piazzato dice «Palla ferma: nessuno ti pressa.»; in gioco aperto resta l'avviso del marcatore.
// Partita vera dal salvataggio 194, scene forzate (prima punizione con mosse e prima scena aperta con mosse), corpi spenti.
// Verde + rosso (__CPM_NO_G1456).
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const S194 = JSON.parse(fs.readFileSync(new URL('./fixtures/save-194-primavera-w38.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let tutteVerdi = true;
for (const [w, h, pc] of [[412, 915, 100]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await installCdnRoutes(page);
  page.on('pageerror', e => errori.push(w + ': ' + String(e.message).slice(0, 140)));
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1456 = 1; try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-match-speed', '1'); } catch (e) {} }, [S194, ROSSO]);
  await page.addInitScript(pc => { const f = () => { if (!document.head) return setTimeout(f, 5); const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }; f(); }, pc);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/.test(x.textContent || '')), null, { timeout: 90000 }); await sleep(800);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/.test(x.textContent || '')).click());
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(2000);
  await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.playMatch(); });
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE(), null, { timeout: 30000 }); await sleep(1500);
  for (let i = 0; i < 60; i++) { const ph = await page.evaluate(() => window.__CPM_PHASE()); if (ph === 'playing') break;
    if (ph === 'matchday' || ph === 'formations') await page.keyboard.press('Enter');
    await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(q => q.offsetParent && /Salta ingresso/.test(q.textContent || '')); if (x) x.click(); }); await sleep(700); }
  await sleep(1500);
  const casi = await page.evaluate(() => { const S = window.__CPM_SITS || []; const pzOk = s => !!(s.lockMovement || s.intent === 'freekick');
    let pz = -1; try { const sc = scenaDalMotorePiazzato({ tipo: 'punizione', x: 77, y: 47 }, { stats: {} }, 12345); if (sc) { S.push(sc); pz = S.length - 1; window.__CPM_PZ1456 = { maxMoves: sc.maxMoves, lock: sc.lockMovement, intent: sc.intent, testo: sc.text }; } } catch (e) { window.__CPM_PZ1456 = String(e.message); }/* la punizione costruita dal motore (src/04), quella del provino: nelle SITUATIONS non c'e' un piazzato con mosse */
    const ap = S.findIndex(s => s.type !== 'def' && (s.maxMoves || 0) > 0 && !pzOk(s) && /punizion/i.test(s.text || ''));/* gioco aperto che parla di punizione («Guadagna una punizione»): il marcatore arriva davvero */
    return [['piazzato', pz], ['aperto', ap], ['_lista', S.map((s, k) => (s.maxMoves || 0) > 0 && pzOk(s) ? k : -1).filter(k => k >= 0).slice(0, 12)]]; });
  righe.push('punizione del motore: ' + JSON.stringify(await page.evaluate(() => window.__CPM_PZ1456))); casi.pop();
  for (const [cosa, gi] of casi) {
    if (gi < 0) { tutteVerdi = false; righe.push(`${cosa}: nessuna scena trovata (non giudicato)`); continue; }
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, false), gi);
    await page.waitForFunction(() => window.__CPM_PHASE() === 'hl_move' && !!document.querySelector('[data-cpm="aiuto"]'), null, { timeout: 30000 }).catch(() => {});
    await sleep(2500);
    const r = await page.evaluate(() => { const a = document.querySelector('[data-cpm="aiuto"]'); return { fase: window.__CPM_PHASE(), testo: a ? a.innerText.replace(/\s+/g, ' ').trim() : null }; });
    if (process.env.CPM_FOTO) await page.screenshot({ path: `out/aiuto-1456-${ROSSO ? 'rosso' : 'verde'}-${cosa}.png` });
    const marc = !!r.testo && /marcatore sta arrivando/i.test(r.testo), calma = !!r.testo && /Palla ferma/.test(r.testo);
    const ok = r.fase === 'hl_move' && !!r.testo && (cosa === 'piazzato' ? (!marc && calma) : (marc && !calma));
    if (!ok) tutteVerdi = false;
    righe.push(`${cosa} (gi ${gi}, ${r.fase}): «${r.testo}» → ${ok ? 'ok' : 'NO'}`);
    await page.evaluate(() => { try { window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(false); } catch (e) {} }); await sleep(800);
  }
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); tutteVerdi = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] aiuto-1456: ${tutteVerdi ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (tutteVerdi ? 1 : 0) : (tutteVerdi ? 0 : 1));
