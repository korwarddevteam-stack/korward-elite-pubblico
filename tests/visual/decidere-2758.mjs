#!/usr/bin/env node
/* [giro 2758-2759 · PO-2985/2986, Antonio 25/12 «Tutti gli eventi da decidere devono essere messi in testa altrimenti si perdono nella home»]
   GUARDIANO decidere-2758. Quattro momenti della carriera, scritti sullo stato vero, a 384x758 e a 360x640 col testo grande (30):
   NATALE   brindisi del presidente · post per i seguaci · proposta del procuratore · esame del nuovo mister
   AGOSTO   stagione fisica · addio alla Nazionale (32 anni o piu')
   FINALE   ultimo contratto · ADDIO  il dopo carriera
   STORIE   due storie nella stessa settimana: la prima e' la finestra, l'altra sale in «Da decidere» invece di finire in fondo
   Per ognuna: sta nella sezione «Da decidere», sopra il tasto principale, una volta sola nella pagina; si apre, i suoi tasti si toccano
   (niente li copre, dentro lo schermo), il titolo non e' ripetuto nel corpo; scelta fatta = riga sparita.
   AVVISI   l'avviso di una scelta scrive le parole e non sta mai sopra Gioca, Simula o Vivi la settimana, a otto altezze della pagina.
   ROSSO CPM_ROSSO=1: __CPM_NO_G2758 e __CPM_NO_G2759, i riquadri tornano sotto il tasto e l'avviso torna solo icone.
   CPM_FOTO=1 foto in out/decidere-2758/. Uso: node decidere-2758.mjs */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE, INIT } from './lib/banco-g0.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', FOTO = !!process.env.CPM_FOTO, OUT = new URL('./out/decidere-2758/', import.meta.url).pathname;
if (FOTO) fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(), esiti = [], errori = [];
const add = (k, ok, d) => { esiti.push(ok); console.log(`  [${ok ? 'OK ' : 'NO '}] ${k} — ${d}`); };
const gare = (P, week) => { const cal = (P.calendar || []).map(m => ({ ...m })); for (const m of cal) if (!m.type || m.type === 'league') { m.played = m.week < week; m.result = m.played ? { won: true, drew: false, homeScore: 2, awayScore: 1 } : null; } return cal; };
const pulito = { coachPact: null, newCoachExam: null, agentInit: null, agentHint: null, social: {}, transferSaga: null, retireAnnounced: 0, contractExpired: false, loan: null, contract: { duration: 3, wage: 90000 }, agentCheckin: null, agentStyle: 'boutique', hasAgent: true, weekLived: true, age: 28 };
const CASI = {
  natale: { voci: { presidente: 'pres2588-card', post: 'post-home1310', procuratore: null, esame: null }, stato: { week: 18, social: { seg: 5000, pend: { sn: 12, wk: 17, opp: 'FC Pisano', hs: 2, as: 1 } }, agentInit: { k: 'contratto', why: 'scadenza', open: true, s: 12, w: 18 }, agent: { name: 'Mario Sala' }, newCoachExam: { season: 12, fromWeek: 5, games: 4 } } },
  agosto: { voci: { fisico: 'fisico-439', addio: 'addio-441' }, stato: { week: 3, age: 34, nationalCaps: 40, nationalGoals: 9, addioNaz441: null, addioChiesto441: 0, fisico439: null } },
  finale: { voci: { ultimo: 'ultimo-438' }, stato: { week: 30, age: 34, contract: { duration: 1, wage: 90000 }, ultimo438: null, fisico439: { s: 12, piano: 'minuti' } } },
  addio: { voci: { dopo: 'dopo-438' }, stato: { week: 30, age: 35, retireAnnounced: 12, dopo438: null } } };
async function apri(w, h, testo) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: FOTO ? 2 : 1, isMobile: true, hasTouch: true }); await installCdnRoutes(p);
  p.on('pageerror', e => errori.push(String(e.message).slice(0, 160)));
  await p.addInitScript(({ r, t }) => { window.__CPM_GLB = false; window.__CPM_G1253 = 1; window.__CPM_NO_G912 = 1; if (t) localStorage.setItem('cpm-testo-grande', t); if (r) { window.__CPM_NO_G2758 = 1; window.__CPM_NO_G2759 = 1; } }, { r: ROSSO, t: testo });
  await p.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
  await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await p.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await p.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900); return p;
}
async function stato(p, S) { const P = await p.evaluate(() => window.__CPM_CAREER.snapshot());
  await p.evaluate(s => { const C = window.__CPM_CAREER; for (const f of ['resolveOpening', 'dismiss']) try { C[f](); } catch (e) {} C.patch(s); C.goTab('dashboard'); }, { ...pulito, ...S, calendar: gare(P, S.week) }); await sleep(900); await sgombra(p); await p.evaluate(s => window.__CPM_CAREER.patch(s), S); await sleep(600); }
