#!/usr/bin/env node
/* [giri 2413-2414 · PO-2640/2641, Antonio 25/12 «spingi più che puoi!»] GUARDIANO: GLI AMBIENTI FUORI DAL CAMPO CAMBIANO CON LA CARRIERA.
   Percorso vero (salvataggio di settimana 35, forceInterview 'win' e 'weekly'), telefono 384 x 758, corpi accesi. Bracci: club piccolo (p 44),
   medio (p 70), grande (p 90), Primavera, e rosso __CPM_NO_G2413 sul club piccolo. Nel salvataggio cinque trofei: tre col club di oggi (campionato,
   coppa, coppa europea), uno con un altro club, uno con la Nazionale.
   A regole pure: livello2413 (soglie, Primavera, rosso) e trofei2413 (solo quel club, niente Nazionale, coppa europea per prima);
   B sala stampa: livello giusto, stanza piu' piccola nel piccolo, vetrina con 3 trofei; C zona mista: livello giusto, vetrina nel medio e nel grande;
   D le tre versioni si vedono diverse (differenza media dei pixel, scena ferma: il piccolo dagli altri >= 12 su 255; medio e grande sono due sale moderne dello stesso club, >= 5 in sala ; in zona mista si guarda la striscia a sinistra del pannello, l'unica dove si vede il luogo: >= 30 e >= 12); E costo: chiamate <= 70 in sala, <= 60 in zona mista;
   nessun errore. Rosso: livello neutro, niente vetrina, e il piccolo si vede come il rosso NON deve succedere (differenza >= 12).
   Foto in out/carriera-2413/. */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const OUT = new URL('./out/carriera-2413/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const PRO = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1541-sett35.json', import.meta.url), 'utf8'));
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(), ko = [];
const no = (x, m) => { console.log(`  ${x ? 'ok ' : 'NO '} ${m}`); if (!x) ko.push(m); };
async function braccio(nome, p, { u18 = false, rosso = false } = {}) {
  const c0 = PRO.player.club, n = u18 ? c0.n + ' U18' : c0.n, club = { ...c0, n, p, ...(u18 ? { isU18: true } : {}) };
  const trophies = [{ season: 1, club: n, league: 'Lega A' }, { season: 2, club: n, league: 'Coppa', type: 'cup' }, { season: 2, club: n, league: 'UCL', type: 'euro' }, { season: 1, club: 'Altro Club', league: 'Lega A' }, { season: 2, club: n, league: 'Europeo', isNational: true }];
  const save = { ...PRO, player: { ...PRO.player, ...(u18 ? { proStatus: 'u18' } : {}), club, trophies } };
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([d, r]) => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G2413 = 1; localStorage.clear(); localStorage.setItem('cpm-v3', JSON.stringify(d)); }, [save, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /continua/i.test(x.innerText || '')), null, { timeout: 90000 }); await sleep(400);
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /continua/i.test(x.innerText || '')).click());
  await page.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.forceInterview, null, { timeout: 60000 }); await sleep(1200);
  await page.evaluate(() => { try { window.__CPM_CAREER.dismiss && window.__CPM_CAREER.dismiss(); } catch (_e) {} });
  const R = { nome, err };
  R.puro = await page.evaluate(() => { const L = (q, u) => livello2413({ p: q, isU18: !!u }), t = trofei2413([{ season: 1, club: 'A', league: 'Lega A' }, { season: 3, club: 'A', league: 'Coppa', type: 'cup' }, { season: 2, club: 'A', league: 'UCL', type: 'euro' }, { season: 1, club: 'B', league: 'Lega A' }, { season: 1, club: 'A', isNational: true }], { n: 'A' }); return { liv: [L(44), L(57), L(58), L(77), L(78), L(90), L(90, 1)].join(''), tro: t.map(x => x.k).join(',') }; });
  const foto = async (sel, f) => { const buf = await (await page.$(sel)).screenshot(); fs.writeFileSync(new URL(`${nome}-${f}.png`, OUT), buf); return PNG.sync.read(buf); };
  await page.evaluate(() => window.__CPM_CAREER.forceInterview('win'));
  await page.waitForFunction(() => { const s = window.__CPM_SALA1187; return s && s.pronta && s.t >= 0.8; }, null, { timeout: 90000 });
  R.sala = await page.evaluate(() => { const s = window.__CPM_SALA1187; return { g: s.g2413 || null, errore: s.errore, calls: window.__R1187.info.render.calls }; }); R.fs = await foto('[data-cpm-scena="intervista1187"]', 'sala');
  for (let i = 0; i < 8 && await page.evaluate(() => !!document.querySelector('[data-cpm="intervista231"]')); i++) { await page.evaluate(() => { const x = [...document.querySelectorAll('[data-cpm="intervista231"] button')].pop(); x && x.click(); }); await sleep(1200); }
  await page.evaluate(() => window.__CPM_CAREER.forceInterview('weekly'));
  await page.waitForFunction(() => { const s = window.__CPM_ZM2048; return s && s.pronta && s.stemma && s.t > 0.4; }, null, { timeout: 90000 });
  await page.evaluate(() => { window.__CPM_ZM2048.ferma = ['A', 0.4]; }); await sleep(1200);
  R.zona = await page.evaluate(() => { const s = window.__CPM_ZM2048, r = window.__R2048; return { g: s.g2414 || null, errore: s.errore, calls: r ? r.info.render.calls : null }; }); R.fz = await foto('[data-cpm-scena="zonamista2048"]', 'zona');
  await ctx.close(); return R;
}
const diff = (a, c, q = 1) => { const w = Math.floor(Math.min(a.width, c.width) * q), h = Math.min(a.height, c.height); let s = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * a.width + x) * 4, j = (y * c.width + x) * 4; s += (Math.abs(a.data[i] - c.data[j]) + Math.abs(a.data[i + 1] - c.data[j + 1]) + Math.abs(a.data[i + 2] - c.data[j + 2])) / 3; } return +(s / (w * h)).toFixed(1); };
try {
  const CASI = [['piccolo', 44], ['medio', 70], ['grande', 90], ['primavera', 70, { u18: true }], ['rosso', 44, { rosso: true }]], R = {};
  const coda = CASI.slice(); await Promise.all([0, 1].map(async () => { while (coda.length) { const c = coda.shift(); R[c[0]] = await braccio(...c); } }));
  const { piccolo: P, medio: M, grande: G, primavera: U, rosso: X } = R;
  no(P.puro.liv === '0011220' && P.puro.tro === 'euro,lega,cup', `A regole: livelli ${P.puro.liv}, trofei ${P.puro.tro}`);
  no(/^2+$/.test(X.puro.liv) && X.puro.tro === '', `A rosso: livelli ${X.puro.liv}, trofei «${X.puro.tro}»`);
  for (const [r, l] of [[P, 0], [M, 1], [G, 2], [U, 0]]) {
    const s = r.sala.g || {}, z = r.zona.g || {};
    no(s.liv === l && s.trofei === 3 && s.vetrina && s.vetrina.n === 3 && !r.sala.errore, `B sala ${r.nome}: livello ${s.liv}, trofei ${s.trofei}, in vetrina ${s.vetrina && s.vetrina.n}, errore ${r.sala.errore || 'no'}`);
    no(z.liv === l && !r.zona.errore && (l === 0 ? !z.vetrina : z.vetrina && z.vetrina.n === 3), `C zona ${r.nome}: livello ${z.liv}, in vetrina ${z.vetrina ? z.vetrina.n : 0}, errore ${r.zona.errore || 'no'}`);
    no(r.sala.calls <= 70 && r.zona.calls > 0 && r.zona.calls <= 60, `E costo ${r.nome}: chiamate sala ${r.sala.calls}, zona ${r.zona.calls}`);
  }
  no(P.sala.g.largo < M.sala.g.largo && P.sala.g.alto < M.sala.g.alto, `B stanza: piccola ${P.sala.g.largo}x${P.sala.g.alto}, media ${M.sala.g.largo}x${M.sala.g.alto}`);
  no(!(X.sala.g && X.sala.g.vetrina) && !(X.sala.g && X.sala.g.stanza != null) && X.zona.g && X.zona.g.liv === 1 && !X.zona.g.vetrina, 'rosso: sala e zona mista di prima, senza vetrina');
  for (const [a, c] of [[P, M], [M, G], [P, G], [P, X]]) { const ds = diff(a.fs, c.fs), dz = diff(a.fz, c.fz, 0.22); const S = a === M; no(ds >= (S ? 5 : 12) && dz >= (S ? 12 : 30), `D ${a.nome}/${c.nome}: sala ${ds}, zona ${dz}`); }
  const e = Object.values(R).flatMap(r => r.err); no(!e.length, 'nessun errore di pagina ' + e.slice(0, 2).join(' | '));
} catch (e) { no(false, 'ERRORE ' + String(e.message).slice(0, 300)); }
await b.close(); srv.close();
console.log(`carriera-2413: ${ko.length ? 'ROSSO · ' + ko.join(' · ').slice(0, 500) : 'VERDE'}`); process.exit(ko.length ? 1 : 0);
