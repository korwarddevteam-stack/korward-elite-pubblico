/* [Antonio 01/01/2027 «Rivedi questa schermata, è rimasta old style»] GUARDIANO della scelta in partita nel vestito del filo. Tutte le schede vere del gioco
   (INT259.SCHEDE) piu' una per ogni altra voce, montate da sole a 360x640 col testo grande, 384x758 col testo grande, 412x915 e 1280x720. Per ognuna: vestito
   nuovo, volto arrivato, scheda intera a schermo, centrata, niente testo fuori dal suo riquadro, tasti alti almeno 44 px e che rispondono al tocco.
   ROSSO (--rosso, __CPM_NO_MISTERFILO): la scheda di prima, il vestito nuovo non c'e' e il guardiano deve cadere. CPM_FOTO=cartella salva le foto. */
import fs from 'node:fs'; import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso'), FOTO = process.env.CPM_FOTO || ''; if (FOTO) fs.mkdirSync(FOTO, { recursive: true });
const srv = await startServer(), b = await launchBrowser(), cad = []; let n = 0;
for (const [w, h, pc] of [[360, 640, 30], [384, 758, 30], [412, 915, 0], [1280, 720, 0]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: FOTO ? 2 : 1 }); await installCdnRoutes(page); page.on('pageerror', e => cad.push('errore ' + e.message));
  await page.addInitScript(([r, pc]) => { window.__CPM_G2794 = 1; window.__CPM_GLB = false; if (r) window.__CPM_NO_MISTERFILO = 1; if (pc) try { localStorage.setItem('cpm-testo-grande', String(pc)); } catch (e) {} }, [ROSSO, pc]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!window.__CPM_POP919 && !!window.INT259, null, { timeout: 90000 }); await sleep(1200);
  const chiavi = await page.evaluate(() => [...Object.keys(window.INT259.SCHEDE), 'COMPAGNI', 'AVVERSARI', 'ARBITRO', 'EROE']);
  for (const k of chiavi) {
    await page.evaluate(k => { let d = document.getElementById('pf'); if (d) { window.__R.unmount(); d.remove(); } d = document.createElement('div'); d.id = 'pf'; document.body.appendChild(d); window.__R = ReactDOM.createRoot(d); window.__SC = null;
      const S = window.INT259.SCHEDE[k], c = { mn: 81, diff: k === 'sotto_finale' ? -1 : 0, eroe: 'Van der Meer', duelliP: 4 };
      const com = S ? { t: 81, fam: 'MISTER', text: S.txt(c), sc: S.sc } : { t: 33, fam: k, chi: 'Busch', text: 'Il gioco è fermo e qualcuno si avvicina: «Adesso tocca a te, fatti vedere».', sc: [{ et: 'Ci vado ancora' }, { et: 'Gli spiego cosa vedo' }, { et: 'Resto al mio posto' }] };
      window.__R.render(window.__CPM_POP919({ com, onScegli: i => { window.__SC = i; }, player: { name: 'Van der Meer', club: { n: 'Merseyside', c: '#c8102e', c2: '#f4f1ea' } }, coachName: 'Mister Veneziano', avvNome: 'FC Rovers', secondi: 35 })); }, k);
    await page.waitForSelector('[data-cpm="pop919"]', { timeout: 15000 }); if (!ROSSO) await page.waitForSelector('[data-cpm="volto-misterfilo"] [data-cpm="volto2797"][data-ok="1"]', { timeout: 20000 }).catch(() => {}); await sleep(600);
    const m = await page.evaluate(() => { const p = document.querySelector('[data-cpm="pop919"]'), c = p.querySelector('[data-cpm="finestra230"]'), r = c.getBoundingClientRect(), bt = [...c.querySelectorAll('button')];
      const fuori = [...c.querySelectorAll('button *,[data-cpm="frase578"]')].filter(e => { const q = e.getBoundingClientRect(), g = (e.closest('button') || c).getBoundingClientRect(); return q.width && (q.right > g.right + .5 || q.left < g.left - .5 || q.bottom > g.bottom + .5); }).length;
      return { filo: p.dataset.filo === '1', volto: !!p.querySelector('[data-cpm="volto-misterfilo"] [data-ok="1"]'), su: Math.round(r.top), giu: Math.round(innerHeight - r.bottom), min: Math.min(...bt.map(x => Math.round(x.getBoundingClientRect().height))), fuori, n: bt.length }; });
    if (FOTO && (k === 'pari_finale' || k === 'eroe_marcato' || k === 'COMPAGNI')) await page.screenshot({ path: `${FOTO}/${ROSSO ? 'prima' : 'dopo'}-${w}-${k}.png` });
    await page.locator('[data-cpm="pop919"] button').nth(1).click(); const scelto = await page.evaluate(() => window.__SC); n++;
    const ok = m.filo && m.volto && m.su >= 0 && m.giu >= 0 && Math.abs(m.su - m.giu) <= 2 && m.min >= 44 && !m.fuori && scelto === 1;
    if (!ok) cad.push(`${w}x${h} ${k}: ${JSON.stringify({ ...m, scelto })}`); }
  await page.close(); }
await b.close(); srv.close(); for (const c of cad) console.log('✗ ' + c);
const esito = ROSSO ? cad.length >= n : !cad.length && n >= 40; console.log(`${ROSSO ? 'ROSSO' : 'VERDE'}: ${n} schede, ${cad.length} cadute · ${esito ? 'OK' : 'NO'}`); process.exit(esito ? 0 : 1);