const sgombra = async p => { for (let i = 0; i < 8; i++) { const n = await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} const m = [...document.querySelectorAll('.cpm-velo150')].filter(x => x.offsetParent !== null || getComputedStyle(x).position === 'fixed').pop(); const t = m && [...m.querySelectorAll('button')].pop(); if (t) { t.click(); return 1; } return 0; }); await sleep(n ? 700 : 300); if (!n && i) break; } };
const guarda = (p, k, cpm) => p.evaluate(([k, cpm]) => { const sez = document.querySelector('[data-cpm="scelte199"]'), q = sez && sez.querySelector(`[data-cpm="scelta199-${k}"]`), t = document.querySelector('[data-cpm="avanza23"]') || document.querySelector('[data-cpm="prossima-v2"]');
  const fuori = cpm ? [...document.querySelectorAll(`[data-cpm="${cpm}"]`)].filter(e => !sez || !sez.contains(e)).length : 0; const r = q && q.getBoundingClientRect();
  return { c: !!q, fuori, y: r && Math.round(r.top + scrollY), gioca: t && Math.round(t.getBoundingClientRect().top), sopra: !!(r && t && r.bottom <= t.getBoundingClientRect().top), testo: q && q.innerText.replace(/\s+/g, ' ').slice(0, 130) }; }, [k, cpm]);
