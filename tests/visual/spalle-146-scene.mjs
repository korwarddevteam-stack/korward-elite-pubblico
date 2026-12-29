/* [giro 146 PO-348] LE SCENE DI spalle-146: apre ogni scena col GLB ACCESO e misura i corpi 3D vivi con __misura146 (spalle-146-misura.mjs).
   Scene: highlight dell'eroe (scelta + conclusione) · premiazione (alzata) · intro · presentazione della squadra. Ogni funzione restituisce
   { eroe: [campioni], altri: [campioni], note } — un campione e' l'uscita di __misura146 piu' { fase, chi }. Foto in out/g146/. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
import { INIETTA146 } from './spalle-146-misura.mjs';
export { startServer, launchBrowser };
fs.mkdirSync('out/g146', { recursive: true });
const PRO = { id: 'parm', n: 'FC Parmense', a: 'PAR', p: 62, c: '#facc15', c2: '#2563eb', nat: '🇮🇹', lg: 'Lega A' };
const SAVE = { phase: 'career', player: {
  name: 'Spalle Probe', nation: 'Italia', avatarId: 0, proStatus: 'u18', season: 1, week: 1, age: 16, ovr: 60,
  tutorialDone: true, campDone: true, jerseyNum: 9, jerseyNumSeason: 1, presidentModalSeason: 1,
  drawSeen: 1, mercatoSeen: 1, coachPactSeason: 1, presentedClub: PRO.id, presentSeason: 1,
  seasonPledge: { season: 1, tone: 'equilibrato' }, squadRole: 'titolare', club: PRO,
  stats: { 'velocità': 60, tecnica: 60, fisico: 60, 'mentalità': 60, tiro: 60, passaggio: 60, dribbling: 60, posizionamento: 60 },
  form: 70, morale: 70, fatigue: 20, coachTrust: 60, teamChemistry: 60, popularity: 10, bankBalance: 1000,
  goals: 0, assists: 0, matches: 0, totalMatches: 0, totalGoals: 0, matchHistory: [],
  contract: { duration: 3, wage: 1000, expiresAtSeason: 4 } } };
const init = (page, rosso, extra) => page.addInitScript(([r, x]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; if (r === true) window.__CPM_NO_G146 = 1; else if (typeof r === 'string') r.split(',').filter(Boolean).forEach(k => { window[k] = 1; });
  window.__CPM_NO_G2995 = 1;/* [giro 2995] qui si giudica la scena 3D dell'apertura di prima (ritirata) */ try { localStorage.setItem('cpm-intro-seen', '1'); if (x) localStorage.setItem('cpm-v3', JSON.stringify(x)); } catch (e) {} }, [rosso, extra || null]);
