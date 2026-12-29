#!/usr/bin/env node
/* [giro 3585 · PO-3812] GUARDIANO della guida iniziale — `npm run guida-3585` (verde e rosso insieme, ~2 minuti). Vuole dist-web fresca.
   Antonio 29/12: «suono inutile in questa schermata, deve rimanere solo la musica di sottofondo» (benvenuto dei cronisti), «togli il sonoro da questa schermata» (vigilia del
   provino), «anche da questa» (formazioni dei provini), «la musica in campo deve sparire». Percorso vero, coi clic: menu, benvenuto, creazione, vigilia, formazioni, ingresso
   in campo; poi, coi tre provini fatti, esito, offerte, arrivo nel club, Home.
   A. fino alle formazioni suona la musica e ogni altro canale e' a zero, anche con un boato lanciato apposta. B. all'ingresso in campo la musica si spegne e torna il pubblico.
   C. esito, offerte e arrivo: solo musica; nella Home della carriera la sigla smette. D. la prova del volume nelle opzioni si sente. Rosso __CPM_NO_G3585. */
import { sito, sleep } from './lib/audio-172.mjs'; import { launchBrowser } from './lib/harness.mjs';
const { srv, url } = sito(), c = n => `[data-cpm="${n}"]`, GIRO = process.env.CPM_FOTO;
async function apri(b, rosso, ls) {
  const x = await b.newContext({ viewport: { width: 1200, height: 860 }, serviceWorkers: 'block' }), p = await x.newPage(), errs = []; p.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
  await x.addInitScript(([r, ls]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G3585 = true; if (ls['cpm-trial-prog']) window.__CPM_RIEPILOGO915 = 1; if (!sessionStorage.g3585) { sessionStorage.g3585 = 1; localStorage.setItem('cpm-intro-seen', '1'); for (const k in ls) localStorage.setItem(k, ls[k]); } }, [rosso, ls]);
  await p.goto(url, { waitUntil: 'load', timeout: 60000 }); await p.waitForFunction(() => document.querySelectorAll('button').length > 2 || document.querySelector('[data-cpm="provino-post"]'), null, { timeout: 60000 }); await sleep(1500); return { x, p, errs }; }
/* il canale piu' alto fuori dalla musica, dopo aver lanciato un boato: e' quello che si sentirebbe */
const senti = async (p, nome, R) => { await p.waitForFunction(() => { const s = window.__CPM_GUIDA3585(); return s.bus && s.mus; }, null, { timeout: 12000 }).catch(() => {}); await p.evaluate(() => { try { AudioMgr.play('crowd.roar'); } catch (_e) {} }); await sleep(900);
  const s = await p.evaluate(() => window.__CPM_GUIDA3585()); if (GIRO) await p.screenshot({ path: `${GIRO}/${R.nome}-${nome}.png` }); R[nome] = { mus: s.mus, altri: s.bus ? Math.max(...Object.entries(s.bus).filter(([k]) => k !== 'music').map(([, v]) => v)) : -1, letto: s.letto, brusio: s.brusio }; };
