#!/usr/bin/env node
/* [giro 2483 · PO-2710] GUARDIANO «una scena finita non resta in memoria», sul percorso vero e sulle scene fuori campo.
   Misura sempre con la raccolta forzata (due HeapProfiler.collectGarbage) e conta le THREE.Scene vive con Runtime.queryObjects
   in un gruppo di oggetti RILASCIATO subito (senza rilascio la console di DevTools tiene vive le scene contate: trappola del giro 2482).
   A · scene fuori campo: ogni famiglia registrata in SCENE2569 (fino a CPM_CHIAVI2483 chiavi per famiglia, predefinito 2) e la notte
       prima della finale (Notte2804) si aprono e si chiudono due volte; dopo ogni chiusura le scene vive devono tornare quelle di prima.
   B · percorso vero: dal salvataggio fixtures/carriera-2483.json il robot gioca CPM_PARTITE2483 partite (predefinito 2) con tocchi
       veri, senza ?cpmtest, a 2x; nella Home dopo ogni partita nessuna scena viva e heap sotto CPM_MB2483 MB (predefinito 260).
   Rosso: CPM_ROSSO=1 accende window.__CPM_NO_G2482 (testimoni non spogliati, ascoltatori non staccati): il guardiano deve cadere.
         CPM_ROSSO=3463 (parte B) accende window.__CPM_NO_G3463: il modello condiviso tiene la scena della partita.
         [giro 3843] insieme a __CPM_NO_G3719: dal 3719 la controluce veste copie e non piu' il modello condiviso, e il rosso da solo non cadeva piu'.
   CPM_PARTE2483=A|B per una parte sola.
   [giro 3796] CPM_STAGIONE2483=1 (parte B, sonda): si gioca senza mai ricaricare finche' non cambia la stagione (tetto CPM_PASSI2483 passi), si
   stampano anche nodi, ascoltatori e memoria del processo; CPM_SOLO2483=1 partite a soli salienti. */
