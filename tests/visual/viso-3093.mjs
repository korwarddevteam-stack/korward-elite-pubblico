/* [giro 3093 · PO-3320] IL VISO DELL'EROE NON RIEMPIE PIU' LE FINESTRE. Antonio 27/12 00:54 «non far vedere spesso il viso dell'eroe».
   Prima: ogni finestra senza un soggetto dichiarato, gli impulsi della settimana, i momenti di carriera e i momenti della Home mostravano il suo volto grande.
   Si aprono tutti gli impulsi del catalogo, tutti i momenti di carriera, le finestre comuni e i momenti in Home: il volto grande non deve essere il suo,
   al suo posto chi parla (mister, procuratore, presidente, compagno) o la cosa di cui si parla; almeno 12 cose diverse; quasi mai il pallone «di riserva».
   Verde + rosso (CPM_NO_G3093=1: com'era prima, deve cadere). CPM_FOTO=<prefisso> salva le foto. CPM_CASO=A|B|PC. CPM_FINESTRE=<n> solo i primi n impulsi. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G3093, FOTO = process.env.CPM_FOTO, NF = +(process.env.CPM_FINESTRE || 999);
const src = fs.readFileSync(new URL('../../src/03-eventi-narrativi.jsx', import.meta.url), 'utf8'), pezzo = k => { const i = src.indexOf(k + '=['); return src.slice(i, src.indexOf('\n];', i)); };
const IMP = [...pezzo('const WEEKLY_IMPULSES').matchAll(/id:"(wi_[a-z0-9_]+)"/g)].map(m => m[1]), MOM = [...pezzo('CAREER_MOMENTS').matchAll(/id:"(cm_[a-z0-9_]+)"/g)].map(m => m[1]);
const j = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1541-sett35.json', import.meta.url))), save = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j };
save.player.coachPactSeason = save.player.season; save.player.tutorialDone = true;
const CASI = [{ n: 'A', vp: [384, 758] }, { n: 'B', vp: [360, 640], testo: '30' }, { n: 'PC', vp: [1280, 800] }].filter(c => !process.env.CPM_CASO || process.env.CPM_CASO === c.n);
const srv = await startServer(), b = await launchBrowser(), male = [], conto = {}; let visti = 0, viso = 0, riserva = 0;
for (const c of CASI) {
  const no = (k, t) => male.push(`${c.n} ${k}: ${t}`), largo = c.vp[0] >= 900, page = await b.newPage({ viewport: { width: c.vp[0], height: c.vp[1] }, isMobile: !largo, hasTouch: !largo, serviceWorkers: 'block' }); await installCdnRoutes(page);
  page.on('pageerror', e => no('pagina', e.message.slice(0, 160)));
  await page.addInitScript(([s, t, r]) => { window.__CPM_G2794 = 1; window.__CPM_NO_G2655 = 1; window.__CPM_GLB = false; if (r) window.__CPM_NO_G3093 = 1; if (t) localStorage.setItem('cpm-testo-grande', t); localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [save, c.testo || '', ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /Continua/i.test(q.textContent || '')); if (x) x.click(); return !!document.querySelector('.cpm-nav-tabs button') && !!window.__CPM_CAREER; }, null, { timeout: 60000, polling: 300 }); await sleep(1500);
  const io = save.player.name; let nf = 0;
  const leggi = () => page.evaluate(() => { const q = [...document.querySelectorAll('[data-cpm="quadro2797"]')].filter(x => x.getClientRects().length).pop(); if (!q) return null;
    const vo = q.querySelector('[data-cpm="volto2797"],[data-cpm="sagoma3003"]'), co = q.querySelector('svg[data-cosa]'), v = q.closest('.cpm-velo150') || q.parentElement, pa = v && v.querySelector('.cpm-pan150');
    const r = co && co.getBoundingClientRect(); return { chi: q.dataset.chi || null, volto: !!vo, cosa: q.dataset.cosa || null, vista: !!(r && r.width > 40 && r.top >= -1), certo: q.dataset.certo, luogo: q.dataset.luogo, alto: +q.dataset.alto, t: pa ? pa.innerText.replace(/\s+/g, ' ').slice(0, 60) : '' }; });
  const giudica = async (k, solo) => { const i = await leggi(); if (!i) return no(k, 'nessun quadro'); visti++; const suo = i.chi === 'giocatore:' + io; if (suo) { viso++; if (!solo) no(k, "il volto grande e' dell'eroe"); }
    const che = suo ? 'viso eroe' : i.chi ? i.chi.split(':')[0] : i.cosa || 'niente'; conto[che] = (conto[che] || 0) + 1; if (i.certo === '0') riserva++;
    if (!largo && !suo && !i.chi && i.alto >= 90 && !i.vista) no(k, 'spazio per la cosa ma non si vede ' + JSON.stringify(i));
    if (FOTO && nf < +(process.env.CPM_NFOTO || 400)) await page.screenshot({ path: `${FOTO}-${c.n}-${String(nf++).padStart(3, '0')}-${che.replace(/ /g, '')}-${k.replace(/\W+/g, '_')}.jpg`, type: 'jpeg', quality: 80 }); };
  const chiudi = async () => { await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss(); C.chiudi163 && C.chiudi163(); }); await page.waitForFunction(() => !document.querySelector('.cpm-velo150'), null, { timeout: 1500 }).catch(() => {}); };
  const apri = async (k, g, a) => { await chiudi(); const r = await page.evaluate(([g, a]) => { const f = window.__CPM_CAREER[g]; return f ? f(a) : 'manca'; }, [g, a]); if (!await page.waitForSelector('[data-cpm="quadro2797"]', { timeout: 5000 }).catch(() => null)) return no(k, `la finestra non si apre (${JSON.stringify(r)})`); await sleep(FOTO ? 700 : 120); await giudica(k); };
  const pochi = c.n === 'A' ? NF : Math.min(NF, 14);
  for (const id of IMP.slice(0, pochi)) await apri(id, 'apriImpulso', id);
  for (const id of MOM.slice(0, pochi)) await apri(id, 'forceMoment', id);
  await apri('partita', 'apriPartita', 'normale'); await apri('giornalista', 'forceInterview', 'pre'); await chiudi();
  /* la Home: i momenti da decidere */
  const H = { week: 18, season: 12, weekLived: true, age: 34, hasAgent: true, agentStyle: 'boutique', agent: { name: 'Mario Sala' }, contract: { duration: 1, wage: 90000 }, ultimo438: null, fisico439: null, retireAnnounced: 0, social: { seg: 5000, pend: { sn: 12, wk: 17, opp: 'FC Pisano', hs: 2, as: 1 } } };
  await page.evaluate(h => { const C = window.__CPM_CAREER; try { C.resolveOpening(); } catch (e) {} C.patch(h); C.goTab('dashboard'); }, H); await sleep(900); await chiudi();
  let home = 0; for (let n = 0; n < 6; n++) { const m = await page.evaluate(() => { const s = document.querySelector('[data-cpm="momento2794"]'); if (!s) return null; const v = s.querySelector('[data-cpm="scena2797"] [data-cpm="volto2797"]'), co = s.querySelector('[data-cpm="cosa3093"] svg'); return { k: s.dataset.k, t: s.getAttribute('aria-label'), volto: !!v, cosa: co && co.dataset.cosa, src: v ? 1 : 0 }; });
    if (!m) break; home++; visti++; const suo = m.volto && !/^(procuratore|rinnovo|offert|presidente|promessa|esame|riconquista|fisico|allenamento)/.test(m.k) && !m.cosa && ROSSO; if (suo) { viso++; no('Home ' + m.k, "il volto dell'eroe"); } if (!ROSSO && !m.volto && !m.cosa) no('Home ' + m.k, "ne' cosa ne' persona");
    console.log(`${c.n} Home ${m.k}: ${m.cosa || (m.volto ? 'volto' : '-')} · ${m.t}`); if (FOTO) await page.screenshot({ path: `${FOTO}-${c.n}-home${n}-${m.k.replace(/\W+/g, '')}.jpg`, type: 'jpeg', quality: 85 });
    await page.evaluate(() => document.querySelector('[data-cpm="momento2794-dopo"]').click()); await sleep(600); }
  if (!home) no('Home', 'nessun momento da giudicare'); await page.close(); }
await b.close(); srv.close();
const cose = Object.keys(conto).filter(k => !/viso|giocatore|mister|procuratore|dirigente|niente/.test(k)).length;
console.log(JSON.stringify(conto)); console.log(`${visti} finestre e momenti · viso dell'eroe ${viso} · cose diverse ${cose} · pallone di riserva ${riserva}`);
if (!ROSSO && NF > 100 && !process.env.CPM_CASO?.match(/B|PC/)) { if (cose < 12) male.push(`solo ${cose} cose diverse`); if (riserva > visti * .08) male.push(`${riserva} pallone di riserva su ${visti}`); }
for (const x of male.slice(0, 25)) console.log('  ✗ ' + x);
if (ROSSO) { console.log(viso > visti * .5 ? `ROSSO come deve: ${viso} su ${visti} col viso dell'eroe` : `✗ il rosso non cade (${viso}/${visti})`); process.exit(viso > visti * .5 ? 0 : 1); }
console.log(male.length ? `✗ viso-3093: ${male.length}` : '✓ viso-3093'); process.exit(male.length ? 1 : 0);
