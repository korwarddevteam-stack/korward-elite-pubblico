// [giro 4098 · PO-4325] PROCURATORI VARI, DONNE COMPRESE (Antonio 01/01 «Vedo sempre lo stesso quasi per tutte le carriere,
// il famoso Lanzi. Può esserci anche un procuratore donna»).
// Verde:
//  A. 300 carriere nuove con lo STESSO nome (come fa chi ricomincia col suo): almeno 7 persone diverse, nessuna oltre il 25%,
//     fra il 30% e il 70% donne, almeno l'80% del Paese dell'eroe (e qualcuno da fuori).
//  B. carriera nuova: il primo giorno arriva una persona del gruppo (nome, sesso, Paese, voce salvati), e dopo la riapertura
//     della pagina e' ancora la stessa.
//  C. con una procuratrice la scheda Agente parla al femminile («procuratrice», «Licenziandola»), mai «il tuo procuratore»,
//     e il ritratto e' un volto di donna (uno degli otto riservati).
//  D. carriera gia' in corso con «Fabio Lanzi»: resta Lanzi, testi al maschile, nessun campo riscritto.
//  E. le giornaliste non pescano mai i volti delle procuratrici.
// Rosso (__CPM_NO_G4098): il procuratore torna a dipendere solo dal nome → A deve uscire ROSSO.
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SAVE } from './lib/banco-g0.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = []; const errori = []; let ok = true;
const F8 = [44, 116, 216, 316, 430, 616, 716, 830];

