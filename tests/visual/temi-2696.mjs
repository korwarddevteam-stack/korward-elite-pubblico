#!/usr/bin/env node
/* [giro 2696 · PO-2923] GUARDIANO dei cinque temi musicali — `npm run temi-2696` (verde e rosso insieme; il rosso e' __CPM_NO_G2696).
   A. repo: per ogni tema i due file col peso del registro, licenza CC0 con pagina, autore, data e sha256, autore nei crediti, volume pari.
   B. carriera vera sul salvataggio sintetico: la trattativa col presidente accende «presidente» e chiudendola tace; gli autografi accendono
      «vita»; un derby accende «vigilia» prima della partita, in campo nessun tema, al fischio il tema giusto per il risultato, tornati in
      carriera niente. Una partita qualunque non ha la vigilia. Muto e volume: il tema passa dal canale della musica (interruttore spento = niente).
   C. rosso: stesse scene, nessun tema suona. Un tema che non si e' potuto provocare = rosso. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { apriCarriera166, apriPrompt166, gioca166, chiudi166, sleep } from './lib/partita-166.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), TEMI = ['vigilia', 'vittoria', 'sconfitta', 'vita', 'presidente'];
const st = [], ok = (n, c, i = '') => st.push([n, !!c, i]);
const reg = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/audio/LICENZE.json'), 'utf8')).altri, cred = fs.readFileSync(path.join(ROOT, 'src/17-menu-creazione-pannelli.jsx'), 'utf8');
const guai = []; let peso = 0;
for (const k of TEMI.map(k => k === 'sconfitta' ? 'vigilia-c' : k)/* [giro 3520] */) for (const e of ['ogg', 'mp3']) {
  const n = `music/temi/2696-${k}.${e}`, r = reg[n], f = path.join(ROOT, 'assets/audio', n), b = fs.existsSync(f) ? fs.statSync(f).size : 0; peso += b;
  if (!r || !b || r.byte[e] !== b) { guai.push(n + ' peso'); continue; }
  const s = r.sorgente || {}; if (r.cc0 !== true || !/^CC0/.test(s.licenza || '') || !/^https:\/\/opengameart\.org\/content\//.test(s.pagina || '') || !s.autore || !/^\d{4}-\d\d-\d\d$/.test(s.letta || '') || !/^[0-9a-f]{64}$/.test(s.sha256 || '')) guai.push(n + ' licenza');
  if (Math.abs(r.lufs + 20) > 0.5 || r.picco_dbfs > -1.5) guai.push(n + ' volume'); if (!cred.includes(`«${r.titolo}»`)) guai.push(n + ' crediti');
}
ok('file, licenze, volumi e crediti', !guai.length, guai.join(', ') || `10 file, ${(peso / 1e6).toFixed(1)} MB`);

const T = p => p.evaluate(() => window.__CPM_TEMA2696 && __CPM_TEMA2696());
const aspetta = async (p, k, ms = 15000) => { const t0 = Date.now(); let s; while (Date.now() - t0 < ms) { s = await T(p); if (s && (k ? s.ora === k && s.suona : !s.ora && !s.suona)) return true; await sleep(150); } return false; };
const apri = (rosso, extra = {}, nome, init = {}) => apriCarriera166({ glb: !!init.__CPM_FIRMA1019, init: { __CPM_AUDIO402: true, __CPM_AUTOGRAFI883: true, ...(rosso ? { __CPM_NO_G2696: true } : {}), ...init }, vel: '2', nome, patch: { autografi883: 5, popularity: 20, ...extra } });
const pronto = async p => { await p.mouse.click(4, 4); return p.waitForFunction(() => { const s = window.__CPM_AUDIO172 && __CPM_AUDIO172(); return s && s.ready; }, null, { timeout: 30000 }).then(() => true).catch(() => false); };

async function scene(rosso) {
  const { page: p, b, srv, errs } = await apri(rosso), R = { pronto: await pronto(p) };
  R.prima = await aspetta(p, null, 2000);
  R.nego = await p.evaluate(() => __CPM_CAREER.nego1008()); await sleep(400); R.pila = (await T(p)).pila.join(); R.presidente = await aspetta(p, 'presidente', rosso ? 4000 : 15000);
  await p.evaluate(() => { AudioMgr.setOn('music', false); }); R.spento = await p.evaluate(() => !AudioMgr.getCfg().on.music); await p.evaluate(() => { AudioMgr.setOn('music', true); });
  await p.evaluate(() => __CPM_CAREER.dismiss()); R.chiuso = await aspetta(p, null, 5000);
  await p.evaluate(() => { AudioMgr.setOn('music', false); __CPM_CAREER.nego1008(); }); await sleep(1500); R.muto = !(await T(p)).suona; await p.evaluate(() => { AudioMgr.setOn('music', true); __CPM_CAREER.dismiss(); }); await aspetta(p, null, 5000);
  await p.evaluate(() => __CPM_CAREER.patch({ popularity: 78, autografi883: 1, week: 6, weekLived: 6 })/* [giro 3513] dal giro 2593 nelle prime due settimane gli autografi aspettano: il salvataggio di prova stava alla seconda */); R.autografi = await p.waitForFunction(() => __CPM_TEMA2696().pila.includes('vita'), null, { timeout: 20000 }).then(() => true).catch(() => false);
  R.vita = await aspetta(p, 'vita', rosso ? 4000 : 15000);
  R.cer = await p.evaluate(async () => { AudioMgr.ceremony('premiazioni'); const a = __CPM_TEMA2696().ora; AudioMgr.ceremony(null); return a; });
  R.vitaFine = await p.waitForFunction(() => !__CPM_TEMA2696().pila.length, null, { timeout: 60000 }).then(() => true).catch(() => false);
  R.log = (await T(p)).log; R.errs = errs; await b.close(); srv.close(); return R;
}
/* le altre scene agganciate, aperte coi ganci di collaudo dei loro guardiani: ufficio del mister, impegno, firma e visite mediche */
async function altre() {
  const { page: p, b, srv, errs } = await apri(false, {}, undefined, { __CPM_UFFICIO862: 1, __CPM_IMPEGNI863: 1, __CPM_FIRMA1019: 1, __CPM_INFERMERIA1018: 1 }), R = { pronto: await pronto(p) };
  const chiudi = q => p.evaluate(q => { const x = document.querySelector(q); if (x) x.click(); return !!x; }, q), scena = q => p.waitForSelector(q, { timeout: 30000, state: 'attached' }).then(() => true).catch(() => false);
  await p.evaluate(() => __CPM_CAREER.misterUfficio862('fiducia')); R.ufficio = [await scena('[data-cpm="ufficio862"]'), await aspetta(p, 'presidente'), await chiudi('[data-cpm="ufficio862-salta"]'), await aspetta(p, null, 5000)];
  await p.evaluate(() => { __CPM_CAREER.misterUfficio862(null); __CPM_CAREER.dismiss(); }); await sleep(500);
  R.imp = await p.evaluate(i => __CPM_CAREER.apriImpulso(i), "wi_sponsor_pers"); await sleep(700);
  await p.evaluate(() => { const c = [...document.querySelectorAll('button')].find(x => /Firmo|Ci vado con|Vado —|Lo pago io/.test(x.textContent || '')); if (c) c.click(); }); for (let i = 0; i < 5; i++) { await sleep(600); await p.evaluate(() => { __CPM_CAREER.dismiss(); const d = [...document.querySelectorAll('[role=dialog]')].pop(), x = d && [...d.querySelectorAll('button')].pop(); if (x) x.click(); }); }/* [giro 3438] la scena aspetta che si chiudano le finestre: si risponde al mister che «ti cerca» */
  R.impegno = [await scena('[data-cpm="impegno863"]'), await aspetta(p, 'vita'), await chiudi('[data-cpm="salta863"]'), await aspetta(p, null, 5000)];
  await p.evaluate(() => { __CPM_CAREER.dismiss(); const C = __CPM_CAREER, k = CLUBS.find(x => x.id !== C.snapshot().club.id && x.p >= 80), o = generateTransferOffer(C.snapshot()) || { wage: 30000, duration: 3 }; window.__O = { ...o, club: { id: k.id, n: k.n, a: k.a, p: k.p, c: k.c, c2: k.c2, nat: k.nat, lg: k.lg, isU18: false }, type: 'Trasferimento', isRenewal: false }; });
  for (let t = 0; t < 4; t++) { await p.evaluate(() => __CPM_CAREER.setOffer(window.__O)); await sleep(700); await p.evaluate(() => __CPM_CAREER.acceptOffer()); await sleep(900); if (await p.evaluate(() => __CPM_CAREER.snapshot().club.id === window.__O.club.id)) break; }
  R.firma = [await scena('[data-cpm="firma1019"]'), await aspetta(p, 'presidente'), await chiudi('[data-cpm="salta1019"]')];
  R.visite = [await scena('[data-cpm="infermeria1018"]'), await aspetta(p, 'vita'), await chiudi('[data-cpm="salta1018"]'), await aspetta(p, null, 5000)];
  R.errs = errs; await b.close(); srv.close(); return R;
}
const DEBOLE = { ovr: 30, stats: { 'velocità': 30, tecnica: 30, fisico: 30, 'mentalità': 30, tiro: 25, passaggio: 30, dribbling: 30, posizionamento: 30 }, club: { id: 'b04', n: 'FC Werkstadt', a: 'WRK', p: 35, c: '#dc2626', c2: '#111111', nat: '🇩🇪', lg: 'Deutsche Liga' } };/* stessa partita con una squadra debole: si perde */
async function partita(derby, debole) {
  const { page: p, b, srv, errs } = await apri(false, debole ? DEBOLE : {}, 'Aldo Rossi'), R = { pronto: await pronto(p) };
  R.opp = await p.evaluate((d) => { const m = __CPM_CAREER.thisWeekMd(), id = m && m.oppId, k = Object.keys(DERBIES).filter(x => x === 'b04-' + id || x === id + '-b04'); k.forEach(x => { delete DERBIES[x]; }); if (d) DERBIES['b04-' + id] = { name: 'Derby di prova' }; return id; }, derby);
  await apriPrompt166(p);
  await p.evaluate(() => { window.__T96 = []; setInterval(() => { try { const f = __CPM_PHASE && __CPM_PHASE(), s = __CPM_TEMA2696(); const v = f + ':' + (s.suona ? s.ora : s.ora ? '(' + s.ora + ')' : '-'); if (__T96.at(-1) !== v) __T96.push(v); } catch (e) {} }, 60); });
  if (derby) { /* ci si ferma sulla schermata di prima della partita, come fa chi gioca */
    await p.evaluate(() => [...document.querySelectorAll('[data-cpm="partita23"] button')].find(x => /^Gioca la partita/.test(x.textContent.trim())).click());
    R.vigilia = await aspetta(p, 'vigilia', 20000); R.fase = await p.evaluate(() => __CPM_PHASE()); await b.close(); srv.close(); R.errs = errs; return R; }
  const g = await gioca166(p, 'intera', { seme: 7300, tetto: 240000 }); R.finita = g.finita; R.score = g.score;
  R.fine = await p.evaluate(() => __CPM_TEMA2696()); await chiudi166(p); R.dopo = await aspetta(p, null, 8000); R.log = await p.evaluate(() => __T96); R.errs = errs; await b.close(); srv.close(); return R;
}
const [v, r, d, q, q2, m] = await Promise.all([scene(false), scene(true), partita(true), partita(false), partita(false, true), altre()]), Q = [q, q2];
ok('audio pronto, pagine pulite', v.pronto && r.pronto && d.pronto && m.pronto && Q.every(x => x.pronto) && ![v, r, d, q, q2, m].some(x => x.errs.length), [v, r, d, q, q2, m].flatMap(x => x.errs).join());
ok('trattativa col presidente: il suo tema, poi silenzio', v.prima && v.pila === 'presidente' && v.presidente && v.chiuso, JSON.stringify([v.nego, v.pila, v.presidente, v.chiuso]));
ok('musica spenta: nessun tema', v.muto, '');
ok('autografi: il tema delle scene di vita, poi silenzio', v.autografi && v.vita && v.vitaFine, JSON.stringify([v.autografi, v.vita, v.vitaFine]));
for (const [k, n] of [['ufficio', 'ufficio del mister'], ['impegno', 'impegno fuori dal campo'], ['firma', 'firma'], ['visite', 'visite mediche']]) ok(n + ': la sua musica, poi silenzio', m[k].every(Boolean), JSON.stringify(m[k]));
ok('una cerimonia ha la precedenza', v.cer == null, String(v.cer));
ok('derby: la vigilia ha la sua musica', d.vigilia, `${d.opp} · ${d.fase}`);
const att = x => !x.score ? 'x' : x.score.h > x.score.a ? 'vittoria' : x.score.h < x.score.a ? 'sconfitta' : null;
ok('partite qualunque: nessun tema prima e in campo', Q.every(x => x.finita && x.log.length > 2 && !x.log.some(l => !/^ended/.test(l) && !/:-$/.test(l))), Q.map(x => x.log.filter(l => !/:-$/.test(l)).join(' ')).join(' | '));
ok('al fischio il tema del risultato, poi silenzio', Q.every(x => x.finita && (x.fine.ora || null) === att(x) && x.dopo && (!att(x) || x.log.includes('ended:' + att(x)))), Q.map(x => `${JSON.stringify(x.score)} → ${x.fine.ora}`).join(' | '));
ok('viste una vittoria e una sconfitta', Q.some(x => att(x) === 'vittoria') && Q.some(x => att(x) === 'sconfitta'), Q.map(att).join(', '));
ok('il rosso resta senza temi', r.pila === 'presidente' && r.autografi && !r.presidente && !r.vita && !r.log.length, JSON.stringify(r.log));
for (const [n, c, i] of st) console.log(`${c ? '✓' : '✗'} ${n} — ${i}`); const ko = st.filter(x => !x[1]); console.log(ko.length ? `ROSSO: ${ko.map(x => x[0]).join(' | ')}` : 'VERDE: tutto a posto'); process.exit(ko.length ? 1 : 0);
