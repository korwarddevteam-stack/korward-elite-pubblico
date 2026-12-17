// Guardiano giro 1029 (PO-1219, Antonio 16/12 20:18 «mostra le scene 3D solo dopo che i volti sono caricati»): nessun fotogramma VISIBILE
// di una scena 3D fuori partita con un corpo la cui testa cotta (figurina) non e' ancora pronta. Pagina nuova per scena (volti mai cotti),
// ufficio del mister (il caso di Antonio) e impegno. Verde: la tela si vela, 0 fotogrammi senza volto, poi la scena compare.
// Rosso __CPM_NO_G1029V: fotogrammi con la faccia generica che poi cambia.
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
process.env.CPM_CHROME = process.env.CPM_CHROME || '/opt/pw-browsers/chromium';
const src = fs.readFileSync(new URL('./censimento-scene-1029.mjs', import.meta.url), 'utf8');
const blocco = src.slice(src.indexOf('const CLUB'), src.indexOf('const scelte'));
const { SCENE } = await import('data:text/javascript,' + encodeURIComponent(blocco + 'export { SCENE };'));
const scelte = (process.argv[2] || 'ufficio,impegno').split(',');
const esiti = {};
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
async function giro(rosso) { const out = {}; for (const nome of scelte) {
  const [comp, props] = SCENE[nome];
  const page = await (await b.newContext({ viewport: { width: 412, height: 915 } })).newPage(); await installCdnRoutes(page);
  await page.addInitScript(e => { for (const k of e) window[k] = 1; }, rosso ? ['__CPM_NO_G1029V'] : []);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
  await page.evaluate(([comp, props]) => { const W = window.__V = { pre: 1, primo: null, nonPronti: 0, frNonPronti: 0, frCorpi: 0, t0: performance.now(), ultimo: null, vis: 0 };
    const O = THREE.WebGLRenderer; const N = function (o) { const r = new O(o); const R = r.render.bind(r); r.render = (s, c) => { const out = R(s, c); if (s && s.isScene) { let corpi = 0, np = 0;
        s.traverse(x => { const U = x.userData && (x.userData.testa470 || x.userData.testa467); if (!U) return; for (let p = x; p; p = p.parent) if (p.visible === false) return; corpi++; if (!U.pronta) np++; });
        const cv = r.domElement; let vis = 1; for (let e = cv; e && e.style; e = e.parentElement) { const st = getComputedStyle(e); if (st.display === 'none' || st.visibility === 'hidden' || +st.opacity === 0 || /brightness\(0\)/.test(st.filter)) vis = 0; }/* velo: tela nera (filtro) */
        if (corpi && vis && r.domElement.style.opacity !== '0') { W.frCorpi++; if (W.primo == null) W.primo = performance.now() - W.t0; if (np) { W.frNonPronti++; W.nonPronti = Math.max(W.nonPronti, np); W.ultimo = performance.now() - W.t0; } } } return out; }; return r; };
    N.prototype = O.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(window[comp] || eval(comp), props)); }, [comp, props]);
  let foto = false; const t0 = Date.now();
  while (Date.now() - t0 < 22000) { const v = await page.evaluate(() => window.__V); if (!foto && v.frNonPronti > 0) { foto = true; await page.screenshot({ path: new URL(`./out/volti-1029-${nome}-${rosso ? 'rosso' : 'verde'}.jpg`, import.meta.url).pathname, type: 'jpeg', quality: 80 }); } await sleep(250); }
  const v = await page.evaluate(() => window.__V);
  const vv = await page.evaluate(() => window.__CPM_VELO1029 || null); console.log(nome.padEnd(13), JSON.stringify(vv), JSON.stringify({ primoMs: v.primo && Math.round(v.primo), frCorpi: v.frCorpi, frSenzaVolto: v.frNonPronti, maxSenza: v.nonPronti, ultimoMs: v.ultimo && Math.round(v.ultimo) }));
  out[nome] = { velo: vv, fr: v.frCorpi, senza: v.frNonPronti }; await page.close();
} return out; }
fs.mkdirSync(new URL('./out/', import.meta.url), { recursive: true });
/* FESTA a freddo (8 volti mai cotti, il caso piu' pesante): sotto il velo il disegno si dirada e la lettura/cottura ha fette lunghe (_g1029w).
   Verde: al velo alzato l'eroe e almeno 6 volti su 8 sono pronti (misurato 7/8). Rosso __CPM_NO_G1029W: 0-1 su 8 (banco). */
const FCOMP = [['Luca Ferri', 1], ['Marco Bassi', 2], ['Davide Conti', 4], ['Paolo Greco', 5], ['Andrea Riva', 3], ['Simone Leone', 8], ['Matteo Sala', 6], ['Nicola Testa', 7], ['Fabio Neri', 11], ['Enrico Villa', 10]].map(([name, num]) => ({ name, num }));
const FP = { club: { id: 'parm', n: 'FC Parmense', a: 'PAR', p: 62, c: '#1d4ed8', c2: '#f8fafc', nat: 'IT', lg: 'Lega A' }, avatarId: 2, heroNum: 9, heroName: 'Giro Prova', compagni: FCOMP, tipo: 'festa',
  festa: { io: 2, lo: 1, tipo: 'coppa', etichetta: 'Coppa', marcEroe: true, marcNome: 'Giro Prova', marcNum: null, marcInRosa: true, minuto: 78, misterNome: 'Carlo Bruni', risata: 'x', avv: 'AC Lombarda', seme: 1 }, mister: { name: 'Carlo Bruni', style: 'Offensivo' } };
