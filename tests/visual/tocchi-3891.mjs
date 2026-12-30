#!/usr/bin/env node
/* [giro 3891 · PO-4118, Antonio 30/12 «molto spesso sulle schermate devo premere due volte per farlo scattare»] GUARDIANO: IL TOCCO VOLUTO SCATTA AL PRIMO COLPO.
   Dito vero (touchscreen) a 384x758 e 360x640. Il secondo tocco cade sullo stesso punto, dove intanto il tasto e' cambiato:
   A schermate vere: primi passi della carriera, il tasto in basso cambia scritta e 500 ms dopo che si vede riceve un solo tocco: deve arrivare;
   B banco: tasto nuovo visto da 500 ms → arriva; C visto da ~100 ms → assorbito (doppio tocco cieco);
   D filo principale fermo 1,2 s dopo il primo tocco, secondo tocco durante il fermo → assorbito; E interruttore ribattuto subito → scatta sempre.
   ROSSO --rosso (__CPM_NO_G3891, regola di prima: 1 s dal tocco): A, B ed E devono cadere (D dipende da quando il tocco viene consegnato). «Non giudicato» = rosso. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.argv.includes('--rosso'), cad = new Set(), ng = [];
const srv = await startServer(), b = await launchBrowser();
for (const [w, h] of [[384, 758], [360, 640]]) {
  const page = await b.newPage({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(page);
  page.on('pageerror', e => ng.push('errore: ' + String(e.message).slice(0, 120)));
  await page.addInitScript(r => { window.__CPM_GLB = false; window.__CPM_G2794 = 1; if (r) window.__CPM_NO_G3891 = 1; localStorage.setItem('cpm-intro-seen', '1');
    window.__arr = []; const D = () => document.documentElement ? document.documentElement.addEventListener('click', e => { const q = e.target.closest('button,[role=button]'); window.__arr.push(q ? q.innerText.replace(/\s+/g, ' ').trim() : ''); }, true) : setTimeout(D, 0); D(); }, ROSSO);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
  const cdp = await page.context().newCDPSession(page);
  const tocca = async p => { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [p] }); await sleep(40); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); };
  const giudica = (k, ok, t) => { if (!ok) cad.add(k); console.log(`  ${ok ? '✓' : '✗'} ${w}x${h} ${k} ${t}`); };
  /* A */ const arrivati = () => page.evaluate(() => window.__arr.slice());
  const posto = re => page.evaluate(s => { const x = [...document.querySelectorAll('button')].find(q => new RegExp(s, 'i').test(q.innerText || '') && q.getBoundingClientRect().height > 0 && !q.disabled); if (!x) return null; const r = x.getBoundingClientRect(); return { x: Math.round(r.x + r.width / 2), y: Math.round(r.bottom - 4) /* vicino al bordo basso: li' il tasto del passo dopo si sovrappone */ }; }, re);
  /* i primi passi della carriera: il tasto in basso resta li' e cambia scritta. Un tocco solo per ogni scritta, 500 ms dopo che si vede */
  for (let k = 0; k < 60 && !(await posto('nuova carriera')); k++) await sleep(500); await sleep(1200); const n0 = await posto('nuova carriera'); if (n0) await tocca(n0); await sleep(2500);
  const c = await posto('^piacere mio'), sotto = () => page.evaluate(p => { const e = p && document.elementFromPoint(p.x, p.y), q = e && e.closest('button'); return q && !q.disabled ? q.innerText.replace(/\s+/g, ' ').trim() : ''; }, c); const passi = [];
  for (let k = 0; c && k < 6; k++) { const t = await sotto(); if (!t) break; await page.evaluate(() => { window.__arr.length = 0; }); await tocca(c);
    const cambiato = await page.waitForFunction(([p, t]) => { const nm = document.querySelector('#cpm-nome401'); if (nm && !nm.value) { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(nm, 'Marco Ferrara'); nm.dispatchEvent(new Event('input', { bubbles: true })); } const e = document.elementFromPoint(p.x, p.y), q = e && e.closest('button'); return q && !q.disabled && q.innerText.replace(/\s+/g, ' ').trim() !== t; }, [c, t], { timeout: 5000, polling: 'raf' }).then(() => true, () => false);
    passi.push([t, (await arrivati()).includes(t)]); if (!cambiato) break; await sleep(500); }
  if (passi.length < 2) ng.push(`${w}x${h} A: troppo pochi passi ${JSON.stringify(passi)}`); else giudica('A', passi.every(x => x[1]), `primi passi, un tocco per tasto: ${passi.map(x => `«${x[0]}» ${x[1] ? 'arriva' : 'PERSO'}`).join(' · ')}`);
  /* banco */
  await page.evaluate(() => { const d = document.createElement('div'); d.id = 'b3891'; d.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:#123'; document.body.appendChild(d);
    window.__banco = (fermo, sw) => { window.__arr.length = 0; d.innerHTML = ''; const mk = t => { const x = document.createElement('button'); x.textContent = t; x.style.cssText = 'position:absolute;left:60px;top:200px;width:200px;height:60px'; return x; }; const u = mk(sw ? 'Suono 0' : 'Uno');
      if (sw) { u.setAttribute('aria-pressed', 'false'); let n = 0; u.onclick = () => { u.textContent = 'Suono ' + (++n); }; } else u.onclick = () => { const t = performance.now(); while (performance.now() - t < fermo); d.replaceChild(mk('Due'), u); }; d.appendChild(u); }; });
  const P = { x: 160, y: 230 };
  const due = async (fermo, ms) => { await sleep(3200); await page.evaluate(f => window.__banco(f), fermo); await sleep(100); await tocca(P); await sleep(ms); await tocca(P); await sleep(fermo + 500); return arrivati(); };
  let a = await due(0, 560); giudica('B', a.includes('Due'), `tasto visto da ~500 ms: ${JSON.stringify(a)}`);
  a = await due(0, 100); giudica('C', a.includes('Uno') && !a.includes('Due'), `tasto visto da ~100 ms: ${JSON.stringify(a)}`);
  await sleep(3200); await page.evaluate(() => window.__banco(1200)); await sleep(100);
  { const inv = async (type, ts, tp) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: tp }).catch(() => {}); /* senza attendere la risposta: durante il fermo la pagina non risponde */
    tocca(P).catch(() => {}); await sleep(900); inv('touchStart', 0, [P]); await sleep(30); inv('touchEnd', 0, []); await sleep(2000); a = await arrivati(); giudica('D', a.includes('Uno') && !a.includes('Due'), `tocco durante il fermo di 1,2 s: ${JSON.stringify(a)}`); }
  await sleep(3200); await page.evaluate(() => window.__banco(0, true)); await sleep(100); for (let k = 0; k < 4; k++) { await tocca(P); await sleep(200); } await sleep(300); a = await arrivati(); giudica('E', a.length === 4, `interruttore toccato 4 volte: ${JSON.stringify(a)}`);
  await page.close();
}
await b.close(); srv.close(); ng.forEach(x => console.log('  non giudicato: ' + x));
const ok = !ng.length && (ROSSO ? ['A', 'B', 'E'].every(k => cad.has(k)) && !cad.has('C') : !cad.size);
console.log(ok ? `✅ PASS tocchi-3891 ${ROSSO ? 'ROSSO: cadono ' + [...cad].join(' ') : 'VERDE'}` : `❌ FAIL tocchi-3891 ${ROSSO ? 'ROSSO' : 'VERDE'} (caduti: ${[...cad].join(' ') || 'nessuno'})`); process.exit(ok ? 0 : 1);
