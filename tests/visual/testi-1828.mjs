#!/usr/bin/env node
/* [giri 1828-1830] GUARDIANO testi-1828 — (A, 1828) corsa al capocannoniere: alla prima puntata eri gia' dietro e lo sei ancora →
   «Ancora dietro», non «Ti hanno superato» (__CPM_CAREER.serial1483). (B, 1829) il progetto del club annunciato due settimane fa non
   lascia il posto a un altro annuncio (card «Il progetto del club» in Home). (C, 1830) col rivale compagno di squadra niente «il tuo
   rivale parla di te» (__CPM_CAREER.worldTouch) e, nel file, niente notizie del rivale da compagni ne' cambio di club dopo il rinnovo.
   Rossi window.__CPM_NO_G1828 / __CPM_NO_G1829 / __CPM_NO_G1830. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-c177-s5w20.json', import.meta.url)));
const html = fs.readFileSync(new URL('../../CARRIER-MANAGER-AV.html', import.meta.url), 'utf8');
const statico = ['&&!_comp1830&&Math.random()<0.20', '(r.rinn1830||0)!==(p.season||1)'].filter(x => !html.includes(x));
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([S, r]) => { window.__CPM_GLB = false; if (r) { window.__CPM_NO_G1828 = 1; window.__CPM_NO_G1829 = 1; window.__CPM_NO_G1830 = 1; } for (const k of Object.keys(S)) { try { localStorage.setItem(k, S[k]); } catch (e) {} } }, [save, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(1200);
  const A = await page.evaluate(() => { const C = window.__CPM_CAREER, p0 = C.snapshot(), sn = p0.season || 1;
    const base = { ...p0, week: 28, seasonCarry: null, serial: { k: 'bomber', s: sn, club: (p0.club && p0.club.id) || '', ep: 1, w: 18, ch: ['punto'] } };
    const r18 = rivale1483({ ...base, week: 18 }), r28 = rivale1483(base); const g = Math.max(0, Math.min((r18.g || 0) - 3, (r28.g || 0) - 3));
    const mh = (p0.matchHistory || []).filter(m => m && (m.cup || m.euro || m.national)).concat([{ season: sn, week: 5, goals: g }]);
    const v = C.serial1483({ ...base, matchHistory: mh }); return { g, r18: r18.g, r28: r28.g, t: v && v.t, d: v && v.d }; });
  const Cw = await page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot(); const R = { ...(p.rival || { name: 'Rivale Prova', ovr: 70, age: 24 }), name: (p.rival && p.rival.name) || 'Rivale Prova', club: { ...p.club } };
    const ks = []; for (let i = 0; i < 40; i++) { const o = C.worldTouch709({ ...p, rival: R, worldSeen: { s: p.season || 1, k: [...ks] } }); if (!o || typeof o !== 'object') break; ks.push(o.k); if (o.k === 'rivalTalk') break; } return ks; });
  /* B: il progetto annunciato due settimane fa (chiave diversa da quella di oggi) */
  await page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot(); C.patch({ clubProjSeen: { k: 'zzz', cid: p.club.id || p.club.n, season: p.season || 1, w: (p.week || 1) - 2, ks: ['zzz'] } }); });
  await sleep(1500); try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {} await sleep(800);
  const B = await page.evaluate(() => /Il progetto del club/i.test(document.body.innerText));
  await page.close(); return { A, B, Cw, err };
}
const V = await braccio(false), R = await braccio(true); const dif = [];
for (const [n, x] of [['verde', V], ['rosso', R]]) console.log(`${n}: A (tu ${x.A.g}, rivale ${x.A.r18}→${x.A.r28}) ${x.A.t} · ${(x.A.d || '').slice(0, 70)} | B card del progetto ${x.B ? 'mostrata' : 'no'} | C rivalTalk ${Array.isArray(x.Cw) ? x.Cw.includes('rivalTalk') : x.Cw} · errori ${x.err.length}`);
if (!(V.A.r18 > V.A.g && V.A.r28 > V.A.g)) dif.push('non giudicato A: il rivale non e\' davanti');
if (V.A.t !== 'Ancora dietro') dif.push('verde A: dice ancora «' + V.A.t + '»');
if (R.A.t !== 'Ti hanno superato') dif.push('rosso A: il guardiano non vede');
if (V.B) dif.push('verde B: un altro annuncio del progetto due settimane dopo');
if (!R.B) dif.push('rosso B (non giudicato): la card del progetto non compare neanche col codice di prima');
if (!Array.isArray(V.Cw) || V.Cw.includes('rivalTalk')) dif.push('verde C: il rivale compagno di squadra «parla di te»');
if (!Array.isArray(R.Cw) || !R.Cw.includes('rivalTalk')) dif.push('rosso C (non giudicato): nessun «parla di te» neanche col codice di prima');
if (statico.length) dif.push('C nel file manca: ' + statico.join(' · '));
if (V.err.length || R.err.length) dif.push('errori ' + (V.err[0] || R.err[0]));
await browser.close(); srv.close();
if (dif.length) { for (const x of dif) console.log('✗ ' + x); console.log('❌ testi-1828'); process.exit(1); }
console.log('✅ testi-1828 VERDE (e il rosso torna ai testi di prima)'); process.exit(0);
