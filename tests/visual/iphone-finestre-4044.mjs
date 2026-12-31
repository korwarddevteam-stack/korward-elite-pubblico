#!/usr/bin/env node
/* [giro 4044 · PO-4272 · prova iPhone del 31/12] GUARDIANO: SU IPHONE LE FINESTRE STANNO NELLO SCHERMO CHE SI VEDE. Formato iPhone piccolo in Safari (375x553 visibili, dove
   100vh vale 633): tocca «Crediti» sulla schermata iniziale e «Ascolta l'offerta» in carriera e misura il pannello.
   VERDE: nessuna finestra comincia sopra lo schermo o finisce sotto. ANDROID (--android, senza l'interruttore iPhone): il tetto resta quello di prima, 90vh diviso lo zoom (508 px).
   ROSSO (--rosso, __CPM_NO_G4044): almeno una finestra esce in alto. La barra di Safari qui e' SIMULATA (in WebKit o Chromium): la conferma vera e' il telefono.
   Uso: npm run iphone-finestre-4044   (CPM_FOTO=<cartella> per le foto) */
import fs from 'node:fs';
if (!process.env.CPM_IPHONE) process.env.CPM_IPHONE = 'piccolo'; if (!process.env.CPM_MOTORE) process.env.CPM_MOTORE = 'chromium';
const ROSSO = process.argv.includes('--rosso'), ANDROID = process.argv.includes('--android'), BRACCIO = ROSSO ? 'rosso' : ANDROID ? 'android' : 'verde';
const { NOME } = await import('./lib/webkit-iphone.mjs');
import { chromium } from 'playwright';
import { startServer, installCdnRoutes, sleep } from './lib/harness.mjs';
const FOTO = process.env.CPM_FOTO || 'out/iphone-giro'; fs.mkdirSync(FOTO, { recursive: true });
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(), URL0 = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html`, b = await chromium.launch(); let fuori = 0, viste = 0; const tetti = [];
const pag = async save => { const c = await b.newContext({ serviceWorkers: 'block' }), p = await c.newPage(); await installCdnRoutes(p);
  await p.addInitScript(([s, br]) => { window.__CPM_G2794 = 1; if (br !== 'android') window.__CPM_IOS4044 = 1; if (br === 'rosso') window.__CPM_NO_G4044 = 1; if (s && !localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [save, BRACCIO]); return p; };
const misura = async (p, n) => { await sleep(900); const v = await p.evaluate(() => [...document.querySelectorAll('.cpm-pan150,[role=dialog]')].filter(e => e.offsetParent !== null || getComputedStyle(e).position === 'fixed').map(e => { const r = e.getBoundingClientRect(), x = [...e.querySelectorAll('button')].map(k => k.getBoundingClientRect()).filter(k => k.height && (k.top < 0 && k.bottom > 0 || k.top < innerHeight && k.bottom > innerHeight + 1) && r.top <= k.top + 1); return { cpm: e.dataset.cpm || '', su: Math.round(r.top), giu: Math.round(r.bottom), h: innerHeight, contenuto: e.scrollHeight, tetto: getComputedStyle(e).maxHeight, tastiTagliati: x.length }; }));
  for (const w of v) { viste++; tetti.push(w.tetto); const ko = w.su < 0 || w.giu > w.h; if (ko) fuori++; console.log(ko ? 'FUORI' : 'dentro', n, JSON.stringify(w)); } if (!v.length) console.log('nessuna finestra', n); await p.screenshot({ path: `${FOTO}/${NOME}-${BRACCIO}-${n}.png`, scale: 'css' }); };
const tocca = (p, t) => p.getByText(t, { exact: true }).first().tap({ timeout: 6000 }).catch(e => console.log('non trovato', t));
const casa = async () => { const p = await pag(); await p.goto(URL0, { waitUntil: 'load' }); await p.getByText('Crediti', { exact: true }).first().waitFor({ timeout: 60000 }); await sleep(1500); await tocca(p, 'Crediti'); await misura(p, 'crediti'); };
const carr = async () => { const p = await pag(SAVE); await p.goto(URL0 + '?cpmtest=1', { waitUntil: 'load' }); await p.getByText('Continua', { exact: false }).first().tap({ timeout: 40000 }); await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(2500); await p.getByText("Ascolta l'offerta", { exact: false }).first().tap({ timeout: 6000 }).catch(() => console.log('niente offerta')); await misura(p, 'offerta'); };
await Promise.all([casa(), carr()].map(q => q.catch(e => { console.log('errore', String(e.message).slice(0, 200)); }))); const bene = viste >= 2 && (ROSSO ? fuori > 0 : ANDROID ? tetti.every(t => Math.abs(parseFloat(t) - 633 * .9 / 1.12) < 1.5) : fuori === 0);
console.log(`${bene ? 'OK' : 'KO'} braccio ${BRACCIO} (${NOME}): finestre misurate ${viste}, fuori dallo schermo ${fuori}, tetti ${[...new Set(tetti)].join(' ')}`); await b.close(); srv.close(); process.exit(bene ? 0 : 1);
