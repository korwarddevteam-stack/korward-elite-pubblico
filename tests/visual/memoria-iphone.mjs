#!/usr/bin/env node
/* SONDA (giri iPhone): memoria del processo della pagina in WebKit durante una partita, ogni 4 secondi, con la fase. CPM_SPENTI=G3981,... spegne correzioni (__CPM_NO_<nome>).
   La scheda grafica qui e' software: le trame stanno nella memoria del processo. Vale il confronto fra bracci e la crescita, non il numero assoluto. */
import fs from 'node:fs'; import { execSync } from 'node:child_process';
await import('./lib/webkit-iphone.mjs'); const { chromium } = await import('playwright'); const { startServer, installCdnRoutes, openMatch, matchPhase, sleep } = await import('./lib/harness.mjs');
const SPENTI = (process.env.CPM_SPENTI || '').split(',').filter(Boolean), DUR = +(process.env.CPM_DUR || 110) * 1000, srv = await startServer(), b = await chromium.launch(), c = await b.newContext({ serviceWorkers: 'block' }), p = await c.newPage(); await installCdnRoutes(p);
const figli = pid => { let r = [pid]; try { for (const k of execSync(`ps -o pid= --ppid ${pid}`).toString().trim().split(/\s+/).filter(Boolean)) r = r.concat(figli(+k)); } catch (e) {} return r; };
const mem = () => { let t = 0; for (const q of figli(process.pid)) try { const s = fs.readFileSync(`/proc/${q}/status`, 'utf8'); if (/WebProcess/.test(s)) t = Math.max(t, +(/VmRSS:\s+(\d+)/.exec(s) || [0, 0])[1]); } catch (e) {} return Math.round(t / 1024); };
await p.addInitScript(s => { window.__CPM_G2794 = 0; window.__CPM_GLB = true; window.__CPM_AUTOPLAY = 1; for (const k of s) window['__CPM_NO_' + k] = 1; window.__TELE = 0; }, SPENTI);
const T0 = Date.now(), riga = []; let ferma = false; const fase = async () => { try { return await Promise.race([matchPhase(p), sleep(1500)]); } catch (e) { return '?'; } };
const giro = (async () => { while (!ferma) { riga.push([Math.round((Date.now() - T0) / 1000), mem(), await fase() || '-']); await sleep(4000); } })();
p.on('crash', () => console.log('PAGINA CADUTA')); await openMatch(p, srv.address().port, { skipLoadAll: true }).catch(e => console.log('apertura', String(e.message).slice(0, 120)));
const fine = Date.now() + DUR; while (Date.now() < fine) { const f = await fase(); for (const t of ['Tocca per iniziare', 'Tocca per continuare']) if (/^hl_(intro|result)/.test(f || '')) await p.getByText(t).first().tap({ timeout: 700 }).catch(() => {}); if (f === 'hl_choose') await p.locator('[data-cpm="scelte"] button').last().tap({ timeout: 1500 }).catch(() => {}); await sleep(700); }
ferma = true; await giro; console.log(`[${SPENTI.join('+') || 'gioco'}]`, riga.map(r => r.join(':')).join(' ')); console.log('MASSIMO', Math.max(...riga.map(r => r[1])), 'MB'); await b.close(); srv.close(); process.exit(0);
