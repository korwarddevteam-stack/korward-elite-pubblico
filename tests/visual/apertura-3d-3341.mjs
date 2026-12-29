/* [giri 3341-3342 · PO-3568/3569] LA CONFERENZA E LA PARTENZA DEL PULLMAN DELL'APERTURA DI STAGIONE SONO SCENE 3D.
   Antonio 28/12 «Intervista in 2D e partenza del pullman per il ritiro, valuta 3d», poi «perfetto!» sulla prova. Si percorre l'apertura dal tasto della Home.
   Ritiro: scena pronta con i cinque corpi, coi tasti del foglio liberi · «Parti» apre la scena intera · il pullman parte solo quando sono saliti tutti · poi si apre il racconto del ritiro e la scena si smonta.
   Salta: un tocco e si va al racconto. Conferenza: sala pronta nel quadro, risposta toccabile, sala smontata dopo la risposta.
   Memoria: chiusa la scena, la piazza del pullman non resta viva (raccolta forzata, riferimenti deboli).
   Rosso (CPM_ROSSO3341=1, i due interruttori): nessuna scena, i disegni di prima. I casi girano insieme, una pagina ciascuno. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_ROSSO3341, FOTO = process.env.CPM_FOTO, S = 9, v = 74, male = [];
const save = () => ({ phase: 'career', player: { name: 'Marco Ferri', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: S, week: 1, weekLived: false, age: 24, ovr: v, tutorialDone: true, position: 'ATT', jerseyNum: 9, estate955: S, estateSeason955: S - 1, campDone: false,
  club: process.env.CPM_CLUB ? JSON.parse(process.env.CPM_CLUB) : { id: 'sal', n: 'FC Salernum', a: 'SAL', p: 65, c: '#7f1d1d', c2: '#ffffff', nat: '🇮🇹', lg: 'Lega A' }, stats: { 'velocità': v, tecnica: v, fisico: v, 'mentalità': v, tiro: v, passaggio: v, dribbling: v, posizionamento: v },
  form: 60, morale: 50, fatigue: 30, coachTrust: 55, teamChemistry: 50, popularity: 20, matchHistory: [], log: [], diary: [], contract: { duration: 3, wage: 2000, expiresAtSeason: S + 3 } } });
const srv = await startServer(), b = await launchBrowser();
const passa = { ritiro: /Salta il racconto/, mercato: /Benvenuti|Avanti tutta/, maglia: /Tieni #/, presentazione: /^Salta$/, addio: /Non ancora/, sorteggi: /Estrai|Al lavoro/ };
async function caso(n, meta, vp, prova) {
  const no = t => male.push(`${n}: ${t}`), page = await b.newPage({ viewport: { width: vp[0], height: vp[1] }, isMobile: true, hasTouch: true });
  try {
    await installCdnRoutes(page); page.on('pageerror', e => no('errore di pagina ' + e.message.slice(0, 160)));
    await page.addInitScript(([s, r]) => { window.__CPM_G2794 = 1; window.__CPM_V425 = 1; window.__CPM_GLB = true; window.__CPM_DISCO502 = 1; window.__CPM_DISCO3034 = 1; if (r) { window.__CPM_NO_G3341 = 1; window.__CPM_NO_G3342 = 1; } localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [save(), ROSSO]);
    await page.addInitScript(() => { window.__scene3342 = []; const iv = setInterval(() => { if (!window.THREE || !THREE.Scene) return; clearInterval(iv); const o = THREE.Object3D.prototype.updateMatrixWorld;
      THREE.Scene.prototype.updateMatrixWorld = function (f) { if (!this.__v3342) { this.__v3342 = 1; if (document.querySelector('[data-cpm="pullman1020"]')) window.__scene3342.push(new WeakRef(this)); } this.__t3342 = performance.now(); return o.call(this, f); }; }, 5); });
    await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load' });
    await page.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /Continua/i.test(q.textContent || '')); if (x) x.click(); return !!window.__CPM_CAREER; }, null, { timeout: 90000, polling: 300 }); await sleep(2500);
    await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(300);
    await page.locator('button:visible').filter({ hasText: /avvia\s*(la\s*)?stagione|inizia la stagione/i }).first().click({ timeout: 30000 }); await sleep(500);
    let trovato = false;
    for (let i = 0; i < 20 && !trovato; i++) {
      const k = (await page.evaluate(() => window.__CPM_CAREER.openingPending()))[0] || 'fine'; if (k === 'fine') break; if (k === meta) { trovato = true; break; }
      if (k === 'estate') await page.locator('[data-estate851="tournee"]').click(); else { const L = passa[k] ? page.locator('.cpm-pan150 button').filter({ hasText: passa[k] }) : null; if (L && await L.count()) await L.first().click(); else await page.locator('[data-pres3087]').first().click(); } await sleep(900);
    }
    if (!trovato) no(`passo ${meta} non raggiunto`); else await prova(page, no, async s => { if (FOTO) await page.screenshot({ path: `${FOTO}-${n}-${s}.jpg`, type: 'jpeg', quality: 88 }); });
  } catch (e) { no(String(e && e.message || e).split('\n')[0].slice(0, 200)); }
  await page.close();
}
const pullmanPronto = (page, no) => page.waitForFunction(() => window.__CPM_G1020 && window.__CPM_G1020.pronta && document.querySelector('[data-cpm="pullman1020"]'), null, { timeout: ROSSO ? 12000 : 60000 }).then(() => true).catch(() => { no('la scena del pullman non arriva: resta il disegno'); return false; });
const parti = page => page.locator('.cpm-pan150 button').filter({ hasText: /Parti per il ritiro/ }).first().click({ timeout: 15000 });
const racconto = (page, ms) => page.waitForFunction(() => !document.querySelector('[data-cpm="pullman1020"]') && /Ritiro pre-campionato · Stagione/i.test(document.body.innerText) && /Vai al finale/i.test(document.body.innerText), null, { timeout: ms });
const vai = { A: ['pullman-384', 'ritiro', [384, 758], async (page, no, foto) => {
  if (!await pullmanPronto(page, no)) return; const g = await page.evaluate(() => { const g = window.__CPM_G1020, i = g.imbarco3342 || {}; return { e: g.errore || null, n: i.n || 0, ie: i.errore || null }; }); if (g.e || g.ie || g.n !== 5) no('imbarco ' + JSON.stringify(g)); await sleep(700); await foto('attesa');
  await page.evaluate(() => { window.__p3342 = { fuori: 0, giri: 0 }; const f = () => { const g = window.__CPM_G1020; if (g && g.imbarco3342 && g.tScena > 0) { window.__p3342.giri++; window.__p3342.fuori = Math.max(window.__p3342.fuori, g.imbarco3342.fuori()); } requestAnimationFrame(f); }; f(); });
  await parti(page); await sleep(1500); await foto('salita'); const alto = await page.evaluate(() => { const q = document.querySelector('[data-cpm="pullman1020"]'), r = q && q.getBoundingClientRect(); return r ? Math.round(100 * r.height / innerHeight) : 0; }); if (alto < 98) no(`la scena copre il ${alto}% dello schermo`);
  await racconto(page, 90000).catch(() => no('il racconto del ritiro non si apre dopo la partenza')); const p = await page.evaluate(() => window.__p3342); if (!p.giri) no('partenza mai vista'); if (p.fuori) no(`il pullman parte con ${p.fuori} persone a terra`); console.log('pullman-384', JSON.stringify({ ...g, alto, ...p })); } ],
B: ['pullman-360-salta', 'ritiro', [360, 640], async (page, no, foto) => { if (!await pullmanPronto(page, no)) return; await foto('attesa'); await parti(page); await page.locator('[data-cpm="pullman1020"] button').filter({ hasText: /Salta/ }).first().click({ timeout: 15000 }); const t = Date.now(); await racconto(page, 20000).catch(() => no('«Salta» non porta al racconto')); console.log('pullman-360-salta ms', Date.now() - t);
  await sleep(6500); const c = await page.context().newCDPSession(page); for (let i = 0; i < 4; i++) { await c.send('HeapProfiler.collectGarbage'); await sleep(300); } const m = await page.evaluate(() => [window.__scene3342.length, window.__scene3342.filter(w => w.deref()).length, window.__scene3342.filter(w => { const s = w.deref(); return s && performance.now() - s.__t3342 > 5000; }).length]);/* [giro 3655] dal giro 3498 mentre c'e' il pullman si monta gia' il campo del ritiro: quello e' la scena aperta adesso, si disegna ancora. Resta in memoria per errore solo chi non si disegna piu' da 5 s */
  if (!m[0]) no('memoria non giudicata: nessuna scena vista'); if (m[2]) no(`la piazza del pullman resta in memoria (${m[2]} scene)`); console.log('memoria [viste, vive, vive e ferme]', JSON.stringify(m)); }],
