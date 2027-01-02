#!/usr/bin/env node
/* [giro 4156 · PO-4383, Antonio 02/01 «La parata non è partita»] LA PARATA PRIMA DELLA NAZIONALE PARTE SEMPRE.
   Causa: la scena montata di nascosto dietro la Home veniva smontata nell'istante in cui la schermata la prendeva (la regola «se non sei alla fine della stagione, butta la parata» girava
   dopo l'apertura). Restavano titolo e «Continua» sulla pagina scura. Succedeva proprio quando la parata era gia' pronta, cioe' aspettando un po' sulla Home.
     A · carriera vera alla W.39, scudetto ed Europeo davanti: si aspetta che la parata sia montata dietro la Home, si tocca il tasto, e per GUARDA secondi c'e' una tela collegata che disegna
     B · la stessa scena arriva alla sua chiusura con la rete di sicurezza 3707 accesa: la parata resta aperta finche' non si tocca «Continua», e il diario dei guasti e' vuoto
     C · la grafica 3D non parte (nessun contesto): entro 15 s c'e' la chiusura blu con stemma e testo, mai la pagina scura; «Continua» porta alla Home
   Rosso window.__CPM_NO_G4156: A e C cadono. Uso: npm run parata-nera-4156 (CPM_PARTE=verde|rosso · CPM_SOLO=A,C · CPM_FOTO=<cartella>) */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
import { apriCarriera166, sleep } from './lib/partita-166.mjs';
const FOTO = process.env.CPM_FOTO || '', SOLO = (process.env.CPM_SOLO || 'A,B,C').split(','), GUARDA = +(process.env.CPM_GUARDA || 12);
const em = { active: true, done: false, type: 'Europeo', season: 6, phase: 'group', host: 'Germania', qualOpponents: ['Belgio', 'Olanda'], qualMatchIdx: 2, qualPts: 6, qualDone: true, qualQualified: true, groupOpponents: ['Belgio', 'Francia', 'Spagna'], groupMatchIdx: 0, groupPts: 0, groupDone: false, koPhase: null, koOpponent: null, koResult: null, matches: [] };
const patch = { position: 'Attaccante', proStatus: 'pro', season: 6, week: 39, weekLived: true, nation: 'Italia', nationalCaps: 12, ovr: 84, euroMondiale: em, nationsCupQueue: null, cammino440: null, injured: false, injuryWeeks: 0, injury: null, lista4026: null, convocazioni848: { prima: true, tornei: [] }, parata4088: null, seasonClosedAt: 5, euro: null };
/* cosa c'e' davvero nella parata: la tela (fuori dalle copie in attesa), quante volte ha disegnato, la chiusura */
const stato = P => P.evaluate(() => { const r = document.querySelector('[data-cpm="parata4088"]'); if (!r) return { aperta: 0 }; const c = [...r.querySelectorAll('canvas')].find(x => x.isConnected && x.getBoundingClientRect().height > 300), f = r.querySelector('[data-cpm="fine3957"]');
  return { aperta: 1, tela: !!c, disegni: window.__D4156 | 0, chiusa: f && f.dataset.chiusa === '1', sfondo: getComputedStyle(r).backgroundImage !== 'none', testo: r.innerText.replace(/\s+/g, ' ').slice(0, 220), schermo: window.__CPM_CAREER.screen(), guasti: ((window.__CPM_G3707 || {}).log || []).length }; });