for (const [w, h, testo] of [[384, 758, ''], [360, 640, '30']]) {
  const p = await apri(w, h, testo), T = `${w}x${h}`;
  for (const [nome, C] of Object.entries(CASI)) { await stato(p, C.stato); if (!ROSSO) { await sleep(900); const B = await p.evaluate(() => { const a = [...document.querySelectorAll('[data-cpm="avanza23"],[data-cpm="gioca1939"]')], n = document.querySelector('.cpm-nav-strisce'), f = n ? n.getBoundingClientRect().top : innerHeight; return a.some(b => { const r = b.getBoundingClientRect(); return r.height > 0 && r.top >= 0 && r.top + 40 <= f; }); }); add(`${T} ${nome}: «Gioca» in vista senza scorrere`, B, B ? 'si' : 'no'); }
    if (FOTO) await p.screenshot({ path: `${OUT}${ROSSO ? 'rosso' : 'verde'}-${w}-${nome}.png` });
    for (const [k, cpm] of Object.entries(C.voci)) { const g = await guarda(p, k, cpm);
      add(`${T} ${nome}/${k} in testa`, g.c && g.sopra && !g.fuori, g.c ? `y ${g.y}, tasto ${g.gioca}, altrove ${g.fuori} · «${g.testo}»` : `non e' in «Da decidere» (altrove ${g.fuori})`); if (!g.c) continue;
      const riga = p.locator(`[data-cpm="dec1253-${k}"]`); if (await riga.count()) { await riga.tap(); await sleep(800); }
      if (FOTO) await p.screenshot({ path: `${OUT}verde-${w}-${nome}-${k}.png` });
      const a = await p.evaluate(k => { const q = document.querySelector(`[data-cpm="scelta199-${k}"]`), rg = q.querySelector(`[data-cpm="dec1253-${k}"]`), corpo = q.querySelector('[data-dec1253-corpo]') || q; const bs = [...corpo.querySelectorAll('button')].filter(x => x.offsetParent && !x.disabled);
        const tit = rg ? (rg.querySelector('.cpm-mom400') || {}).innerText || '' : ''; const male = [];
        for (const x of bs) { x.scrollIntoView({ block: 'center' }); const r = x.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (!(e && (x === e || x.contains(e))) || r.left < 0 || r.right > innerWidth + 1 || r.height < 36) male.push(x.innerText.slice(0, 20)); }
        return { n: bs.length, male, doppio: !!tit && corpo.innerText.split('\n').some(x => x.trim().toLowerCase() === tit.trim().toLowerCase()), tit, largo: document.documentElement.scrollWidth - innerWidth }; }, k);
      add(`${T} ${nome}/${k} tasti`, a.n > 0 && !a.male.length && !a.doppio && a.largo <= 0, `${a.n} tasti${a.male.length ? ', non toccabili: ' + a.male.join(' | ') : ''}${a.doppio ? ', titolo ripetuto «' + a.tit + '»' : ''}`);
      await p.evaluate(k => { const q = document.querySelector(`[data-cpm="scelta199-${k}"]`), c = q.querySelector('[data-dec1253-corpo]') || q, bs = [...c.querySelectorAll('button')].filter(x => x.offsetParent && !x.disabled); bs[bs.length - 1].click(); }, k); await sleep(900);
      const d = await guarda(p, k, cpm); add(`${T} ${nome}/${k} fatta`, !d.c, d.c ? 'la riga e\' rimasta' : 'riga sparita'); await sgombra(p); await p.evaluate(() => window.__CPM_CAREER.goTab('dashboard')); await sleep(500); } }
  /* STORIE */
  await p.evaluate(() => { window.__CPM_POP224 = 1; });
  await stato(p, { week: 13, hasAgent: false, agent: null, agentHint: { due: 'first', fee: 5000 }, coachPactSeason: 0, coachPact: null, weekLived: true }); await sgombra(p); await sleep(500);
  const st = await p.evaluate(() => { const s = document.querySelector('[data-cpm="scelte199"]'), t = document.querySelector('[data-cpm="avanza23"]'); const v = s ? [...s.querySelectorAll('[data-cpm^="scelta199-storia-"]')].map(e => e.innerText.replace(/\s+/g, ' ').slice(0, 90)) : [];
    return { v, w: (window.__CPM_W2164 || []).slice(-3), sotto: [...document.querySelectorAll('button')].filter(x => x.offsetParent && /Ingaggia ·/.test(x.innerText) && !(s && s.contains(x)) && !x.closest('[data-cpm="pop224"]')).length, top: !!t }; });
  if (FOTO) await p.screenshot({ path: `${OUT}${ROSSO ? 'rosso' : 'verde'}-${w}-storie.png` });
  add(`${T} storie in testa`, st.v.length >= 1 && !st.sotto, `finestre della settimana ${st.w.length}, in «Da decidere»: ${st.v.join(' | ') || 'nessuna'}${st.sotto ? ', una ancora in fondo' : ''}`);
  await p.evaluate(() => { window.__CPM_POP224 = 0; });
  /* AVVISI: settimana con la partita da giocare, l'avviso compare a otto altezze della pagina */
  await stato(p, CASI.natale.stato); let coperti = 0, visti = 0, parole = '';
  for (let i = 0; i < 8; i++) { await p.evaluate(i => { const c = document.querySelector('.cpm-scroll'); (c || document.scrollingElement).scrollTop = i * 110; }, i); await sleep(200);
    await p.evaluate(() => window.__CPM_CAREER.notify247()); const t = await p.waitForSelector('[data-cpm="toast23"]', { timeout: 9000 }).catch(() => null); if (!t) continue; await sleep(750);
    const q = await p.evaluate(() => { const t = document.querySelector('[data-cpm="toast23"]'); if (!t) return null; const a = t.getBoundingClientRect(); return [...document.querySelectorAll('button')].filter(x => x.offsetParent !== null || getComputedStyle(x).position === 'fixed').filter(x => /^\W*(Gioca|Simula|Vivi la settimana)/i.test(x.innerText || '')).filter(x => { const r = x.getBoundingClientRect(); return r.width && r.left < a.right && r.right > a.left && r.top < a.bottom && r.bottom > a.top; }).map(x => x.innerText.slice(0, 20)); });
    if (q) { visti++; if (q.length) coperti++; } await p.waitForFunction(() => !document.querySelector('[data-cpm="toast23"]'), null, { timeout: 9000 }).catch(() => {}); }
  add(`${T} avviso mai sopra il tasto`, visti >= 6 && !coperti, `${visti} altezze viste, ${coperti} coi tasti coperti`);
  /* la scelta vera di una settimana: l'avviso dice le parole */
  parole = await p.evaluate(async () => { const C = window.__CPM_CAREER, n0 = (window.__CPM_NOTIFQ223 || []).length; C.patch({ coachTrust: 50 }); await new Promise(r => setTimeout(r, 300)); window.__CPM_CAREER.apriSettimana(); await new Promise(r => setTimeout(r, 700)); window.__CPM_CAREER.scegli(1); await new Promise(r => setTimeout(r, 900)); return (window.__CPM_NOTIFQ223 || []).slice(n0).join(' | '); });
  add(`${T} avviso con le parole`, /La tua scelta: Fiducia del mister \+2/.test(parole), parole || 'nessun avviso');
  await p.close();
}
await b.close(); srv.close();
if (errori.length) console.log('errori di pagina:', errori.slice(0, 4).join(' | '));
const ok = esiti.every(Boolean) && !errori.length; console.log(`${ROSSO ? 'ROSSO' : 'VERDE'}: ${esiti.filter(Boolean).length}/${esiti.length}`); process.exit(ok ? 0 : 1);
