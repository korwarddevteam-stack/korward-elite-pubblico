/* [giro 2756 · PO-2983] NIENTE SCHERMO NERO MENTRE UNA SCENA 3D SI CARICA (Antonio, 25/12). Si filma cio' che il telefono compone (screencast, 384x758)
   dall'apertura fino alla rivelazione e si sommano i secondi in cui piu' del 93% dello schermo e' quasi nero (luminanza < 22/255).
   Scene fuori dal campo: --scene=a,b (predefinite autografi, firma, parata, spogliatoio). Partita: dal provino fino al primo highlight; si giudicano
   l'attesa del fischio e l'ingresso nell'highlight. Verde: ogni scena al buio per meno di 0,3 s. --rosso arma __CPM_NO_G2756 e deve fallire.
   [giro 3284] l'ingresso nell'highlight si guarda per 14 s, non 4: senza il giro 2986 la pagina resta ferma a preparare la scena con l'ultima immagine del campo, e il
   nero arriva dopo (misurato 1,33 s di buio nel rosso, 0 nel verde).
   Senza argomenti gioca i due bracci e pretende verde + rosso. Il banco va a meno di 10 fotogrammi al secondo: un singolo fotogramma vale fino a 0,2 s. */
import { PNG } from 'pngjs'; import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep, clickByText } from './lib/harness.mjs';
const A = process.argv.slice(2), SOLO = A.includes('--rosso') ? [1] : A.includes('--verde') ? [0] : [0, 1];
const NOMI = ((A.find(x => x.startsWith('--scene=')) || '').slice(8) || 'autografi,firma,parata,spogliatoio').split(','), TETTO = 0.3;
const OUT = process.env.CPM_OUT || 'out/nero-2756'; fs.mkdirSync(OUT, { recursive: true });
// le scene e i loro dati sono quelli del censimento 1029: una sola lista
const src = fs.readFileSync(new URL('./censimento-scene-1029.mjs', import.meta.url), 'utf8');
const pezzo = src.slice(src.indexOf('const CLUB'), src.indexOf('const scelte'));
const { SCENE } = await import('data:text/javascript;base64,' + Buffer.from(pezzo + '\nexport {SCENE};').toString('base64'));
const srv = await startServer(), URLG = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
async function film(page, ctx) { const cdp = await ctx.newCDPSession(page), fr = [];
  cdp.on('Page.screencastFrame', e => { fr.push([e.metadata.timestamp, e.data]); cdp.send('Page.screencastFrameAck', { sessionId: e.sessionId }).catch(() => {}); });
  await cdp.send('Page.startScreencast', { format: 'png', maxWidth: 96, maxHeight: 190 }); return { fr, ferma: () => cdp.send('Page.stopScreencast').catch(() => {}) }; }
const nero = (d, y0, y1) => { const p = PNG.sync.read(Buffer.from(d, 'base64')); let n = 0, k = 0; const a = Math.round(p.height * y0), z = Math.round(p.height * y1);
  for (let y = a; y < z; y++) for (let x = 0; x < p.width; x++) { const i = (y * p.width + x) * 4; k++; if (.2126 * p.data[i] + .7152 * p.data[i + 1] + .0722 * p.data[i + 2] < 22) n++; } return n / k; };
/* secondi al buio fra t0 e t1: ogni fotogramma vale fino al successivo */
function buio(fr, t0, t1, y0, y1, soglia) { let s = 0, visti = 0; for (let i = 0; i < fr.length; i++) { const a = Math.max(fr[i][0], t0), z = Math.min(i + 1 < fr.length ? fr[i + 1][0] : t1, t1); if (z <= a) continue; visti++; if (nero(fr[i][1], y0, y1) > soglia) s += z - a; } return { s: +s.toFixed(2), visti }; }
async function pagina(b, rosso, altri) { const ctx = await b.newContext({ viewport: { width: 384, height: 758 } }), page = await ctx.newPage(); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([r, f]) => { Object.assign(window, f); if (r) window.__CPM_NO_G2756 = window.__CPM_NO_G2986 = 1;/* [giro 3229] dal giro 2986 l'ingresso nell'highlight non passa piu' dallo stacco: per rivedere il buio vanno spenti tutti e due */ }, [rosso, altri || {}]);
  await page.goto(URLG, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(800); return { ctx, page, err }; }
async function scene(rosso) { const b = await launchBrowser(), R = [];
  for (const nome of NOMI) { const [comp, props] = SCENE[nome], { ctx, page, err } = await pagina(b, rosso), F = await film(page, ctx);
    const t0 = await page.evaluate(([comp, props]) => { const C = eval(comp); _TP235.c = '#1d4ed8'; document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#8a8f98;overflow:hidden'; document.body.appendChild(el); const t = Date.now() / 1000; ReactDOM.createRoot(el).render(React.createElement(C, props)); return t; }, [comp, props]);
    const riv = await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 60000, polling: 200 }).then(() => true, () => false);
    const t1 = Date.now() / 1000; await sleep(600); const st = await page.evaluate(() => ({ resto: document.querySelectorAll('[data-att2756]').length, v: window.__CPM_VELO1029 || null })); await F.ferma();
    R.push({ nome, ...buio(F.fr, t0, t1, 0, 1, .93), riv, resto: st.resto, velo: st.v && st.v.msMax, err: err.length }); console.log(rosso ? 'rosso' : 'verde', JSON.stringify(R[R.length - 1])); await ctx.close(); }
  await b.close(); return R; }
