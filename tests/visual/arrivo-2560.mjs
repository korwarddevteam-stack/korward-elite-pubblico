#!/usr/bin/env node
/* [giro 2560 · PO-2787] GUARDIANO: l'arrivo dell'eroe nel club nuovo cambia con la grandezza del club e da una volta all'altra.
   A (dati, tutti i club): la fascia decide spettatori e feste, mai i fuochi, mai la festa della squadra dello stesso anno, mai quella dell'arrivo di prima.
   B (scena vera, un club per fascia): tre riprese, un corpo solo, l'eroe grande nel quadro, piu' gente nel club piu' grande, si arriva in fondo e la festa e' registrata.
   C costo: triangoli e disegni non oltre la serata della squadra di prima del giro 2559 (rosso __CPM_NO_G2559).
   D carriera: salvataggio vero con un'offerta aperta, Continua → Accetta → firma → visite → le tre riprese coi tasti veri, col testo al 200%: tasti scoperti,
     niente due scene 3D insieme, si torna alla carriera nel club nuovo e la festa resta nel salvataggio.
   ROSSO window.__CPM_NO_G2560: la pagina di riquadri. CPM_SOLO=A,B,C,D · CPM_FOTO=cartella salva le riprese a 384x758 · CPM_CASI=club:ovr:stagione[:prestito],... */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SOLO = (process.env.CPM_SOLO || 'A,B,C,D').split(','), FOTO = process.env.CPM_FOTO || '', CASI = (process.env.CPM_CASI || 'sal:62:3,gen:72:3,juve:86:3').split(',');
