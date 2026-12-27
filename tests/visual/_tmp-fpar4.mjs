#!/usr/bin/env node
/* [giro 2716 · PO-2943 «migliora tutti i dettagli 3D»] LA FESTA SUL PULLMAN COI VISI GIA' PRONTI.
   Le teste della squadra si cuocevano solo a parata montata: al tetto del velo quasi tutti avevano la testa del pacchetto, la stessa, e cambiavano
   faccia in vista. Ora la carriera le prepara dalla Home nel finale di stagione, se la squadra e' in corsa per il titolo o in Europa.
   COME MISURA: carriera vera alla settimana 34, prima in classifica, corpi accesi, disco delle teste acceso. Si aspetta che la Home finisca, poi si apre
   la Fine Stagione da campione (la parata parte subito, senza il tempo delle premiazioni): nel fotogramma in cui il velo si alza si contano i corpi
   senza la loro testa. Terzo braccio: a meta' classifica la Home non prepara niente (il telefono non lavora a vuoto).
   VERDE  teste preparate, nessun corpo con la testa del pacchetto, tetto del velo mai raggiunto.
   ROSSO (__CPM_NO_G2716) niente preparato e almeno MIN corpi con la testa del pacchetto.
   Uso: node volti-parata-2716.mjs · CPM_FOTO=1 scrive out/g2716/. Uscita 0 = verde. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const FOTO = process.env.CPM_FOTO === '1', MIN = 6, OUT = new URL('./out/g2716/', import.meta.url).pathname; if (FOTO) fs.mkdirSync(OUT, { recursive: true });
const SAVE = { phase: 'career', player: { name: 'Marco Ferrante', nation: 'Italia', avatarId: 5, proStatus: 'pro', season: 6, week: 34, weekLived: false, age: 24, ovr: 78, tutorialDone: true,
  position: 'Attaccante', campDone: true, mercatoSeen: 6, presidentModalSeason: 6, jerseyNumSeason: 6, presentSeason: 6, drawSeen: 6, jerseyNum: 11, squadRole: 'titolare', coachTrust: 55, value: 30, popularity: 50,
  goals: 0, assists: 0, matches: 0, matchHistory: [], diary: [], bankBalance: 400000, seasonObjectives: [{ t: 'Segna 20 gol', n: 20, v: 0 }], coach: { name: 'Aldo Benvenuti', style: 'equilibrato' },
  club: { id: 'juve', n: 'Torino Athletic', a: 'TAT', p: 95, c: '#f5f5f5', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' }, form: 75, morale: 60, fatigue: 20, contract: { duration: 3, wage: 20000, expiresAtSeason: 9 },
  stats: { 'velocità': 78, tecnica: 77, fisico: 76, 'mentalità': 78, tiro: 80, passaggio: 77, dribbling: 79, posizionamento: 78 } } };
async function braccio(b, url, nome, rosso, primo) { const vecchio = nome === 'prima';
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: FOTO ? 3 : 1, serviceWorkers: 'block' }), page = await ctx.newPage(); await installCdnRoutes(ctx);
  await page.addInitScript(o => { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); localStorage.setItem('cpm-intro-seen', '1');
    Object.assign(window, { [globalThis.x||(location.search.includes('no17')?'__CPM_NO_G3017':'_z')]:1, __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_MS2356: 4000/* prima si posa la classifica */ }, o.r ? { __CPM_NO_G2716: 1, __CPM_NO_G3013: 1 } : {}, o.v ? { __CPM_NO_G3015: 1, __CPM_NO_G3014: 1 } : {}); }, { s: SAVE, r: rosso, v: vecchio });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => typeof ParataBus3D === 'function' && document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1000);
  await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }).catch(() => {}); await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 });
  await page.evaluate(primo => { window.__CPM_CAREER.dismiss(); const C = CLUBS.filter(c => c.lg === 'Lega A'); window.__CPM_CAREER.patch({ standings: C.map((c, i) => ({ id: c.id, n: c.n, a: c.a, c: c.c, p: c.p, pts: c.id === 'juve' ? (primo ? 90 : 51) : 80 - i * 3, gf: 40, ga: 20, gd: 20, w: 20, d: 5, l: 8, played: 33 })) }); }, primo);
  const conta = () => page.evaluate(() => { const t = window.__CPM_T2356, q = window.__CPM_PAR2716; const w = window.__CPM_G3013;/* [giro 3013] nella stessa fila ci sono anche le persone della carriera: si aspettano tutte */ return { chiesti: q ? q.nomi.length : 0, fatte: q && t && w && w.poi && t.lasciate + t.gia >= t.chieste ? q.nomi.length : 0 }; });
  let q = { chiesti: 0, fatte: 0 }; const t0 = Date.now(), max = primo && !rosso ? 110000 : 9000; while (Date.now() - t0 < max && !(q.chiesti && q.fatte >= q.chiesti)) { q = await conta(); await sleep(400); }
  if (!primo) { await ctx.close(); console.log(`  ${nome}: teste chieste ${q.chiesti}`); return { q }; }
  if(process.env.CPU){const cs=await ctx.newCDPSession(page);await cs.send('Emulation.setCPUThrottlingRate',{rate:+process.env.CPU});await cs.send('Profiler.enable');await cs.send('Profiler.setSamplingInterval',{interval:2000});await cs.send('Profiler.start');globalThis.__cs=cs;}
  await page.evaluate(() => { const P = window.__P2716 = [], F = window.figurina240, w0 = window.__CPM_VELO1029 ? { ...window.__CPM_VELO1029 } : { velate: 0, tetto: 0 }; window.figurina240 = function (av, ch, sc) { if (sc === 'parata') P.push(av); return F.apply(this, arguments); };
    const senza = () => P.filter(av => { let si = false; av.traverse(o => { const U = o.userData && o.userData.testa470; if (U && U.pronta) si = true; }); return !si; }).length, t0 = performance.now();
    window.__S=[];const giro = () => { const _s=P.length-senza();if(!window.__S.length||window.__S[window.__S.length-1][1]!==_s||window.__S[window.__S.length-1][2]!==P.length)window.__S.push([Math.round(performance.now()-t0),_s,P.length]); const v = window.__CPM_VELO1029; if (P.length >= 10 && v && v.velate > w0.velate && v.rivelate >= v.velate) { window.__R2716 = { serie:window.__S, tcorpi: v.tc, corpi: P.length, senza: senza(), tetto: v.tetto - w0.tetto, ms: Math.round(performance.now() - t0) }; return; } requestAnimationFrame(giro); }; giro(); window.__CPM_CAREER.apriFine302(); });
  await page.waitForFunction(() => window.__R2716, null, { timeout: 60000 }).catch(() => {}); const R = await page.evaluate(() => window.__R2716 || null);
  if (!R) console.log('  ', JSON.stringify(await page.evaluate(() => ({ corpi: window.__P2716 && window.__P2716.length, velo: window.__CPM_VELO1029, testo: document.body.innerText.slice(0, 160) }))));
  if (FOTO) for (const s of [.5, 4]) { await sleep(s * 1000); await page.screenshot({ path: `${OUT}${nome}-${s}.jpg`, type: 'jpeg', quality: 90 }); }
  console.log(JSON.stringify(R&&R.serie));{const {profile}=await globalThis.__cs.send('Profiler.stop');fs.writeFileSync('/tmp/v/par.cpuprofile',JSON.stringify(profile));}await ctx.close(); console.log(`  ${nome}: teste preparate sulla Home ${q.fatte} su ${q.chiesti} · ${R ? `corpi ${R.corpi}, senza la loro testa a velo alzato ${R.senza}, tetto del velo ${R.tetto}, attesa ${(R.ms / 1000).toFixed(1)} s` : 'parata non vista'}`);
  return { q, R };
}
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1${process.env.NO17?'&no17=1':''}`, b = await launchBrowser(); let v, r, m;
try { await braccio(b, url, process.env.NO17?'x4prima':'x4dopo', false, true); } catch (e) { console.log(String(e)); } await b.close(); srv.close();
if (!v || !r || !m || !v.R || !r.R || v.R.corpi < 15 || r.R.corpi < 15) { console.log('❌ volti-parata-2716: NON GIUDICATO (parata non misurata)'); process.exit(1); }
const si = v.q.fatte >= 15 && !v.R.senza && !v.R.tetto && !m.q.chiesti && !r.q.fatte && r.R.senza >= MIN;
console.log(`${si ? '✅' : '❌'} volti-parata-2716: verde ${v.R.senza} corpi su ${v.R.corpi} senza la loro testa (${(v.R.ms / 1000).toFixed(1)} s) · a meta' classifica ${m.q.chiesti} teste chieste · rosso ${r.R.senza} (${(r.R.ms / 1000).toFixed(1)} s, almeno ${MIN})`); process.exit(si ? 0 : 1);
