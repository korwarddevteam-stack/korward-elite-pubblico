#!/usr/bin/env node
/* [giro 1029 · PO-1219, Antonio 16/12 10:15 «molte scene 3D ... hanno i giocatori o i personaggi 3D che si muovono sul posto senza
   alcun senso ... verificare a tappeto»] SONDA COMUNE DEI PASSI SUL POSTO. Ogni scena si monta da sola sul banco (?cpmtest=1, corpi
   accesi, 412x915, pagina nuova). Dopo ogni disegno si leggono, per ogni scheletro, bacino e piedi in coordinate di mondo (metri).
   Su una finestra di FIN secondi (dal secondo 2): spostamento netto del bacino in pianta, strada dei piedi in pianta e numero di
   alzate dei piedi (> 4 cm sopra il loro punto piu' basso). «Passi sul posto» = bacino quasi fermo (netto < 0,30 m) ma piedi che
   si muovono (strada > 0,15 m/s di un piede o >= 2 alzate). Si stampa anche dove sta il corpo sullo schermo (fuori quadro = conta
   meno). Uso: node passi-1029.mjs [scena1,scena2] ; esito out/passi-1029/passi.json. Non e' un guardiano: lo diventa passi-1029-g. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/passi-1029/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const FIN = +(process.env.CPM_FIN1029 || 7);
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const OPP = { id: 'opp1029', n: 'Real Montebruno', a: 'RMB', c: '#1d4ed8', c2: '#ffffff', p: 66, lg: 'ita', nat: '🇮🇹' };
const SCENE = {
  intervista: ['InterviewStage3D', { avatarId: 3, club: CLUB, ctx: 'win', seed: 7, jName: 'Laura Benni' }],
  presentazione: ['PresentationStage3D', { club: CLUB, beat: 2, total: 6, seed: 7, avatarId: 3, heroNum: 9 }],
  parata: ['ParataBus3D', { club: CLUB, euroWin: false, avatarId: 3, heroNum: 9 }],
  gala: ['GalaStage3D', { beat: 2, heroWins: true, avatarId: 3, seed: 7, act: 0 }],
  ritiro: ['RitiroStage481', { club: CLUB, avatarId: 3, idea: 'tiri', modo: 'vivo', stagione: 1, heroNum: 9 }],
  spogliatoio: ['Spogliatoio854', { club: CLUB, avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'derby' }],
  pullman: ['Pullman1020', { club: CLUB, opp: OPP, stadio: 'Stadio Valdora' }],
  sorteggio: ['Sorteggio1021', { forma: 'girone', club: CLUB, avv: [OPP, { ...OPP, id: 'o2', n: 'Sporting Lirea', a: 'SPL', c: '#059669' }, { ...OPP, id: 'o3', n: 'FK Dravo', a: 'FKD', c: '#7c3aed' }], comp: 'UCL', turno: 'Fase a gironi' }],
  ufficio: ['UfficioStage862', { club: CLUB, coachName: 'Rinaldi', tema: 'fiducia' }],
  impegno: ['ImpegnoStage863', { tipo: 'spot', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }],
  ospedale: ['ImpegnoStage863', { tipo: 'ospedale', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }],
  scuola: ['ImpegnoStage863', { tipo: 'scuola', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 }],
  infermeria: ['InfermeriaStage1018', { tipo: 'visita', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9 }],
  firma: ['FirmaStage1019', { club: CLUB, tipo: 'trasferimento', nome: 'Marco Ferrante', avatarId: 3, heroNum: 9 }],
  bordocampo: ['BordoCampoStage876', { club: CLUB, coachName: 'Rinaldi' }],
  autografi: ['AutografiStage883', { club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1, gradino: 2 }],
};
const scelte = process.argv[2] ? process.argv[2].split(',') : Object.keys(SCENE).filter(k => k !== 'intervista');
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const ris = fs.existsSync(new URL('passi.json', OUT)) ? JSON.parse(fs.readFileSync(new URL('passi.json', OUT))) : {};
for (const nome of scelte) {
  const [comp, props] = SCENE[nome];
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(() => { if (window.__CPM_PASSI1029_ROSSO) {} });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const mont = await page.evaluate(([comp, props]) => {
    try {
      const C = eval(comp); const W = window.__P1029 = { n: 0, on: false, sk: new Map() }; const O = THREE.WebGLRenderer;
      const v = new THREE.Vector3(), pr = new THREE.Vector3();
      const N = function (o) { const r = new O(o); const R = r.render.bind(r); r.render = (s, c) => { W.n++; const x = R(s, c); if (W.on && s && s.isScene) { const t = performance.now();
        s.traverse(m => { if (!m.isSkinnedMesh || !m.skeleton || !m.visible) return; const B = m.skeleton.bones; const k = B[0] && B[0].uuid; if (!k || W.sk.has(k) && W.sk.get(k).t === t) return;
          let vis = true; for (let p = m; p; p = p.parent) if (p.visible === false) { vis = false; break; } if (!vis) return;
          const f = n => B.find(bb => bb.name === n); let e = W.sk.get(k); if (!e) { e = { pel: f('pelvis') || f('Hips') || f('mixamorigHips'), fl: f('foot_l') || f('LeftFoot') || f('mixamorigLeftFoot'), fr: f('foot_r') || f('RightFoot') || f('mixamorigRightFoot'), s: [], nome: (m.parent && m.parent.name) || m.name }; W.sk.set(k, e); }
          if (!e.pel || !e.fl || !e.fr) return; e.t = t; const row = [t];
          for (const bb of [e.pel, e.fl, e.fr]) { v.setFromMatrixPosition(bb.matrixWorld); row.push(v.x, v.y, v.z); }
          pr.setFromMatrixPosition(e.pel.matrixWorld).project(c); row.push(pr.x, pr.y, pr.z); e.s.push(row); }); } return x; }; return r; };
      N.prototype = O.prototype; THREE.WebGLRenderer = N;
      document.getElementById('root').style.display = 'none';
      const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
      ReactDOM.createRoot(el).render(React.createElement(C, props)); return true;
    } catch (e) { return String(e && e.message || e); }
  }, [comp, props]);
  const R = { comp, mont };
  if (mont === true) {
    await page.waitForFunction(() => window.__P1029.n > 3, null, { timeout: 90000 }).catch(() => {});
    await sleep(2000); await page.evaluate(() => { window.__P1029.on = true; }); await sleep(FIN * 1000); await page.evaluate(() => { window.__P1029.on = false; });
    await page.screenshot({ path: new URL(`${nome}.jpg`, OUT).pathname, type: 'jpeg', quality: 78 });
    R.corpi = await page.evaluate(() => {
      const out = []; for (const e of window.__P1029.sk.values()) { const s = e.s; if (s.length < 4) continue;
        const dt = (s[s.length - 1][0] - s[0][0]) / 1000; const net = Math.hypot(s[s.length - 1][1] - s[0][1], s[s.length - 1][3] - s[0][3]);
        let strada = [0, 0], alz = [0, 0]; const ymin = [Infinity, Infinity], su = [false, false];
        for (const r of s) { ymin[0] = Math.min(ymin[0], r[5]); ymin[1] = Math.min(ymin[1], r[8]); }
        for (let i = 1; i < s.length; i++) for (let p = 0; p < 2; p++) { const o = 4 + p * 3; strada[p] += Math.hypot(s[i][o] - s[i - 1][o], s[i][o + 2] - s[i - 1][o + 2]);
          const h = s[i][o + 1] - ymin[p]; if (!su[p] && h > 0.04) { su[p] = true; alz[p]++; } else if (su[p] && h < 0.015) su[p] = false; }
        const vis = s.filter(r => Math.abs(r[10]) < 1 && Math.abs(r[11]) < 1 && r[12] < 1).length / s.length; const u = s[s.length - 1];
        const vp = Math.max(strada[0], strada[1]) / dt;
        out.push({ nome: e.nome, n: s.length, dt: +dt.toFixed(1), netto: +net.toFixed(2), piedi_ms: +vp.toFixed(3), alzate: alz, visibile: +vis.toFixed(2), schermo: [+u[10].toFixed(2), +u[11].toFixed(2)], sulPosto: net < 0.30 && (vp > 0.15 || Math.max(alz[0], alz[1]) >= 2) }); }
      return out; });
    R.sulPosto = R.corpi.filter(c => c.sulPosto).length; R.sulPostoVisibili = R.corpi.filter(c => c.sulPosto && c.visibile > 0.5).length;
  }
  R.pageerror = pe; ris[nome] = R; console.log(nome, mont === true ? `corpi ${R.corpi.length} · sul posto ${R.sulPosto} (visibili ${R.sulPostoVisibili})` : mont, pe.length ? 'ERR ' + pe[0] : '');
  fs.writeFileSync(new URL('passi.json', OUT), JSON.stringify(ris, null, 1));
  await ctx.close();
}
await b.close(); srv.close();
