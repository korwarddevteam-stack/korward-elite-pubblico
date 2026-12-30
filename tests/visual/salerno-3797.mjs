#!/usr/bin/env node
/* [giro 3797 · PO-4024] GUARDIANO — LA PARTITA DEL SALERNO COL PROCESSORE 4 VOLTE PIU' LENTO ENTRA E SI GIOCA.
   Era il caso «Passo 4 di 4» poi «La partita in 3D non si carica» (Antonio 29/12, sulle versioni 808-810; corretto dai giri 3741 e 3706).
   La pagina e' quella dei giocatori (niente cpmtest): salvataggio della settimana 30, tocchi veri, processore rallentato dal tocco su «Gioca vs» in poi.
   Verde se: si entra in campo entro 60 s dal tocco su «Ingresso in campo» · l'avviso non compare mai · la rete di sicurezza non interviene mai · il primo momento da
   giocare arriva alla scelta col campo 3D scoperto che disegna · nessun errore di pagina.
   Uso: npm run salerno-3797 · CPM_CPU=4 · CPM_ROSSO=1 (giri 3741 e 3706 spenti, processore 16 volte piu' lento: l'ingresso ora e' piu' svelto e a 4 la rete non scatta piu') */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
process.env.CPM_FILO ??= '1';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || (ROSSO ? 16 : 4)), T0 = Date.now(), sec = t => ((t - T0) / 1000).toFixed(0);
const srv = await startServer(), b = await launchBrowser(), SAVE = fs.readFileSync(new URL('./fixtures/save-3797-salerno.json', import.meta.url), 'utf8'), errs = [];
const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true }), page = await ctx.newPage();
await ctx.route(u => !/^(localhost|127\.)/.test(u.hostname), r => r.abort()); await installCdnRoutes(page); ctx.on('page', q => { if (q !== page) q.close().catch(() => {}); });
page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
await page.addInitScript(([s, r]) => { if (r) window.__CPM_NO_G3741 = window.__CPM_NO_G3706 = 1; try { localStorage.setItem('cpm-match-speed', '2'); if (!sessionStorage.getItem('i')) { localStorage.setItem('cpm-v3', s); sessionStorage.setItem('i', '1'); } } catch (e) {}
  window.__V3797 = 0; setInterval(() => { if (document.querySelector('[data-cpm="avviso3d209"]')) window.__V3797 = 1; }, 100); }, [SAVE, ROSSO]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
const cdp = await ctx.newCDPSession(page);
/* cosa si vede: tasti davvero toccabili, copie nascoste escluse */
const vedi = () => page.evaluate(() => { const B = [...document.querySelectorAll('button,[role=button]')].filter(e => { if (e.disabled || e.closest('[data-pronta3441="attesa"]')) return false; const r = e.getBoundingClientRect(); if (r.width < 9 || r.height < 9 || r.bottom < 4 || r.top > innerHeight - 4) return false; const q = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return q && (q === e || e.contains(q)); });
  const R = window.__CPM_R3707, V = R && R.__velo1029; return { t: B.map(e => { const r = e.getBoundingClientRect(); return [(e.innerText || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 70), r.x + r.width / 2, r.y + r.height / 2]; }),
    avviso: window.__V3797, rete: ((window.__CPM_G3707 || {}).log || []).map(x => x.perche + '/' + x.fase), n: R ? R.__n3707 | 0 : 0, chi: R ? (R.__id3797 = R.__id3797 || Math.random()) : 0, velo: !!(V && V.velato), tunnel: !!window.__CPM_WALKHOLD74, attesa: !!window.__CPM_ATT196, testo: document.body.innerText.replace(/\s+/g, ' ').slice(0, 200) }; });
const PRIMA = [/^Gioca vs/i, /^Vivi la Settimana/i, /^Gioca la partita/i, /^Ingresso in campo/i, /^Continua/i, /Tocca per/i, /^Ricevuto|^Chiudi$|^Diplomatico|^Ok|^Ho capito|^Avanti/i, /^Salta$/i];
let ingresso = 0, entrato = 0, scelta = 0, chi = 0, ultimi = '', mosso = Date.now(), visto = null; const dico = [];
for (let k = 0, usati = {}; k < 900 && Date.now() - T0 < 280000; k++) { const s = visto = await vedi().catch(() => null); if (!s) { await sleep(300); continue; }
  const cerca = re => s.t.find(x => re.test(x[0]));
  if (s.avviso || s.rete.length) break;
  if (ingresso && !entrato) { if (s.tunnel || s.attesa || s.velo || Date.now() - ingresso < 1500 || !s.n) { if (Date.now() - ingresso > (ROSSO ? 200000 : 60000)) break; await sleep(300); continue; } if (chi !== s.chi || s.n < 3) { chi = s.chi; await sleep(200); continue; } entrato = Date.now(); console.log(`  in campo ${((entrato - ingresso) / 1000).toFixed(1)} s dopo il tocco`); }
  if (entrato) { const a = cerca(/ · \d+ .*(sicura|rischio|consigliat)|(FISICO|TECNICA|TIRO|PASSAGGIO|DRIBBLING|VELOCIT|MENTALIT|POSIZIONAMENTO).* · \d+/i);
    if (a) { const n0 = s.n; await sleep(2500); const q = await vedi(); scelta = { n: q.n - n0, velo: q.velo, s: ((Date.now() - entrato) / 1000).toFixed(0), t: a[0] }; visto = q; break; }
    const m = cerca(/salta ingresso/i) || cerca(/^Salienti|prossimo momento/i); if (m && (usati[m[0]] || 0) < Date.now() - 6000) { usati[m[0]] = Date.now(); await page.mouse.click(m[1], m[2]); } await sleep(400); continue; }
  let m = null; for (const re of PRIMA) if ((m = cerca(re))) break; if (!m && s.t.length && s.t.length < 6 && Date.now() - mosso > 2500) m = s.t[0]; /* una domanda a caso: la prima risposta */
  const f = s.t.map(x => x[0]).join('|'); if (f !== ultimi) { ultimi = f; mosso = Date.now(); } else if (!ingresso && Date.now() - mosso > 45000) break; /* fermo prima della partita: si dice subito */
  if (m && (usati[m[0]] || 0) < Date.now() - 2500) { usati[m[0]] = Date.now(); if (/^Gioca vs/i.test(m[0])) await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); console.log(`  ${sec(Date.now())} s · ${m[0]}`); await page.mouse.click(m[1], m[2]); if (/^Ingresso/i.test(m[0])) ingresso = Date.now(); }
  await sleep(500); }
