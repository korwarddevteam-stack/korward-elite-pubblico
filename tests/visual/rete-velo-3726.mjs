#!/usr/bin/env node
/* [giro 3726 · PO-3953] RETE: CON LA CAUSA DEL 3705 RIACCESA (rosso 3705+3623) IL VELO SOPRA LA PARTITA CHE DISEGNA SI TOGLIE DA SOLO (__CPM_RETE3707). Rosso __CPM_NO_G3726. Derivato da partita-coperta-3705.
   Si apre una partita mentre un'altra scena sta preparando i suoi corpi (_TIENI1521 tenuto alto durante il montaggio: e' cio' che fa una scena montata in anticipo) e si controlla:
     A · la partita non si copre mai col velo delle scene · B · dopo i primi disegni «Ci siamo quasi» non c'e' piu' · C · nessuna attesa resta nel conto comune
     D · la luce dello stadio e' stata disegnata (senza, la prova non vale niente) · E · nessun errore di pagina
   Uso: npm run partita-coperta-3705 (verde e rosso) · CPM_ROSSO=1 solo il rosso (__CPM_NO_G3705): partita coperta, schermata ancora li' 20 s dopo, attesa nel conto. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser(), ko = [], ok = (l, c, t) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + t); };
async function giro(rosso) {
  const pg = await b.newPage({ viewport: { width: 412, height: 915 } }), pe = []; await installCdnRoutes(pg); pg.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await pg.addInitScript(r => { Object.assign(window, { __CPM_GLB: true, __CPM_PRESENT: 1, __CPM_QUAL1632: 'piena', __CPM_NO_G3705: 1, __CPM_NO_G3623: 1, __CPM_RETE3707: 1 }, r ? { __CPM_NO_G3726: 1 } : {});
    let W; const S = window.__S3705 = { fuori: 0, su: 0 };
    Object.defineProperty(window, '__CPM_W3587', { configurable: true, get: () => W, set: v => { W = v; if (S.su) return; S.su = 1; _TIENI1521++;/* l'altra scena comincia a preparare i corpi */
      const O = THREE.Scene.prototype; const iv = setInterval(() => { const r = window.__CPM_R3707; if (r && !r.__s3705) { r.__s3705 = 1; const R = r.setRenderTarget.bind(r); r.setRenderTarget = t => { if (t && t.width === 896) S.fuori++; return R(t); }; }
        if (W.fine) { clearInterval(iv); _TIENI1521--; S.su = 2; } }, 0); } }); }, rosso);
  openMatch(pg, srv.address().port, { skipLoadAll: true, name: 'Coperta' }).catch(() => {});
  const leggi = () => pg.evaluate(() => { const r = window.__CPM_R3707, V = r && r.__velo1029; return { su: window.__S3705 && window.__S3705.su, fuori: window.__S3705 && window.__S3705.fuori, n: r ? r.__n3707 | 0 : 0, velo: !!(V && V.velato), nero: !!(r && /brightness\(0\)/.test(r.domElement.style.filter)), att: r && r.domElement.parentElement ? r.domElement.parentElement.querySelectorAll('[data-att2756]').length : 0, conto: _VELATI1029, log: ((window.__CPM_G3707 || {}).log || []).map(x => x.perche + '@' + x.fase), fase: window.__CPM_PHASE ? window.__CPM_PHASE() : '-' }; }).catch(() => ({}));
  const t0 = Date.now(); let v = {}, mai = false; while (Date.now() - t0 < 150000) { await sleep(500); v = await leggi(); mai = mai || v.velo; if (v.su === 2 && v.n > 12) break; }
  await sleep(20000); v = await leggi(); mai = mai || v.velo; await pg.close(); return { ...v, mai, pe }; }
let ec = 1;
try {
  if (process.env.CPM_ROSSO !== '1') { const v = await giro(false); ok('A', v.n > 12 && v.mai && !v.velo && !v.nero, `disegni ${v.n}, coperta all'inizio ${v.mai} (deve), coperta alla fine ${v.velo}, tela nera ${v.nero}, fase ${v.fase}`); ok('B', v.att === 0, `schermate d'attesa ${v.att}`); ok('L', v.log.some(x => /velo sopra/.test(x)), `diario ${JSON.stringify(v.log)}`); ok('M', !v.log.some(x => /^(disegno fermo|grafica persa|attesa infinita)/.test(x)), 'niente rimonta ne\' campo 2D'); ok('D', v.fuori > 0, `luce dello stadio ${v.fuori}`); ok('E', !v.pe.length, `errori ${JSON.stringify(v.pe)}`); }
  const verde = !ko.length, r = await giro(true), giusto = r.velo && r.nero && r.att > 0 && r.conto > 0; console.log(`  ${giusto ? '✓' : '✗'} rosso · dopo ${r.n} disegni, coperta ${r.velo}, tela nera ${r.nero}, schermate d'attesa ${r.att}, attese nel conto ${r.conto}, fase ${r.fase}`);
  ec = verde && giusto ? 0 : 1; console.log(`${ec ? 'FAIL ' + ko : 'PASS'} il velo sopra la partita si toglie da solo`);
} catch (e) { console.log('FAIL errore della sonda: ' + String(e.message).slice(0, 300)); }
await b.close(); srv.close(); process.exit(ec);