function salva(extra) { const p = JSON.parse(JSON.stringify(SAVE.player)); Object.assign(p, extra); return { ...SAVE, player: p }; }
async function apri(save, opz = {}) {
  const page = await b.newPage({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await installCdnRoutes(page);
  await page.addInitScript(([r, sv, sorte]) => {
    window.__CPM_GLB = false; if (r) window.__CPM_NO_G4098 = 1; if (sorte != null) window.__CPM_SORTE4098 = sorte;
    try { localStorage.setItem('cpm-intro-seen', '1'); } catch (_e) {}
    /* il salvataggio si mette UNA volta sola: alla riapertura deve restare quello che il gioco ha scritto */
    try { if (!sessionStorage.getItem('g4098')) { localStorage.setItem('cpm-v3', JSON.stringify(sv)); sessionStorage.setItem('g4098', '1'); } } catch (_e) {}
  }, [ROSSO, save, opz.sorte ?? null]);
  page.on('pageerror', e => errori.push(e.message));
  await carica(page);
  return page;
}
async function carica(page, ricarica) {
  if (ricarica) await page.reload({ waitUntil: 'load', timeout: 120000 });
  else await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
}
const agente = page => page.evaluate(() => { try { const p = JSON.parse(localStorage.getItem('cpm-v3')).player; return p.agent ? { name: p.agent.name, sesso: p.agent.sesso || null, naz: p.agent.naz || null, voce: p.agent.voce || null, has: p.hasAgent } : { has: p.hasAgent }; } catch (e) { return null; } });
async function testi(page) {
  await page.evaluate(() => window.__CPM_CAREER.goTab('agente')); await sleep(1200);
  await page.evaluate(() => { const bt = [...document.querySelectorAll('.cpm-tabs40 button')].find(x => (x.innerText || '').includes('Procurat')); if (bt) bt.click(); }); await sleep(900);
  return page.evaluate(() => ({ t: document.body.innerText, img: [...document.querySelectorAll('img')].map(i => i.getAttribute('src') || '').filter(s => /volto-\d+/.test(s)) }));
}

/* A. la varieta', misurata dentro il gioco sulla funzione che assegna il procuratore del primo giorno */
{
  const page = await apri(salva({ hasAgent: false, agent: null }), { sorte: 1 });
  const m = await page.evaluate(() => {
    const c = {}, naz = {}; let f = 0; const N = 300;
    for (let i = 0; i < N; i++) { window.__CPM_SORTE4098 = 1000 + i * 7919;
      const h = agentHirePatch({ name: 'Mario Rossi', nation: 'Italia', season: 1, week: 1, bankBalance: 0 }, 0, null, null);
      const a = h.agent; c[a.name] = (c[a.name] || 0) + 1; if (a.sesso === 'f') f++; naz[a.naz || '?'] = (naz[a.naz || '?'] || 0) + 1; }
    const v = Object.values(c); return { diversi: v.length, max: Math.max(...v) / N, donne: f / N, casa: (naz.Italia || 0) / N, fuori: 1 - (naz.Italia || 0) / N, primi: Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 3) };
  });
  const a = m.diversi >= 7 && m.max <= 0.25 && m.donne >= 0.3 && m.donne <= 0.7 && m.casa >= 0.8 && m.fuori > 0;
  righe.push(`A. 300 carriere «Mario Rossi»: ${m.diversi} persone diverse · la piu' frequente ${(m.max * 100).toFixed(1)}% · donne ${(m.donne * 100).toFixed(0)}% · italiani ${(m.casa * 100).toFixed(0)}% · primi ${m.primi.map(x => x[0] + ' ' + x[1]).join(', ')} → ${a ? 'ok' : 'NO'}`);
  if (!a) ok = false;
  /* E. giornaliste */
  const e = await page.evaluate(F8 => { const s = new Set(F8); let n = 0, tot = 0; for (let i = 0; i < 300; i++) { const v = voltoId23('giornalista_f', 'giornalista-' + i); if (v != null) { tot++; if (s.has(v)) n++; } } return { n, tot }; }, F8);
  const okE = ROSSO || (e.tot > 0 && e.n === 0);
  righe.push(`E. 300 giornaliste: ${e.n} su ${e.tot} con un volto da procuratrice → ${okE ? 'ok' : 'NO'}`); if (!okE) ok = false;
  await page.close();
}
/* B + C. carriera nuova con una procuratrice (sorte scelta dentro il gioco), poi riapertura */
if (!ROSSO) {
  const probe = await b.newPage(); await installCdnRoutes(probe);
  await probe.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await probe.waitForFunction(() => typeof scegliAgente4098 === 'function', null, { timeout: 90000 });
  const sorte = await probe.evaluate(n => { for (let i = 1; i < 500; i++) { window.__CPM_SORTE4098 = i; const a = scegliAgente4098({ name: n, nation: 'Italia' }); if (a.s === 'f' && a.naz === 'Italia') return i; } return null; }, SAVE.player.name);
  await probe.close();
  const page = await apri(salva({ hasAgent: false, agent: null, agentTask: null }), { sorte });
  /* il primo giorno il gioco sceglie e salva; poi si riapre due volte: deve restare la stessa persona */
  await page.waitForFunction(() => { try { const p = JSON.parse(localStorage.getItem('cpm-v3')).player; return !!(p.agent && p.agent.name); } catch (e) { return false; } }, null, { timeout: 30000 }).catch(() => {});
  await carica(page, true);
  const a1 = await agente(page);
  const t = await testi(page);
  await carica(page, true);
  const a2 = await agente(page);
  const t2 = await testi(page);
  if (process.env.CPM_DUMP) console.log(t.t.slice(0, 4000), t.img, '\n----\n', t2.img);
  const okB = !!(a1 && a1.name && a1.sesso === 'f' && a1.naz && a1.voce && a2 && a2.name === a1.name);
  righe.push(`B. carriera nuova: ${a1 && a1.name} (${a1 && a1.sesso}, ${a1 && a1.naz}, voce ${a1 && a1.voce}) · dopo la riapertura ${a2 && a2.name} → ${okB ? 'ok' : 'NO'}`);
  const maschile = (t.t.match(/[Ii]l tuo procuratore|Licenziandolo|Scelgo lui/g) || []);
  const femm = (t.t.match(/procuratrice/gi) || []).length;
  const volti = t.img.map(s => +(/volto-0*(\d+)/.exec(s) || [])[1]);
  const okC = femm >= 2 && !maschile.length && volti.length > 0 && volti.every(v => F8.includes(v)) && (t2.t.match(/procuratrice/gi) || []).length >= 2;
  righe.push(`C. scheda Agente: «procuratrice» ${femm} volte · al maschile ${maschile.length ? maschile.join(',') : 'nessuno'} · ritratti ${volti.join(',') || 'NESSUNO'} → ${okC ? 'ok' : 'NO'}`);
  if (!okB || !okC) ok = false;
  await page.close();
}
/* D. carriera in corso con Lanzi */
if (!ROSSO) {
  const page = await apri(salva({ hasAgent: true, agent: { id: 'prudente', arch: 'prudente', name: 'Fabio Lanzi', since: { s: 3, w: 1 }, rapport: 60, memory: { amb: [], note: [] }, lastCheckin: { s: 12, w: 1 } } }));
  const a = await agente(page); const t = await testi(page);
  const okD = a && a.name === 'Fabio Lanzi' && !a.sesso && !/procuratrice/i.test(t.t) && /Fabio Lanzi/.test(t.t);
  righe.push(`D. carriera in corso: ${a && a.name} · sesso ${a && a.sesso || 'non scritto'} · «procuratrice» ${(t.t.match(/procuratrice/gi) || []).length} volte → ${okD ? 'ok' : 'NO'}`);
  if (!okD) ok = false;
  await page.close();
}
await b.close(); srv.close();
for (const r of righe) console.log(r); if (errori.length) { console.log('errori: ' + errori.slice(0, 3).join(' | ')); ok = false; }
console.log(`[${ROSSO ? 'rosso' : 'verde'}] procuratori-4098: ${ok ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (ok ? 1 : 0) : (ok ? 0 : 1));
