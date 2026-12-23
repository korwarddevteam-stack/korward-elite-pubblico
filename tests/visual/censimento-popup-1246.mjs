#!/usr/bin/env node
/* [giro 1246 PO-1473] SONDA (non guardiano): censimento di pop-up, finestre e avvisi in una stagione vera.
   Gioca una stagione con gli handler veri (__CPM_CAREER.step) e, dopo ogni passo, fotografa tutto cio' che sta SOPRA la schermata:
   elementi a posizione fissa che coprono almeno il 12% dello schermo o con role=dialog/status, e gli avvisi (toast).
   Per ognuno: chi e' (data-cpm), se passa dal Modal del kit (.cpm-velo150), quanti stanno aperti insieme, quanto coprono,
   come si chiudono (×, tasti del piede, velo), se il contenuto scorre, se il piede esce dallo schermo, se ci sono testi tagliati.
   Quattro configurazioni: 360x800 e 412x915, testo normale e testo +30%. Il giocatore chiude ogni finestra col tasto piu' basso
   del piede (o la ×), come farebbe; se non trova come chiudere, chiude d'ufficio (C.dismiss) e lo conta.
   Uscita: out/popup1246/censimento.json + una foto per ogni finestra nuova per configurazione.
   Uso: node censimento-popup-1246.mjs [--solo 412n] [--passi 70] */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { startServer, installCdnRoutes, sleep } from './lib/harness.mjs';