async function pagina(browser, vp, rosso, extra) { const ctx = await browser.newContext({ viewport: vp }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  await page.addInitScript(INIETTA146); await init(page, rosso, extra); page._ctx = ctx; return page; }
const foto = (page, nome) => page.screenshot({ path: `out/g146/${nome}.png` }).catch(() => {});
/* primo piano del corpo indicato da un'espressione della pagina (eroe), fronte + tre quarti affiancati in due file */
export const provino = async (page, expr, nome) => { try { const u = await page.evaluate(e => { const r = (0, eval)(e); return r ? window.__provino146(r) : null; }, expr);
  if (u) u.forEach((d, i) => fs.writeFileSync(`out/g146/${nome}-provino${i}.png`, Buffer.from(d.split(',')[1], 'base64'))); } catch (e) {} };
const EROE_P = "(window.__CPM_CORPI146().find(a=>a.eroe)||{}).v";
/* corpi della partita: eroe + i primi compagni di movimento + un portiere */
const campPartita = (page, fase) => page.evaluate(f => { const L = (window.__CPM_CORPI146 && window.__CPM_CORPI146()) || []; const out = [];
  const e = L.find(a => a.eroe); if (e) out.push({ chi: 'eroe', fase: f, cg: e.cg, ...window.__misura146(e.v) });
  L.filter(a => !a.eroe && !a.arb && !a.panca).slice(0, 5).forEach((a, i) => out.push({ chi: (a.gk ? 'gk' : 'm') + i, fase: f, cg: a.cg, ...window.__misura146(a.v) }));
  L.filter(a => a.panca).slice(0, 3).forEach((a, i) => out.push({ chi: 'panca' + i, fase: f, cg: a.cg, ...window.__misura146(a.v) }));
  return out; }, fase);
export async function scenaPartita(browser, port, vp, rosso, tag) {
  const page = await pagina(browser, vp, rosso); const S = [];
  try {
    await openMatch(page, port, { name: 'Spalle Probe' });
    await page.waitForFunction(() => window.__CPM_GLB_READY === true && typeof window.__CPM_CORPI146 === 'function', null, { timeout: 90000 });
    await page.waitForFunction(() => { const L = window.__CPM_CORPI146(); return L.some(a => a.eroe && a.cg); }, null, { timeout: 60000 }).catch(() => {});
    await sleep(800);
    for (const gi of [18, 3]) {
      await page.evaluate(() => { delete window.__CPM_FORCE_KIND; window.__CPM_FORCE_OUTCOME = 'success'; });
      await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi); await sleep(1600);
      S.push(...await campPartita(page, 'scelta-gi' + gi));
      /* [giro 571] i corpi FERMI della scelta respirano con la clip d'attesa: la quota delle spalle di m0 (fermo, 0,00 u di strada) va da
         -0,515 a -0,416 in un ciclo (misura-571c.mjs), e un campione solo cadeva a caso sopra o sotto -0,43. Altri 7 campioni ogni 450 ms
         (piu' di un ciclo anche a 4 fps): servono SOLO alla quota «da fermi», giudicata sulla mediana del corpo (spalle-146.mjs). */
      if (!process.env.CPM_NO_G571) for (let k = 0; k < 7; k++) { await sleep(450); S.push(...(await campPartita(page, 'scelta-gi' + gi)).map(x => ({ ...x, q571: true }))); }
      if (gi === 18) { await foto(page, `${tag}-highlight-scelta`); await provino(page, EROE_P, `${tag}-highlight-scelta`); }
      await page.evaluate(() => window.__CPM_RESOLVE(0)).catch(() => {});
      for (let k = 0; k < 6; k++) { await sleep(450); S.push(...(await campPartita(page, 'gesto-gi' + gi)).filter(x => x.chi === 'eroe')); if (gi === 18 && k === 2) { await foto(page, `${tag}-highlight-gesto`); await provino(page, EROE_P, `${tag}-highlight-gesto`); } }
    }
    /* [giro 571] prima della cerimonia l'esultanza del gol di gi3 deve essere FINITA. Misurato (misura-571d.mjs, __CPM_GST): forzata 2-3 s
       dopo il gol, la cerimonia trovava ancora montata la clip «lift» dell'esultanza (mx-fist-pump o mx-victory-jump) e la congelava
       all'apice a meta' gesto (statura 1,42, mani 2,86/2,70) invece di montare mx-victory (statura 1,68, mani 2,97/2,98): 3 passate su 4.
       Si attende l'EVENTO: nessuna clip «lift» montata sull'eroe per 3 letture di fila (300 ms), tetto 30 s, altrimenti non giudicato. */
    if (!process.env.CPM_NO_G571) { let lib = 0, g = null; const fine = Date.now() + 30000;
      /* lo stato del gesto dell'eroe (__CPM_GST) si scrive solo con __CPM_REC: lo si arma per la sola attesa e lo si toglie prima della cerimonia.
         (Le mani sotto il collo NON bastano: misurato, mx-fist-pump montato ha le mani basse a tratti e la cerimonia lo congelava lo stesso.) */
      await page.evaluate(() => { window.__CPM_REC = 1; });
      while (Date.now() < fine && lib < 3) { await sleep(300); g = await page.evaluate(() => window.__CPM_GST ? { cur: window.__CPM_GST.cur, cn: window.__CPM_GST.cn } : null); lib = g && g.cur !== 'lift' ? lib + 1 : 0; }
      await page.evaluate(() => { try { delete window.__CPM_REC; } catch (e) { window.__CPM_REC = 0; } });
      if (lib < 3) S.push({ errore: 'premiazione: l\'esultanza dell\'eroe non finisce in 30 s (' + JSON.stringify(g) + ')' }); }
    /* premiazione: alzata del trofeo (stesso corpo di partita) */
    await page.evaluate(() => window.__CPM_FORCE_CEREMONY({ name: 'CAMPIONI PREMIER DIVISION', kind: 'league' }));
    await page.waitForFunction(() => !!window.__CPM_CER425, null, { timeout: 60000 });
    const info = await page.evaluate(() => window.__CPM_CER425); const i = info.beats.indexOf('lift'); const t0 = info.beatsD.slice(0, i).reduce((a, x) => a + x, 0);
    /* [giro 571] il TEMPO DI SCENA resta a 0,4 del beat «lift» per tutta l'attesa: prima il clock della cerimonia correva per 4 s di parete
       e la foto cadeva nella festa (misurato: beat «fest», statura 1,42-1,68 con l'eroe che salta/si piega → spalle/statura 0,239-0,293 sullo
       stesso build). Tenuto fermo: 0,239 a ogni frazione del beat (misura-571b.mjs). */
    const tL = t0 + info.beatsD[i] * 0.4;
    await page.evaluate(t => { window.__CPM_CERT_SET = t; }, tL);
    if (process.env.CPM_NO_G571) await sleep(4000);
    else {
      /* ...e non basta: la clip dell'alzata ha un suo tempo, che avanza di aDt*1,4 per fotogramma fino all'apice dove si ferma (src/12,
         «congelamento all'apice»). A pochi fotogrammi al secondo 4 s di parete non bastano ad arrivarci: misurato col tempo tenuto,
         beat «lift» e statura 1,42 (eroe ancora nella spinta del salto) in 1 passata su 4. Si attende l'EVENTO: le mani dell'eroe
         (__CPM_MANI137) ferme entro 0,01 per 5 letture di fila (almeno 8 letture), tetto 45 s; se non si fermano, la scena e' non giudicata. */
      const M = []; let fermo = false; const fine = Date.now() + 45000;
      while (Date.now() < fine) { await sleep(300); const m = await page.evaluate(t => { window.__CPM_CERT_SET = t; return window.__CPM_MANI137 ? { ...window.__CPM_MANI137 } : null; }, tL);
        if (m && m.beat === 'lift') M.push(m); else M.length = 0;
        const U = M.slice(-5); if (M.length >= 8 && U.length === 5 && Math.max(...U.map(x => x.l)) - Math.min(...U.map(x => x.l)) <= 0.01 && Math.max(...U.map(x => x.r)) - Math.min(...U.map(x => x.r)) <= 0.01) { fermo = true; break; } }
      if (!fermo) S.push({ errore: 'premiazione: la posa dell\'alzata non si ferma in 45 s (' + JSON.stringify(M.slice(-3)) + ')' });
    }
    if (process.env.DBG146) console.log('DBG', JSON.stringify(await page.evaluate(() => { window.__CPM_N146 = [0, 0]; let raf = 0; const f = () => { raf++; if (raf < 400) requestAnimationFrame(f); }; requestAnimationFrame(f); const st0 = window.__CPM_ANIM_LOD_STATS ? JSON.stringify(window.__CPM_ANIM_LOD_STATS) : null; return new Promise(r => setTimeout(() => r({ n: window.__CPM_N146, e: window.__CPM_E146 || null, raf, ph: window.__CPM_PHASE && window.__CPM_PHASE(), corpi: (window.__CPM_CORPI146() || []).length }), 1500)); })));
    S.push(...(await campPartita(page, 'premiazione')).map(x => ({ ...x, scena: 'premiazione' }))); S.push({ scena: 'premiazione', chi: 'trofeo', mani137: await page.evaluate(() => window.__CPM_MANI137 || null), prem24: await page.evaluate(() => window.__CPM_PREM24 ? { ...window.__CPM_PREM24 } : null) }); await foto(page, `${tag}-premiazione`); await provino(page, EROE_P, `${tag}-premiazione`);
  } catch (e) { S.push({ errore: 'partita: ' + String(e.message || e).slice(0, 140) }); }
  await page._ctx.close(); return S.map(x => ({ scena: x.scena || 'highlight', ...x }));
}
export async function scenaIntro(browser, port, vp, rosso, tag) {
  const page = await pagina(browser, vp, rosso); const S = [];
  try {
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }); await sleep(1200);
    await page.evaluate(() => { window.__CPM_INTRO115 = {}; window.__CPM_INTRO118 = {}; window.dispatchEvent(new CustomEvent('cpm-replay-intro')); });
    await page.waitForFunction(() => window.__CPM_INTRO118 && window.__CPM_INTRO118.av && window.__CPM_INTRO118.av.hero, null, { timeout: 90000 });
    for (let k = 0; k < 8; k++) { await sleep(900);
      const r = await page.evaluate(() => { const A = window.__CPM_INTRO118.av; return [{ chi: 'eroe', ...window.__misura146(A.hero) }, { chi: 'gk', ...window.__misura146(A.gk) }]; });
      S.push(...r.map(x => ({ ...x, fase: 'intro' + k }))); if (k === 3) { await foto(page, `${tag}-intro`); await provino(page, 'window.__CPM_INTRO118.av.hero', `${tag}-intro`); } }
  } catch (e) { S.push({ errore: 'intro: ' + String(e.message || e).slice(0, 140) }); }
  await page._ctx.close(); return S.map(x => ({ scena: 'intro', ...x }));
}
export async function scenaPresentazione(browser, port, vp, rosso, tag, nk = 3) {/* [giro 1197] nk = momenti misurati (serata-261 ne chiede 9: la nuca oscilla col respiro, 3 momenti davano verde o rosso a caso) */
  const page = await pagina(browser, vp, rosso, SAVE); const S = [];
  try {
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 });
    await sleep(1500); try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 4000 }); } catch (e) {}
    await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 25000 }); await sleep(900);
    try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
    await page.evaluate(() => window.__CPM_CAREER.apriPresentazione(1));
    await page.waitForFunction(() => window.__CPM_PRES142 && window.__CPM_PRES142.men && window.__CPM_PRES142.men.length >= 2, null, { timeout: 60000 }); await sleep(2500);
    /* [giro 3773] la squadra ora applaude alla sua presentazione: qui si misura la posa da FERMI, quindi si aspetta che l'applauso sia finito
       (senza applauso, col rosso del 3773, la condizione e' vera subito). Durante il gesto la testa dell'omero si sposta (misurato fino a -0,021) e poi torna a +0,016-0,024: nessuna deriva. */
    await page.waitForFunction(() => window.__CPM_PRES142.men.every(m => { const s = m.userData.st225 || {}; return !(s.w > .001) && (s.b73 !== 1 || (s.f73 === 1 && s.ts > 0)); }), null, { timeout: 60000 }); await sleep(300);
    for (let k = 0; k < nk; k++) { const r = await page.evaluate(() => { const P = window.__CPM_PRES142; return P.men.map((m, i) => ({ chi: i === P.HERO ? 'eroe' : 'm' + i, ...window.__misura146(m) })); });
      S.push(...r.map(x => ({ ...x, fase: 'pres' + k }))); if (k === 0) { await foto(page, `${tag}-presentazione`); await provino(page, 'window.__CPM_PRES142.men[window.__CPM_PRES142.HERO]', `${tag}-presentazione`); } await sleep(1200); }
  } catch (e) { S.push({ errore: 'presentazione: ' + String(e.message || e).slice(0, 140) }); }
  await page._ctx.close(); return S.map(x => ({ scena: 'presentazione', ...x }));
}
/* [giro 146b] PANCHINA: carriera da salvataggio, partita col GLB acceso, panchina d'attesa forzata (__CPM_FORCE_BENCH, stesso percorso di
   panchina-127). Si misurano i corpi della panchina (in piedi: chi ha il mixer per fotogramma; i seduti non hanno la regola) e l'eroe
   durante l'ingresso dalla panchina. */
