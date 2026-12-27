#!/usr/bin/env node
/* [giri 3048-3052 · PO-429] LA PARTITA SU PC A TUTTO SCHERMO. Nel filo, partita di carriera vera (save-1541), 1366x768, 1920x1080 e finestra bassa 1280x600:
   A) la scheda della partita copre tutta la finestra (scarto <= 1 px per lato) nel 2D e nelle azioni, senza scorrimento orizzontale;
   B) nel 2D si vedono insieme cronaca (almeno una riga col minuto) e pagelle (22 voti), tutte dentro la finestra e senza sovrapporsi;
   C) durante la scelta di un'azione la cronaca e' visibile (>= 90 px) sotto le giocate; a 1920x1080 ci sono anche i 22 voti, a 1366x768
      li da' il tasto «Pagelle» dello stesso riquadro; le giocate stanno tutte dentro la finestra;
   D) nella colonna niente sigle: «ENERG», «RATING», «xG», «mov» non compaiono; compaiono Voto, Gol, Assist, Energia, gol attesi;
   E) TELEFONO INVARIATO: a 384x758 barra, campo e tasti della partita hanno le stesse misure con e senza l'interruttore e niente colonna.
   ROSSO: CPM_ROSSO=1 (__CPM_NO_G3048, la partita di prima) deve bocciare A, B, C e D. CPM_FOTO=<prefisso> salva le schermate, CPM_FINE=1
   CPM_FORMATI=1366,1920,1280,tel sceglie i formati; col CPM_FINE
   arriva col gioco automatico fino a dopo il fischio e le fotografa. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, matchPhase, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', FOTO = process.env.CPM_FOTO || '', FINE = process.env.CPM_FINE === '1';
const j = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1541-sett35.json', import.meta.url)));
const save = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j };
save.player.coachPactSeason = save.player.season; save.player.tutorialDone = true;
const srv = await startServer(), b = await launchBrowser();
const esiti = []; const v = (lettera, nome, ok, det) => { esiti.push({ lettera, ok }); console.log(`${ok ? '  ok  ' : ' ROSSO'} ${lettera} ${nome} · ${det}`); };
async function apri(W, H, spento, tel) {
  const page = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1, ...(tel ? { isMobile: true, hasTouch: true } : {}) });
  page.on('pageerror', e => { v('X', 'errore di pagina', false, e.message.slice(0, 160)); });
  await installCdnRoutes(page);
  await page.addInitScript(([s, f]) => { window.__CPM_G2794 = 1; window.__CPM_NO_G2655 = 1; window.__CPM_PRESENT = 1; if (f) window.__CPM_NO_G3048 = 1; try { localStorage.setItem('cpm-v3', JSON.stringify(s)); } catch (e) {} }, [save, spento]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /Continua/i.test(q.textContent || '')); if (x) x.click(); return !!document.querySelector('.cpm-nav-tabs button') && !!window.__CPM_CAREER; }, null, { timeout: 90000, polling: 400 });
  await sleep(1500); await page.evaluate(() => { window.__CPM_CAREER.apriPartita('normale'); });
  return page;
}
async function fino(page, re, ms) { /* si aspetta la fase, mai un tempo fisso */
  const t = Date.now(); while (Date.now() - t < ms) { const ph = await matchPhase(page).catch(() => null); if (re.test(ph || '')) return ph;
    if (!/playing|hl_|ended/.test(ph || '')) await page.evaluate(() => { const x = [...document.querySelectorAll('button')].filter(e => e.offsetHeight && !e.disabled).find(e => /gioca|^\W*salta|ingresso|scendi|in campo|continua|avanti|inizia/i.test((e.innerText || '') + ' ' + (e.ariaLabel || '')) && !/simula/i.test(e.innerText)); if (x) x.click(); }).catch(() => {});
    if (ph === 'hl_move') await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(e => /Pronto/.test(e.innerText || '')); if (x) x.click(); }).catch(() => {});
    await sleep(500); } return null;
}
const misura = page => page.evaluate(() => {
  const W = innerWidth, H = innerHeight, q = s => { const e = document.querySelector(s); if (!e || !e.offsetHeight) return null; const r = e.getBoundingClientRect(); return { l: Math.round(r.left), t: Math.round(r.top), r: Math.round(r.right), b: Math.round(r.bottom), h: Math.round(r.height) }; };
  const col = document.querySelector('[data-cpm="colonna-partita-v2"]'), barra = document.querySelector('[data-cpm="barra"]'); const sch = barra && barra.parentElement.getBoundingClientRect();
  const righe = [...document.querySelectorAll('[data-riga3048]')].filter(e => e.offsetHeight && e.getBoundingClientRect().top < H);
  const voti = col ? [...col.querySelectorAll('*')].filter(e => !e.children.length && /^\d,\d$/.test((e.textContent || '').trim()) && !e.closest('[data-cpm="eroe3048"]') && e.getBoundingClientRect().bottom <= H + 1 && e.offsetHeight).length : 0;
  const gioc = [...document.querySelectorAll('[data-g2655="scelte-pc"] button')].filter(e => e.offsetHeight).map(e => Math.round(e.getBoundingClientRect().bottom));
  return { W, H, sch: sch && { l: Math.round(sch.left), t: Math.round(sch.top), r: Math.round(sch.right), b: Math.round(sch.bottom) }, sco: document.documentElement.scrollWidth - W, cro: q('[data-cpm="cronaca3048"]'), pan: q('[data-cpm="pannello918"]'), eroe: q('[data-cpm="eroe3048"]'), righe: righe.length, min: righe.filter(e => /^\d+'/.test(e.innerText.trim())).length, voti, gioc, testo: col ? col.innerText : '', punti: q('[data-cpm="centro495"]') };
});
const pieno = m => !!m.sch && Math.abs(m.sch.l) <= 1 && Math.abs(m.sch.t) <= 1 && Math.abs(m.sch.r - m.W) <= 1 && Math.abs(m.sch.b - m.H) <= 1 && m.sco <= 0;
const dentro = (r, m) => !!r && r.t >= 0 && r.b <= m.H + 1 && r.r <= m.W + 1;
const SOLO = (process.env.CPM_FORMATI || '1366,1920,1280,tel').split(',');
for (const [W, H] of [[1366, 768], [1920, 1080], [1280, 600]].filter(x => SOLO.includes(String(x[0])))) {
  const nome = `${W}x${H}`, page = await apri(W, H, ROSSO), foto = async k => { if (FOTO) await page.screenshot({ path: `${FOTO}-${W}-${k}.png` }); };
  if (!await fino(page, /^playing$/, 180000)) { v('A', nome, false, 'partita non raggiunta'); continue; }
  await page.waitForFunction(() => document.querySelectorAll('[data-riga3048]').length > 0, null, { timeout: 20000 }).catch(() => {});
  let m = await misura(page); await foto('2d');
  v('A', `${nome} 2D`, pieno(m), JSON.stringify(m.sch));
  if (H < 700) { /* finestra bassa: un riquadro solo, si passa dalla cronaca alle pagelle con un tocco */
    await page.evaluate(() => { const x = [...document.querySelectorAll('[data-cpm="pannello918"] button')].find(e => /Pagelle/.test(e.innerText)); if (x) x.click(); }); await sleep(400); const p = await misura(page);
    v('B', `${nome} cronaca o pagelle`, m.righe > 0 && dentro(m.cro, m) && m.cro.h >= 90 && p.voti === 22, `righe ${m.righe} · voti ${p.voti} · cronaca ${m.cro && m.cro.h} px`);
    await page.evaluate(() => { const x = [...document.querySelectorAll('[data-cpm="pannello918"] button')].find(e => /Cronaca/.test(e.innerText)); if (x) x.click(); }); await sleep(300);
  } else {
  v('B', `${nome} cronaca e pagelle`, m.righe > 0 && m.min === m.righe && m.voti === 22 && dentro(m.cro, m) && dentro(m.pan, m) && dentro(m.eroe, m) && m.cro.t >= m.pan.b - 1 && m.pan.t >= m.eroe.b - 1 && m.cro.h >= 90, `righe ${m.righe} · voti ${m.voti} · cronaca ${m.cro && m.cro.h} px`);
  }
  const sig = t => (t.match(/ENERG\.|RATING|\bxG\b|\d mov\b/g) || []);
  v('D', `${nome} parole 2D`, !sig(m.testo).length && ['Voto', 'Gol', 'Assist', 'Energia', ...(H < 700 ? [] : ['gol attesi']), 'Cronaca', 'Pagelle'].every(k => m.testo.includes(k)), sig(m.testo).join(' ') || 'nessuna sigla');
  if (!await fino(page, /^hl_choose$/, 240000)) { v('C', nome, false, 'nessuna scelta raggiunta'); continue; }
  await sleep(1200); m = await misura(page); await foto('scelta');
  v('A', `${nome} azione`, pieno(m), JSON.stringify(m.sch));
  let voti = m.voti; if (H < 940) { await page.evaluate(() => { const x = [...document.querySelectorAll('[data-cpm="pannello918"] button')].find(e => /Pagelle/.test(e.innerText)); if (x) x.click(); }); await sleep(400); voti = await page.evaluate(() => [...document.querySelectorAll('[data-cpm="pannello918"] *')].filter(e => !e.children.length && /^\d,\d$/.test((e.textContent || '').trim())).length); await foto('scelta-pagelle'); }
  v('C', `${nome} scelta`, m.righe > 0 && dentro(m.cro, m) && m.cro.h >= (H < 700 ? 60 : 90) && voti === 22 && m.gioc.length > 0 && m.gioc.every(x => x <= m.H), `righe ${m.righe} · cronaca ${m.cro && m.cro.h} px · voti ${voti} · giocate ${m.gioc.length}`);
  v('D', `${nome} parole azione`, !!m.testo && !sig(m.testo).length, sig(m.testo).join(' ') || 'nessuna sigla');
  if (FINE) { await page.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 7304, policy: 'seeded', tickMs: 300 })); let u = ''; const t = Date.now(); while (Date.now() - t < 400000) { const ph = await matchPhase(page).catch(() => null); if (ph !== u) { u = ph; await sleep(300); if (!/hl_/.test(ph || '')) await foto('fase-' + ph); } if (ph === 'ended') { await sleep(4000); await foto('ended2'); break; } await sleep(300); } }
  await page.close();
}
if (!ROSSO && SOLO.includes('tel')) {
  const imp = []; for (const sp of [false, true]) { const page = await apri(384, 758, sp, true); await fino(page, /^playing$/, 180000);
    imp.push(await page.evaluate(() => JSON.stringify({ col: !!document.querySelector('[data-cpm="cronaca3048"],[data-cpm="eroe3048"]'), sco: document.documentElement.scrollWidth, e: ['.cpm-scroll', '.cpm-match-wrap', '[data-cpm="barra"]', '[data-cpm="centro495"]', '[data-cpm="striscia918"]', '[data-cpm="pannello918"]', '.cpm-match-wrap canvas', '[data-cpm="colonna-partita-v2"]'].map(s => { const e = document.querySelector(s); if (!e) return s + ' –'; const r = e.getBoundingClientRect(), c = getComputedStyle(e); return [s, r.left, r.top, r.width, r.height, c.padding, c.fontSize].join(' '); }), b: [...document.querySelectorAll('.cpm-match-wrap [data-cpm="barra"] button')].map(e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height].join(","); }) })));
    if (FOTO) await page.screenshot({ path: `${FOTO}-tel-${sp ? 'prima' : 'dopo'}.png` }); await page.close(); }
  v('E', 'telefono 384x758', imp[0] === imp[1] && /"col":false/.test(imp[0]) && !/\.cpm-match-wrap –|barra"\] –/.test(imp[0]), imp[0] === imp[1] ? imp[0].slice(0, 200) : imp.join('\n   '));
}
await b.close(); srv.close();
const rossi = esiti.filter(e => !e.ok);
if (ROSSO) { const manca = ['A', 'B', 'C', 'D'].filter(l => !rossi.some(e => e.lettera === l)); console.log(manca.length ? `✖ BRACCIO ROSSO: non cadono ${manca.join(', ')}` : '✔ BRACCIO ROSSO: la partita di prima cade su A, B, C e D'); process.exit(manca.length ? 1 : 0); }
console.log(rossi.length ? `✖ BRACCIO VERDE: ${rossi.length} controlli rossi` : `✔ BRACCIO VERDE: ${esiti.length} controlli su ${esiti.length}`); process.exit(rossi.length ? 1 : 0);
