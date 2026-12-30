#!/usr/bin/env node
/* [giro 3842 · PO-4069] GUARDIANO — I BAMBINI FUORI DALLO SCHERMO NON SI ANIMANO, QUELLI INQUADRATI CI SONO SEMPRE.
   COSA GIUDICA. Percorso vero (save-1541, formazioni, «Ingresso in campo»), 45 fotogrammi disegnati dell'ingresso. A ogni fotogramma, con la camera del
   disegno (onAfterRender di three, fuori dal gioco), si proiettano piedi, testa e fianchi di ogni bambino (radici con userData.entra3841):
   MANCATI (nel quadro ma spenti) = 0 e SPENTI almeno il 10% delle volte. Conta, non cronometra.
   BRACCIO CPM_ROSSO=1: __CPM_NO_G3842, nessuno si spegne e il guardiano deve fallire.   npm run bimbi-quadro-3842 */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const SAVE = fs.readFileSync(new URL('./fixtures/save-1541-sett35.json', import.meta.url), 'utf8');
const srv = await startServer(); const port = srv.address().port; const errs = [];
const AV = ['^.{0,3}I numeri li guardo a giugno$', 'Tienila per dopo', 'Tocca per continuare', '^Diplomatico', 'Siamo pronti', '^Continua', 'Vivi la Settimana', 'Avanza Settimana', 'Vedi le formazioni', 'Gioca la partita', '^Formazioni', 'Gioca vs', 'Salta la guida', 'Non ora', 'Rimanda a dopo', 'Ho capito']; // in ordine di precedenza
async function giro(rosso) {
  const b = await launchBrowser(); const ctx = await b.newContext({ viewport: { width: 384, height: 853 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const page = await ctx.newPage(); await installCdnRoutes(page); page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([s, r]) => {
    if (!sessionStorage.getItem('v3842')) { localStorage.clear(); localStorage.setItem('cpm-v3', s); sessionStorage.setItem('v3842', '1'); }
    if (r) window.__CPM_NO_G3842 = 1; const W = window.__W3842 = { fr: 0, tot: 0, spenti: 0, dentro: 0, mancati: 0, fatto: false }; let ult = -1, rad = null, v = null;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.Object3D || !T.WebGLRenderer) return; clearInterval(iv); v = new T.Vector3();
      T.Object3D.prototype.onAfterRender = function (rd, sc, cam) { try { if (W.fatto || !window.__TOC41 || !sc || !sc.isScene || !cam.isPerspectiveCamera || rd.info.render.frame === ult || rd.getRenderTarget() || document.querySelector('[data-cpm="attesa703"]') || rd.domElement.getBoundingClientRect().width < 300) return;
        ult = rd.info.render.frame; if (!rad || rad.sc !== sc) { rad = sc.children.filter(o => o.userData.entra3841); rad.sc = sc; } if (rad.length < 10) return; W.bimbi = rad.length; W.fr++;
        for (const r of rad) { const p = r.position; let q = false; for (const [x, y, z] of [[0, 0.05, 0], [0, 1.2, 0], [0.3, 0.7, 0], [-0.3, 0.7, 0], [0, 0.7, 0.3], [0, 0.7, -0.3]]) { v.set(p.x + x, p.y + y, p.z + z).project(cam); if (Math.abs(v.x) <= 1 && Math.abs(v.y) <= 1 && v.z > -1 && v.z < 1) q = true; }
          W.tot++; if (!r.visible) W.spenti++; if (q) { W.dentro++; if (!r.visible) W.mancati++; } }
        if (W.fr >= 45) W.fatto = true; } catch (e) { W.err = String(e.message); } }; }, 1);
  }, [SAVE, rosso]);
  let R = null, piu = '';
  try {
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
    const T0 = Date.now(); let montata = false;
    while (Date.now() - T0 < 150000) {
      const s = await page.evaluate(() => { const x = [...document.querySelectorAll('button,[role=button]')].find(e => /Ingresso in campo/i.test(e.innerText) && !/Gioca la partita/i.test(e.innerText) && e.getBoundingClientRect().width > 8), c = window.__CPM_HYPER_COMPILED74 === true;
        if (x && c) { window.__TOC41 = 1; x.click(); } return { f: !!x || !!window.__TOC41, c, t: window.__TOC41, p: window.__W3842.fatto }; }).catch(() => ({}));
      if (process.env.CPM_V) console.log(JSON.stringify(s)); if (s.p) break; montata = montata || !!s.f; if (s.t) piu = 'Ingresso in campo';
      if (!montata) piu = (await page.evaluate(src => { const RR = src.map(q => new RegExp(q, 'i')), altro = /(Indietro|Chiudi|Sostieni|PayPal|Segnala|Home|Menu)/i;
        const L = [...document.querySelectorAll('button,[role=button]')].filter(e => { if (e.disabled || e.closest('[data-pronta3441="attesa"]') || getComputedStyle(e).visibility === 'hidden') return false; const q = e.getBoundingClientRect(); if (q.width < 8 || q.height < 8) return false; e.scrollIntoView({ block: 'center' }); const z = e.getBoundingClientRect(), t = document.elementFromPoint(z.x + z.width / 2, z.y + z.height / 2); return !!t && (e === t || e.contains(t) || t.contains(e)); });
        const nome = e => (e.innerText || '').replace(/\s+/g, ' ').trim(); let x = null; for (const R of RR) { x = L.find(e => R.test(nome(e))); if (x) break; } x = x || L.find(e => nome(e).length > 5 && !altro.test(nome(e))) || L.find(e => /Chiudi/i.test(nome(e))); if (!x) return ''; x.click(); return nome(x).slice(0, 40); }, AV).catch(() => '')) || piu;
      if (process.env.CPM_V && piu) console.log('·', piu);
      if (/^Gioca vs/i.test(piu)) for (let k = 0; k < 20 && !(await page.evaluate(() => [...document.querySelectorAll('button')].some(e => /Gioca la partita|Vedi le formazioni/i.test(e.innerText)))); k++) await sleep(50);
      if (/Gioca la partita|Vedi le formazioni/i.test(piu) && !montata) for (let k = 0; k < 40 && !montata; k++) { await sleep(200); montata = await page.evaluate(() => [...document.querySelectorAll('button')].some(e => /Ingresso in campo/i.test(e.innerText) && !/Gioca la partita/i.test(e.innerText))).catch(() => false); }
      await sleep(montata ? 250 : 700);
    }
    R = await page.evaluate(() => window.__W3842);
  } catch (e) { piu = String(e.message).slice(0, 140); }
  await b.close(); return { ...(R || {}), piu };
}
const A = await giro(ROSSO); srv.close();
console.log(`\n=== BIMBI-QUADRO 3842 · ingresso in campo${ROSSO ? ' · BRACCIO ROSSO __CPM_NO_G3842' : ''} ===`);
for (const e of errs.slice(0, 3)) console.log('  ⚠ pageerror: ' + e);
if (!A.fatto || !A.dentro) { console.log(`  ingresso non misurato: ultimo tasto «${A.piu}» ${JSON.stringify(A)}`); console.log('\n❌ non giudicato'); process.exit(2); }
const q = Math.round(100 * A.spenti / A.tot);
console.log(`  ${A.fr} fotogrammi, ${A.bimbi} bambini · spenti fuori quadro ${q}% · nel quadro ${A.dentro}, di cui mancati ${A.mancati}`);
if (ROSSO) { if (q < 10) { console.log('\n✅ braccio rosso: fuori quadro si animano tutti e il guardiano fallisce'); process.exit(0); } console.log('\n❌ BRACCIO ROSSO VERDE: il guardiano non guarda'); process.exit(2); }
if (A.mancati || q < 10 || errs.length) { console.log('\n❌ ' + (A.mancati ? 'un bambino nel quadro non si vede' : 'i bambini fuori quadro si animano ancora')); process.exit(1); }
console.log('\n✅ fuori quadro fermi, nel quadro tutti presenti');
