/* [giro 2619 · PO-2846 «migliora tutti i dettagli 3D»] NELLO SPOGLIATOIO IL VISO DEL MISTER HA IL COLORE DELLA SUA FIGURINA.
   La regola dello spogliatoio (SPOG861) era tarata col primo piano della bocca, in ombra sotto le plafoniere: a schermo fronte e guance uscivano pallide e i
   capelli grigi celesti, come nell'ufficio (giro 2507).
   COME MISURA: monta lo spogliatoio prima del derby con quattro mister, aspetta che parli e legge il viso nel fotogramma del giocatore (visoSchermo del 2507)
   contro il suo ritratto.
   Il segno del difetto e' il PALLORE: quanto blu ha la pelle rispetto al rosso, a schermo diviso ritratto (1 = uguale). Misurato: 1,11-1,21 su ogni mister
   senza la correzione, sotto 1 con; la chiarezza invece cambia di 5-8 punti col cenno del capo, quindi la distanza da sola non separa.
   VERDE  nessun mister oltre PALLIDO e distanza mediana dal ritratto entro LIM.   ROSSO (__CPM_NO_G2619) ogni mister oltre PALLIDO.
   Uso: node viso-spogliatoio-2619.mjs · CPM_FOTO=1 scrive out/g2619/. Uscita 0 = verde. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { visoSchermo } from './viso-ufficio-2507.mjs';
const FOTO = process.env.CPM_FOTO === '1', LIM = 8, PALLIDO = 1.05, VISO = 4000, NOMI = ['Kone', 'Rinaldi', 'Moretti', 'Diallo'], BOX = [.46, .365, .575, .435];
const OUT = new URL('./out/g2619/', import.meta.url).pathname; if (FOTO) fs.mkdirSync(OUT, { recursive: true });
const med = a => { const s = [...a].sort((x, y) => x - y); return (s[(s.length - 1) >> 1] + s[s.length >> 1]) / 2; };

async function braccio(b, url, rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 2, serviceWorkers: 'block' }), page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(o => Object.assign(window, o), { __CPM_GLB: true, ...(rosso ? { __CPM_NO_G2619: 1 } : {}) });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { try { return typeof Spogliatoio854 === 'function' && (_caricaVolti23(), !!window.__CPM_FIG240('Kone', 'mister')) && document.getElementById('root').children.length > 0; } catch (e) { return false; } }, null, { timeout: 90000 });
  await page.evaluate(() => { document.getElementById('root').style.display = 'none'; }); const E = [];
  /* come nel gioco, le teste si cuociono prima della scena: con due browser insieme il velo arrivava al suo tetto e si misurava la testa del pacchetto */
  await page.evaluate(async N => { preparaTeste502(['Marco Ferrante'].concat(N.map(n => aspettoFigurina225(n, 'mister')))); await new Promise(r => setTimeout(r, 1500)); }, NOMI);
  await page.waitForFunction(() => _nessunoInArrivo1073(), null, { timeout: 60000 }).catch(() => {});
  for (const nome of NOMI) {
    await page.evaluate(nome => { window.__CPM_VELO1029 = null; const club = CLUBS.find(c => c.id === 'atm') || CLUBS[0], el = document.createElement('div'); el.id = 'banco2619'; el.style.cssText = 'position:fixed;inset:0;background:#000;z-index:9999'; document.body.appendChild(el);
      window.__r2619 = ReactDOM.createRoot(el); window.__r2619.render(React.createElement(Spogliatoio854, { club, mister: { name: nome, style: 'Bilanciato' }, heroName: 'Marco Ferrante', avatarId: 3, heroNum: 9, tipo: 'derby', compagni: [] })); }, nome);
    const pronta = await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 60000 }).then(() => true, () => false);
    /* il mister in quadro mentre parla: la sua frase e' sullo schermo (il nome compare solo li') */
    const parla = await page.waitForFunction(n => [...document.querySelectorAll('#banco2619 div')].some(d => !d.children.length && d.textContent.trim() === n), nome, { timeout: 30000 }).then(() => true, () => false); await sleep(600);
    const cotta = await page.evaluate(() => _nessunoInArrivo1073());
    /* [giro 3131] il primo piano dura poco e un istante fisso cadeva a volte dopo lo stacco (0 punti) o a mezzo viso (613): si legge da quando parla e vale il fotogramma col viso piu' pieno */
    let m = await visoSchermo(page, nome, BOX);
    for (let i = 0; i < 14 && !(m.px >= VISO); i++) { await sleep(400); const q = await visoSchermo(page, nome, BOX); if (q.px > (m.px || 0)) m = q; }
    const d = pronta && parla && cotta && m.dE != null && m.px >= 3000 ? m.dE : null, pal = d == null ? null : (m.reso[2] / m.reso[0]) / (m.rif[2] / m.rif[0]); E.push(d == null ? null : { d, pal }); if (FOTO) fs.writeFileSync(`${OUT}${rosso ? 'rosso' : 'verde'}-${nome}.jpg`, m.f);
    console.log(`  ${rosso ? 'rosso' : 'verde'} ${nome.padEnd(8)} ritratto ${m.rif} · a schermo ${m.reso} (${m.px} punti) · distanza ${d == null ? `non misurata (velo ${pronta}, parla ${parla}, testa ${cotta})` : `${d.toFixed(1)} · pallore ${pal.toFixed(2)}`}`);
    await page.evaluate(() => { window.__r2619.unmount(); document.getElementById('banco2619').remove(); }); await sleep(300);
  }
  await ctx.close(); return E;
}
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser();
let v = [], r = []; try { [v, r] = await Promise.all([braccio(b, url, false), braccio(b, url, true)]); } catch (e) { console.log('errore', String(e && e.message || e).slice(0, 300)); } await b.close(); srv.close();
const ok = E => E.length === NOMI.length && E.every(x => x != null);
if (!ok(v) || !ok(r)) { console.log('❌ viso-spogliatoio-2619: NON GIUDICATO (visi non misurati)'); process.exit(1); }
const dv = med(v.map(x => x.d)), pv = Math.max(...v.map(x => x.pal)), pr = Math.min(...r.map(x => x.pal)), si = dv <= LIM && pv <= PALLIDO && pr > PALLIDO;
console.log(`${si ? '✅' : '❌'} viso-spogliatoio-2619: pallore massimo nel verde ${pv.toFixed(2)}, minimo nel rosso ${pr.toFixed(2)} (limite ${PALLIDO}) · distanza dal ritratto nel verde ${dv.toFixed(1)} (entro ${LIM}), nel rosso ${med(r.map(x => x.d)).toFixed(1)}`); process.exit(si ? 0 : 1);