import { conPrivacy542 } from './lib/privacy-542.mjs';
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const PASSI = +arg('--passi', 70), SOLO = arg('--solo', '');
const OUT = new URL('./out/popup1246/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const CONF = [['360n', 360, 800, '0'], ['360g', 360, 800, '30'], ['412n', 412, 915, '0'], ['412g', 412, 915, '30']].filter(c => !SOLO || SOLO.split(',').includes(c[0]));
const SAVE = { phase: 'career', player: { name: 'Marco Censi', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 1, week: 1, age: 19, ovr: 66, tutorialDone: true, club: { id: 'b04', n: 'FC Werkstadt', a: 'WRK', p: 74, c: '#dc2626', c2: '#111111', nat: '🇩🇪', lg: 'Deutsche Liga' }, stats: { 'velocità': 66, tecnica: 65, fisico: 64, 'mentalità': 66, tiro: 68, passaggio: 65, dribbling: 67, posizionamento: 66 }, form: 70, morale: 72, fatigue: 10, contract: { duration: 3, wage: 6000, expiresAtSeason: 30 } } };

/* rilievo nel browser: tutto cio' che sta sopra */
function rileva() {
  const W = innerWidth, H = innerHeight, A = W * H;
  const fixed = [...document.querySelectorAll('body *')].filter(e => { const s = getComputedStyle(e); if (s.position !== 'fixed') return false; if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; });
  /* solo i piu' esterni (un fixed dentro un fixed conta col padre) */
  const top = fixed.filter(e => !fixed.some(o => o !== e && o.contains(e)));
  const out = [];
  const copreNav = x => { const q = x.getBoundingClientRect(); return q.height < H * 0.3; };
  for (const e of top) {
    const r = e.getBoundingClientRect(); const vis = Math.max(0, Math.min(r.right, W) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, H) - Math.max(r.top, 0));
    const role = e.getAttribute('role') || e.querySelector('[role=dialog],[role=alertdialog]')?.getAttribute('role') || '';
    const txt = (e.innerText || '').replace(/\s+/g, ' ').trim();
    const copre = vis / A;
    /* esclusi: barra di navigazione e testate fisse senza velo (piccole, sempre presenti) */
    const nav = !!e.closest('nav') || !!e.querySelector('nav') || /\bStagione\b[\s\S]*\bCarriera\b[\s\S]*\bUfficio\b/i.test(txt) && copreNav(e);
    if (nav) continue;
    if (copre < 0.12 && !/dialog|status|alert/.test(role) && !(r.height < 140 && txt.length > 3)) continue;
    const cpm = e.getAttribute('data-cpm') || e.querySelector('[data-cpm]')?.getAttribute('data-cpm') || '';
    const modal = e.classList.contains('cpm-velo150') || !!e.querySelector('.cpm-velo150');
    const titolo = (e.querySelector('[data-cpm=finestra-titolo],[role=heading],h1,h2,h3')?.innerText || txt.slice(0, 50)).replace(/\s+/g, ' ').trim().slice(0, 70);
    const btn = [...e.querySelectorAll('button,[role=button]')].filter(b => { const q = b.getBoundingClientRect(); return q.width > 0 && q.height > 0; });
    const etichette = btn.map(b => (b.getAttribute('aria-label') || b.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 30)).filter(Boolean);
    const chiudiX = btn.some(b => /^(×|✕|x|X)$/.test((b.innerText || '').trim()) || /chiudi/i.test(b.getAttribute('aria-label') || ''));
    const fuoriBtn = btn.filter(b => { const q = b.getBoundingClientRect(); return q.bottom > H + 1 || q.top < -1 || q.right > W + 1 || q.left < -1; }).length;
    const piccoli = btn.filter(b => { const q = b.getBoundingClientRect(); return q.height < 40 || q.width < 40; }).map(b => (b.innerText || b.getAttribute('aria-label') || '').trim().slice(0, 20));
    /* scorrimento: un discendente (o lui) che scorre in verticale */
    const sc = [e, ...e.querySelectorAll('*')].find(x => { const s = getComputedStyle(x); return /(auto|scroll)/.test(s.overflowY) && x.scrollHeight > x.clientHeight + 4; });
    const scorre = sc ? Math.round(sc.scrollHeight / Math.max(1, sc.clientHeight) * 100) / 100 : 0;
    /* testi tagliati: ellissi o sbordo orizzontale */
    const tagliati = [...e.querySelectorAll('*')].filter(x => { if (!x.childNodes.length || ![...x.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) return false; const s = getComputedStyle(x); return (s.textOverflow === 'ellipsis' || s.overflow === 'hidden' || s.overflowX === 'hidden') && x.scrollWidth > x.clientWidth + 1; }).map(x => x.innerText.trim().slice(0, 30)).slice(0, 6);
    const zi = +getComputedStyle(e).zIndex || 0;
    const sfondo = getComputedStyle(e).backgroundColor;
    out.push({ cpm, modal, role, titolo, copre: Math.round(copre * 100), z: zi, nBtn: btn.length, etichette: etichette.slice(0, 8), chiudiX, fuoriBtn, piccoli: piccoli.slice(0, 6), scorre, tagliati, car: txt.length, sfondo, top: Math.round(r.top), h: Math.round(r.height) });
  }
  return out;
}

async function giro([nome, w, h, testo]) {
  const srv = await startServer(); const port = srv.address().port;
  const o = { headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--no-sandbox'] }; if (process.env.CPM_CHROME) o.executablePath = process.env.CPM_CHROME;
  const b = await chromium.launch(conPrivacy542(o)); const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); const errori = []; page.on('pageerror', e => errori.push(String(e.message).slice(0, 120)));
  await page.addInitScript(([s, t]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; if (!sessionStorage.getItem('c1246')) { sessionStorage.setItem('c1246', '1'); localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-testo-grande', t); } }, [SAVE, testo]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, { timeout: 90000 }); await sleep(1500);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 6000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 60000 }); await sleep(800);
  const viste = new Map(); const passi = []; let maxInsieme = 0, chiusiUfficio = 0, chiusiMano = 0;
  const registra = async (passo, esito) => {
    const L = await page.evaluate(rileva);
    const nI = L.filter(x => x.copre >= 12).length; if (nI > maxInsieme) { maxInsieme = nI; await page.screenshot({ path: OUT + `${nome}-insieme.jpg`, type: 'jpeg', quality: 70 }); }
    passi.push({ passo, esito, n: L.length, chi: L.map(x => x.cpm || x.titolo.slice(0, 24)) });
    for (const x of L) { const k = (x.cpm || '') + '|' + x.titolo.replace(/\d+([.,]\d+)?/g, '#').replace(/^SETTIMANA # · [^ ]+ [^ ]+ /i, '').slice(0, 26); if (!viste.has(k)) { const f = `${nome}-${String(viste.size).padStart(3, '0')}.jpg`; await page.screenshot({ path: OUT + f, type: 'jpeg', quality: 70 }); viste.set(k, { ...x, foto: f, primoPasso: passo, volte: 1, insieme: L.length }); } else viste.get(k).volte++; }
    return L;
  };
  for (let i = 0; i < PASSI; i++) {
    const esito = await page.evaluate(() => { try { const C = window.__CPM_CAREER; const r = C.step(); if (r && String(r).startsWith('blocked:')) C.clearTournaments(); return r; } catch (e) { return 'err:' + e.message; } });
    await sleep(700);
    let L = await registra(i, esito);
    /* il giocatore chiude: fino a 4 finestre per passo */
    for (let k = 0; k < 4 && L.some(x => x.copre >= 12); k++) {
      const ok = await page.evaluate(() => {
        const W = innerWidth, H = innerHeight;
        const fx = [...document.querySelectorAll('body *')].filter(e => getComputedStyle(e).position === 'fixed' && e.getBoundingClientRect().width * e.getBoundingClientRect().height > W * H * 0.12 && !(/\bStagione\b[\s\S]*\bCarriera\b/i.test(e.innerText || '') && e.getBoundingClientRect().height < H * 0.3));
        const t = fx.sort((a, b) => (+getComputedStyle(b).zIndex || 0) - (+getComputedStyle(a).zIndex || 0))[0]; if (!t) return false;
        const bs = [...t.querySelectorAll('button')].filter(b => b.offsetParent !== null && !b.disabled);
        const x = bs.find(b => /^(×|✕)$/.test(b.innerText.trim()) || /chiudi/i.test(b.getAttribute('aria-label') || ''));
        const pref = bs.find(b => /^(chiudi|ok|continua|avanti|ho capito|fatto|salta|prosegui|torna)/i.test(b.innerText.trim()));
        const c = x || pref || bs[bs.length - 1]; if (!c) return false; c.click(); return true; });
      await sleep(500);
      if (ok) chiusiMano++; else { await page.evaluate(() => window.__CPM_CAREER.dismiss()); chiusiUfficio++; await sleep(300); }
      L = await registra(i + 0.5, 'dopo-chiusura');
    }
    if (esito === 'seasonEnd') break;
  }
  await b.close(); srv.close();
  return { nome, w, h, testo, passi: passi.length, maxInsieme, chiusiMano, chiusiUfficio, errori: errori.slice(0, 5), finestre: [...viste.values()] };
}
const R = [];
for (const c of CONF) { const t0 = Date.now(); const r = await giro(c); R.push(r); console.log(`${r.nome}: ${r.finestre.length} finestre/avvisi diversi · max insieme ${r.maxInsieme} · chiuse a mano ${r.chiusiMano} · d'ufficio ${r.chiusiUfficio} · ${Math.round((Date.now() - t0) / 1000)} s`); }
fs.writeFileSync(OUT + 'censimento-' + (SOLO || 'tutte') + '.json', JSON.stringify(R, null, 1));
