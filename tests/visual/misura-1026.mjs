#!/usr/bin/env node
/* [giro 1026 · PO-1215] sonda: nello spogliatoio, mentre qualcuno parla, i piedi di chi parla e di chi ascolta restano fermi?
   Per ogni corpo, nella finestra di chi parla: spostamento massimo di foot_l/foot_r (mondo, xz e y) dal primo campione della finestra.
   Uso: node misura-1026.mjs [scene separate da virgola: sconfitta,mister,capitano,cerchio] · CPM_FLAG=__CPM_NO_G1026 */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const SCENE = (process.argv[2] || 'sconfitta,mister,capitano,cerchio').split(',');
const FLAGS = (process.env.CPM_FLAG || '').split(',').filter(Boolean);
const CLUB = { id: 'parm', n: 'FC Parmense', a: 'PAR', p: 62, c: '#1d4ed8', c2: '#f8fafc', nat: '🇮🇹', lg: 'Lega A' };
const COMP = [['Luca Ferri', 1], ['Marco Bassi', 2], ['Davide Conti', 4], ['Paolo Greco', 5], ['Andrea Riva', 3], ['Simone Leone', 8], ['Matteo Sala', 6], ['Nicola Testa', 7], ['Fabio Neri', 11], ['Enrico Villa', 10]].map(([name, num]) => ({ name, num }));
const DOPO = { io: 0, lo: 4, eroeCap: false, capNome: 'Paolo Greco', capNum: 5, capRuolo: 'Capitano', frase: 'Non cerco colpevoli.', parole: 'Domani si riparte.', voto: 6.5 };
const FOTO = process.env.CPM_FOTO || '';
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
export async function misura(scena) {
  if (scena === 'ufficio') return ufficio();
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: FOTO ? 2 : 1 }), page = await ctx.newPage();
  await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([no, sc]) => { window.__CPM_GLB = true; localStorage.setItem('cpm-intro-seen', '1'); for (const k of no) window[k] = 1; if (!sc.startsWith('sconfitta')) window.__CPM_SCENA_pre = sc; }, [FLAGS, scena]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => typeof window.__CPM_APRI854 === 'function', null, { timeout: 90000 });
  const props = { club: CLUB, avatarId: 2, heroNum: 9, heroName: 'Giro Prova', compagni: COMP, tipo: 'derby', cap854: 'Paolo Greco' };
  if (scena.startsWith('sconfitta')) Object.assign(props, { tipo: 'sconfitta', dopo: DOPO });
  await page.evaluate(p => window.__CPM_APRI854(p), props);
  await page.waitForFunction(() => window.__CPM_G854 && (window.__CPM_G854.pronta || window.__CPM_G854.errore), null, { timeout: 90000 });
  const camp = []; const t0 = Date.now(); let foto = false, nB2 = 0; globalThis.__prova1044 = false;
  while (Date.now() - t0 < 70000) {
    const c = await page.evaluate(`(()=>{const G=window.__CPM_G854||{},D=window.__CPM_G854_DBG;if(!D)return {fine:G.fine};const S=D.S,out=[];
      for(const u of D.uomini){u.av.updateMatrixWorld(true);const ruolo=u===S.cap?'capitano':u===S.mister?'mister':u===S.eroe?'eroe':'seduto';const p=[];
        for(const n of ['foot_l','foot_r']){const b=u.B[n];if(!b){p.push(null);continue;}const v=b.getWorldPosition(new u.av.position.constructor());p.push([v.x,v.y,v.z]);}
        out.push({ruolo,slot:u.o.slot,clip:u.cur?u.cur.getClip().name:null,paused:u.cur?u.cur.paused:null,p});}
      return {s:G.tScena,b:G.beat,cap:!!G.capOra,alzaT:G.alzaT,g1026:G.gambe1026,fine:G.fine,scena:G.scena,u:out};})()`);
    if (c.fine) break; camp.push(c);
    /* [giro 1044 · PO-1246] braccio rosso del capitano: il passo di idle non esiste piu' (piedi a 0 cm su tutti gli 8,2 s della clip, misurato), quindi il rosso
       «com'era» non lo muoveva mai e il guardiano non poteva diventare rosso su di lui. Col flag __CPM_NO_G1044 nella scena «capitano» gli si monta la
       clip d'applauso del mister (stesse ossa, gambe che si muovono): prova che lo strumento VEDE i piedi del capitano quando si muovono. Solo sonda. */
    if (FLAGS.includes('__CPM_NO_G1044') && scena === 'capitano' && !globalThis.__prova1044 && c.s > 3.2) {
      globalThis.__prova1044 = await page.evaluate(`(()=>{const D=window.__CPM_G854_DBG,S=D.S,k=S.cap,m=S.mister;if(!k||!m||!m.cur)return false;const clip=m.cur.getClip();if(!/clap/.test(clip.name))return false;const a=k.mx.clipAction(clip);if(k.cur)k.cur.stop();a.reset();a.setLoop(2201,Infinity);a.setEffectiveWeight(1);a.play();k.cur=a;return true;})()`); }
    if (FOTO && !foto && ((scena.startsWith('sconfitta') && c.b === 1 && c.s > 4) || (!scena.startsWith('sconfitta') && c.s > 5))) { foto = true; await page.screenshot({ path: FOTO + '-' + scena + '.jpg', type: 'jpeg', quality: 85 }); }
    if (scena.startsWith('sconfitta') && c.b === 2 && (c.n2 = (c.n2 || 0)) >= 0 && ++nB2 > 8) { await page.click(scena === 'sconfitta-parla' ? '[data-cpm="parla879"]' : '[data-cpm="taci879"]').catch(() => {}); }
    await sleep(80);
  }
  await ctx.close();
  // finestre (tempo di scena): «parla» = chi parla in piedi, «seduti» = chi e' seduto finche' resta seduto
  const WP = { sconfitta: c => c.b === 1, 'sconfitta-parla': c => c.b >= 3 && c.alzaT != null && c.s > c.alzaT + 2.6, mister: c => c.s >= 3.6 && c.s < 6.3, cerchio: c => c.s >= 3.6 && c.s < 6.1, capitano: c => c.s >= 3.6 && c.s < 9.5 };
  const WS = { sconfitta: c => c.b <= 2, 'sconfitta-parla': c => c.b <= 2, mister: c => c.s >= 0.3 && c.s < 7.6, cerchio: c => c.s >= 0.3 && c.s < 6.1, capitano: c => c.s >= 0.3 && c.s < 10.8 };
  const PARLA = new Set(['capitano', 'mister', 'eroe-in-piedi']);
  const giudica = (dentro, filtro) => { const R = {}; if (!dentro.length) return R; dentro[0].u.forEach((u0, i) => { if (!filtro(u0)) return;
    let mx = 0, my = 0; for (const c of dentro) { const u = c.u[i]; for (let k = 0; k < 2; k++) { const a = u0.p[k], b = u.p[k]; if (!a || !b) continue; mx = Math.max(mx, Math.hypot(b[0] - a[0], b[2] - a[2])); my = Math.max(my, Math.abs(b[1] - a[1])); } }
    R[u0.ruolo + (u0.ruolo === 'seduto' ? '#' + u0.slot : '')] = { xz_cm: +(mx * 100).toFixed(1), y_cm: +(my * 100).toFixed(1), clip: [...new Set(dentro.map(c => c.u[i].clip))].join('+') }; }); return R; };
  const dp = camp.filter(WP[scena]), ds = camp.filter(WS[scena]);
  const parla = giudica(dp, u => scena === 'sconfitta-parla' ? u.ruolo === 'eroe' : (u.ruolo === 'capitano' || u.ruolo === 'mister'));
  const seduti = giudica(ds, u => u.ruolo === 'seduto' || u.ruolo === 'eroe');
  const g1026 = camp.length ? camp.at(-1).g1026 : null;
  return { scena, campioni: camp.length, nParla: dp.length, nSeduti: ds.length, errori: errs, parla, seduti, g1026 };
}
/* ufficio del mister (verifica trimestrale): mani ferme sul piano? testimone __CPM_UFF862.mani1026 (punto piu' basso di polsi e dita sul piano 0,785, strada della destra) */
async function ufficio() {
  const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: FOTO ? 2 : 1 }), page = await ctx.newPage();
  await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([sv, no]) => { window.__CPM_GLB = true; window.__CPM_UFFICIO862 = 1; for (const k of no) window[k] = 1; localStorage.setItem('cpm-v3', JSON.stringify(sv)); }, [save, FLAGS]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await sleep(1200); try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1500);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(600);
  await page.evaluate(() => window.__CPM_CAREER.misterUfficio862('panchina'));
  await page.waitForFunction(() => window.__CPM_UFF862 && window.__CPM_UFF862.pronta, null, { timeout: 90000 }).catch(() => {});
  const t0 = Date.now(); let u = {}, foto = false;
  while (Date.now() - t0 < 90000) { u = await page.evaluate(() => { const u = window.__CPM_UFF862 || {}; return { t: u.t, m: u.mani1026 ? JSON.parse(JSON.stringify(u.mani1026)) : null }; });
    if (FOTO && !foto && u.t >= 5.8) { foto = true; await page.screenshot({ path: FOTO + '-ufficio.jpg', type: 'jpeg', quality: 85, clip: { x: 0, y: 0, width: 412, height: 400 } }); }
    if (u.t > 9) break; await sleep(150); }
  await ctx.close();
  return { scena: 'ufficio', t: u.t, errori: errs, mani: u.m };
}
const out = [];
for (const sc of SCENE) { const r = await misura(sc); out.push(r); console.log(JSON.stringify(r)); }
await browser.close(); srv.close();
if (process.env.CPM_JSON) fs.writeFileSync(process.env.CPM_JSON, JSON.stringify(out, null, 1));