async function braccio(rosso) { const b = await launchBrowser(), R = { nome: rosso ? 'rosso' : 'verde', errs: [] }; let prova = null;
  const vai = async (p, s, dopo) => { await p.waitForSelector(s, { timeout: 40000 }); await sleep(1000); await p.click(s); if (dopo) await p.waitForSelector(dopo, { timeout: 40000 }); };
  try { { const { x, p, errs } = await apri(b, rosso, {}); await p.mouse.click(3, 3); await senti(p, 'menu', R);
      await p.locator('button', { hasText: /nuova carriera/i }).last().click(); await p.waitForSelector(c('benvenuto3018')); await senti(p, 'benvenuto', R);
      R.prova = await p.evaluate(async () => { AudioMgr.preview('crowd'); await new Promise(r => setTimeout(r, 500)); return __CPM_GUIDA3585().bus.crowd; }); await sleep(2600);
      await vai(p, c('benvenuto3018-avanti')); await vai(p, c('benvenuto3018-crea'), '#cpm-nome401'); await p.fill('#cpm-nome401', 'Leo Prova'); await senti(p, 'creazione', R);
      await vai(p, c('crea-avanti-v2')); await vai(p, c('crea-inizia3000'), c('vigilia3001')); await sleep(1500); prova = await p.evaluate(() => localStorage.getItem('cpm-trial-prog')); await senti(p, 'vigilia', R);
      await p.locator('button', { hasText: /Gioca la partita/ }).first().click(); await p.locator('button', { hasText: /Ingresso in campo/ }).first().waitFor({ timeout: 40000 }); await senti(p, 'formazioni', R);
      await p.locator('button', { hasText: /Ingresso in campo/ }).first().click(); await p.waitForFunction(() => window.__CPM_GUIDA3585().letto, null, { timeout: 40000 }).catch(() => {}); await sleep(3000);
      const s = await p.evaluate(() => window.__CPM_GUIDA3585()); R.campo = { mus: s.mus, pubblico: s.bus.crowd, letto: s.letto }; if (GIRO) await p.screenshot({ path: `${GIRO}/${R.nome}-campo.png` }); R.errs.push(...errs); await x.close(); }
    { const t = JSON.parse(prova); t.ph = 'trial'; t.res = [{ goals: 3, assists: 1, rating: 9.2 }, { goals: 2, assists: 1, rating: 8.6 }, { goals: 3, assists: 0, rating: 9.1 }];
      const { x, p, errs } = await apri(b, rosso, { 'cpm-trial-prog': JSON.stringify(t) }); await p.waitForSelector(c('provino-post'), { timeout: 60000 }); await p.mouse.click(3, 3); await senti(p, 'esito', R);
      await vai(p, c('provini-offerte'), c('offerte3002')); await senti(p, 'offerte', R); await vai(p, c('firma3002'), c('arrivo3003')); await senti(p, 'arrivo', R);
      await vai(p, c('arrivo3003-via')); await p.waitForFunction(() => !window.__CPM_GUIDA3585().mus, null, { timeout: 15000 }).catch(() => {}); R.home = await p.evaluate(() => window.__CPM_GUIDA3585()); R.errs.push(...errs); await x.close(); }
  } catch (e) { R.guasto = String(e.message).split('\n')[0]; } await b.close(); return R; }
const [v, r] = await Promise.all([braccio(false), braccio(true)]); srv.close();
const st = [], ok = (n, q, i = '') => st.push([n, !!q, i]), solo = x => !!x && x.mus === 'home' && x.altri >= 0 && x.altri < 0.01 && !x.letto && !x.brusio, j = JSON.stringify;
for (const k of ['menu', 'benvenuto', 'creazione', 'vigilia', 'formazioni', 'esito', 'offerte', 'arrivo']) ok(`${'esito offerte arrivo'.includes(k) ? 'C' : 'A'} ${k}: solo la musica`, solo(v[k]), j(v[k]));
ok('A · il rosso si vede: pubblico alla vigilia e alle formazioni', r.vigilia && !solo(r.vigilia) && r.formazioni?.letto && !solo(r.formazioni), j([r.vigilia, r.formazioni]));
ok('B in campo niente musica, e il pubblico c\'e\'', v.campo && !v.campo.mus && v.campo.pubblico > 0.05 && v.campo.letto, j(v.campo)); ok('B · il rosso si vede: musica sotto la partita', !!r.campo?.mus, j(r.campo));
ok('C nella Home della carriera la sigla smette', v.home && !v.home.mus && !v.home.solo, j(v.home)); ok('D la prova del volume si sente anche nel menu', v.prova > 0.05, String(v.prova));
ok('percorso intero, pagine senza errori', !v.guasto && !r.guasto && !v.errs.length && !r.errs.length, [v.guasto, r.guasto, ...v.errs, ...r.errs].filter(Boolean).slice(0, 3).join(' | '));
st.forEach(([n, o, i]) => console.log((o ? '✓ ' : '✗ ') + n + (i ? ' — ' + i : ''))); const male = st.filter(x => !x[1]).length;
console.log(male ? `ROSSO guida-3585: ${male} su ${st.length}` : `VERDE guida-3585: ${st.length}/${st.length}`); process.exit(male ? 1 : 0);
