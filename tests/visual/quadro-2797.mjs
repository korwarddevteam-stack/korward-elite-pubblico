/* [giro 2797, Antonio 26/12 «Impulsi senza grafica»] NESSUNA FINESTRA LASCIA VUOTA MEZZA SCHERMATA. Sul telefono (384x758), interfaccia «Il filo», modelli
   accesi, si aprono le finestre vere: un impulso per ogni categoria del catalogo, lo spogliatoio, il momento di carriera, l'offerta, la partita, il mister,
   la domanda del giornalista. Si guarda la FOTO, non il codice: la schermata si divide in quadretti da 16 px, un quadretto e' disegnato se dentro c'e' un
   segno (non una sfumatura); una riga con meno del 12% di quadretti disegnati e' vuota. VERDE: la striscia vuota piu' alta sta sotto il 22% dello schermo,
   gia' alla prima foto (mentre i volti si caricano) e a finestra ferma. ROSSO CPM_ROSSO=1 (__CPM_NO_G2797Q): torna la mezza schermata vuota.
   CPM_TUTTI=1 ogni impulso del catalogo · CPM_FOTO=cartella salva le foto. */
import fs from 'node:fs'; import path from 'node:path'; import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', TUTTI = process.env.CPM_TUTTI === '1', FOTO = process.env.CPM_FOTO || '', W = 384, H = 758, TETTO = 0.22;
const src = fs.readFileSync(new URL('../../src/03-eventi-narrativi.jsx', import.meta.url), 'utf8'); const pezzo = k => { const i = src.indexOf('const ' + k + '=['); return src.slice(i, src.indexOf('\n];', i)); }, blocco = ['WEEKLY_IMPULSES', 'RARI_2594'].map(pezzo).join('\n');
const viste = new Set(), IMP = [...blocco.matchAll(/^\s*\{id:"([a-z0-9_]+)"(.*)/gim)].map(m => [m[1], (m[2].match(/cat:"([^"]+)"/) || [])[1]]).filter(m => m[1]).filter(m => TUTTI || !viste.has(m[1]) && viste.add(m[1])).map(m => ['impulso ' + m[1] + ' · ' + m[0], 'apriImpulso', m[0]]);
const PROVE = [['spogliatoio', 'apriSettimana', 'spogliatoio'], ['spot', 'apriSettimana', 'impulso'], ...IMP, ['momento di carriera', 'forceMoment', process.env.CPM_MOMENTO || null], ['offerta', 'forceOffer', 'marse'], ['partita', 'apriPartita', 'normale'], ['mister', 'misterCerca249', null], ['giornalista', 'forceInterview', 'weekly'], ['giornalista senza scena', 'forceInterview', 'pre']];
export const vuoto = buf => { const g = PNG.sync.read(buf), L = (x, y) => { const i = (y * g.width + x) * 4; return .3 * g.data[i] + .59 * g.data[i + 1] + .11 * g.data[i + 2]; };
  let run = 0, max = 0, da = 0; for (let y = 0; y + 16 < g.height; y += 16) { let d = 0, n = 0; for (let x = 0; x + 16 < g.width; x += 16) { n++; let s = 0; for (let j = 0; j < 14 && !s; j += 2) for (let i = 0; i < 14; i += 2) { const v = L(x + i, y + j); if (Math.abs(v - L(x + i + 2, y + j)) > 5 || Math.abs(v - L(x + i, y + j + 2)) > 5) { s = 1; break; } } d += s; }
    if (d / n < .12) { run += 16; if (run > max) { max = run; da = y + 16 - run; } } else run = 0; } return { q: max / g.height, da }; };
const j = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1541-sett35.json', import.meta.url))), save = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j };
save.player.coachPactSeason = save.player.season; save.player.tutorialDone = true;
const srv = await startServer(), b = await launchBrowser(), page = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const cad = [], errori = []; let n = 0; await installCdnRoutes(page); page.on('pageerror', e => errori.push(String(e.message).slice(0, 120)));
await page.addInitScript(([s, r]) => { window.__CPM_G2794 = 1; window.__CPM_NO_G2655 = 1; if (r) window.__CPM_NO_G2797Q = 1; try { localStorage.setItem('cpm-v3', JSON.stringify(s)); } catch (e) {} }, [save, ROSSO]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /Continua/i.test(q.textContent || '')); if (x) x.click(); return !!document.querySelector('.cpm-nav-tabs button') && !!window.__CPM_CAREER; }, null, { timeout: 60000, polling: 300 }); await sleep(2500);
if (FOTO) fs.mkdirSync(FOTO, { recursive: true });
const momento = (src.match(/CAREER_MOMENTS=\[[\s\S]*?\{\s*id:"([^"]+)"/) || (fs.readdirSync(new URL('../../src/', import.meta.url)).map(f => fs.readFileSync(new URL('../../src/' + f, import.meta.url), 'utf8').match(/CAREER_MOMENTS=\[[\s\S]*?\{\s*id:"([^"]+)"/)).find(Boolean)) || [])[1];
for (const [nome, gancio, arg] of PROVE) { const r = await page.evaluate(([g, a]) => window.__CPM_CAREER[g](a), [gancio, gancio === 'forceMoment' ? arg || momento : arg]);
  const c = await page.waitForSelector('.cpm-velo150', { timeout: 6000 }).catch(() => null); if (!c) { cad.push(`${nome}: la finestra non si apre (${JSON.stringify(r)}), non giudicata`); continue; }
  await sleep(350); const a = await page.screenshot(); await sleep(1400); const z = await page.screenshot(), va = vuoto(a), vz = vuoto(z); n++;
  const info = await page.evaluate(() => { const q = document.querySelector('[data-cpm="quadro2797"]'), v = q && q.querySelector('[data-cpm="volto2797"]'); return q ? q.dataset.luogo + ' ' + q.dataset.alto + (v ? ' volto ' + v.dataset.ok : ' senza volto') : 'nessun quadro'; });
  if (FOTO) { const f = String(n).padStart(3, '0') + '-' + nome.replace(/[^a-zà-ù0-9_]+/gi, '-'); fs.writeFileSync(path.join(FOTO, f + '.png'), z); if (n < 4) fs.writeFileSync(path.join(FOTO, f + '-subito.png'), a); }
  console.log(`${nome}: vuoto ${Math.round(va.q * 100)}% subito, ${Math.round(vz.q * 100)}% ferma · ${info}`); if (Math.max(va.q, vz.q) > TETTO) cad.push(`${nome}: ${Math.round(Math.max(va.q, vz.q) * 100)}% dello schermo vuoto di fila`);
  await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss(); C.chiudi163 && C.chiudi163(); }); await sleep(250);
  if (await page.$('.cpm-velo150')) { await page.evaluate(() => { const k = [...document.querySelectorAll('.cpm-velo150 button')].filter(e => e.offsetHeight); const x = k.find(e => /chiudi|salta|dopo|annulla|penso|no comment/i.test((e.getAttribute('aria-label') || '') + e.innerText)) || k[0]; if (x) x.click(); }); await sleep(700); await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(300); } }
if (errori.length) cad.push('errori di pagina: ' + errori.slice(0, 3).join(' · ')); await b.close(); srv.close();
if (n < 8) cad.push(`solo ${n} finestre giudicate`);
const cade = cad.length > 0; for (const c of cad) console.log('  ✗ ' + c);
if (ROSSO) { const v = cad.filter(x => /vuoto di fila/.test(x)).length; console.log(v >= 5 ? `ROSSO come deve: senza il quadro ${v} finestre su ${n} lasciano vuota la schermata` : `✗ il rosso non cade: ${v}`); process.exit(v >= 5 ? 0 : 1); }
console.log(cade ? '✗ quadro-2797' : `✓ quadro-2797: ${n} finestre, nessuna mezza schermata vuota`); process.exit(cade ? 1 : 0);
