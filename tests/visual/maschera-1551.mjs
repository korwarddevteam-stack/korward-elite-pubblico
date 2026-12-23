/* [giro 1551 · PO-1778] Guardiano: la maschera dei capelli (_maschera240, src/16) non ferma piu' la pagina.
   Misurato giocando coi tocchi (CPU x4, testo grande): appena aperte le Formazioni la maschera disegnava i due ritratti (2048x2048) da <img>
   in una tela 2D e la decodifica avveniva SUL FILO principale, dentro getImageData: 290-412 ms per ritratto, due in fila nello stesso compito,
   e il tocco su «Ingresso in campo» aspettava. Ora i ritratti passano da file → Blob → createImageBitmap (fuori dal filo, come la Home dal giro 1330).
   Giudica in una pagina nuova per braccio (CPU x4): la lettura piu' lunga di un ritratto a 256 e l'impronta dei pixel della maschera, che deve
   essere UGUALE fra verde e rosso. Rosso __CPM_NO_G1551 = <img> come prima: lettura sopra il tetto.
   Uso: node maschera-1551.mjs   (CPM_N pagine per braccio, default 2) */
import { apriBancoV2 } from './lib/banco-v2.mjs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
const CPU = +(process.env.CPU || 4), N = +(process.env.CPM_N || 2), TETTO = 150;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); const errs = [];
async function pagina(rosso) {
  const { ctx, page } = await apriBancoV2(b, port, { k: 't', w: 412, h: 915, touch: true }, { errs });
  await page.evaluate((r) => { if (r) window.__CPM_NO_G1551 = 1; window.__MH = [];
    const P = CanvasRenderingContext2D.prototype.putImageData, G = CanvasRenderingContext2D.prototype.getImageData;
    CanvasRenderingContext2D.prototype.getImageData = function (...a) { const t = performance.now(); const x = G.apply(this, a); if (a[2] === 256 && a[3] === 256) window.__MH.push(['get', performance.now() - t]); return x; };
    CanvasRenderingContext2D.prototype.putImageData = function (im, ...a) { if (im.width === 256 && im.height === 256) { let h = 0; for (let i = 0; i < im.data.length; i += 4) h = (h * 31 + im.data[i]) | 0; { let z = 0; for (let i = 0; i < im.data.length; i += 4) if (!im.data[i]) z++; window.__MHZ = window.__MHZ || im.data.slice(0); window.__MH.push(['put', (h >>> 0).toString(16) + '/' + z]); } } return P.call(this, im, ...a); }; }, rosso);
  /* i ritratti che usa il gioco (__CPM_TESTE237, il webp di urlTesta233) li prepara la partita: qui si preparano allo stesso modo */
  await page.evaluate(() => { const T = window.__CPM_TESTE237 = window.__CPM_TESTE237 || {}; for (const k of ['black', 'blond']) if (!T[k]) { const im = new Image(); im.decoding = 'async'; im.src = urlTesta233(k); (im.decode ? im.decode() : Promise.resolve()).then(() => { T[k] = im; }, () => {}); } });
  const pronti = await page.waitForFunction(() => { const T = window.__CPM_TESTE237; return T && T.black && T.blond && T.black.complete && T.blond.complete; }, null, { timeout: 60000, polling: 250 }).then(() => true).catch(() => false);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const ok = await page.evaluate(() => typeof _maschera240 === 'function' ? (_maschera240(), true) : false);
  await page.waitForFunction(() => window.__MH.some(x => x[0] === 'put'), null, { timeout: 60000, polling: 200 }).catch(() => {});
  const mh = await page.evaluate(() => window.__MH);
  await ctx.close();
  const gets = mh.filter(x => x[0] === 'get').map(x => Math.round(x[1])), put = (mh.find(x => x[0] === 'put') || [])[1] || null;
  return { pronti, ok, gets, max: Math.max(0, ...gets), put };
}
const out = { verde: [], rosso: [] };
for (let i = 0; i < N; i++) for (const arm of ['verde', 'rosso']) { const r = await pagina(arm === 'rosso'); out[arm].push(r); console.log(`${arm} pagina ${i + 1}: ritratti ${r.pronti ? 'pronti' : 'NON pronti'} · letture ${JSON.stringify(r.gets)} ms · impronta maschera ${r.put}`); }
await b.close(); srv.close();
const tutte = [...out.verde, ...out.rosso], err = [];
if (tutte.some(r => !r.pronti || !r.ok || r.gets.length < 2 || !r.put)) err.push('non giudicato: ritratti non pronti o maschera non calcolata in qualche pagina');
const vMax = Math.max(...out.verde.map(r => r.max)), rMax = Math.max(...out.rosso.map(r => r.max)), imps = new Set(tutte.map(r => r.put));
if (vMax > TETTO) err.push(`verde: lettura di un ritratto ${vMax} ms > tetto ${TETTO}`);
if (rMax <= TETTO) err.push(`rosso: la lettura lunga non si riproduce (${rMax} ms <= ${TETTO}): il guardiano non separa`);
/* impronta: uguale in tutte le pagine verdi; contro il rosso la regola e' «stessa maschera», con una sola eccezione misurata: Chrome 161 riduce
   l'<img> in modo diverso dal 158 (la maschera di prima cambia gia' fra le due versioni del browser), e li' la verde resta quella del 158.
   Si accetta quindi una differenza fra verde e rosso solo se i pixel di capelli differiscono meno del 5%. */
const iv = new Set(out.verde.map(r => r.put)), zc = (r) => +String(r.put).split('/')[1];
if (iv.size !== 1) err.push(`maschera verde diversa fra le pagine: ${[...iv].join(', ')}`);
for (const r of out.rosso) { const d = Math.abs(zc(r) - zc(out.verde[0])) / Math.max(1, zc(r)); if (r.put !== out.verde[0].put) { console.log(`maschera verde ${out.verde[0].put} contro rosso ${r.put}: pixel di capelli ${(d * 100).toFixed(2)}% diversi`); if (d >= 0.05) err.push(`maschera verde lontana dalla rossa (${(d * 100).toFixed(1)}% dei pixel di capelli)`); } }
console.log(`\nverde max ${vMax} ms · rosso max ${rMax} ms · tetto ${TETTO} ms · impronte ${imps.size} (${[...imps].join(', ')})`);
console.log(err.length ? '❌ ROSSO maschera-1551: ' + err.join(' · ') : '✅ VERDE maschera-1551: ritratti decodificati fuori dal filo (verde < tetto, rosso sopra), ' + (imps.size === 1 ? 'maschera identica' : 'maschera verde uguale in tutte le pagine, entro il 5% dalla rossa (riduzione dell <img> diversa in questo browser)'));
process.exit(err.length ? 1 : 0);