const s = visto || {}, ok = !!(entrato && scelta && scelta.n > 0 && !scelta.velo && !s.avviso && !(s.rete || []).length && !errs.length);
console.log(`  avviso ${s.avviso ? 'COMPARSO' : 'mai'} · rete ${(s.rete || []).join(' ') || 'mai'} · primo momento ${scelta ? `${scelta.s} s dopo l'ingresso, disegni in 2,5 s ${scelta.n}, ${scelta.velo ? 'COPERTO' : 'campo visibile'}` : 'NON ARRIVATO'} · errori ${errs.length} ${errs[0] || ''} · ${sec(Date.now())} s in tutto`);
if (!ok && !ROSSO) console.log(`  tasti: ${(s.t || []).map(x => x[0]).join(' | ').slice(0, 400)}\n  testo: ${s.testo}`);
if (process.env.CPM_FOTO) await page.screenshot({ path: process.env.CPM_FOTO }).catch(() => {});
const rossoOk = !!(s.avviso || (s.rete || []).length);
console.log(ROSSO ? (rossoOk ? 'PASS [rosso] com\'era: la rete rifa\' un 3D che stava solo arrivando piano' : 'FAIL [rosso] la rete non e\' intervenuta') : ok ? `PASS [verde] processore ${CPU} volte piu' lento: si entra e si gioca` : 'FAIL [verde]');
await b.close(); srv.close(); process.exit((ROSSO ? rossoOk : ok) ? 0 : 1);
