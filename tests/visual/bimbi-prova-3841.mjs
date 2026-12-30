#!/usr/bin/env node
/* [giro 3841 · PO-4068] GUARDIANO — AL PRIMO FOTOGRAMMA DELL'INGRESSO NON SI DISEGNA NIENTE PER LA PRIMA VOLTA.
   DA DOVE VIENE. I bambini per mano ai calciatori si accendono quando si scopre l'ingresso: nella prova dei materiali erano nascosti e venivano
   saltati, cosi' il primo fotogramma durava 1,6-1,8 s (banco), proprio dove partono le colonne di fuoco.
   COSA GIUDICA. Percorso vero (save-1541, formazioni, «Ingresso in campo»): ogni disegno vero (non i carichi a zero triangoli) annota il suo
   programma grafico (onAfterRender di three, fuori dal gioco). Al primo fotogramma dell'ingresso i programmi mai disegnati prima devono essere <= 1.
   Conta, non cronometra. BRACCIO CPM_ROSSO=1: __CPM_NO_G3841, i bambini tornano nuovi (>= 4) e il guardiano deve fallire.   npm run bimbi-prova-3841 */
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
    if (!sessionStorage.getItem('v3841')) { localStorage.clear(); localStorage.setItem('cpm-v3', s); sessionStorage.setItem('v3841', '1'); }
    if (r) window.__CPM_NO_G3841 = 1; const W = window.__W3841 = { prima: 0, nuovi: [], fatto: false }, visti = new Set(); let tela = null;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.Object3D || !T.WebGLRenderer) return; clearInterval(iv);
      T.Object3D.prototype.onAfterRender = function (rd, sc, cam, geo, mat) { try { if (W.fatto || !mat || (geo && geo.drawRange && geo.drawRange.count === 0)) return; const q = rd.properties.get(mat), pg = q.currentProgram || q.program; if (!pg) return; const k = pg.id;
        const via = window.__TOC41 && !document.querySelector('[data-cpm="attesa703"]') && rd.domElement.isConnected && rd.domElement.getBoundingClientRect().width > 300 && !rd.getRenderTarget() && !rd.getScissorTest();
        if (via) { if (!tela) { tela = rd; W.prima = visti.size; W.cop = window.__CPM_HYPER_COMPILED74 === true; requestAnimationFrame(() => { W.fatto = true; }); } if (tela === rd && !visti.has(k)) W.nuovi.push(this.name || mat.type); }
        visti.add(k); } catch (e) { W.err = String(e.message); } }; }, 1);
  }, [SAVE, rosso]);
  let R = null, piu = '';
  try {
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
    const T0 = Date.now(); let montata = false;
    while (Date.now() - T0 < 150000) {
      const s = await page.evaluate(() => { const x = [...document.querySelectorAll('button,[role=button]')].find(e => /Ingresso in campo/i.test(e.innerText) && !/Gioca la partita/i.test(e.innerText) && e.getBoundingClientRect().width > 8), c = window.__CPM_HYPER_COMPILED74 === true;
        if (x && c) { window.__TOC41 = 1; x.click(); } return { f: !!x || !!window.__TOC41, c, t: window.__TOC41, p: window.__W3841.fatto }; }).catch(() => ({}));
      if (process.env.CPM_V) console.log(JSON.stringify(s)); if (s.p) break; montata = montata || !!s.f; if (s.t) piu = 'Ingresso in campo';
      if (!montata) piu = (await page.evaluate(src => { const RR = src.map(q => new RegExp(q, 'i')), altro = /(Indietro|Chiudi|Sostieni|PayPal|Segnala|Home|Menu)/i;
        const L = [...document.querySelectorAll('button,[role=button]')].filter(e => { if (e.disabled || e.closest('[data-pronta3441="attesa"]') || getComputedStyle(e).visibility === 'hidden') return false; const q = e.getBoundingClientRect(); if (q.width < 8 || q.height < 8) return false; e.scrollIntoView({ block: 'center' }); const z = e.getBoundingClientRect(), t = document.elementFromPoint(z.x + z.width / 2, z.y + z.height / 2); return !!t && (e === t || e.contains(t) || t.contains(e)); });
        const nome = e => (e.innerText || '').replace(/\s+/g, ' ').trim(); let x = null; for (const R of RR) { x = L.find(e => R.test(nome(e))); if (x) break; } x = x || L.find(e => nome(e).length > 5 && !altro.test(nome(e))) || L.find(e => /Chiudi/i.test(nome(e))); if (!x) return ''; x.click(); return nome(x).slice(0, 40); }, AV).catch(() => '')) || piu;
      if (process.env.CPM_V && piu) console.log('·', piu);
      if (/^Gioca vs/i.test(piu)) for (let k = 0; k < 20 && !(await page.evaluate(() => [...document.querySelectorAll('button')].some(e => /Gioca la partita|Vedi le formazioni/i.test(e.innerText)))); k++) await sleep(50);
      if (/Gioca la partita|Vedi le formazioni/i.test(piu) && !montata) for (let k = 0; k < 40 && !montata; k++) { await sleep(200); montata = await page.evaluate(() => [...document.querySelectorAll('button')].some(e => /Ingresso in campo/i.test(e.innerText) && !/Gioca la partita/i.test(e.innerText))).catch(() => false); }
      await sleep(montata ? 250 : 700);
    }
    R = await page.evaluate(() => window.__W3841);
  } catch (e) { piu = String(e.message).slice(0, 140); }
  await b.close(); return { ...(R || {}), piu };
}
const A = await giro(ROSSO); srv.close();
console.log(`\n=== BIMBI-PROVA 3841 · ingresso in campo${ROSSO ? ' · BRACCIO ROSSO __CPM_NO_G3841' : ''} ===`);
for (const e of errs.slice(0, 3)) console.log('  ⚠ pageerror: ' + e);
if (!A.fatto || A.prima < 30) { console.log(`  ingresso non arrivato: ultimo tasto «${A.piu}» ${JSON.stringify(A)}`); console.log('\n❌ non giudicato'); process.exit(2); }
const n = A.nuovi.length;
console.log(`  programmi gia' disegnati prima: ${A.prima} · nuovi al primo fotogramma: ${n}${n ? ' (' + A.nuovi.join(', ') + ')' : ''}`);
if (ROSSO) { if (n >= 4) { console.log('\n✅ braccio rosso: i bambini si disegnano li\' per la prima volta e il guardiano fallisce'); process.exit(0); } console.log('\n❌ BRACCIO ROSSO VERDE: il guardiano non guarda'); process.exit(2); }
if (n > 1 || errs.length) { console.log('\n❌ il primo fotogramma dell\'ingresso prepara ancora materiali nuovi'); process.exit(1); }
console.log('\n✅ al primo fotogramma dell\'ingresso e\' tutto gia\' pronto');