async function festa(rossoW) {
  const page = await (await b.newContext({ viewport: { width: 412, height: 915 } })).newPage(); await installCdnRoutes(page);
  await page.addInitScript(w => { window.__CPM_GLB = true; localStorage.setItem('cpm-intro-seen', '1'); if (w) window.__CPM_NO_G1029W = 1; window.__CPM_TETTO1050 = 120000; }, rossoW);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => typeof window.__CPM_APRI854 === 'function', null, { timeout: 90000 });
  /* [giro 1050] conto dei disegni sotto il velo: chiamate a render() della scena mentre il velo e' su, e quante disegnano davvero
     (info.render.frame cresce solo se il disegno arriva a three; il velo ne salta tre su quattro) */
  await page.evaluate(() => { const C = window.__C1050 = { fr: 0, dis: 0 }; const su = () => { const v = window.__CPM_VELO1029; return !!(v && v.velate > v.rivelate); };
    const O = THREE.WebGLRenderer; const N = function (o) { const r = new O(o); const R = r.render.bind(r); r.render = (s, c) => { const a = su() && s && s.isScene, f0 = r.info.render.frame; const out = R(s, c); if (a) { C.fr++; if (r.info.render.frame !== f0) C.dis++; } return out; }; return r; };
    N.prototype = O.prototype; THREE.WebGLRenderer = N; });
  await page.evaluate(p => window.__CPM_APRI854(p), FP); const t0 = Date.now(); let o = null;
  while (Date.now() - t0 < 150000) { o = await page.evaluate(() => { const D = window.__CPM_G854_DBG, v = window.__CPM_VELO1029; if (!v || !v.rivelate || !D || !D.S || !D.S.eroe) return null;
      const T = x => x.av.userData.testa470 || x.av.userData.testa467; return { eroe: !!(T(D.S.eroe) && T(D.S.eroe).pronta), pronti: D.uomini.filter(x => T(x) && T(x).pronta).length, corpi: D.uomini.length, veloMs: v.msMax, tetto: v.tetto, frVelo: window.__C1050.fr, disVelo: window.__C1050.dis, quota: +(window.__C1050.dis / Math.max(1, window.__C1050.fr)).toFixed(2) }; });
    if (o) break; await sleep(250); }
  console.log('festa ' + (rossoW ? 'rosso W' : 'verde  '), JSON.stringify(o)); await page.close(); return o; }
const V = await giro(false), R = await giro(true); const FV = await festa(false), FR = await festa(true); await b.close(); srv.close();
let ok = true; for (const n of scelte) { const v = V[n], r = R[n];
  if (!(v.velo && v.velo.velate >= 1 && v.senza === 0 && v.fr > 0)) { ok = false; console.log('verde fallito', n); }
  if (!(r.senza > 0 && !r.velo)) { ok = false; console.log('rosso non cade', n); } }
/* [giro 1050 PO-1253] la festa giudicava la VELOCITA' DELLA MACCHINA: col tetto del velo a 10 s il verde arrivava al tetto anche sul
   commit che chiude il giro 1029 (banco 5-6 volti su 8, runner 3 su 8, contro i 7/8 misurati quella sera). Ora il tetto del banco e' 120 s
   (__CPM_TETTO1050, solo ?cpmtest=1): il verde deve alzare il velo coi volti pronti e senza tetto; il rosso W (ogni fotogramma disegnato
   sotto il velo) si giudica piu' sotto, dalla quota di fotogrammi disegnati. */
if (!(FV && FV.eroe && FV.pronti >= FV.corpi - 2 && !FV.tetto)) { ok = false; console.log('verde fallito: festa, velo alzato senza i volti pronti o al tetto'); }
/* [giro 1050, dopo la prova sul runner] il rosso W non si giudica dal tempo: sul runner (corsa 50017066889) disegnare sotto il velo costa
   poco e il rosso ci metteva 14,8 s contro 10,8 (banco 42-49 contro 12-14). Si giudica il MECCANISMO, uguale su ogni macchina: quota di
   fotogrammi in cui la scena si disegna mentre il velo e' su (uno su quattro + i primi piani dei testimoni) contro il rosso (tutti). */
if (!(FR && FV && FV.frVelo > 0 && FR.frVelo > 0 && FV.quota <= 0.6 && FR.quota >= 0.9 && FR.quota >= 1.5 * FV.quota)) { ok = false; console.log('rosso W non cade (festa): sotto il velo si disegna come prima'); }
console.log(ok ? 'volti-1029 VERDE (braccio rosso distinto)' : 'volti-1029 ROSSO'); process.exit(ok ? 0 : 1);
