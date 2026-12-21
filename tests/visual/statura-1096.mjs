#!/usr/bin/env node
/* [giro 1096 · PO-1326] GUARDIANO della STATURA VERA dei corpi CGTrader fuori dalla partita. corpoCG23 scalava l'estensione delle ossa
   (fino all'osso head, alla base del cranio) sulla statura dichiarata: ogni corpo usciva 1,126 volte piu' alto (un 1,86 misurava 2,09 m).
   Per ogni scena (montata da sola sul banco, telefono 412x915, corpi accesi, pagina nuova) e per ogni corpo con la statura dichiarata
   (userData.alt431) si misura la statura sui VERTICI (_proporzioni1234: pelle applicata alle ossa, posa del momento) e la si divide per
   la dichiarata. VERDE: in piedi rapporto fino a 1,07 (misurato 0,96-1,05), seduti sotto 0,80 (0,74-0,75); fra 0,80 e 0,88 o sopra 1,07 = gigante.
   ROSSO (CPM_ROSSO=1 → __CPM_NO_G1096): almeno un corpo gigante (misurato: in piedi 1,06-1,18, seduti 0,84). Lo spogliatoio resta al metro di prima (ossa1096) e non e' qui. Scene: CPM_SCENE=firma,ufficio,... */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const CLUB = { id: 'prova1096', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const SCENE = {
  presentazione: ['PresentationStage3D', { club: CLUB, beat: 2, total: 6, seed: 7, avatarId: 3, heroNum: 9 }],
  ufficio: ['UfficioStage862', { club: CLUB, coachName: 'Rinaldi', tema: 'fiducia' }],
  spot: ['ImpegnoStage863', { tipo: 'spot', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }],
  infermeria: ['InfermeriaStage1018', { tipo: 'visita', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9 }],
  firma: ['FirmaStage1019', { club: CLUB, tipo: 'trasferimento', nome: 'Marco Ferrante', avatarId: 3, heroNum: 9 }],
  bordocampo: ['BordoCampoStage876', { club: CLUB, coachName: 'Rinaldi' }],
};
const scelte = (process.env.CPM_SCENE || Object.keys(SCENE).join(',')).split(',');
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const esiti = [];
const una = async nome => {
  const [comp, props] = SCENE[nome];
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(f => Object.assign(window, f), Object.assign({ __CPM_GLB: true }, ROSSO ? { __CPM_NO_G1096: true } : {}));
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 150000 });
    await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 120000 }); await sleep(800);
    const m = await page.evaluate(([comp, props]) => { try { const C = eval(comp); const W = window.__R1096 = { sc: null }; const O = THREE.WebGLRenderer;
      const N = function (o) { const r = new O(o); const R = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene) W.sc = s; return R(s, c); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
      document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
      ReactDOM.createRoot(el).render(React.createElement(C, props)); return true; } catch (e) { return String(e.message || e); } }, [comp, props]);
    if (m !== true) { esiti.push({ nome, ok: false, m: 'montaggio ' + m }); return; }
    /* si aspetta l'evento: corpi con la statura dichiarata in scena (tetto 150 s, poi non giudicato) */
    await page.waitForFunction(() => { const s = window.__R1096.sc; if (!s) return false; let n = 0; s.traverse(o => { if (o.userData && o.userData.alt431) n++; }); return n > 0; }, null, { timeout: 150000 }).catch(() => {});
    await sleep(2500);
    const C = await page.evaluate(() => { const s = window.__R1096.sc, r = []; if (!s) return r; s.traverse(o => { if (!(o.userData && o.userData.alt431) || !o.visible) return; const p = _proporzioni1234(o); if (p) r.push({ d: o.userData.alt431.h, v: p.statura, k: +(p.statura / o.userData.alt431.h).toFixed(3), c: o.userData.cima1096 || null }); }); return r; });
    if (!C.length) esiti.push({ nome, ok: false, m: 'NON GIUDICATO: nessun corpo misurato' });
    else { const fuori = C.filter(x => (x.k >= 0.80 && x.k < 0.88) || x.k > 1.07), alti = fuori;/* seduti sotto 0,80 (verde 0,74-0,75, rosso 0,84), in piedi fino a 1,07 (verde 0,96-1,05, rosso 1,06-1,18) */
      esiti.push({ nome, ok: !fuori.length, alti: alti.length, m: `${C.length} corpi · rapporti ${C.map(x => x.k).join(' ')}` }); }
    if (pe.length) esiti.push({ nome, ok: false, m: 'errori ' + JSON.stringify(pe) });
  } catch (e) { esiti.push({ nome, ok: false, m: 'sonda ' + String(e.message).slice(0, 160) }); }
  await ctx.close();
};
for (let i = 0; i < scelte.length; i += 3) await Promise.all(scelte.slice(i, i + 3).map(una));
await b.close(); srv.close();
for (const e of esiti) console.log(`${e.ok ? 'ok ' : 'NO '} ${e.nome}: ${e.m}`);
const giudicate = esiti.filter(e => /rapporti/.test(e.m));
if (giudicate.length < scelte.length) { console.log('statura-1096: NON GIUDICATO'); process.exit(2); }
if (ROSSO) { const v = giudicate.some(e => e.alti > 0); console.log(`statura-1096 braccio ROSSO: ${v ? 'il gigante ricompare (il guardiano lo vede)' : 'NON lo vede'}`); process.exit(v ? 0 : 1); }
const ok = esiti.every(e => e.ok); console.log(`statura-1096 braccio VERDE: ${ok ? 'verde' : 'rosso'}`); process.exit(ok ? 0 : 1);
