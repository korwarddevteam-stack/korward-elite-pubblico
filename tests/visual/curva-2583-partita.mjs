/* [giro 2583 PO-2810] UNA PARTITA VERA CHE FINISCE COME VOGLIO: salvataggio dei controlli (Frankfurt, campionato), provini e scelte no.
   La partita comincia davvero; dopo il calcio d'inizio il varco __CPM_SALTA297 porta orologio e tabellone all'87' e il fischio e'
   quello del gioco (_goEndOrCeremony). o = {casa, h, a, derby, no:[interruttori], glb, vp, tod, ferma (la scena non si chiude: per i film)}. h e a: gol nostri e loro. */
import fs from 'node:fs';
import { installCdnRoutes, sleep } from './lib/harness.mjs';
const base = JSON.parse(fs.readFileSync(new URL('./fixtures/save-c177-s5w20.json', import.meta.url)));
export function salva2583({ casa = true } = {}) {
  const S = JSON.parse(JSON.stringify(base)), v = JSON.parse(S['cpm-v3']), p = v.player; delete S['cpm-match-resume']; delete S['cpm-v3-riserva'];
  /* in trasferta: la giornata dopo, che nel calendario del salvataggio e' gia' fuori casa (girare la sede a mano fa rifare il calendario) */
  let m = p.calendar.find(x => x.week === p.week && !x.type && !x.played);
  if (!casa) { m.played = true; m.result = { won: false, drew: true, homeScore: 1, awayScore: 1, simulated: true }; p.week++; p.weekLived = false; m = p.calendar.find(x => x.week === p.week && !x.type && !x.played); }
  S['cpm-v3'] = JSON.stringify(v); S['cpm-match-speed'] = '2';
  return { S, io: p.club.id, opp: m.opponentId };
}
export async function partita2583(b, port, o) {
  const { S, io, opp } = salva2583(o), ctx = await b.newContext({ viewport: o.vp || { width: 384, height: 758 }, deviceScaleFactor: o.dsf || 1, isMobile: true, hasTouch: true }), page = await ctx.newPage(), errori = [];
  page.on('pageerror', e => errori.push(String(e.message).slice(0, 200))); await installCdnRoutes(page);
  await page.addInitScript(([s, no, glb, tod, ferma]) => { window.__CPM_GLB = glb; window.__CPM_PRESENT = 1; if (ferma) window.__CPM_CER_HOLD = true; if (tod) window.__CPM_TOD = tod; for (const k of no) window[k] = 1; for (const k of Object.keys(s)) localStorage.setItem(k, s[k]); }, [S, o.no || [], o.glb !== false, o.tod || null, !!o.ferma]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1200);
  /* il salvataggio non ha derby: la coppia della giornata diventa un derby vero nella tabella del gioco */
  if (o.derby) await page.evaluate(([x, y]) => { DERBIES[x + '-' + y] = { name: 'Derby di prova', e: '⚡' }; }, [io, opp]);
  if (o.v) await page.evaluate(v => { const f = variante2584; variante2584 = (r, a) => f(r, { ...a, ...v }); }, o.v);/* [giro 2584] solo per i film: fatti dell'eroe e scene gia' viste a richiesta */
  const via = await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} return window.__CPM_CAREER.playMatch(); }); if (via !== true) throw new Error('partita non aperta: ' + via);
  if (process.env.CPM_FOTO) { await sleep(900); await page.screenshot({ path: process.env.CPM_FOTO }); }
  await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 60000 });
  await page.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 7, policy: 'seeded', tickMs: 300 }));
  const t0 = Date.now(); let salto = false, ph = '';
  while (Date.now() - t0 < 480000) {
    ph = await page.evaluate(() => window.__CPM_PHASE()).catch(() => '');
    if (!salto && ph === 'playing') { salto = true; await page.evaluate(([h, a]) => { window.__CPM_SET_NUMHL && window.__CPM_SET_NUMHL(0); window.__CPM_SALTA297(87, h, a); }, [o.h, o.a]); }
    if (ph === 'ceremony' || ph === 'ended') break; await sleep(250);
  }
  const leggi = () => page.evaluate(() => { const q = document.querySelector('[data-cpm="curva2583"]'), bx = document.querySelector('[data-cpm="box-fischio"]'), s = document.querySelector('[data-cpm="salta"]'), w = window.__CPM_G2583; return { fase: window.__CPM_PHASE(), riga: q ? q.textContent : null, box: bx ? bx.innerText.replace(/\s+/g, ' ') : null, salta: s ? s.innerText : null, w: w ? { tipo: w.tipo, t: w.t, fila: w.fila, s: w.s, dmin: w.dmin, fischi: w.fischi, q: w.q } : null, sc: window.__CPM_SCORE && window.__CPM_SCORE(), e: window.__CPM_E2583 || null }; });
  return { ctx, page, errori, fase: ph, leggi, secondi: Math.round((Date.now() - t0) / 1000) };
}

/* [giro 2587] prima di FORZARE la scena si esce dall'highlight: openMatch si ferma su una scelta aperta e il suo timer, scaduto a scena in corso,
   riportava la partita in gioco (campo 2D, 3D fermo a meta' festa). Nel gioco vero la scena parte dopo il fischio e il caso non esiste. */
export async function fuoriScelta2587(p) {
  await p.evaluate(() => window.__CPM_BG_INJECT('poss', 50, 50)); await p.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 20000 }); await sleep(600);
}