async function partita(rosso) { const b = await launchBrowser(), { ctx, page, err } = await pagina(b, rosso, { __CPM_COMEVERO703: 1, __CPM_CINE: 1, __CPM_PRESENT: 1 });
  await clickByText(page, 'Nuova carriera'); await sleep(700);
  await page.evaluate(() => { const i = document.querySelector('input[type="text"],input:not([type])'); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, 'Prova Rossi'); i.dispatchEvent(new Event('input', { bubbles: true })); });
  await clickByText(page, 'INIZIA I PROVINI'); await sleep(600);
  /* l'istante in cui la scena 3D prende il posto del campo dall'alto lo segna la pagina, dal suo stesso albero */
  await page.evaluate(() => { const S = window.__S2756 = { avvio: null, in3d: null, scelta: null }; new MutationObserver(() => { const q = document.querySelector('[data-cpm="vista2d"]'), f = window.__CPM_PHASE && window.__CPM_PHASE(), t = Date.now() / 1000; if (q && !S.avvio) S.avvio = t; if (S.avvio && !q && /^hl_/.test(f || '') && !S.in3d) S.in3d = t; }).observe(document.body, { childList: true, subtree: true }); });
  const F = await film(page, ctx); clickByText(page, 'Inizia il provino', 30000).catch(() => {});
  const ok = await page.waitForFunction(() => window.__S2756.in3d && Date.now() / 1000 - window.__S2756.in3d > 14, null, { timeout: 110000, polling: 250 }).then(() => true, () => false);
  const S = await page.evaluate(() => ({ ...window.__S2756, passa: (window.__CPM_P2986 || [])[0] || null })); await F.ferma();
  const r = ok ? { nome: 'ingresso-highlight', ...buio(F.fr, S.in3d, S.in3d + 14, .13, .74, .9), riv: true, resto: 0, err: err.length, passa: S.passa/* [giro 3229] quanto ha atteso il campo e se la scena era pronta */ } : { nome: 'ingresso-highlight', s: null, visti: 0, riv: false, resto: 0, err: err.length };
  if (ok) { let k = 0; for (const [t, d] of F.fr) if (t > S.in3d - .3 && t < S.in3d + 2.5 && k++ % 4 === 0) fs.writeFileSync(`${OUT}/${rosso ? 'rosso' : 'verde'}-hl-${Math.round((t - S.in3d) * 1000)}.png`, Buffer.from(d, 'base64')); }
  console.log(rosso ? 'rosso' : 'verde', JSON.stringify(r), err[0] || ''); await b.close(); return r; }
let esito = 0;
for (const rosso of SOLO) { let [S, P] = await Promise.all([scene(rosso), partita(rosso)]);
  /* [giro 3229] col banco carico il nero dello stacco puo' non arrivare mai allo schermo catturato: il braccio rosso della partita si ripete da solo, al massimo due volte. Il verde si ripete solo se la scena non era pronta al tetto di 12 s del giro 2986 (macchina troppo lenta: misurato, a processore x8 da sola e' pronta in 9,7 s); se al tetto non ci arriva mai, resta rosso */
  for (let k = 0; k < 2 && (rosso ? !(P.s > TETTO) : P.passa && !P.passa.pronta); k++) { console.log((rosso ? 'rosso' : 'verde') + ': ingresso-highlight ripetuto da solo'); P = await partita(rosso); }
  const T = [...S, P];
  const ciechi = T.filter(r => !r.riv || r.visti < 5), neri = T.filter(r => r.s > TETTO), sporchi = T.filter(r => r.resto || r.err);
  if (ciechi.length) { console.log('❌ NON GIUDICATO', ciechi.map(r => r.nome).join(' ')); esito = 1; }
  if (!rosso) { const ok = !neri.length && !sporchi.length; console.log(ok ? '✅ VERDE: nessuna scena si apre al buio' : `❌ VERDE fallito: buio ${neri.map(r => r.nome + ' ' + r.s + ' s').join(', ')} · schermate rimaste o errori ${sporchi.map(r => r.nome).join(' ')}`); if (!ok) esito = 1; }
  else { const ok = neri.length === T.length; console.log(ok ? '✅ ROSSO: senza il giro tutte tornano al buio' : `❌ ROSSO: al buio solo ${neri.length} su ${T.length}`); if (SOLO.length === 1) esito = ok ? 1 : 0; else if (!ok) esito = 1; } }
srv.close(); console.log(esito ? '❌ FAIL nero-2756' : '✅ PASS nero-2756'); process.exit(esito);