export async function scenaPanchina(browser, port, vp, rosso, tag) {
  const SAVE0 = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
  const page = await pagina(browser, vp, rosso, SAVE0); const S = [];
  try {
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
    await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }); await sleep(1200);
    try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
    await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
    try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
    await page.evaluate(() => { try { window.__CPM_CAREER.playMatch(); } catch (e) {} });
    for (let k = 0; k < 120; k++) { if (await page.evaluate(() => typeof window.__CPM_FORCE_BENCH === 'function' && typeof window.__CPM_CLOCK === 'function' && window.__CPM_CLOCK() > 0).catch(() => false)) break;
      await page.evaluate(() => { const bs = [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null); const x = bs.find(b => /Salta/i.test(b.textContent || '')) || bs.find(b => /Vedi le formazioni|Ingresso in campo|Diplomatico|Siamo pronti|Continua|Calcio d'inizio|Inizia/i.test(b.textContent || '')); if (x) x.click(); }).catch(() => {});
      await sleep(700); }
    await page.waitForFunction(() => window.__CPM_GLB_READY === true && typeof window.__CPM_CORPI146 === 'function', null, { timeout: 60000 });
    /* [giro 1715 PO-1942] dal giro 1564 l'ingresso 3D del subentrante non entra piu' nell'highlight e in gioco fluido il campo e' 2D: nel gioco questa
       scena non si vede. Qui si misura il corpo, quindi si rimette l'ingresso di prima (rosso del 1564), altrimenti non parte mai. */
    /* [giro 1715 PO-1942] minuto e panchina nella STESSA chiamata: fra due chiamate la cronaca veloce poteva correre dal 2' al 24' dentro un
       highlight, dove il cronometro e' fermo e l'ingresso non parte mai (misurato: fase hl_choose al 24' col minuto d'ingresso al 5'). */
    await page.evaluate(() => { window.__CPM_NO_G1564 = 1; window.__CPM_BENCH_MIN = ((window.__CPM_CLOCK() | 0)) + 3; window.__CPM_FORCE_BENCH(false); });
    /* [giro 979 PO-1187] l'ingresso dalla panchina si ASPETTA come evento (__CPM_G127.se >= 0), non con un tempo fisso: su macchina carica il
       clock di partita arriva tardi (timeout di 120 s osservato). Fino a 240 s, e ogni 60 s si riarma il richiamo dal minuto di adesso. */
    { const T0 = Date.now(); let armato = Date.now();
      while (!(await page.evaluate(() => { const g = window.__CPM_G127 ? window.__CPM_G127() : null; return !!(g && g.se >= 0); }))) {
        if (Date.now() - T0 > 240000) throw new Error('ingresso dalla panchina mai partito in 240 s');
        if (Date.now() - armato > 60000) { armato = Date.now(); await page.evaluate(() => { window.__CPM_BENCH_MIN = ((window.__CPM_CLOCK ? window.__CPM_CLOCK() : 0) | 0) + 3; window.__CPM_FORCE_BENCH(false); }); }
        /* [giro 1715 PO-1942] un highlight capitato prima dell'ingresso si gioca (scelte automatiche) e poi si torna alla partita normale */
        await page.evaluate(() => { const f = window.__CPM_PHASE ? window.__CPM_PHASE() : '', hl = /^hl_/.test(f); if (hl !== !!window.__auto1715 && window.__CPM_AUTOPLAY) { window.__auto1715 = hl; window.__CPM_AUTOPLAY(hl, { seed: 1, policy: 'seeded', tickMs: 300 }); } });
        await sleep(100); } }
    await page.evaluate(() => { if (window.__auto1715) { window.__auto1715 = false; window.__CPM_AUTOPLAY(false); } });/* partito l'ingresso, le scelte automatiche si fermano: i gesti dell'azione non sono l'ingresso */
    const t0 = Date.now(); let k = 0;
    while (Date.now() - t0 < 60000 && k < 16) { await sleep(120);/* [giro 1715] fitto: da fermo l'eroe sta meno di un secondo di scena */ if (!(await page.evaluate(() => { const g = window.__CPM_G127 ? window.__CPM_G127() : null; return g && g.se >= 0; }))) break;
      const r = await page.evaluate(() => { const L = (window.__CPM_CORPI146 && window.__CPM_CORPI146()) || []; const out = [];
        L.filter(a => a.panca).slice(0, 6).forEach((a, i) => out.push({ chi: 'panca' + i, ...window.__misura146(a.v) }));
        const e = L.find(a => a.eroe); if (e) out.push({ chi: 'eroe', se: window.__CPM_G127().se, px: +e.v.getWorldPosition(new THREE.Vector3()).x.toFixed(3), pz: +e.v.getWorldPosition(new THREE.Vector3()).z.toFixed(3), ...window.__misura146(e.v) }); return out; });
      S.push(...r.map(x => ({ ...x, fase: 'panca' + k }))); if (k === 8/* [giro 3428] le foto dopo: a k 1 fermavano la misura per mezzo secondo di scena, proprio quando l'eroe e' ancora fermo */) { await foto(page, `${tag}-panchina`); await provino(page, "(((window.__CPM_CORPI146()||[]).find(a=>a.panca))||((window.__CPM_CORPI146()||[]).find(a=>a.eroe))||{}).v", `${tag}-panchina`); } k++; }
  } catch (e) { S.push({ errore: 'panchina: ' + String(e.message || e).slice(0, 140) }); }
  await page._ctx.close(); return S.map(x => ({ scena: 'panchina', ...x }));
}