const STAG3796 = !!process.env.CPM_STAGIONE2483;
import fs from 'fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '3463' ? 3463 : process.env.CPM_ROSSO === '1', PARTE = process.env.CPM_PARTE2483 || 'AB';
const ATT = +(process.env.CPM_ATTESA2483 || 20000), KMAX = +(process.env.CPM_CHIAVI2483 || 2), NM = +(process.env.CPM_PARTITE2483 || (process.env.CPM_STAGIONE2483 ? 60 : 2)), MB = +(process.env.CPM_MB2483 || 260);
const guai = []; const ok = (c, t) => { console.log((c ? '  ok   ' : '  ROSSO ') + t); if (!c) guai.push(t); };
let SAVE = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
if (process.env.CPM_SOLO2483) { const o = JSON.parse(SAVE); (o.player || o).modoPartita903 = 'solo'; SAVE = JSON.stringify(o); }
const srv = await startServer(), b = await launchBrowser(), port = srv.address().port;
async function pagina(url) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(([s, r]) => { if (r === 3463) { window.__CPM_NO_G3463 = 1; window.__CPM_NO_G3719 = 1; } else if (r) window.__CPM_NO_G2482 = 1; try { localStorage.setItem('cpm-match-speed', '2'); } catch (e) {}
    if (!sessionStorage.getItem('i2483')) { localStorage.setItem('cpm-v3', s); sessionStorage.setItem('i2483', '1'); } }, [SAVE, ROSSO]);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html${url}`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 120000 });
  const cdp = await ctx.newCDPSession(page);
  const conta = async (proto) => { const pr = await cdp.send('Runtime.evaluate', { expression: proto, objectGroup: 'g2483' }); let n = -1;
    if (pr.result.objectId) { const q = await cdp.send('Runtime.queryObjects', { prototypeObjectId: pr.result.objectId, objectGroup: 'g2483' });
      n = (await cdp.send('Runtime.callFunctionOn', { objectId: q.objects.objectId, functionDeclaration: 'function(){return this.length}', returnByValue: true })).result.value; }
    return n; };
  const mis = async () => { await cdp.send('HeapProfiler.collectGarbage'); await sleep(300); await cdp.send('HeapProfiler.collectGarbage');
    const mb = await page.evaluate(() => Math.round(performance.memory.usedJSHeapSize / 1048576));
    const sc = await conta('THREE.Scene.prototype'), rn = await conta('THREE.WebGLRenderer.prototype');
    await cdp.send('Runtime.releaseObjectGroup', { objectGroup: 'g2483' }); return { mb, sc, rn }; };
  return { ctx, page, pe, mis };
}
/* ---------- A: scene fuori campo ---------- */
if (PARTE.includes('A')) {
  console.log('A · scene fuori campo' + (ROSSO ? ' (rosso)' : ''));
  const { ctx, page, pe, mis } = await pagina('?cpmtest=1');
  await page.addInitScript(() => { window.__CPM_SCENE2569 = 1; });
  await page.waitForFunction(() => !!window.__CPM_P2569, null, { timeout: 90000 });
  const elenco = await page.evaluate((K) => { const S = eval('SCENE2569'), out = []; for (const [fam, F] of Object.entries(S)) Object.keys(F.chiavi).slice(0, K).forEach(k => out.push([fam, k]));
    try { if (typeof eval('Notte2804') === 'function') out.push(['notte2804', 'final']); } catch (e) {} return out; }, KMAX);
  const apri = (fam, k) => page.evaluate(([fam, k, s]) => { const p = JSON.parse(s).player, h = React.createElement; window.__fin2483 = 0;
    let e = document.getElementById('banco2483'); if (e) { e._r.unmount(); e.remove(); } e = document.createElement('div'); e.id = 'banco2483'; document.body.appendChild(e); e._r = ReactDOM.createRoot(e);
    const fine = () => { window.__fin2483 = 1; };
    if (fam === 'notte2804') { const N = eval('Notte2804'); e._r.render(h(N, { n: { variante: 0, torneo: 'Coppa', stanza: 0 }, player: p, onFine: fine })); }
    else e._r.render(h(window.__CPM_P2569.Scelta, { sc: { fam, k, variante: 0, tipo: k.replace(/\d+$/, ''), liv: 2 }, player: p, onFine: fine })); }, [fam, k, SAVE]);
  const chiudi = () => page.evaluate(() => { const e = document.getElementById('banco2483'); if (e) { e._r.unmount(); e.remove(); } });
  await sleep(1500); const base = await mis(); console.log(`  base: ${base.mb} MB · scene ${base.sc} · renderer ${base.rn}`);
  let aperte = 0, prima = null, dopo1 = null;
  for (let giro = 1; giro <= 2; giro++) { if (giro === 2) dopo1 = await mis(); for (const [fam, k] of elenco) {
    await apri(fam, k);
    const t0 = Date.now(); let r3 = 0; while (Date.now() - t0 < 20000) { r3 = await page.evaluate(() => document.querySelectorAll('#banco2483 canvas').length); if (r3) break; await sleep(250); }
    await sleep(r3 ? 4000 : 500); if (r3) aperte++;
    const den = await mis(); await chiudi(); await sleep(600); let m = await mis();
    const attese = () => page.evaluate(() => { const R = eval('TESTE470').rit; return Object.keys(R).filter(k => R[k] && !R[k].ok).length; });
    for (let t = 0; m.sc > base.sc && t < ATT; t += 2000) { await sleep(2000); m = await mis(); }
    const pend = await attese();
    console.log(`  ${giro}° ${fam}.${k}: tela ${r3 ? 'si' : 'no'} · aperta scene ${den.sc} · chiusa ${m.mb} MB scene ${m.sc} renderer ${m.rn} · volti in cottura ${pend}`);
    ok(m.sc <= base.sc, `${giro}° ${fam}.${k}: chiusa, scene vive ${m.sc} (base ${base.sc})`);
    if (giro === 1 && !prima) prima = m;
    if (process.env.SNAP2483 && giro === 1 && fam === (process.env.SNAPFAM2483 || 'tensione') && m.sc > base.sc && !global.__sn) { global.__sn = 1; const c = await page.context().newCDPSession(page); const ws = fs.createWriteStream(process.env.SNAP2483);
      c.on('HeapProfiler.addHeapSnapshotChunk', e => ws.write(e.chunk)); await c.send('HeapProfiler.takeHeapSnapshot', { reportProgress: false }); await new Promise(r => ws.end(r)); console.log('  istantanea scritta'); }
  } }
  const fin = await mis();
  ok(aperte >= elenco.length, `scene 3D davvero aperte: ${aperte} su ${elenco.length * 2}`);
  ok(fin.mb - dopo1.mb <= 20, `heap: il secondo giro di scene aggiunge ${fin.mb - dopo1.mb} MB (${dopo1.mb} → ${fin.mb}, tetto +20; base ${base.mb}, il primo giro riempie le cache di volti e modelli)`);
  ok(!pe.length, 'nessun errore di pagina' + (pe.length ? ': ' + pe[0] : ''));
  await ctx.close();
}
/* ---------- B: percorso vero ---------- */
if (PARTE.includes('B')) {
  console.log('B · percorso vero, ' + NM + ' partite' + (ROSSO ? ' (rosso)' : ''));
  const { ctx, page, pe, mis } = await pagina('');
  await sleep(1500);
  const tasti = () => page.evaluate((stag) => [...document.querySelectorAll('button,[role=button]')].filter(e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width >= 8 && r.height >= 8 && c.visibility !== 'hidden' && c.display !== 'none' && !e.disabled
      && !(stag && r.top >= 0 && r.bottom <= innerHeight && (() => { const q = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return !(q && (q === e || e.contains(q) || q.contains(e))); })()); })/* [giro 3796] nella stagione intera i tasti coperti da una finestra non contano */
    .map(e => (e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 60)).filter(t => t && !/^([\d,]+×|⏸|II|🔊|ℹ️ Crediti|HOME|RIVEDI INTRO|IMPORTA|OPZIONI|← Home|Fine st\.)$/.test(t)), true/* [dopo 3925] sempre: i tasti coperti da una finestra facevano girare il robot a vuoto per minuti */);/* [giro 2921] «Fine st.» apre la simulazione fino a fine stagione: non e' una partita giocata */
  const testo = () => page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 4000));
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  /* [giro 3085] la maniglia si libera a fine tocco: tenuta, la sonda stessa lascia vive le schermate chiuse (~5.000 nodi a partita) */
  const tap = async (t) => { const M = {}; const r = await tap0(t, M).catch(() => false); if (M.h) await M.h.dispose().catch(() => {}); return r; };
  const tap0 = async (t, M) => { const h = M.h = await page.evaluateHandle((t) => [...document.querySelectorAll('button,[role=button]')].find(e => { const r = e.getBoundingClientRect(); return r.width > 8 && r.height > 8 && !e.disabled && (e.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 60) === t; }) || null, t);
    const el = h.asElement(); if (!el) return false; await el.scrollIntoViewIfNeeded().catch(() => {}); await sleep(120); const bb = await el.boundingBox(); if (!bb) return false;
    const cx = bb.x + bb.width / 2, cy = bb.y + bb.height / 2; const cop = await page.evaluate(([x, y, e]) => { const q = document.elementFromPoint(x, y); return !(q && (q === e || e.contains(q) || q.contains(e))); }, [cx, cy, el]).catch(() => true);
    if (cop) return false; await page.mouse.click(cx, cy); return true; };
  page.on('popup', p => p.close().catch(() => {}));/* [giro 3608] il robot puo' toccare un link esterno (sostieni): la finestra nuova metteva il gioco in pausa e la seconda partita non finiva mai */
  /* [dopo 3925] il tasto della gara viene prima di «Torna alla home», che ora sta nella stessa schermata: il robot rientrava nella Home e saltava la partita */
  const PRIO = [/^gioca la partita/i, /Tocca per chiudere/i, /RISULTATI PROVINO|Torna alla Home/i, /^CONTINUA →/, /GIOCA VS|^VIVI LA SETTIMANA|Vivi la settimana|AVANZA SETTIMANA|AVANZA \(INFORTUNATO\)/i, /Rischio|Sicura|Poco rischio/i, /^(inizia|continua|avanti|conferma|ok|ho capito|capito|vai|salta|chiudi|firma|accetta)/i,
    /gioca la partita|vedi le formazioni|ingresso in campo|calcio d.inizio|fischio/i, /vai al prossimo momento|prossimo momento/i, /continua|prosegui|avanti|fine|torna|chiudi|ok|capito|saltare|salta/i];
  const cnt = {}; let settW = '', last = '', same = 0, partite = 0, ff = false, home = false, misure = [];
  for (let i = 0; i < +(process.env.CPM_PASSI2483 || (STAG3796 ? 9000 : 1400)) && misure.length < NM; i++) {
    const t = await testo(), sig = t.slice(0, 160); if (sig === last) same++; else { same = 0; last = sig; }
    { const w = (t.match(/Sett\. \d+|G\. \d+\/\d+/g) || []).join(); if (w && w !== settW) { settW = w; for (const k in cnt) delete cnt[k]; } }/* [giro 2923] i tocchi si contano per settimana: contati su tutta la corsa, dopo qualche settimana i tasti della Home erano esauriti e il robot si fermava (azzerarli a ogni schermata lo faceva rimbalzare fra due schermate) */
    /* [giro 3465] la figurina aperta dal tasto col ruolo («67 ATT») copre la Home e si chiude toccandola: non e' un tasto, il robot restava fermo li' */
    if (/Tocca per chiudere/i.test(t)) { const c = await page.evaluate(() => { const e = [...document.querySelectorAll('div,span,p')].filter(x => /^Tocca per chiudere$/i.test((x.innerText || '').trim())).pop(); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }); if (c) { await page.mouse.click(c[0], c[1]); await sleep(900); if (same < 8) continue; } }
    if (STAG3796) { const s = await page.evaluate(() => { try { const p = JSON.parse(localStorage.getItem('cpm-v3')).player; return [p.season | 0, p.week | 0]; } catch (e) { return null; } });
      if (s) { global.__st3796 = global.__st3796 || s[0]; if (s[0] > global.__st3796) { console.log(`  stagione finita (passo ${i}, ${misure.length} partite)`); break; } } }
    if (/Segnala un problema/.test(t)) { await page.keyboard.press('Escape').catch(() => {}); await tap('×'); await sleep(500); continue; }
    /* [dopo 3925] con «Il filo» la fine gara e la Home non scrivono piu' «FISCHIO FINALE» e «GIOCA VS» in maiuscolo: il robot giocava una partita dopo l'altra senza mai misurare */
    const fine25 = /FISCHIO FINALE/i.test(t) || /Tutti i dettagli ›/.test(t);
    if (fine25 && !ff) { ff = true; partite++; home = true; console.log(`  fischio della ${partite}ª partita (passo ${i})`); } if (!fine25) ff = false;
    if (home && (/GIOCA VS|VIVI LA SETTIMANA/i.test(t) || /St\. \d+ · G\. \d+/.test(t)) && !fine25) { await sleep(1500);
      /* [giro 3057] una scena 3D ancora APERTA sopra la Home (zona mista del giro 2048, istantanea: tenuta da __CPM_ZM2048, tolto solo alla chiusura) non e'
         una scena finita: il robot va avanti, e si misura quando nella pagina non c'e' piu' una tela WebGL. Tetto 60 passi, poi si misura comunque. */
      if ((global.__ap3057 = (global.__ap3057 | 0) + 1) <= 60 && await page.evaluate(() => [...document.querySelectorAll('canvas')].some(c => { if (c.closest('[data-pronta3441="attesa"]')) return false;/* [giro 3796] una scena preparata di nascosto non e' aperta */ const r = c.getBoundingClientRect(); if (r.width < 100 || r.height < 100) return false; try { return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } }))) { if (global.__ap3057 === 1) console.log('  scena 3D ancora aperta sopra la Home: si misura quando e\' chiusa'); }
      else { home = false; global.__ap3057 = 0;
      /* lo smontaggio della partita e' rimandato a passi (giro 219, __CPM_SMONTA219): si aspetta che finisca, al massimo 30 s, e si dice quanto */
      const tS = Date.now(); while (Date.now() - tS < 30000 && await page.evaluate(() => typeof window.__CPM_SMONTA219 === 'function')) await sleep(250);
      const sm = await page.evaluate(() => ({ ancora: typeof window.__CPM_SMONTA219 === 'function', fatti: window.__CPM_SMONTATO219 | 0 }));
      console.log(`  smontaggio rimandato: ${sm.ancora ? 'ANCORA IN CORSO dopo 30 s' : 'finito'} (attesa ${((Date.now() - tS) / 1000).toFixed(1)} s, smontaggi ${sm.fatti})`);
      ok(!sm.ancora, `smontaggio della ${partite}ª partita finito entro 30 s nella Home`);
      /* [giro 3033] una scena MONTATA in questo momento (la zona mista dell'intervista si apre da sola nella Home) e' viva per forza e non e' un residuo: si conta a parte.
         Misurato con l'istantanea: la scena rimasta era quella di __CPM_ZM2048, che lo smontaggio azzera, quindi ancora a schermo */
      /* [giro 3463] lo spogliatoio appena chiuso resta vivo pochi secondi (istantanea presa subito dopo: gia' libero): un residuo vero e' una scena ancora viva dopo 40 s.
         Il tempo aspettato si stampa. */
      /* [giro 3790] le scene PREPARATE dietro la Home (3441) sono vive apposta: si leggono dal registro del gioco (_PR3441, non ancora aperte e con la loro tela) e si contano a
         parte, coi nomi. Chi e' a schermo si conta solo se non e' una di quelle. Un residuo e' quello che avanza. */
      const vive = () => page.evaluate(() => { const P = typeof _PR3441 === 'undefined' ? [] : [..._PR3441].filter(([, q]) => !q.preso && q.el && q.el.querySelector('canvas'));
        return { pronte: P.map(x => x[0]), aperte: [...document.querySelectorAll('[data-cpm-scena]')].filter(e => e.isConnected && e.querySelector('canvas') && !P.some(([, q]) => q.el.contains(e))).map(e => e.dataset.cpmScena) }; });
      let m = { ...await mis(), ...await vive() }; const t63 = Date.now(); while (m.sc > m.aperte.length + m.pronte.length && Date.now() - t63 < 40000) { await sleep(5000); m = { ...await mis(), ...await vive() }; } if (Date.now() - t63 > 1000) console.log(`  scene di troppo alla prima misura: ${m.sc > m.aperte.length + m.pronte.length ? 'restano' : 'liberate'} dopo ${((Date.now() - t63) / 1000).toFixed(0)} s`);
      /* [giro 3843 · PO-4070] LA PARTITA APPENA FINITA LASCIA LA MEMORIA QUALCHE SECONDO DOPO IL SUO ULTIMO PASSO. MISURATO (pulizia forzata ogni secondo): 128+127 MB per 3 s
         dopo il ritorno nella Home, ancora 124+127 (251) subito dopo «smontaggio finito», 68+96 (164) un secondo dopo. Chi leggeva in quell'attimo segnava 251-257 (giri 3796 e 3797).
         Una lettura entro 60 MB dal tetto si rifa' ogni 2 s per 20 s: una memoria trattenuta davvero e' ancora li' e resta rossa. Il tetto non cambia. */
      if (m.mb > MB - 60) { const p43 = m.mb, t43 = Date.now(); while (m.mb > MB - 60 && Date.now() - t43 < 20000) { await sleep(2000); const n43 = await mis(); if (n43.mb < m.mb) m.mb = n43.mb; }
        console.log(`  prima lettura ${p43} MB, ${m.mb > MB - 60 ? 'resta a' : 'scesa a'} ${m.mb} dopo ${((Date.now() - t43) / 1000).toFixed(0)} s`); }
      misure.push(m); m.tela = await page.evaluate(() => { try { return ((_TELA1741 && _TELA1741._listeners && _TELA1741._listeners.dispose) || []).length; } catch (e) { return -1; } }); if (STAG3796) { const c = await page.context().newCDPSession(page); await c.send('Performance.enable'); const M = Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map(x => [x.name, x.value])); await c.detach();
        const { execSync } = await import('child_process'); let rss = 0; try { rss = Math.round(+execSync("ps -eo rss,args | grep -- '--type=renderer' | grep -v grep | sort -rn | head -1 | awk '{print $1}'").toString() / 1024); } catch (e) {}
        const st = await page.evaluate(() => { try { const p = JSON.parse(localStorage.getItem('cpm-v3')).player; return `S${p.season} W${p.week}`; } catch (e) { return '?'; } });
        console.log(`  [3796] ${partite}\t${st}\t${m.mb} MB\tscene ${m.sc}\tappesi ${m.tela}\tnodi ${M.Nodes}\tascoltatori ${M.JSEventListeners}\tprocesso ${rss} MB\t${Math.round(process.uptime() / 60)} min`); }
      console.log(`  Home dopo la ${partite}ª partita: ${m.mb} MB · scene ${m.sc} · renderer ${m.rn} · scene a schermo ${m.aperte.join(',') || 'nessuna'} · preparate dietro la Home ${m.pronte.join(',') || 'nessuna'} · «${sig.slice(0, 70)}»`);
      if (process.env.SNAPB2483 && m.sc > 0 && !global.__snb) { global.__snb = 1; const c = await page.context().newCDPSession(page); const ws = fs.createWriteStream(process.env.SNAPB2483);
        c.on('HeapProfiler.addHeapSnapshotChunk', e => ws.write(e.chunk)); await c.send('HeapProfiler.takeHeapSnapshot', { reportProgress: false }); await new Promise(r => ws.end(r)); console.log('  istantanea scritta'); } } }
    /* [giro 2921] il foglio «Avanti nel tempo» (Simula fino a fine stagione) lo apre il robot stesso quando tocca «Fine st.» senza tasti in priorita':
       copre la Home e i tasti sotto non si toccano piu'. Si chiude con «Annulla» o la ×: la prova vuole partite giocate, non simulate. */
    if (await page.evaluate(() => !!document.querySelector('[data-cpm="foglio2760"]'))) { if (!(await tap('Annulla')) && !(await tap('×'))) await page.keyboard.press('Escape').catch(() => {}); await sleep(800); continue; }
    const ts = await tasti(); let fatto = false, scelto = '';
    for (const re of PRIO) { const m = ts.find(x => re.test(x) && (cnt[x] || 0) < 4); if (m && await tap(m)) { fatto = true; scelto = m; break; } }
    /* [giro 3797] finito in una scheda senza un tasto noto (Ufficio: «HOME» non e' fra i tasti del robot) ci restava a girare per 45 passi: come il giocatore, torna alla Home */
    if (!fatto && same > 6 && same % 5 === 2 && await page.evaluate(() => { const h = [...document.querySelectorAll('button,[role=button]')].find(e => /^HOME$/i.test((e.innerText || '').trim())); if (!h) return null; const r = h.getBoundingClientRect(), q = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return q && (h === q || h.contains(q)) ? [r.x + r.width / 2, r.y + r.height / 2] : null; }).then(async q => { if (!q) return false; await page.mouse.click(q[0], q[1]); return true; })) {
      fatto = true; for (const k in cnt) if (/AVANZA|VIVI|SESSIONE|GIOCA/i.test(k)) delete cnt[k]; }
    if (!fatto && ts.length) { const nc = ts.filter(x => !/^\d+ (riposo|\d+-\d+)$/.test(x)), tt = nc.length ? nc : ts;/* [giro 3843] le caselle del calendario («3 3-2», «9 riposo») sono decine e non portano avanti: davanti a «Il seguito» il robot le girava per 45 passi senza arrivare alle due risposte */
      const c = tt.filter(x => (cnt[x] || 0) < 2), pool = c.length ? c : tt; const m = pool[i % pool.length]/* [giro 3797] same + i cresceva di 2 a passo: con un numero pari di tasti meta' non veniva mai toccata (818: ferma 45 passi davanti a «Una stretta di mano», che il giocatore chiude al primo tocco) */; if (await tap(m)) scelto = m; }
    if (scelto) cnt[scelto] = (cnt[scelto] || 0) + 1;
    if (same > 45) { console.log('  schermata ferma 45 passi: ' + sig.slice(0, 80) + ' · tasti: ' + ts.slice(0, 12).join(' | '));
      /* [giro 2921] chi copre i tasti: per ognuno, l'elemento che sta davvero sotto il suo centro */
      console.log('  sotto i tasti: ' + await page.evaluate(() => [...document.querySelectorAll('button,[role=button]')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 8 && r.height > 8; }).slice(0, 6).map(e => { const r = e.getBoundingClientRect(), q = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); const d = x => x ? (x.tagName + (x.dataset && x.dataset.cpm ? '[' + x.dataset.cpm + ']' : '') + (typeof x.className === 'string' && x.className ? '.' + x.className.split(' ')[0] : '')) : 'nulla'; const sopra = q && !(q === e || e.contains(q) || q.contains(e)); let c = q, L = []; while (sopra && c && L.length < 4) { L.push(d(c)); c = c.parentElement; } return (e.innerText || '').trim().slice(0, 18).replace(/\s+/g, ' ') + (sopra ? ' ⟵ ' + L.join('<') : ' libero') + ' y' + Math.round(r.y); }).join(' · ')));
      break; }
    await sleep(1400);
  }
  if (!STAG3796) ok(misure.length >= NM, `partite giocate fino alla Home: ${misure.length} su ${NM}`);
  misure.forEach((m, j) => { ok(m.sc <= m.aperte.length + m.pronte.length, `Home dopo la ${j + 1}ª partita: scene vive ${m.sc}, a schermo ${m.aperte.length}, preparate ${m.pronte.length}`); ok(m.mb <= MB, `Home dopo la ${j + 1}ª partita: ${m.mb} MB (tetto ${MB})`); });
  await ctx.close();
}
await b.close(); srv.close();
console.log(guai.length ? `ROSSO: ${guai.length} controlli · ${guai[0]}` : 'VERDE: nessuna scena finita resta viva');
process.exit(guai.length ? 1 : 0);
