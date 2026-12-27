/* [giro 3094 · PO-3321] AL FISCHIO FINALE E NEI PRIMI PASSI IL VISO DELL'EROE C'E' SOLO QUANDO E' LUI LA NOTIZIA.
   Fischio finale: volto con gol, voto da 8 o serata grande; altrimenti la cosa (scarpini per un assist, sciarpa se si vince, maglia se si perde, pallone sul pari, lavagna se non e' entrato).
   Offerte: il contratto. Arrivo nel club: la sua maglia. A 384x758 e 360x640 col testo grande: la cosa si vede, sta sopra le scritte e non esce.
   Verde + rosso (CPM_NO_G3094=1: volto dappertutto, deve cadere). CPM_FOTO=<prefisso> salva le foto. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G3094, FOTO = process.env.CPM_FOTO, male = [];
const j = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1541-sett35.json', import.meta.url))), save = j['cpm-v3'] ? JSON.parse(j['cpm-v3']) : j.player ? j : { phase: 'career', player: j };
save.player.coachPactSeason = save.player.season; save.player.tutorialDone = true;
const BASE = { tono: 'vinta', festa: 0, esito: 'Vittoria', comp: 'Campionato · Giornata 2 di 34', gs: 2, gd: 1, golSx: ["Alvarado 12'", "Lehmann 40'"], golDx: ["Klein 77'"], mio: 'Ferri', nome: save.player.name, voto: 6.8, giudizio: 'Buona partita', minuti: null, gol: 0, assist: 0, pos: 3, posL: 'In classifica', mossa: 2, titolo: 'Vittoria di carattere', testata: 'Sport in Rete', mister: 'Buon lavoro, continua così.', misterNome: 'Mancuso', prossima: 'In trasferta contro FC Friburgo', prossimaL: 'Prossima partita', tasto: 'Torna alla Home' };
const CASI = { gol: [{ gol: 1 }, 'volto'], voto8: [{ voto: 8.1 }, 'volto'], grande: [{ tono: 'grande', voto: 7.9 }, 'volto'], assist: [{ assist: 1 }, 'scarpini'], vinta: [{}, 'sciarpa'],
  persa: [{ tono: 'persa', esito: 'Sconfitta', gs: 0, gd: 2, voto: 5.4, giudizio: 'Giornata storta' }, 'maglia'], pari: [{ tono: 'pari', esito: 'Pareggio', gs: 1, gd: 1 }, 'pallone'], panchina: [{ voto: null, giudizio: null, mister: 'Oggi sei rimasto fuori.' }, 'lavagna'] };
const srv = await startServer(), b = await launchBrowser(); let volti = 0;
for (const [w, h, tg] of [[384, 758, ''], [360, 640, '30']]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(p); p.on('pageerror', e => male.push('errore ' + e.message.slice(0, 150)));
  await p.addInitScript(([s, r, t]) => { window.__CPM_G2794 = 1; window.__CPM_NO_G2655 = 1; window.__CPM_GLB = false; if (r) window.__CPM_NO_G3094 = 1; if (t) localStorage.setItem('cpm-testo-grande', t); localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [save, ROSSO, tg]);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await p.waitForFunction(() => { const x = [...document.querySelectorAll('button')].find(q => /Continua/i.test(q.textContent || '')); if (x) x.click(); return !!document.querySelector('.cpm-nav-tabs button') && !!window.__CPM_CAREER; }, null, { timeout: 60000, polling: 300 }); await sleep(800);
  await p.evaluate(() => { const e = document.createElement('div'); e.id = 'p3094'; e.style.cssText = 'position:fixed;inset:0;z-index:2147483000'; document.body.appendChild(e); window.__R3094 = ReactDOM.createRoot(e); });
  const prova = async (k, atteso, sel) => { await sleep(1700);
    const i = await p.evaluate(sel => { const z = document.getElementById('p3094'), s = z.querySelector('svg[data-cosa]'), box = z.querySelector(sel), c = s && s.getBoundingClientRect();
      return { cosa: box && s ? s.dataset.cosa : null, volto: !!z.querySelector('[data-cpm="volto2797"][data-chi^="giocatore"],[data-cpm="sagoma3003"]'), w: c && Math.round(c.width), alto: c && Math.round(c.top), basso: c && Math.round(c.bottom), nv: z.querySelectorAll('[data-cpm="volto2797"]').length }; }, sel);
    const che = i.cosa || 'volto'; if (che === 'volto') volti++; console.log(`${w}${tg ? 'g' : ''} ${k}: ${che} ${i.w || ''}`); if (che !== atteso) male.push(`${w} ${k}: ${che} invece di ${atteso}`); else if (atteso !== 'volto' && (i.w < 40 || i.alto < 0 || i.basso > h)) male.push(`${w} ${k}: la cosa non si vede bene ${JSON.stringify(i)}`);
    if (FOTO) await p.screenshot({ path: `${FOTO}-${w}-${k}.jpg`, type: 'jpeg', quality: 85 }); };
  for (const [k, [d, a]] of Object.entries(CASI)) { await p.evaluate(d => { const C = CLUBS; window.__R3094.render(React.createElement(Fine2990, { key: Math.random(), d: { ...d, casa: C[0], ospiti: C[1], club: C[0], avv: C[2], maglia: C[0].c }, onHome() {}, onTutto() {} })); }, { ...BASE, ...d }); await prova('fischio-' + k, a, '[data-cpm="f2990-cosa"]'); }
  if (!tg) { await p.evaluate(pl => { const o = CLUBS.slice(0, 2); window.__R3094.render(React.createElement(Offerte3002, { player: pl, offers: o, prom: o.map(() => ({})), top: 0, sel: 0, setSel() {}, gol: 3, media: '7,1', onChoose() {} })); }, save.player); await prova('offerte', 'contratto', '[data-cpm="cosa3094"]'); }
  await p.close(); }
await b.close(); srv.close();
if (ROSSO) { console.log(volti === 17 ? 'ROSSO come deve: il volto su 17 schermate di 17' : `✗ il rosso non cade (${volti})`); process.exit(volti === 17 ? 0 : 1); }
for (const x of male) console.log('  ✗ ' + x); console.log(male.length ? `✗ viso-3094: ${male.length}` : `✓ viso-3094 (volto ${volti} su 17)`); process.exit(male.length ? 1 : 0);
