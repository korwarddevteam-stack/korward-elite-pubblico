#!/usr/bin/env node
/* [giro 2263 · PO-2490] SONDA (non guardiano): quante volte si ripete la settimana di un professionista.
   Gioca N stagioni di fila con gli handler veri (__CPM_CAREER.step) e scrive, settimana per settimana, cosa esce (impulso, spogliatoio, verifica,
   racconto, intervista) e la riga del mister. Conta le ripetizioni nella stagione e nella carriera e le settimane senza niente di nuovo
   (evento gia' visto in questa stagione, oppure settimana senza evento). Uso: CPM_CHROME=... node misura-2263.mjs [stagioni] [profilo 0-2] ; CPM_FLAG=... */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const NS = +(process.argv[2] || 3), PR = [{ v: 66, lg: 'Lega B', id: 'sal', n: 'FC Salernum', p: 45, eta: 20, pos: 'ATT', nome: 'Dino Prova' }, { v: 78, lg: 'Lega A', id: 'milan', n: 'AC Milano', p: 88, eta: 25, pos: 'CEN', nome: 'Elio Prova' }, { v: 60, lg: 'Lega A', id: 'sal', n: 'FC Salernum', p: 45, eta: 30, pos: 'DIF', nome: 'Ugo Prova' }][+(process.argv[3] || 0)];
