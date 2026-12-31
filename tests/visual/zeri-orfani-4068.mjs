#!/usr/bin/env node
/* [giro 4068 · PO-4295] GUARDIANO «NIENTE NUMERI O TESTI ORFANI NELLE SCHERMATE PRINCIPALI».
   Antonio 31/12 20:34 (foto): «Ma cos'è questo 0 in alto a sinistra? Mi raccomando, non regressioni.» Causa: il velo del giro 4032
   (842) aveva una condizione JSX col numero parte4032 senza !!: a riposo valeva 0 e React stampava «0» sopra «Settimana 1».
   Prova: gioco vero (?filo=1), telefono 412x915, cinque salvataggi (Primavera settimana 1, pro inizio stagione, apertura fatta,
   meta' stagione, Nazionale); per ognuno Home e le quattro schede (Adesso, Tu, Squadra, Affari), due volte a 2 s di distanza.
   Boccia un nodo di testo visibile che e' esattamente 0, NaN, undefined, null, true o false ACCANTO ad altri elementi (lo scarto di una
   condizione «numero && <elemento>»), e ogni testo con NaN, undefined o [object Object].
   Verde: zero orfani. Rosso (--rosso, __CPM_NO_GZERO4032 = la condizione di prima): lo «0» sulla Home. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
import fs from 'node:fs';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.argv.includes('--rosso');
const SALV = ['primo-giorno-1644.json', 'save-1531-inizio-stagione.json', 'save-1534-apertura-fatta.json', 'save-c177-s5w20.json', 'save-2729-nazionale.json'];
const srv = await startServer(), b = await launchBrowser();
const scan = () => { const out = []; const W = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
  while ((n = W.nextNode())) { const t = (n.nodeValue || '').trim(); if (!t) continue; const p = n.parentElement; if (!p || p.closest('script,style,noscript,[aria-hidden="true"],[data-pronta3441="attesa"]')) continue;
    const r = p.getBoundingClientRect(), cs = getComputedStyle(p); if (r.width <= 0 || r.height <= 0 || cs.visibility === 'hidden' || +cs.opacity === 0) continue;
    const solo = /^(0|NaN|undefined|null|true|false)$/.test(t) && p.children.length > 0, brutto = /\bNaN\b|\bundefined\b|\[object Object\]/.test(t);
    if (solo || brutto) out.push({ t: t.slice(0, 60), dove: (p.getAttribute('data-cpm') || p.tagName.toLowerCase()) + '@' + Math.round(r.left) + ',' + Math.round(r.top), fratelli: p.children.length }); }
  return out; };
const giro = async salv => { const d = JSON.parse(fs.readFileSync(new URL('./fixtures/' + salv, import.meta.url), 'utf8'));
  const val = d['cpm-v3'] != null ? (typeof d['cpm-v3'] === 'string' ? d['cpm-v3'] : JSON.stringify(d['cpm-v3'])) : JSON.stringify(d.player ? d : { phase: 'career', player: d });
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); const pg = await ctx.newPage(); await installCdnRoutes(pg); const pe = []; pg.on('pageerror', e => pe.push(String(e.message).slice(0, 120)));
  await pg.addInitScript(([v, r]) => { if (!sessionStorage.getItem('z4068')) { localStorage.clear(); localStorage.setItem('cpm-v3', v); localStorage.setItem('cpm-intro-seen', '1'); sessionStorage.setItem('z4068', '1'); } if (r) window.__CPM_NO_GZERO4032 = 1; }, [val, ROSSO]);
  await pg.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?filo=1`, { waitUntil: 'load', timeout: 120000 });
  try { await pg.locator('button').filter({ hasText: /^\s*Continua\b/i }).last().click({ timeout: 60000 }); } catch (e) {}
  await sleep(7000); const viste = []; let home = false;
  const guarda = async nome => { for (const k of [0, 1]) { const o = await pg.evaluate(scan); for (const x of o) viste.push({ nome, ...x }); await sleep(2000); } };
  home = await pg.evaluate(() => !!document.querySelector('.cpm-nav-bar') || /Adesso/i.test(document.body.innerText)); await guarda('home');
  for (const tab of ['Tu', 'Squadra', 'Affari', 'Adesso']) { const ok = await pg.evaluate(t => { const x = [...document.querySelectorAll('button')].find(b => (b.innerText || '').trim().toUpperCase() === t.toUpperCase() && b.getBoundingClientRect().width > 0 && !b.closest('.cpm-velo150')); if (x) x.click(); return !!x; }, tab); if (ok) { await sleep(1500); await guarda(tab); } }
  await ctx.close(); const u = new Map(); for (const v of viste) u.set(v.nome + v.t + v.dove, v); return { salv, home, orfani: [...u.values()], pe }; };
const R = []; for (let i = 0; i < SALV.length; i += 3) R.push(...await Promise.all(SALV.slice(i, i + 3).map(giro)));
await b.close(); srv.close();
for (const r of R) console.log(`${r.salv}: Home ${r.home ? 'si' : 'NO'} · orfani ${r.orfani.length}${r.orfani.length ? ' → ' + r.orfani.slice(0, 5).map(o => `«${o.t}» ${o.nome} ${o.dove}`).join(' | ') : ''}`);
const giudicati = R.every(r => r.home), tot = R.reduce((a, r) => a + r.orfani.length, 0), zeriHome = R.filter(r => r.orfani.some(o => o.t === '0')).length;
if (ROSSO) { const cade = giudicati && zeriHome >= 3; console.log(cade ? `ROSSO: CADE (come deve, «0» su ${zeriHome} salvataggi)` : `ROSSO: PASSA — il guardiano non vede lo «0» (${zeriHome})`); process.exit(cade ? 0 : 1); }
const ok = giudicati && tot === 0; console.log(ok ? 'VERDE: PASSA' : (giudicati ? 'VERDE: CADE' : 'VERDE: NON GIUDICATO (Home non raggiunta)')); process.exit(ok ? 0 : 1);
