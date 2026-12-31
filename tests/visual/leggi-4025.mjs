#!/usr/bin/env node
/* [giro 4025 · PO-4252, Antonio 31/12 «Mi devi dare il tempo di leggere ritrovi x ex compagni»] GUARDIANO: i quadri da leggere delle convocazioni restano fermi finche' si tocca «Avanti».
   Scena vera (Convocati2461, versione lunga e breve; Ritrovo3243; Arrivo3244) con tanti nomi, a 384x758, 360x640 e 360x640 col testo grande +30%:
     F  fermo: 9 s dopo l'ultimo nome il quadro e' ancora li', e un tocco sul quadro non lo chiude;
     T  un tocco dato appena il quadro compare (anche su «Avanti» e su «Salta») non lo chiude; dopo, «Avanti» passa oltre;
     N  ogni nome si legge: non tagliato, sotto il tasto «Avanti» non finisce niente, e se non ci sta tutto si scorre fino in fondo; il tasto e' dentro lo schermo.
   Rosso __CPM_NO_G4025. Uso: CPM_CHROME=/opt/pw-browsers/chromium node leggi-4025.mjs (CPM_FOTO=<cartella>) */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
import { apriCarriera166, sleep } from './lib/partita-166.mjs';
const FOTO = process.env.CPM_FOTO || '';
async function giro(rosso, vp, testo) {
  const A = await apriCarriera166({ init: { __CPM_MANO4025: 1, __CPM_SCENE3988: 1, __CPM_G2794: 1, __CPM_NO_G4025: rosso }, nome: 'Marco Collaudini', reseed: 4025, vp }), P = A.page, no = [], dice = (c, t) => { if (!c) no.push(t); };
  const sigla = (rosso ? 'rosso' : 'verde') + ' ' + vp.width + 'x' + vp.height + (testo ? ' testo +30%' : '');
  try {
    if (testo) { await P.evaluate(() => { localStorage.setItem('cpm-testo-grande', '30'); applicaTesto234(30); }); await sleep(500); }
    await P.evaluate(() => {
      const nomi = ['Vincent Montecuccoli', 'Aleksander Kristoffersen', 'Blaise Pons', 'Jonathan Vincent', 'Sebastián Etxeberría', 'Carlos Esteban', 'Lucien Pasquier', 'Edmond Lacroix', 'Ibai Cifuentes', 'Gabriele Rinaldi', 'Mattia Sodano', 'Christian Silvestri', 'Bartholomew Featherstone'];
      const cl = CLUBS.filter(c => !c.isU18), pers = (da, n) => nomi.slice(da, da + n).map((q, i) => ({ n: q, tipo: i % 2 ? 'compagno' : 'ex', club: cl[i * 7].n, id: cl[i * 7].id, anni: 1 + i }));
      const p = { ...window.__CPM_CAREER.snapshot(), season: 6, week: 39, nation: 'Italia', nationalCaps: 12, ovr: 84, injured: false, injury: null, position: 'Attaccante', convocazioni848: { prima: true, tornei: [] } };
      const em = { active: true, done: false, type: 'Europeo', season: 6, phase: 'group', host: 'Germania', groupOpponents: ['Belgio', 'Francia', 'Spagna'], groupMatchIdx: 0 };
      const L = convocazione848({ ...p, euroMondiale: em }, { tipo: 'euroMondiale', opp: 'Belgio' }).dati, S = L.scena2461;
      const extra = { compagni: pers(9, 3), altri3243: nomi.slice(0, 5), incroci: [['Belgio', '🇧🇪', 0, 4], ['Francia', '🇫🇷', 4, 4], ['Spagna', '🇪🇸', 8, 4]].map(([n, f, a, k], i) => ({ n, f, gara: (i + 1) + 'ª gara', persone: pers(a, k) })), dopo: [] };
      const diretta = { ...L, scena2461: { ...S, ...extra } }, lunga = { ...L, scena2461: { ...S, ...extra, dopoSalotto: 1 } }, breve = { ...L, titolo: 'Convocato per la Coppa delle Nazioni', scena2461: { ...S, ...extra, tipo: 'breve', torneo: null, nome: 'Coppa delle Nazioni', avversarie: 3 } };
      window.__apri = q => { const d = document.createElement('div'); d.id = 'banco4025'; d.style.cssText = 'position:fixed;inset:0;z-index:99999'; document.body.appendChild(d); window.__chiuse = 0; window.__R = ReactDOM.createRoot(d); const fine = () => { window.__chiuse++; };
        window.__R.render(q === 'ritrovo3243' ? React.createElement(Ritrovo3243, { player: p, persone: pers(0, 3), onChiudi: fine }) : q === 'arrivo3244' ? React.createElement(Arrivo3244, { player: p, a: { nome: 'Bartholomew Featherstone', da: cl[7].n, daId: cl[7].id, insieme: cl[21].n, anni: 3, eta: 27 }, onChiudi: fine }) : React.createElement(Convocati2461, { dati: { lunga, diretta, breve }[q], onChiudi: fine })); };
      window.__via = () => { window.__R.unmount(); document.getElementById('banco4025').remove(); };
      window.__beat = () => { const f = document.querySelector('#banco4025 [data-cpm="festa2461"]'); return f && !window.__chiuse ? window.__CPM_SCENA2461.beat : null; };
      /* i nomi: scorrendo, ognuno deve stare intero dentro la zona che scorre, sopra il tasto */
      window.__nomi = async () => { const f = document.querySelector('#banco4025 [data-cpm="festa2461"]'), z = f.querySelector('[data-cpm="leggi"]') || f, b = f.querySelector('[data-cpm="avanti-leggi"],[data-cpm="vai2461"]'), male = [], q = [...f.querySelectorAll('[data-cpm="persona3989"],[data-cpm="righe3243"] b,[data-nomi],[data-cpm="reparto3988"] span')].filter(e => e.innerText && e.innerText.trim());
        const B = b && b.getBoundingClientRect(); if (!B || B.height < 44 || B.bottom > innerHeight + 1 || B.top < 0) male.push('tasto fuori'); for (const e of q) { e.scrollIntoView({ block: 'center' }); await new Promise(r => requestAnimationFrame(r)); const r = e.getBoundingClientRect(), Z = z.getBoundingClientRect(); if (r.top < Z.top - 1 || r.bottom > Math.min(Z.bottom, B ? B.top : 1e4) + 1 || r.left < -1 || r.right > innerWidth + 1 || [e, ...e.querySelectorAll('*')].some(x => x.scrollWidth > x.clientWidth + 1 && x.clientWidth > 0 && getComputedStyle(x).textOverflow === 'ellipsis')) male.push(e.innerText.replace(/\s+/g, ' ').slice(0, 30)); }
        z.scrollTop = 0; await new Promise(r => setTimeout(r, 200)); const s = z.scrollHeight - z.clientHeight; if (!!f.querySelector('[data-cpm="leggi-altro"]') !== s > 6) male.push('invito a scorrere sbagliato'); return { n: q.length, male, scorre: s > 4 ? s : 0 }; }; });
    const beat = () => P.evaluate(() => window.__beat()), aspetta = async (k, ms = 30000) => { const t = Date.now(); while (Date.now() - t < ms) { const b = await beat(); if (b === k) return true; if (b == null) return false; await sleep(15); } return false; };
    const FERMI = { diretta: ['lista', 'ritrovo', 'incroci'], lunga: ['lista', 'ritrovo', 'incroci'], breve: ['reparto', 'ritrovo', 'incroci'] };
    for (const q of ['lunga', 'diretta', 'breve']) { await P.evaluate(q => window.__apri(q), q); await P.waitForSelector('#banco4025 [data-cpm="festa2461"]'); await P.evaluate(q => { if (q === 'lunga' && !window.__CPM_NO_G4025) document.querySelector('#banco4025 [data-cpm="salta2461"]').click(); }, q); await sleep(200); dice(await beat(), q + ': il tocco dato prima ha saltato tutto');
      for (const k of FERMI[q]) { if (!await aspetta(k)) { dice(false, q + ' ' + k + ': mai a schermo'); break; }
        await P.evaluate(() => { if (window.__CPM_NO_G4025) return;/* il rosso prova da solo che il tempo scade */ const f = document.querySelector('#banco4025 [data-cpm="festa2461"]'); f.click(); for (const c of ['avanti-leggi', 'vai2461', 'salta2461']) { const b = f.querySelector('[data-cpm="' + c + '"]'); if (b) b.click(); } }); await sleep(150);
        if (await beat() !== k) { dice(false, q + ' ' + k + ': chiuso dal tocco di prima'); break; }
        await P.waitForFunction(() => document.querySelector('#banco4025 [data-cpm="avanti-leggi"]:not([disabled]),#banco4025 [data-cpm="vai2461"]'), null, { timeout: 15000 }).catch(() => dice(false, q + ' ' + k + ': tasto mai comparso')); await sleep(9000);
        await P.evaluate(() => document.querySelector('#banco4025 [data-cpm="festa2461"]').click()); await sleep(200); if (await beat() !== k) { dice(false, q + ' ' + k + ': non resta fermo'); break; }
        if (FOTO) await P.screenshot({ path: `${FOTO}/${rosso ? 'r' : 'v'}-${vp.width}${testo ? '-t30' : ''}-${q}-${k}.png` });
        const inv = await P.evaluate(() => { const z = document.querySelector('#banco4025 [data-cpm="leggi"]'); return !z || !!document.querySelector('#banco4025 [data-cpm="leggi-altro"]') === z.scrollHeight - z.clientHeight > 6; }); dice(inv, q + ' ' + k + ': invito a scorrere sbagliato'); const N = await P.evaluate(() => window.__nomi()); dice(!N.male.length, q + ' ' + k + ': non si legge ' + N.male.join(' · ')); dice(k === 'lista' || N.n > 0, q + ' ' + k + ': nessun nome'); console.log(`    ${sigla} · ${q} ${k}: fermo 9 s, ${N.n} scritte lette${N.scorre ? ', scorre di ' + N.scorre + ' px' : ''}`);
        await P.evaluate(() => document.querySelector('#banco4025 [data-cpm="avanti-leggi"],#banco4025 [data-cpm="vai2461"]').click()); await sleep(200); dice(await beat() !== k, q + ' ' + k + ': «Avanti» non passa oltre'); }
      await P.evaluate(() => window.__via()); }
    for (const q of ['ritrovo3243', 'arrivo3244']) { await P.evaluate(q => window.__apri(q), q); await P.waitForSelector(`#banco4025 [data-cpm="${q}"]`); await P.evaluate(q => document.querySelector(`#banco4025 [data-cpm="${q}-avanti"]`).click(), q); await sleep(100); const a = await P.evaluate(() => window.__chiuse); dice(!a, q + ': chiuso dal tocco di prima');
      if (!a) { await sleep(9000); dice(!await P.evaluate(() => window.__chiuse), q + ': non resta fermo'); if (FOTO) await P.screenshot({ path: `${FOTO}/v-${vp.width}${testo ? '-t30' : ''}-${q}.png` });
        const t = await P.evaluate(async q => { const b = document.querySelector(`#banco4025 [data-cpm="${q}-avanti"]`); b.scrollIntoView(); await new Promise(r => requestAnimationFrame(r)); const r = b.getBoundingClientRect(); b.click(); return r.bottom <= innerHeight + 1; }, q); dice(t, q + ': tasto irraggiungibile'); await sleep(100); dice(await P.evaluate(() => window.__chiuse === 1), q + ': il tasto non chiude'); }
      await P.evaluate(() => window.__via()); }
  } catch (e) { no.push('errore: ' + String(e.message).slice(0, 300)); }
  if (A.errs.length) no.push('errori di pagina ' + A.errs.join()); await A.b.close(); A.srv.close(); console.log(`  ${sigla} → ${no.length ? 'NO: ' + no.join(' | ') : 'ok'}`); return no; }
const V = process.env.CPM_SOLO === 'rosso' ? [] : await Promise.all([giro(false, { width: 384, height: 758 }), giro(false, { width: 360, height: 640 }), giro(false, { width: 360, height: 640 }, true)]);
const R = await giro(true, { width: 384, height: 758 }); const v = V.every(x => !x.length), r = ['lunga', 'diretta', 'breve', 'ritrovo3243', 'arrivo3244'].every(q => R.some(t => t.startsWith(q) && !/errore/.test(t)));
console.log(`VERDE: ${v ? 'PASSA' : 'NON PASSA'}`); console.log(`ROSSO: ${r ? 'CADE come deve' : 'NON CADE'}`); process.exit(v && r ? 0 : 1);