C: ['conferenza-384', 'stampa', [384, 758], async (page, no, foto) => {
  const ok = await page.waitForFunction(() => window.__CPM_SALA1187 && window.__CPM_SALA1187.pronta, null, { timeout: ROSSO ? 12000 : 60000 }).then(() => true).catch(() => false); if (!ok) { no('la sala stampa 3D non arriva: resta il disegno'); return; }
  await sleep(1500); await foto('sala'); await page.locator('.cpm-pan150 button').filter({ hasText: /Obiettivi chiari/ }).first().click({ timeout: 15000 }); await sleep(2000);
  const r = await page.evaluate(() => [!window.__CPM_SALA1187, window.__CPM_CAREER.openingPending()[0] || 'fine']); if (!r[0]) no('la sala resta accesa dopo la risposta'); if (r[1] === 'stampa') no('la risposta non fa avanzare'); console.log('conferenza-384', JSON.stringify(r)); }] };
await Promise.all(Object.values(vai).map(c => caso(...c)));
await b.close(); srv.close(); for (const m of male) console.log(' ✗ ' + m);
/* il rosso vale solo se manca la scena in tutti e tre i casi: un guasto qualsiasi non e' la prova del rosso */
if (ROSSO) { const q = male.filter(m => /resta il disegno/.test(m)).length; console.log(`[rosso] apertura-3d-3341: ${q === 3 ? 'ROSSO come atteso' : 'PROVA DEL ROSSO MANCATA'} (${q}/3)`); process.exit(q === 3 ? 0 : 1); }
console.log(`apertura-3d-3341: ${male.length ? 'ROSSO' : 'VERDE'}`); process.exit(male.length ? 1 : 0);
