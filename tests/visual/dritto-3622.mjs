#!/usr/bin/env node
/* [giro 3622 · PO-3849] RADDRIZZARE I BAMBINI COSTA POCO E DA' LA STESSA POSA. Scene vere (scuola, ospedale coi bambini seduti): a ogni fotogramma e per ogni bambino la stessa posa passa dal conto
   di prima e da quello nuovo (_prova3622, src/16); si guarda lo scarto massimo fra tutte le ossa e quante matrici si moltiplicano (il banco delle scene ferma l'orologio: i millisecondi qui non dicono nulla).
   VERDE: scarto sotto 0,00001 u (un centesimo di millimetro) e matrici al massimo il 60% di prima. ROSSO CPM_ROSSO=3622: i due conti sono lo stesso conto di prima, le matrici non calano. Meno di 100 pose = non giudicato = rosso. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
await import('./braccia-scene-3199.mjs'); const { apri } = await import('./braccia-passi-1610.mjs'), { startServer, launchBrowser } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '3622', srv = await startServer(), b = await launchBrowser(); let ko = 0;
for (const k of ['scuola', 'ospedale']) { let W = null;
  const r = await apri(b, srv.address().port, k, { props: {}, sec: 6.4, foto: [], subito: true, flag: ROSSO ? ['__CPM_NO_G3622B'] : [], eti: '-3622', pagina: async p => { await p.addInitScript(() => { window.__CPM_V3622 = {}; });
    const c = p.context(), f = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => window.__CPM_V3622).catch(() => null); return f(); }; } }).catch(e => ({ err: String(e.message).slice(0, 120) }));
  if (!W || !(W.n >= 100)) { ko++; console.log(`  NO ${k}: non giudicato, ${W ? W.n | 0 : 0} pose ${r.err || ''} ${(r.pe || [])[0] || ''}`); continue; }
  const q = W.g / W.v, ok = W.d < 1e-5 && q <= 0.6; if (!ok) ko++;
  console.log(`${ok ? '  ok' : '  NO'} ${k}: ${W.n} pose, scarto massimo ${W.d.toExponential(1)}, ${Math.round(W.v / W.n)} -> ${Math.round(W.g / W.n)} matrici a bambino (${Math.round(q * 100)}%)`); }
await b.close(); srv.close(); console.log(`${ko ? 'ROSSO' : 'VERDE'} dritto-3622`); process.exit(ko ? 1 : 0);
