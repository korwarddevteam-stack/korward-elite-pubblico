/* [settimo giro bug 31/12, coordinatore: «i tiri nel riquadro arrivano un minuto dopo la telecronaca»] Guardiano riquadro-zeri. MISURATO:
   il motore conta il tiro 1-4 s PRIMA della riga di telecronaca; il difetto era il riquadro (striscia918 di PannelloLive2D) che a ogni
   ritorno al campo 2D dopo un highlight rinasceva e per 20-150 ms scriveva tiri 0-0, in porta 0-0. Partita di carriera vera dal
   salvataggio Salerno (filo acceso, 2D, autoplay), registro a 50 ms del riquadro e del tabellino del motore. Verde: almeno 2 ritorni
   al campo osservati dopo il primo tiro, nessun 0-0 dopo il primo tiro e «Continua» dell'esito mai spostato (entrava salendo di 14 px). Rosso __CPM_NO_GZERI: almeno un 0-0 → bocciato.
   Uso: node riquadro-zeri.mjs (verde e rosso insieme, ~4 min). Robot preso dalla sonda della caccia del 30-31/12. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const W = +(process.env.W || 384), H = +(process.env.H || 758), SAVE = new URL('./fixtures/save-3797-salerno.json', import.meta.url).pathname;
const ROSSO = process.env.CPM_ROSSO_ZERI === '1'; const OUT = new URL(`./out/riquadro-zeri-${ROSSO ? 'rosso' : 'verde'}`, import.meta.url).pathname; fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const raw = JSON.parse(fs.readFileSync(SAVE, 'utf8')); const d = raw['cpm-v3'] ? JSON.parse(raw['cpm-v3']) : raw;
const srv = await startServer(), b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); const page = await ctx.newPage(); await installCdnRoutes(page);
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 200)));
await page.addInitScript(() => { window.__LAG = []; let pt = '', pc = ''; setInterval(() => { try { const st = document.querySelector('[data-cpm="striscia918"]'); const tt = st ? st.innerText.replace(/\s+/g, ' ') : ''; const m = tt.match(/tiri (\S+ \S+ \S+) in porta (\S+ \S+ \S+)/i); const sig = m ? m[1] + '|' + m[2] : '';
  const cr = [...document.querySelectorAll('*')].find(e => e.children.length < 3 && /^(Telecronaca|.* · commento)$/i.test((e.firstChild && e.firstChild.textContent || '').trim())); const ct = cr ? cr.parentElement.innerText.replace(/\s+/g, ' ').slice(0, 120) : '';
  const M = window.__CPM_MOTORE_OBJ && window.__CPM_MOTORE_OBJ(); let es = ''; try { const tb = M && M.tabellino(); if (tb) es = tb.home.tiri + '-' + tb.away.tiri + '|' + tb.home.inPorta + '-' + tb.away.inPorta; } catch (_e) {}
  if (!window.__RAW && tt) window.__RAW = tt; const t = performance.now(); if (es !== window.__PE) { window.__LAG.push({ t, k: 'e', v: es }); window.__PE = es; } if (sig !== pt) { window.__LAG.push({ t, k: 's', v: sig }); pt = sig; } if (ct !== pc) { window.__LAG.push({ t, k: 'c', v: ct }); pc = ct; } } catch (_e) {} }, 50); });
await page.addInitScript(([s, fl]) => { window.__CPM_G2794 = 1; window.__CPM_GLB = false; for (const k of fl) window[k] = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [d, (ROSSO ? '__CPM_NO_GZERI,__CPM_NO_GFERMO14' : '').split(',').filter(Boolean)]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.getByText('Continua', { exact: false }).first().click();
const LOG = []; const log = (...a) => { const s = a.join(' '); LOG.push(s); fs.appendFileSync(OUT + '/log.txt', s + '\n'); };
let nShot = 0; const shot = async (tag) => { if (nShot > 90) return; nShot++; await page.screenshot({ timeout: 15000, path: `${OUT}/${String(nShot).padStart(2, '0')}-${tag.replace(/[^a-z0-9]+/gi, '_').slice(0, 40)}.png` }).catch(() => {}); };
// controlli dell'interfaccia
const scan = () => page.evaluate(() => {
  const vis = e => { const s = getComputedStyle(e); if (s.visibility === 'hidden' || s.display === 'none' || +s.opacity < 0.15) return false; const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; };
  const op = e => { let o = 1; for (let x = e; x && x.nodeType === 1; x = x.parentElement) o *= +getComputedStyle(x).opacity; return o; };
  const R = [];
  // 1) strati sovrapposti: elementi fixed con testo, a due a due
  const fixed = [...document.querySelectorAll('body *')].filter(e => { const s = getComputedStyle(e); return (s.position === 'fixed' || s.position === 'sticky') && vis(e) && op(e) > 0.3 && (e.innerText || '').trim().length > 3; });
  const top = fixed.filter(e => !fixed.some(f => f !== e && f.contains(e)));
  const boxes = top.map(e => { const r = e.getBoundingClientRect(); return { e, r, z: +getComputedStyle(e).zIndex || 0, t: (e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 50), cpm: e.getAttribute('data-cpm') || e.className.toString().slice(0, 30) }; }).filter(x => !(x.r.width >= innerWidth - 2 && x.r.height >= innerHeight - 2));
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) { const a = boxes[i].r, c = boxes[j].r; const ox = Math.min(a.right, c.right) - Math.max(a.left, c.left), oy = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top); if (ox > 8 && oy > 8) R.push({ k: 'sovrapposti', a: boxes[i].cpm + ':' + boxes[i].t, b: boxes[j].cpm + ':' + boxes[j].t, ox: Math.round(ox), oy: Math.round(oy) }); }
  // 2) testi tagliati senza puntini, e testi fuori schermo in orizzontale
  for (const e of document.querySelectorAll('body *')) { if (!e.childNodes.length || ![...e.childNodes].some(n => n.nodeType === 3 && n.data.trim().length > 1)) continue; if (!vis(e) || op(e) < 0.3) continue; const s = getComputedStyle(e), r = e.getBoundingClientRect();
    if (e.scrollWidth > e.clientWidth + 2 && s.overflowX !== 'visible' && s.textOverflow !== 'ellipsis' && !/auto|scroll/.test(s.overflowX)) R.push({ k: 'tagliato', t: e.innerText.trim().slice(0, 60), sw: e.scrollWidth, cw: e.clientWidth });
    if (r.right > innerWidth + 2 || r.left < -2) { let clip = false; for (let x = e.parentElement; x; x = x.parentElement) { const q = getComputedStyle(x); if (/hidden|auto|scroll|clip/.test(q.overflowX)) { const xr = x.getBoundingClientRect(); if (xr.right <= innerWidth + 2 && xr.left >= -2) { clip = true; break; } } } if (!clip) R.push({ k: 'fuori', t: e.innerText.trim().slice(0, 60), l: Math.round(r.left), rr: Math.round(r.right) }); }
    if (s.webkitLineClamp && s.webkitLineClamp !== 'none') continue;
    if (e.scrollHeight > e.clientHeight + 3 && /hidden|clip/.test(s.overflowY) && e.clientHeight > 0 && r.height < 200) R.push({ k: 'tagliato-v', t: e.innerText.trim().slice(0, 60), sh: e.scrollHeight, ch: e.clientHeight }); }
  // 3) scorrimento orizzontale della pagina
  if (document.documentElement.scrollWidth > innerWidth + 2) R.push({ k: 'scroll-x', sw: document.documentElement.scrollWidth });
  // 4) tasti: posizione per seguire gli spostamenti
  const btn = [...document.querySelectorAll('button')].filter(vis).map(e => ({ t: (e.innerText || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 30), y: Math.round(e.getBoundingClientRect().top), x: Math.round(e.getBoundingClientRect().left) })).filter(x => x.t);
  const ph = window.__CPM_PHASE ? window.__CPM_PHASE() : null; const sc = window.__CPM_SCORE ? window.__CPM_SCORE() : null;
  return { R, btn, ph, sc: sc ? [sc.home | 0, sc.away | 0] : null, dlg: [...document.querySelectorAll('[role="dialog"]')].filter(vis).map(e => (e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 70)) };
});
setInterval(async () => { try { fs.writeFileSync(OUT + '/lag.json', JSON.stringify(await page.evaluate(() => ({ raw: window.__RAW, L: window.__LAG })))); } catch (_e) {} }, 10000);
const visti = new Map(); let lastPh = null, lastDlg = '', prevBtn = new Map(), passi = 0, fermo = 0, prevSig = '', fine = false, autop = false, tEnd = 0;
const SAFE = /^(Continua|Avanti|Prosegui|OK|Ok|Chiudi|Entra|Scendi in campo|Inizia|Gioca|Vai|Fatto|Ho capito|Tocca per continuare|Salta|Torna|Calcio d'inizio|Fischio d'inizio|Al campo|Pronti|Si parte|Conferma)/i;
const BAN = /torna alla home|simula|elimina|menu principale|importa|esporta|privacy|informativa|opzioni|impostazioni|riposa|cedi|rifiut|rinnov/i;
const conta = L => { const S = L.filter(e => e.k === 's'); let primo = false, rit = 0, zeri = 0, prima = null; for (const e of S) { const z = e.v === '0 – 0|0 – 0';
    if (primo && prima === '' && e.v) rit++; if (primo && z) zeri++; if (e.v && !z) primo = true; prima = e.v; } return { rit, zeri, n: S.length }; };
const T0 = Date.now(); let C = { rit: 0, zeri: 0, n: 0 };
for (let it = 0; it < 900 && !fine; it++) {
  if (it % 5 === 0) { C = conta(await page.evaluate(() => window.__LAG || []).catch(() => [])); if (C.rit >= (ROSSO ? 1 : 3) && (C.zeri > 0 || !ROSSO)) break; if (Date.now() - T0 > 330000) break; }
  await sleep(700); if (it % 10 == 0) log('giro', it); 
  let s; const _t0 = Date.now(); try { s = await Promise.race([scan(), sleep(20000).then(() => { throw new Error('scan lento'); })]); if (Date.now() - _t0 > 4000) log('scan ms', Date.now() - _t0); } catch (e) { log('scan err', e.message.slice(0, 80)); continue; }
  if (s.ph !== lastPh) { log(`[${it}] fase ${lastPh} → ${s.ph} punteggio ${JSON.stringify(s.sc)}`); lastPh = s.ph; await shot('fase-' + s.ph); }
  const dl = s.dlg.join(' | '); if (dl !== lastDlg) { lastDlg = dl; if (dl) { log(`[${it}] finestra: ${dl}`); await shot('fin-' + dl.slice(0, 20)); } }
  for (const r of s.R) { const key = r.k + '|' + (r.t || r.a + r.b); if (!visti.has(key)) { visti.set(key, it); log(`[${it}] ${s.ph || 'carriera'} PROBLEMA ${JSON.stringify(r)}`); await shot('prob-' + r.k); } }
  // spostamenti: lo stesso tasto che salta in verticale senza scorrimento
  const cur = new Map(s.btn.map(x => [x.t, x])); for (const [t, x] of cur) { const p = prevBtn.get(t); if (p && Math.abs(p.y - x.y) > 12 && Math.abs(p.y - x.y) < 400 && x.y > H * 0.55) { const key = 'sposta|' + t; if (!visti.has(key)) { visti.set(key, it); log(`[${it}] ${s.ph || 'carriera'} SPOSTA «${t}» ${p.y}→${x.y}`); await shot('sposta'); } } } prevBtn = cur;
  // pilota
  if (s.ph && !autop && /playing|hl_/.test(s.ph)) { autop = await page.evaluate(() => !!(window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 4242, policy: 'seeded', tickMs: 300 }))).catch(() => false); log(`[${it}] autoplay ${autop}`); }
  if (s.ph === 'ended' && !tEnd) tEnd = it;
  const sig = JSON.stringify([s.ph, s.dlg, s.btn.map(x => x.t)]); fermo = sig === prevSig ? fermo + 1 : 0; prevSig = sig;
  if (s.ph && /playing|hl_/.test(s.ph)) continue;
  if (!s.ph && passi > 3 && await page.evaluate(() => !!document.querySelector('[data-cpm="barra2794"]') && !document.querySelector('[role="dialog"]'))) { if (tEnd || passi > 25) { log(`[${it}] tornato alla Home`); await shot('home-fine'); fine = true; break; } }
  if (fermo < 2 && it % 2) continue;
  await page.evaluate(f => { window.__P2D_FERMO = f; }, fermo).catch(() => {});
  const ok = await page.evaluate(([safe, ban, home]) => { const vis = e => { const r = e.getBoundingClientRect(); if (!(r.width > 4 && r.height > 4 && r.top < innerHeight && r.bottom > 0)) return false; const h = document.elementFromPoint(r.left + r.width / 2, Math.min(Math.max(r.top + r.height / 2, 1), innerHeight - 1)); return h && (h === e || e.contains(h)); };
    const bs = [...document.querySelectorAll('button,[role=button]')].filter(e => !e.disabled && vis(e)); const t = e => (e.innerText || e.getAttribute('aria-label') || '').trim();
    let c = bs.find(e => new RegExp(safe, 'i').test(t(e)) && !new RegExp(ban, 'i').test(t(e)));
    if (!c && !home) c = bs.find(e => /^(Gioca|▶)/i.test(t(e)));
    if (!c) { const dl = [...document.querySelectorAll('[role="dialog"]')].pop(); if (dl) c = [...dl.querySelectorAll('button')].filter(e => !e.disabled && vis(e) && !new RegExp(ban, 'i').test(t(e)))[0]; }
    if (!c) c = bs.find(e => /^(Diplomatico|Ambizioso|Umile|Equilibrato|Sincero|Grintoso)/i.test(t(e)));
    if (!c) c = bs.find(e => /^«/.test(t(e)));
    if (!c && window.__P2D_FERMO >= 4) c = bs.filter(e => !e.closest('.cpm-nav-bar,[data-cpm="barra2794"]') && t(e) && !new RegExp(ban, 'i').test(t(e))).sort((a, b) => b.getBoundingClientRect().top - a.getBoundingClientRect().top)[0];
    if (c) { c.click(); return t(c).slice(0, 40); } return null; }, [SAFE.source, BAN.source, !!tEnd]).catch(() => null);
  if (ok) { passi++; log(`[${it}] tocco «${ok}»`); }
}
const LG = await page.evaluate(() => window.__LAG || []).catch(() => []); fs.writeFileSync(OUT + '/lag.json', JSON.stringify(LG)); C = conta(LG);
log('ERRORI PAGINA', JSON.stringify(pe));
await b.close(); srv.close();
const spC = LOG.filter(l => /SPOSTA «Continua»/.test(l)).length;
const giudicato = C.rit >= (ROSSO ? 1 : 2);
console.log(`riquadro-zeri ${ROSSO ? 'ROSSO (__CPM_NO_GZERI)' : 'verde'}: ${C.rit} ritorni al campo dopo il primo tiro · ${C.zeri} volte il riquadro a 0-0 · ${C.n} cambi · «Continua» spostato ${spC} volte · errori di pagina ${pe.length}`);
if (!giudicato) { console.log('❌ NON GIUDICATO: troppi pochi ritorni al campo'); process.exit(1); }
if (ROSSO) { if (C.zeri > 0) { console.log('✅ rosso bocciato: il riquadro torna a 0-0'); process.exit(0); } console.log('❌ il rosso non separa'); process.exit(1); }
if (C.zeri === 0 && !spC && !pe.length) { console.log('✅ riquadro-zeri superato'); process.exit(0); }
console.log('❌ riquadro-zeri rosso'); process.exit(1);