const FLAG = (process.env.CPM_FLAG || '').split(',').filter(Boolean), v = PR.v, s0 = 3;
const srv = await startServer(), b = await launchBrowser(), page = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(page);
const err = []; page.on('pageerror', e => err.push(e.message.slice(0, 140)));
const save = { phase: 'career', player: { name: PR.nome, nation: 'Italia', avatarId: 0, proStatus: 'pro', season: s0, week: 1, weekLived: false, age: PR.eta, ovr: v, tutorialDone: true, position: PR.pos, club: { id: PR.id, n: PR.n, a: PR.n.slice(3, 6).toUpperCase(), p: PR.p, c: '#7f1d1d', c2: '#ffffff', nat: '🇮🇹', lg: PR.lg },
  stats: Object.fromEntries(['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].map(k => [k, v])), form: 65, morale: 62, fatigue: 10, coachTrust: 62, popularity: 25, matchHistory: [], log: [],
  contract: { duration: 5, wage: 9000, expiresAtSeason: s0 + 5 }, estateSeason955: s0, campDone: true, presidentModalSeason: s0, jerseyNumSeason: s0, drawSeen: s0, mercatoSeen: s0, presentSeason: s0 } };
await page.addInitScript(([d, f]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; for (const x of f) window[x] = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(d)); }, [save, FLAG]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
await page.evaluate(() => { window.__CPM_CAREER.resolveOpening(); window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('dashboard'); }); await sleep(400);
const snap = () => page.evaluate(() => window.__CPM_CAREER.snapshot());
const R = [], LOG = [];
/* le notizie escono coi nomi e i numeri: si confronta la forma (nomi propri → N, numeri → 0) */
const forma = (t) => String(t).replace(/[A-ZÀ-Ú][\wà-ù.'’-]*( [A-ZÀ-Ú][\wà-ù.'’-]*)*/g, 'N').replace(/\d+([.,]\d+)?/g, '0').replace(/\s+/g, ' ').trim();
const nuove = (p0, p1) => { for (const k of ['log', 'diary', 'news', 'inbox', 'socialFeed', 'posts']) { const a = p0[k], z = p1[k]; if (!Array.isArray(z)) continue; const g = new Set((a || []).map(x => JSON.stringify(x))); for (const x of z) if (!g.has(JSON.stringify(x))) { const t = typeof x === 'string' ? x : (x.txt || x.text || x.t || x.title || x.msg || ''); if (t) LOG.push({ s: p0.season, w: p0.week, t: k + ' ' + forma(t) }); } } };
let prec = null; let fermo = 0, ult = '';
for (let i = 0; i < NS * 130; i++) {
  const p0 = await snap(); if (prec && prec.season === p0.season) nuove(prec, p0); prec = p0; if (p0.season >= s0 + NS) break; const ch = p0.season + '|' + p0.week + '|' + p0.weekLived; if (ch === ult) { if (++fermo > 10) { console.log('BLOCCO ' + ch); break; } } else fermo = 0; ult = ch;
  const mis = await page.evaluate(() => { const r = window.__CPM_CAREER.coachWeekSeq(1); return (r && r[0] && r[0].m) || ''; }); /* la riga che il gioco mette in questa settimana: stessa funzione, stesso stato */
  const r = await page.evaluate(() => { try { return String(window.__CPM_CAREER.step()); } catch (e) { return 'error ' + e.message; } });
  if (r === 'seasonEnd') { await page.evaluate(() => window.__CPM_CAREER.startNewSeason()); await sleep(500); await page.evaluate(() => { window.__CPM_CAREER.resolveOpening(); window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('dashboard'); }); await sleep(300); continue; }
  await sleep(r === 'lived' ? 220 : 90); if (r.startsWith('blocked')) { await page.evaluate(() => window.__CPM_CAREER.clearTournaments()); await sleep(150); continue; }
  if (r === 'lived') { const p1 = await snap();
    const d = await page.evaluate(() => { const q = (s) => { const e = document.querySelector(s); return e ? e.innerText.replace(/\s+/g, ' ') : ''; }; return { fin: q('[data-cpm="settimana23"]'), box: q('[data-cpm="settimana1265"]') }; });
    const evs = Object.keys(p1.evSeen || {}).find(k => (p1.evSeen[k] || 0) > ((p0.evSeen || {})[k] || 0));
    const vita = Object.keys(p1.vitaSeen || {}).find(k => JSON.stringify(p1.vitaSeen[k]) !== JSON.stringify((p0.vitaSeen || {})[k]));
    const imp = JSON.stringify(p1.recentImpulses || []) !== JSON.stringify(p0.recentImpulses || []) ? p1.recentImpulses.slice(-1)[0] : null;
    const sm = JSON.stringify(p1.smSeen) !== JSON.stringify(p0.smSeen) ? p1.smLast : null, ver = p1.lastMonthlyReview !== p0.lastMonthlyReview;
    const [tipo, id] = imp ? ['impulso', imp] : sm ? ['spogliatoio', sm + '#' + ((p1.smVar1983 || {})[sm] || 0)] : ver ? ['verifica', (p1.recentCoachLines || []).slice(-1)[0]] : vita ? ['vita', vita] : p0.injured ? ['riabilitazione', d.box.slice(0, 60)] : JSON.stringify(p1.ivMem183) !== JSON.stringify(p0.ivMem183) ? ['intervista', JSON.stringify(p1.ivMem183).slice(-70)] : evs ? ['racconto', evs] : ['niente', d.box.slice(0, 60)];
    await page.evaluate(() => window.__CPM_CAREER.scegli(0)); await sleep(80);
    const m = ['impulso', 'spogliatoio', 'vita', 'racconto', 'niente'].includes(tipo) ? mis : ''; R.push({ s: p0.season, w: p0.week, tipo, id, m }); }
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(50);
}
const conta = (a) => { const o = {}; for (const x of a) o[x] = (o[x] || 0) + 1; return o; }, f = await snap();
console.log(`== ${PR.nome} ${PR.lg} ${FLAG.join(',')} · fine s${f.season} w${f.week} ovr ${f.ovr} morale ${f.morale} forma ${f.form} fiducia ${f.coachTrust} pop ${f.popularity} conto ${f.bankBalance} · errori ${err.length} ${err[0] || ''}`);
for (let s = s0; s < s0 + NS; s++) { const q = R.filter(x => x.s === s), vis = new Set(); let vuote = 0, vecchie = 0; for (const x of q) { const k = x.tipo + x.id; if (x.tipo === 'niente' || x.tipo === 'riabilitazione') vuote++; else if (vis.has(k)) vecchie++; vis.add(k); }
  const mm = q.filter(x => x.m), cm = conta(mm.map(x => x.m)), tm = conta(mm.map(x => x.m));
  console.log(`S${s}: settimane ${q.length} · ${JSON.stringify(conta(q.map(x => x.tipo)))} · senza evento ${vuote} · evento gia' visto in stagione ${vecchie} · righe del mister ${mm.length}, diverse ${Object.keys(cm).length}, la piu' ripetuta ×${Math.max(0, ...Object.values(tm))}`); }
const tutti = conta(R.filter(x => !['niente', 'riabilitazione'].includes(x.tipo)).map(x => x.tipo + ':' + x.id));
console.log('nella carriera, eventi ripetuti: ' + (Object.entries(tutti).filter(x => x[1] > 1).sort((a, z) => z[1] - a[1]).map(x => x[0].slice(0, 60) + ' ×' + x[1]).join(' | ') || 'nessuno'));
for (let s = s0; s < s0 + NS; s++) { const q = LOG.filter(x => x.s === s).map(x => x.t); const c = Object.entries(conta(q)).sort((a, z) => z[1] - a[1]); console.log(`S${s} diario e notizie: ${q.length} righe, ${c.length} forme diverse · ` + c.filter(x => x[1] > 2).slice(0, 14).map(x => x[0].slice(0, 70) + ' ×' + x[1]).join(' | ')); }
console.log('mister: ' + Object.entries(conta(R.filter(x => x.m).map(x => x.m))).sort((a, z) => z[1] - a[1]).slice(0, 12).map(x => x[0].slice(0, 45) + ' ×' + x[1]).join(' | '));
if (process.env.CPM_TUTTO) for (const x of R) console.log(`s${x.s} w${x.w} ${x.tipo} ${x.id} | ${x.m}`);
await b.close(); srv.close();
