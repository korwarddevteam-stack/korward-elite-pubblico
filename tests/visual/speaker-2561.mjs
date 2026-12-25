#!/usr/bin/env node
/* [giro 2561 · PO-2788] GUARDIANO: lo speaker di casa all'ingresso in campo.
   A (dati, tutti i club, 38 turni): tre toni diversi per fascia, mai la stessa frase due partite di fila, nessun segnaposto, eroe chiamato solo se titolare, «una notte» solo di sera.
   B (partita vera da tre salvataggi: piccolo in casa, grande in casa, piccolo fuori; 384x758, testo al 100% e al 130%): parla dopo che il tabellone se n'e' andato, sopra «Salta ingresso», dentro lo schermo, poi sparisce.
   Rosso __CPM_NO_G2561: nessuna voce. CPM_FOTO=cartella. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const FOTO = process.env.CPM_FOTO || ''; if (FOTO) fs.mkdirSync(FOTO, { recursive: true });
const SAVE = f => { const s = JSON.parse(fs.readFileSync(new URL(`./fixtures/${f}.json`, import.meta.url))); if (f === GRA) { s.player.calendar.find(m => !m.played).isHome = true; for (const k of Object.keys(s.player)) if (/offer/i.test(k) && s.player[k] && typeof s.player[k] === 'object') s.player[k] = Array.isArray(s.player[k]) ? [] : null; } return s; };
/* piccolo in casa · grande in casa · piccolo fuori */
const PIC = 'save-1457-sett5-chiave', GRA = 'save-1537-offerta'/* la prossima gara messa in casa */, FUO = 'save-194-primavera-w38';
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser(), KO = [], no = t => { KO.push(t); console.log('✗ ' + t); };
async function braccio(f, lv, pc, rosso, dati) {
  const q = `${rosso ? 'rosso' : 'verde'} ${f} ${pc}%`, ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), page = await ctx.newPage(), pe = []; await installCdnRoutes(page); page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r, pc, glb]) => { window.__CPM_GLB = glb; if (r) window.__CPM_NO_G2561 = 1; try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(s)); } catch (e) {}
    document.addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }); }, [SAVE(f), rosso, pc, !!process.env.CPM_CORPI]);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); const con = page.locator('button').filter({ hasText: /Continua/ }).first(); await con.waitFor({ timeout: 90000 });
  if (dati) { const R = await page.evaluate(() => { const o = { n: 0, uguali: 0, brutte: [], notte: 0, panca: 0, lungo: 0, toni: [{}, {}, {}] };
    for (const c of CLUBS) for (const cc of [c, { ...c, n: c.n + ' U18', isU18: true }]) { let prima = ''; for (let w = 1; w <= 38; w++) { const casa = w % 2 === 1, tod = ['day', 'dusk', 'night'][w % 3], a = CLUBS[(w * 7) % CLUBS.length], s = speaker2561({ casa: cc, ospite: a, stagione: 3, turno: w, eroeInCasa: casa, titolare: w % 5 !== 0, num: 9, eroe: 'Diego Marani', tod });
      o.n++; o.toni[s.lv][s.t.replace(cc.n, '').replace(getStadiumName(cc), '').slice(0, 18)] = 1; if (s.t === prima) o.uguali++; prima = s.t; if (/[{}]|undefined|null|  | [!.,]/.test(s.t + s.e)) o.brutte.push(s.t + ' / ' + s.e); if (tod !== 'night' && /notte/.test(s.t)) o.notte++; if ((w % 5 === 0) !== !s.e) o.panca++; o.lungo = Math.max(o.lungo, s.t.length); } }
    const L = o.toni.map(t => Object.keys(t)); o.comuni = L[0].filter(x => L[2].includes(x) || L[1].includes(x)).concat(L[1].filter(x => L[2].includes(x))); o.toni = L.map(l => l.length); o.nBrutte = o.brutte.length; o.brutte = o.brutte.slice(0, 3); return o; });
    console.log('A', JSON.stringify(R)); if (R.uguali || R.nBrutte || R.notte || R.panca || R.comuni.length || R.toni.some(n => n < 4)) no('A frasi'); if (R.lungo > 95) no(`A frase lunga ${R.lungo}`); }
  await con.tap(); await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(1500); await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.playMatch(); });
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE(), null, { timeout: 30000 }); for (let i = 0; i < 60; i++) { const ph = await page.evaluate(() => window.__CPM_PHASE()); if (ph === 'walkout') break; if (ph === 'matchday' || ph === 'formations') await page.keyboard.press('Enter'); await sleep(500); }
  const M = { insieme: 0, visti: 0, testo: '', fuori: 0, sul: 0, righe: 0 }, t0 = Date.now(); let foto = false;
  while (Date.now() - t0 < 20000) { const d = await page.evaluate(() => { if (window.__CPM_PHASE() !== 'walkout') return null; const op = e => e ? +getComputedStyle(e).opacity : 0, s = document.querySelector('[data-cpm=speaker2561]'), t = document.querySelector('[data-cpm=tv225]'); if (!s) return { s: 0, t: op(t) };
      const r = s.firstElementChild.getBoundingClientRect(), sa = [...document.querySelectorAll('button')].find(q => q.offsetParent && /Salta ingresso/.test(q.textContent || '')), sr = sa && sa.getBoundingClientRect(); return { s: op(s), lv: +s.dataset.lv, t: op(t), txt: s.innerText.replace(/\s+/g, ' '), fuori: r.left < 0 || r.right > innerWidth || r.bottom > innerHeight, sul: !!sr && r.bottom > sr.top - 2 && r.right > sr.left && r.left < sr.right }; });
    if (!d) break; if (d.s > .15 && d.t > .15) M.insieme++; if (d.s > .9) { M.visti++; M.testo = d.txt; M.lv = d.lv; if (d.fuori) M.fuori++; if (d.sul) M.sul++; } if (M.visti > 9) { M.dopo = d.s; if (!foto && FOTO) { foto = true; await page.screenshot({ path: `${FOTO}/${rosso ? 'rosso' : 'verde'}-${f}.jpg`, type: 'jpeg', quality: 85 }); } } await sleep(250); }
  console.log(q, JSON.stringify(M)); if (pe.length) no(`${q}: ${pe[0]}`); if (rosso) { if (M.visti) no('il rosso parla'); } else { if (M.lv !== lv) no(`${q}: fascia ${M.lv}`); if (M.visti < 8) no(`${q}: non si vede (${M.visti})`); if (M.insieme || M.fuori || M.sul) no(`${q}: insieme al tabellone ${M.insieme}, fuori ${M.fuori}, sul tasto ${M.sul}`); }
  await ctx.close();
}
try { await Promise.all([braccio(PIC, 0, 100, false, true), braccio(GRA, 2, 130, false), braccio(FUO, 0, 100, false), braccio(PIC, 0, 100, true)]); } catch (e) { no('eccezione ' + (e && e.stack || e)); }
await b.close(); srv.close(); console.log('speaker-2561: ' + (KO.length ? 'ROSSO' : 'VERDE')); process.exit(KO.length ? 1 : 0);