async function caso(k, rosso) {
  const no = [], dice = (c, t) => { if (!c) no.push(t); }, O = { k };
  const A = await apriCarriera166({ glb: true, init: { __CPM_GLB: true, __CPM_TOD: 'night', __CPM_SCENE3988: 1, __CPM_SCENE4026: 1, __CPM_G2794: 1, __CPM_FIN3957: {}, ...(k === 'B' ? { __CPM_RETE3707: 1 } : {}), __CPM_NO_G4156: rosso }, nome: 'Marco Collaudini', reseed: 4088, vp: { width: 384, height: 758 } }), P = A.page;
  try {
    await P.evaluate(patch => { const c = window.__CPM_CAREER, s = c.snapshot(), id = s.club && s.club.id; let st = (s.standings || []).map((t, i) => ({ ...t, played: 34, pts: 40 + ((i * 7) % 30), gd: 0, gf: 30, ga: 30 })); const me = st.findIndex(t => t.id === id); if (me >= 0) st[me] = { ...st[me], pts: 95, gd: 40 };
      c.patch({ ...patch, standings: st, calendar: (s.calendar || []).filter(m => m && m.type !== 'national').map(m => m.played ? m : { ...m, played: true, result: m.result || { homeScore: 1, awayScore: 0, won: true } }) }); c.dismiss(); c.goTab('dashboard'); }, patch);
    if (k === 'C') await P.evaluate(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a); }; });
    else { O.pronta = await P.waitForFunction(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} const w = (window.__CPM_W3441 || {}).parata; return w && w.pronta && !w.presa; }, null, { timeout: 180000, polling: 500 }).then(() => 1, () => 0); dice(O.pronta, 'la parata non si monta dietro la Home'); }
    await P.evaluate(() => { /* ogni disegno della parata passa da qui */ const p = WebGL2RenderingContext.prototype, o = p.drawElements; p.drawElements = function (...a) { const c = this.canvas; if (c && c.isConnected && c.closest && c.closest('[data-cpm="parata4088"]')) window.__D4156 = (window.__D4156 | 0) + 1; return o.apply(this, a); }; });
    await sleep(1500); const tocco = await P.evaluate(() => { window.__CPM_CAREER.dismiss(); const b = [...document.querySelectorAll('button')].filter(x => /parata/i.test(x.innerText) && x.getBoundingClientRect().width > innerWidth * .4).pop(); if (b) b.click(); return b ? b.innerText.replace(/\s+/g, ' ') : ''; });
    dice(tocco, 'manca il tasto della parata'); O.tasto = tocco;
    if (k === 'A') { for (let i = 0, prima = -1; i < 3; i++) { await sleep(GUARDA * 1000 / 3); const s = await stato(P); O['s' + i] = { tela: s.tela, disegni: s.disegni }; dice(s.aperta && s.tela && s.disegni > prima, `dopo ${Math.round((i + 1) * GUARDA / 3)} s ${s.tela ? 'la tela non disegna' : 'nessuna tela: pagina scura'} (disegni ${s.disegni})`); prima = s.disegni; } }
    if (k === 'B') { O.ferma = await P.waitForFunction(() => (window.__CPM_FIN3957 || {}).ferma, null, { timeout: 400000, polling: 500 }).then(h => h.jsonValue(), () => 0); dice(O.ferma, 'la parata non arriva alla chiusura'); await sleep(20000); const s = await stato(P); O.s = { aperta: s.aperta, chiusa: s.chiusa, guasti: s.guasti }; dice(s.aperta && s.chiusa, 'la parata si e\' chiusa da sola dopo il finale'); O.guasti = await P.evaluate(() => JSON.stringify(((window.__CPM_G3707 || {}).log || []))); dice(O.guasti === '[]', 'guasto segnato per errore: ' + O.guasti); }
    if (k === 'C') { O.chiusa = await P.waitForFunction(() => { const r = document.querySelector('[data-cpm="parata4088"] [data-cpm="fine3957"]'); return r && r.dataset.chiusa === '1'; }, null, { timeout: 20000 }).then(() => 1, () => 0); await sleep(2600); const s = await stato(P); O.s = { tela: s.tela, chiusa: s.chiusa, sfondo: s.sfondo }; dice(s.aperta && s.sfondo && s.chiusa && /Che giornata/.test(s.testo), 'senza 3D resta la pagina scura: ' + JSON.stringify(s)); }
    if (FOTO) await P.screenshot({ path: `${FOTO}/${rosso ? 'rosso' : 'verde'}-${k}.png` });
    await P.evaluate(() => { const b = [...document.querySelectorAll('[data-cpm="parata4088"] button')].find(x => /Continua/i.test(x.innerText)); if (b) b.click(); }); await sleep(2000);
    const f = await P.evaluate(() => ({ s: window.__CPM_CAREER.screen(), p: window.__CPM_CAREER.snapshot().parata4088, el: [...document.querySelectorAll('[data-k3441="parata"]')].length })); O.dopo = f; dice(f.s === 'dashboard' && f.p === 6 && !f.el, '«Continua» non torna alla Home pulita: ' + JSON.stringify(f));
    const er = A.errs.filter(x => !(k === 'C' && /WebGL/i.test(x))); if (er.length) no.push('errori di pagina ' + er.join(' · '));
  } catch (e) { no.push('errore: ' + String(e.message).slice(0, 300)); } finally { O.no = no; await A.b.close(); A.srv.close(); }
  return O; }
let v = true, r = true;
if (process.env.CPM_PARTE !== 'rosso') for (const k of SOLO) { const O = await caso(k, false); console.log('  verde', JSON.stringify(O)); v = v && !O.no.length; }
if (process.env.CPM_PARTE !== 'verde') for (const k of SOLO.filter(x => x !== 'B')) { const O = await caso(k, true); console.log('  rosso', JSON.stringify(O)); r = r && O.no.some(x => /pagina scura/.test(x)); }
console.log(`VERDE: ${v ? 'PASSA' : 'NON PASSA'}`); console.log(`ROSSO: ${r ? 'CADE come deve' : 'NON CADE'}`); process.exit(v && r ? 0 : 1);
