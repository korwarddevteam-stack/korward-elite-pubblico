#!/usr/bin/env node
/* [giro 1029 · PO-1219] GUARDIANO delle ombre di contatto (src/16, _ombre1029) nelle scene fuori dal gala: serata di presentazione,
   ufficio del mister, infermeria, firma, bordocampo, parata (squadra sul tetto del pullman). Pagina nuova per scena, 412x915, corpi accesi, 8 s.
   verde: A almeno un'ombra per scena (__CPM_OMB1029.n >= 1); B tutte posate sul suolo dato (posate == n); C nessun errore di pagina.
   rosso (__CPM_NO_G1029O, infermeria): nessuna ombra. Foto in out/ombre-1029/. Il gala ha il suo guardiano (gala-1029). */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const SC = {
  presentazione: ['PresentationStage3D', { club: CLUB, beat: 2, total: 6, seed: 7, avatarId: 3, heroNum: 9 }],
  ufficio: ['UfficioStage862', { club: CLUB, coachName: 'Rinaldi', tema: 'fiducia' }],
  infermeria: ['InfermeriaStage1018', { tipo: 'visita', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9 }],
  firma: ['FirmaStage1019', { club: CLUB, tipo: 'trasferimento', nome: 'Marco Ferrante', avatarId: 3, heroNum: 9 }],
  bordocampo: ['BordoCampoStage876', { club: CLUB, coachName: 'Rinaldi' }],
  parata: ['ParataBus3D', { club: CLUB, euroWin: false, avatarId: 3, heroNum: 9 }],
};
const OUT = new URL('./out/ombre-1029/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const ris = [];
for (const [k, rosso] of [...Object.keys(SC).map(k => [k, false]), ['infermeria', true]]) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 140)));
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G1029O = 1; });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
  await page.evaluate(([c, p]) => { document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(eval(c), p)); }, SC[k]);
  await sleep(8000);
  await page.screenshot({ path: `${OUT}${k}-${rosso ? 'rosso' : 'verde'}.jpg`, type: 'jpeg', quality: 80 });
  const o = await page.evaluate(() => window.__CPM_OMB1029 ? { n: window.__CPM_OMB1029.n, p: window.__CPM_OMB1029.posate, q: window.__CPM_OMB1029.quote } : null);
  console.log(rosso ? 'rosso' : 'verde', k, JSON.stringify(o), pe.slice(0, 2).join(' | ')); ris.push({ k, rosso, o, pe });
  await ctx.close();
}
await b.close(); srv.close();
const err = [];
for (const r of ris) {
  if (r.pe.length) err.push(`C ${r.k}: ${r.pe[0]}`);
  if (r.rosso) { if (r.o && r.o.n > 0) err.push(`rosso ${r.k}: le ombre ci sono ancora`); continue; }
  if (!r.o || r.o.n < 1) err.push(`A ${r.k}: nessuna ombra (${JSON.stringify(r.o)})`);
  else if (r.o.p !== r.o.n) err.push(`B ${r.k}: ombre non posate ${r.o.p}/${r.o.n}`);
}
if (err.length) { console.log('❌ ombre-1029:\n - ' + err.join('\n - ')); process.exit(1); }
console.log('✅ ombre-1029: ombre di contatto posate in serata, ufficio, infermeria, firma, bordocampo e parata; rosso senza');
