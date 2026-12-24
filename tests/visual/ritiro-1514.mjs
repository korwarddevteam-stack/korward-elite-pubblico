/* [giro 1514d] GUARDIANO DELLA SCHERMATA DEL RITIRO. Veterano di 35 anni all'ultima stagione (banco V2, solo un campionato vinto),
   ritiro vero del gioco (`apriFine302('carriera')` = doRetire), telefono 360x800 col carattere di sistema al 200%:
   A il tributo non esce dallo schermo (0 testi o tasti tagliati con MISURA400 di testo-grande-400; prima 6, «Continua» 73 px fuori);
   B la lettera d'addio non parla di «notti prima di una finale» a chi non ne ha vinta una;
   C dal riepilogo «Torna al Menu Principale» porta alla home con lo slot «Carriera conclusa».
   Rosso window.__CPM_NO_G1514: A e B devono tornare come prima (C non dipende dal giro e resta verde). */
import { attendiSalvataggio543 } from './lib/attese-543.mjs';
import fs from 'fs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriBancoV2 } from './lib/banco-v2.mjs';
const SRC400 = fs.readFileSync(new URL('./testo-grande-400.mjs', import.meta.url), 'utf8');
const i0 = SRC400.indexOf('function MISURA400() {'); const MIS = SRC400.slice(i0, SRC400.indexOf('\n}\n', i0) + 2);
const PREP = `p.age=35;p.season=12;p.retireAnnounced=12;p.history=[];for(let k=1;k<12;k++)p.history.push({season:k,club:p.club.n,clubId:p.club.id,goals:10,assists:4,matches:31,ovr:70,league:p.club.lg});
  p.totalGoals=110+(p.goals||0);p.totalMatches=341+(p.matches||0);p.trophies=[{season:6,club:p.club.n,league:p.club.lg}];`;
const srv = await startServer(); const br = await launchBrowser(); const port = srv.address().port;
async function braccio(rosso) {
  const errs = []; const f = { k: 't360', w: 360, h: 800, touch: true };
  const { ctx, page } = await apriBancoV2(br, port, f, { errs, prep: PREP });
  if (!page) return { err: 'carriera non raggiunta' };
  if (rosso) await page.evaluate(() => { window.__CPM_NO_G1514 = 1; });
  await page.evaluate(() => window.__CPM_CAREER.apriFine302('carriera')); await sleep(1500);
  await page.evaluate(() => { const st = document.createElement('style'); st.textContent = 'html{-webkit-text-size-adjust:200%!important;text-size-adjust:200%!important}*,*::before,*::after{transition:none!important;animation:none!important}'; document.head.appendChild(st); });
  await sleep(700);
  const tributo = await page.evaluate(`(${MIS})()`).then(m => (m.difetti || []).length).catch(e => 'err ' + e.message);
  const clic = rx => page.evaluate(s => { const b = [...document.querySelectorAll('button')].find(x => new RegExp(s).test((x.textContent || '').trim())); if (b) b.click(); return !!b; }, rx);
  await clic('^Continua'); await sleep(900);
  const lettera = await page.evaluate(() => document.body.innerText || '');
  await clic('^Rivivi la carriera'); await attendiSalvataggio543(page, { motivo: 'ritiro-1514 r.27' });
  await page.evaluate(() => sessionStorage.setItem('v2s', localStorage.getItem('cpm-v3')));/* il banco rimette a ogni caricamento il salvataggio in sessione */
  await clic('Torna al Menu Principale'); await sleep(4000);
  const home = await page.evaluate(() => document.body.innerText || '');
  await ctx.close();
  return { tributo, finale: /prima di una finale/.test(lettera), contava: /una partita che contava/.test(lettera), conclusa: /Carriera conclusa/.test(home), errs };
}
const V = await braccio(false), R = await braccio(true);
await br.close(); srv.close();
console.log('VERDE', JSON.stringify(V)); console.log('ROSSO', JSON.stringify(R));
const vA = V.tributo === 0, rA = typeof R.tributo === 'number' && R.tributo > 0;
const vB = V.contava && !V.finale, rB = R.finale;
const vC = V.conclusa;
console.log(`A tributo nello schermo ${vA ? 'ok' : 'NO'}/${rA ? 'ok' : 'NO'} · B lettera senza finale inventata ${vB ? 'ok' : 'NO'}/${rB ? 'ok' : 'NO'} · C home con carriera conclusa ${vC ? 'ok' : 'NO'}`);
const ok = vA && rA && vB && rB && vC && !(V.errs || []).length;
console.log(ok ? 'VERDE ritiro-1514' : 'ROSSO ritiro-1514'); process.exit(ok ? 0 : 1);
