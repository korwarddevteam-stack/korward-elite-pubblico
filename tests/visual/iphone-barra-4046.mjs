#!/usr/bin/env node
/* [giro 4046 · PO-4273 · prova iPhone del 31/12] GUARDIANO: GIOCO INSTALLATO SU IPHONE, IN PARTITA NESSUN TASTO SOTTO LA BARRETTA. Formato «app» (margine sicuro in basso 34 px): forza
   un'azione fino alla scelta, misura il fondo dell'ultima giocata, sceglie e misura «CONTINUA».
   VERDE: tutti e due finiscono sopra i 34 px. ROSSO (--rosso, __CPM_NO_G4046) e ANDROID (--android, senza l'interruttore iPhone): finiscono sotto, come prima (Android non cambia).
   Il margine sicuro qui e' SIMULATO: la conferma vera e' il telefono. Uso: npm run iphone-barra-4046 */
import fs from 'node:fs';
process.env.CPM_IPHONE = 'app'; if (!process.env.CPM_MOTORE) process.env.CPM_MOTORE = 'chromium';
const BR = process.argv.includes('--rosso') ? 'rosso' : process.argv.includes('--android') ? 'android' : 'verde';
const { FORMATO } = await import('./lib/webkit-iphone.mjs');
import { chromium } from 'playwright';
import { startServer, installCdnRoutes, openMatch, forceSituation, sleep } from './lib/harness.mjs';
const FOTO = process.env.CPM_FOTO || 'out/iphone-giro'; fs.mkdirSync(FOTO, { recursive: true });
const srv = await startServer(), b = await chromium.launch(), p = await (await b.newContext({ serviceWorkers: 'block' })).newPage(), M = FORMATO.m.bottom; await installCdnRoutes(p);
await p.addInitScript(br => { if (br !== 'android') window.__CPM_IOS4044 = 1; if (br === 'rosso') window.__CPM_NO_G4046 = 1; }, BR);
const fondo = s => p.evaluate(q => { const k = [...document.querySelectorAll(q)].map(e => e.getBoundingClientRect()).filter(r => r.height); return k.length ? Math.round(innerHeight - Math.max(...k.map(r => r.bottom))) : null; }, s);
let a = null, c = null;
try { await openMatch(p, srv.address().port, { skipLoadAll: true }); await p.evaluate(() => { window.__CPM_G2794 = 1; }); await forceSituation(p, 0, { choose: true });
  await p.waitForSelector('[data-cpm="scelte"] button', { timeout: 30000 }); await sleep(1200); a = await fondo('[data-cpm="scelte"] button'); await p.screenshot({ path: `${FOTO}/barra-${BR}-scelta.png`, scale: 'css' });
  await p.evaluate(() => [...document.querySelectorAll('[data-cpm="scelte"] button')].pop().click()); await p.waitForSelector('[data-cpm="continua-hl-v2"]', { timeout: 60000 }); await sleep(700); c = await fondo('[data-cpm="continua-hl-v2"]'); await p.screenshot({ path: `${FOTO}/barra-${BR}-esito.png`, scale: 'css' });
} catch (e) { console.log('errore', String(e.message).slice(0, 200)); }
const bene = a != null && c != null && (BR === 'verde' ? a >= M && c >= M : a < M && c < M);
console.log(`${bene ? 'OK' : 'KO'} braccio ${BR}: sotto l'ultima giocata ${a} px, sotto «CONTINUA» ${c} px, barretta ${M} px`); await b.close(); srv.close(); process.exit(bene ? 0 : 1);