if (FOTO) fs.mkdirSync(FOTO, { recursive: true });
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser(), KO = [], no = t => { KO.push(t); console.log('✗ ' + t); };
async function pagina(rosso) {
  const ctx = await b.newContext({ viewport: { width: +(process.env.CPM_W || 384), height: +(process.env.CPM_H || 758) }, deviceScaleFactor: +(process.env.CPM_DPR || 1) }), page = await ctx.newPage(); await installCdnRoutes(page);
  page.pe = []; page.on('pageerror', e => page.pe.push(String(e.message).slice(0, 200))); page.on('console', m => { if (/pres2559|pres1758|pres1179/.test(m.text())) page.pe.push(m.text().slice(0, 300)); });
  await page.addInitScript(r => { window.__CPM_GLB = true; if (r) window[r] = 1; }, rosso || ''); await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(400); return page;
}
/* conta l'ultimo disegno della scena grande */
const spia = () => { const W = window.__R = { n: 0 }, Orig = THREE.WebGLRenderer, N = function (o) { const r = new Orig(o), f = r.render.bind(r); r.render = (s, c) => { const x = f(s, c); if (s && s.isScene && c && c.isPerspectiveCamera && r.info.render.calls > 20) { W.n++; W.calls = r.info.render.calls; W.tri = r.info.render.triangles; } return x; }; return r; }; N.prototype = Orig.prototype; THREE.WebGLRenderer = N; };
const telaio = () => { document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.id = 'banco'; el.style.cssText = 'position:fixed;inset:0;background:#000;overflow:auto'; document.body.appendChild(el); return ReactDOM.createRoot(el); };
try {
  if (SOLO.includes('A')) {
    const p = await pagina(), R = await p.evaluate(() => { const o = { n: 0, sp: [[], [], []], feste: [{}, {}, {}], fuochi: 0, squadra: 0, uguali: 0, prestito: 0, cogn: ['Marco Rossi', 'Kevin De Bruyn', 'Ugo', 'Jan van der Berg'].map(cognome2560) };
      for (const c of CLUBS) { let ult = []; for (let s = 1; s <= 6; s++) { const q = { stagione: s, nome: 'Eroe Prova', ovr: c.p + (s % 3) * 6 - 6, pop: 20 + s * 10, num: 9, ultimi: ult }, t = tema2560(c, q); o.n++; o.sp[t.lv].push(t.spettatori); o.feste[t.lv][t.id] = 1;
        if (t.id === 'fuochi' || t.fuochi) o.fuochi++; if (t.id === tema2559(c, s).id) o.squadra++; if (ult.slice(-1)[0] === t.id) o.uguali++; if (tema2560(c, { ...q, prestito: true }).spettatori >= t.spettatori) o.prestito++; ult.push(t.id); } }
      o.sp = o.sp.map(L => { L.sort((a, b) => a - b); return [L[0], L[L.length >> 1], L[L.length - 1]]; }); o.feste = o.feste.map(f => Object.keys(f)); return o; });
    console.log('A', JSON.stringify(R)); if (p.pe.length) no('A ' + p.pe[0]);
    if (R.fuochi || R.squadra || R.uguali) no(`A feste: fuochi ${R.fuochi}, come la squadra ${R.squadra}, ripetute ${R.uguali}`); if (R.feste.some(f => f.length < 3)) no(`A varieta' ${JSON.stringify(R.feste)}`);
    if (!(R.sp[0][2] < R.sp[1][0] && R.sp[1][2] < R.sp[2][1])) no(`A spettatori ${JSON.stringify(R.sp)}`); if (R.prestito) no(`A in prestito non viene meno gente (${R.prestito})`);
    if (R.cogn.join() !== 'ROSSI,DE BRUYN,UGO,VAN DER BERG') no(`A cognomi ${R.cogn}`); await p.context().close();
  }
  if (SOLO.includes('B') || SOLO.includes('C')) { const V = [];
    for (const caso of CASI) { const [id, ovr, st, pre] = caso.split(':'), q = `B ${id}`, page = await pagina(); await page.evaluate(spia); const rt = await page.evaluateHandle(telaio);
      await page.evaluate(([id, ovr, st, pre, rt]) => { window.__fine = null; const club = CLUBS.find(c => c.id === id); window.__rt = rt; rt.render(React.createElement(ClubPresentationScreen, { club, contractType: pre ? 'Prestito' : 'Trasferimento', playerName: 'Diego Marani', player: { name: 'Diego Marani', season: +st, ovr: +ovr, popularity: 45, jerseyNum: 9, avatarId: 3, club }, onContinue: t => { window.__fine = t || 'vuoto'; rt.unmount(); } })); }, [id, ovr, st, pre || '', rt]);
      await page.waitForFunction(() => window.__CPM_PRES200 && window.__R.n > 5 && (window.__CPM_PRES142 || {}).el > 3, null, { timeout: 120000 }).catch(() => no(`${q}: la scena non parte`)); await sleep(1500);
      const d = await page.evaluate(() => { const e = document.querySelector('[data-cpm=arrivo2560]'); return e ? { tema: e.dataset.tema, lv: +e.dataset.lv, w: window.__CPM_PRES2559 && { ...window.__CPM_PRES2559, passo: 0, chiudi: 0 }, folla: (window.__CPM_PRES225 || {}).sagome, corpi: ((window.__CPM_PRES142 || {}).men || []).length } : null; });
      if (!d) { no(`${q}: riquadri invece della scena`); continue; } d.testi = []; d.tri = 0; d.calls = 0; d.alt = [];
      for (let k = 0; k < 3; k++) { if (k === 2) await page.waitForFunction(() => (window.__CPM_PRES142 || {}).t144 > 1.9, null, { timeout: 90000 }).catch(() => no(`${q}: l'eroe non avanza`)); else await sleep(k ? 3500 : 3000);
        d.testi.push(await page.evaluate(() => document.querySelector('[data-cpm=arrivo2560-voce]').innerText.replace(/\s+/g, ' ')));
        d.alt.push(await page.evaluate(() => { const P = window.__CPM_PRES142, m = P.men[0], c = P.cam; c.updateMatrixWorld(true); const a = m.position.clone().project(c), z = m.position.clone(); z.y += 1.86; z.project(c); return +((z.y - a.y) / 2).toFixed(2); }));
        const r = await page.evaluate(() => [window.__R.tri, window.__R.calls]); d.tri = Math.max(d.tri, r[0]); d.calls = Math.max(d.calls, r[1]);
        if (FOTO) await page.screenshot({ path: `${FOTO}/${caso.replace(/:/g, '-')}-${k}.jpg`, type: 'jpeg', quality: 88 });
        if (FOTO && k === 2) { await page.waitForFunction(() => window.__CPM_PRES142.t144 > 8.5, null, { timeout: 90000 }).catch(() => {}); await page.screenshot({ path: `${FOTO}/${caso.replace(/:/g, '-')}-3.jpg`, type: 'jpeg', quality: 88 }); d.fin = await page.evaluate(() => { const P = window.__CPM_PRES142, m = P.men[0], c = P.cam; const a = m.position.clone().project(c), z = m.position.clone(); z.y += 1.86; z.project(c); return +((z.y - a.y) / 2).toFixed(2); }); }
        await page.locator('[data-cpm=arrivo2560] button').first().click({ timeout: 20000 }); await sleep(300); }
      const fine = await page.evaluate(() => window.__fine); console.log(q, JSON.stringify(d), fine); V.push(d);
      if (page.pe.length) no(`${q}: ${page.pe[0]}`); if (fine !== d.tema) no(`${q}: fine «${fine}»`); if (d.corpi !== 1) no(`${q}: ${d.corpi} corpi`); if (d.alt[1] < .45 || d.alt[2] < .28) no(`${q}: eroe piccolo ${d.alt}`); if (new Set(d.testi).size < 3) no(`${q}: testi ripetuti`); await page.context().close(); }
    if (V.length === 3 && CASI.length === 3 && !(V[0].folla * 3 < V[1].folla && V[1].folla * 2 < V[2].folla)) no(`B sagome ${V.map(v => v.folla)}`);
    const pr = await pagina('__CPM_NO_G2560'); const rosso = await pr.evaluate(([f]) => { const rt = (0, eval)('(' + f + ')')(); rt.render(React.createElement(ClubPresentationScreen, { club: CLUBS[0], contractType: 'Trasferimento', playerName: 'X', player: { name: 'X' }, onContinue() {} })); return new Promise(r => setTimeout(() => r([!!document.querySelector('[data-cpm=arrivo2560]'), /Prestigio/i.test(document.getElementById('banco').innerText)]), 900)); }, [telaio.toString()]); if (rosso[0] || !rosso[1]) no(`B il rosso non torna ai riquadri ${rosso}`); await pr.context().close();
    if (SOLO.includes('C')) for (let i = 0; i < V.length; i++) { const id = CASI[i].split(':')[0], page = await pagina('__CPM_NO_G2559'); await page.evaluate(spia); await page.evaluate(([f, id]) => { const rt = (0, eval)('(' + f + ')')(); rt.render(React.createElement(PresentationStage3D, { club: CLUBS.find(c => c.id === id), beat: 0, total: 8, seed: 7, avatarId: 3, heroNum: 9, nomi: ['A B', 'C D', 'E F', 'G H', 'I L', 'Eroe Prova'] })); }, [telaio.toString(), id]);
      await page.waitForFunction(() => window.__CPM_PRES200 && window.__R.n > 5 && (window.__CPM_PRES142 || {}).el > 3, null, { timeout: 120000 }).catch(() => {}); await sleep(3000); const r = await page.evaluate(() => ({ tri: window.__R.tri, calls: window.__R.calls })); console.log(`C ${id}: arrivo ${V[i].tri} triangoli, ${V[i].calls} disegni · serata di prima ${r.tri}, ${r.calls}`);
      if (V[i].tri > r.tri || V[i].calls > r.calls * 1.1) no(`C ${id}: piu' cara della serata di prima`); await page.context().close(); }
  }
  if (SOLO.includes('D')) {
    const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), page = await ctx.newPage(), pe = []; await installCdnRoutes(page); page.on('pageerror', e => pe.push(String(e.message).slice(0, 200)));
    await page.addInitScript(s => { window.__CPM_GLB = true; window.__CPM_FIRMA1019 = 1; window.__CPM_INFERMERIA1018 = 1; window.__CPM_G1253 = 1; window.__CPM_POP224 = 1; document.addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = 'html{-webkit-text-size-adjust:200%!important;text-size-adjust:200%!important}'; document.head.appendChild(st); });
      try { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(s)); sessionStorage.setItem('g', '1'); } } catch (e) {} }, JSON.parse(fs.readFileSync(new URL('./fixtures/save-1537-offerta.json', import.meta.url))));
    await page.goto(url, { waitUntil: 'load', timeout: 120000 }); const tasto = async (re, ms = 60000) => { const l = page.locator('button').filter({ hasText: re }).last(); await l.waitFor({ state: 'visible', timeout: ms }); return l; };
    await (await tasto(/Continua/i, 90000)).tap(); const acc = await tasto(/^\s*accetta\b/i); await sleep(800); await acc.tap(); const giro = []; let due = 0, coperti = 0, t0 = Date.now(), fine = false;
    while (Date.now() - t0 < 240000 && !fine) { await sleep(700);
      const q = await page.evaluate(() => { const v = [...document.querySelectorAll('canvas')].filter(c => { const r = c.getBoundingClientRect(); return !c.closest('[data-pronta3441="attesa"]')/* [giro 3544] si prepara dietro */ && r.width > 300 && r.height > 300; }).length, a = document.querySelector('[data-cpm=arrivo2560]'), sc = window.__CPM_CAREER && window.__CPM_CAREER.screen();
        const vis = [...document.querySelectorAll('button')].filter(x => { const r = x.getBoundingClientRect(); return r.width > 20 && r.bottom <= innerHeight + 1 && x.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)); });
        return { v, arr: !!a, sopra: document.querySelector('[data-cpm=firma1019]') ? 'firma' : document.querySelector('[data-cpm=infermeria1018]') ? 'visite' : '', voce: a && a.querySelector('[data-cpm=arrivo2560-voce]') ? a.querySelector('[data-cpm=arrivo2560-voce]').innerText.split('\n').slice(-2)[0] : '', sc, nT: a ? vis.filter(x => a.contains(x)).length : -1, tot: a ? a.querySelectorAll('button').length : 0, tasti: vis.map(x => x.innerText.trim()) }; });
      if (q.arr && q.v > 1) { due++; if (FOTO) await page.screenshot({ path: `${FOTO}/due.jpg`, type: 'jpeg' }); } const chiave = q.sopra ? q.sopra : q.arr ? 'arrivo:' + q.voce : q.sc + ':' + q.tasti.slice(0, 2).join('|'); if (giro[giro.length - 1] !== chiave) giro.push(chiave);
      if (giro.some(x => x.startsWith('arrivo:')) && q.sc !== 'clubPresentation') { fine = true; break; }
      const re = /^(inizia la tua storia|avanti|continua|firma|salta|vai|chiudi|ok)/i, primo = q.tasti.find(t => re.test(t)); if (!primo) continue;
      if (q.arr && !q.sopra && q.v >= 1 && q.nT === q.tot) { await sleep(2500); if (FOTO) await page.screenshot({ path: `${FOTO}/D-${giro.length}.jpg`, type: 'jpeg', quality: 80 }); } else if (q.arr && !q.sopra && q.nT > 0 && q.nT < q.tot) coperti++;
      const l = page.locator('button').filter({ hasText: primo }).last(); await l.tap({ timeout: 8000 }).catch(() => {}); }
    const p = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { club: p.club && p.club.n, arrivi: p.arrivi2560, num: p.jerseyNum }; }); console.log('D', JSON.stringify({ giro, due, coperti, p }));
    if (pe.length) no('D ' + pe[0]); if (!fine) no('D non si torna alla carriera'); if (due) no(`D due scene 3D insieme (${due})`); if (coperti) no(`D tasti coperti (${coperti})`); if (!(p.arrivi && p.arrivi.length === 1)) no('D la festa non resta nel salvataggio'); if (giro.filter(x => x.startsWith('arrivo:')).length < 3) no('D meno di tre riprese'); if (giro.findIndex(x => x.startsWith('arrivo:')) < 2) no('D firma e visite non passano prima'); await ctx.close();
  }
} catch (e) { no('eccezione ' + (e && e.stack || e)); }
await b.close(); srv.close(); console.log('arrivo-2560: ' + (KO.length ? 'ROSSO' : 'VERDE')); process.exit(KO.length ? 1 : 0);
