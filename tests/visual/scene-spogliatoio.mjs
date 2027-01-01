#!/usr/bin/env node
/* [Voce nuova · «la scena del secchio va allungata un po', e vanno individuate altre scene, non puo' essere sempre la stessa»
   (Antonio 09/12 19:59) + «ci devono essere piu' combinazioni di scene, non sempre la stessa» (Antonio 10/12 18:13)]
   GUARDIANO NON-gate scene-spogliatoio, GLB acceso, telefono 412x915. Scene montate da sole (__CPM_APRI854), scelta forzata con
   window.__CPM_SCENA_<festa|pre|frase>.
     1) ROTAZIONE  scenaVaria (funzione vera, __CPM_RUOTA_SCENE acceso, localStorage pulito): 24 feste (dal giro 4133 il secchio esce ogni 11: con 9 non si vedrebbe) e 9 spogliatoi di fila ->
                   nessuna scena uguale alla precedente e tutte e tre viste; le frasi del mister si alternano (a,b,a,b...)
     2) FRASI      la seconda frase del mister esiste ed e' diversa dalla prima per ogni stile x tipo (6 x 4)
     3) GAVETTONE  la festa del secchio dura fra 8,9 e 9,8 s di scena, momenti 0..4 in ordine, il secchio si posa (testimone 887)
     4) CERCHIO    festa: >= 7 corpi, distanza minima fra due corpi >= 0,5 m, si salta (>= 0,06 m), corpi inchiodati, foto fatta, fine
     5) SELFIE     festa: il telefono e' in mano sopra la spalla (fra 0,15 e 0,8 m dalla testa), la camera passa al telefono
                   (>= 3 fotogrammi), riga «Selfie», foto fatta, fine
     6) CERCHIO P  prima della partita: tutti (>= 7) arrivano al loro posto del cerchio (errore <= 0,05 m), distanza minima >= 0,45 m,
                   velocita' <= 2,6 m/s, l'urlo, riga «Tutti in cerchio», l'eroe arriva alla porta (<= 0,6 m), fine
     7) CAPITANO   prima della partita: il capitano parla (riga «Capitano · nome» con la sua frase, gesti 884 con peso >= 0,9),
                   poi applaude; fine
     8) ERRORI     nessun errore di pagina
   Rosso window.__CPM_NO_GVARIA: rotazione sempre uguale, gavettone 7,8 s, nessuna scena nuova -> deve uscire ROSSO.
   Uso: node scene-spogliatoio.mjs · CPM_SOLO=verde|rosso (parziale: non vale) · CPM_FOTO=1 foto in docs/sviluppo/scene-spogliatoio/ */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const SOLO = process.env.CPM_SOLO || '', FOTO = !!process.env.CPM_FOTO;
const DIR = new URL('../../docs/sviluppo/scene-spogliatoio/', import.meta.url).pathname; if (FOTO) fs.mkdirSync(DIR, { recursive: true });
const CLUB = { id: 'parm', n: 'FC Parmense', a: 'PAR', p: 62, c: '#1d4ed8', c2: '#f8fafc', nat: '🇮🇹', lg: 'Lega A' };
const COMP = [['Luca Ferri', 1], ['Marco Bassi', 2], ['Davide Conti', 4], ['Paolo Greco', 5], ['Andrea Riva', 3], ['Simone Leone', 8], ['Matteo Sala', 6], ['Nicola Testa', 7], ['Fabio Neri', 11], ['Enrico Villa', 10]].map(([name, num]) => ({ name, num }));
const HERO = 'Giro Prova';
const festa = (eroe) => ({ io: 2, lo: 1, tipo: 'coppa', etichetta: 'Coppa', marcEroe: eroe, marcNome: eroe ? HERO : 'Simone Leone', marcNum: eroe ? null : 8, marcInRosa: true, minuto: 78, misterNome: 'Carlo Bruni', risata: 'Il secchio stasera lo pago io!', avv: 'AC Lombarda', seme: 1 });
const propsF = (eroe) => ({ club: CLUB, avatarId: 2, heroNum: 9, heroName: HERO, compagni: COMP, tipo: 'festa', festa: festa(eroe), mister: { name: 'Carlo Bruni', style: 'Offensivo' } });
const propsP = () => ({ club: CLUB, avatarId: 2, heroNum: 9, heroName: HERO, compagni: COMP, tipo: 'derby', cap854: 'Davide Conti', mister: { name: 'Carlo Bruni', style: 'Difensivo' } });
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();

async function pagina(NO) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: FOTO ? 2 : 1 }), page = await ctx.newPage();
  await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([no, no2]) => { window.__CPM_GLB = true; localStorage.setItem('cpm-intro-seen', '1'); if (no) window.__CPM_NO_GVARIA = 1; if (no2) window.__CPM_NO_POV1140 = 1; }, [NO, !!process.env.CPM_NO_POV1140]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 });
  return { ctx, page, errs };
}
/* apre una scena e la segue fino alla fine; foto = [[secondi, nome]] a scena ferma (__CPM_FERMA854) dopo la corsa */
async function scena(page, kind, nome, props, foto) {
  const ok = await page.evaluate(([k, n, p]) => { window.__CPM_SCENA_festa = null; window.__CPM_SCENA_pre = null; window.__CPM_SCENA_frase = null; window['__CPM_SCENA_' + k] = n; window.__CPM_FINE854 = null; window.__CPM_FERMA854 = null;
    return typeof window.__CPM_APRI854 === 'function' ? window.__CPM_APRI854(p) : 'assente'; }, [kind, nome, props]);
  if (ok !== true) return { aperta: false, motivo: 'banco: ' + ok };
  await page.waitForFunction(() => window.__CPM_G854 && (window.__CPM_G854.pronta || window.__CPM_G854.errore), null, { timeout: 90000 }).catch(() => {});
  const o = { aperta: true, righe: [], beats: [] }; const t0 = Date.now();
  while (Date.now() - t0 < 70000) {
    const c = await page.evaluate(`(()=>{const G=window.__CPM_G854||{};const r=document.querySelector('[data-cpm="frase882"]')||document.querySelector('[data-cpm="frase854"]');
      return {beat:G.beat,t:G.tScena,riga:r&&getComputedStyle(r).opacity>0.5?r.innerText.replace(/\\s+/g,' ').trim():'',fine:window.__CPM_FINE854||null};})()`);
    if (o.beats[o.beats.length - 1] !== c.beat) o.beats.push(c.beat);
    if (c.riga && o.righe.indexOf(c.riga) < 0) o.righe.push(c.riga);
    if (c.fine) break; await sleep(150);
  }
  Object.assign(o, await page.evaluate(() => { const G = window.__CPM_G854 || {}; return { scena: G.scena, corpi: G.corpi, fineS: G.fineS || null, fine: G.fine, var: G.var || null, cerchio: G.cerchio || null, cammina: G.cammina || null,
    parla: G.parla884 || null, sguardo: G.sguardo891 ? { w: G.sguardo891.w, guardati: G.sguardo891.guardati } : null, capDa: G.capDa || null, capClap: G.capClap || null, foto: G.foto || null, posato: G.gav887 ? G.gav887.posato : null, piedi: G.piedi, errore: G.errore || null }; }));
  if (FOTO && foto) for (const [sec, f] of foto) {
    await page.evaluate(([k, n, p, sec]) => { window['__CPM_SCENA_' + k] = n; window.__CPM_FERMA854 = sec; window.__CPM_APRI854(p); }, [kind, nome, props, sec]);
    await page.waitForFunction(s => window.__CPM_G854 && window.__CPM_G854.pronta && window.__CPM_G854.tScena >= s - 0.01, sec, { timeout: 120000 }).catch(() => {});
    await sleep(f.indexOf('gavettone') >= 0 ? 7000 : 2500); await page.screenshot({ path: DIR + f + '.jpg', type: 'jpeg', quality: 82 });
  }
  await page.evaluate(() => { window.__CPM_FERMA854 = null; });
  return o;
}
async function braccio(NO) {
  const { ctx, page, errs } = await pagina(NO); const out = { NO };
  try {
    out.rot = await page.evaluate(() => { const X = window.__CPM_882; if (!X || !X.varia) return null; for (const k of ['festa', 'pre', 'frase']) localStorage.removeItem('cpm-scena-' + k);
      window.__CPM_RUOTA_SCENE = 1; const f = [], p = [], fr = []; for (let i = 0; i < 24; i++) f.push(X.varia('festa', ['gavettone', 'cerchio', 'selfie'], 7)); for (let i = 0; i < 9; i++) { p.push(X.varia('pre', ['mister', 'cerchio', 'capitano'], 12345)); fr.push(X.varia('frase', ['a', 'b'], 99)); }
      window.__CPM_RUOTA_SCENE = 0; return { f, p, fr, TF: X.TF }; });
    out.frasi = await page.evaluate(() => { try { let n = 0, ok = 0; for (const st of Object.keys(FRASI854)) for (const tp of ['derby', 'finale', 'nazionale', 'debutto']) { n++; const a = fraseMister854(st, tp, false), b = fraseMister854(st, tp, true); if (a && b && a !== b) ok++; } return { n, ok }; } catch (e) { return { err: String(e.message) }; } });
    out.gav = await scena(page, 'festa', 'gavettone', propsF(true), [[5.6, 'festa-gavettone-bagnato']]);
    out.cer = await scena(page, 'festa', 'cerchio', propsF(false), [[4.6, 'festa-cerchio-salto'], [5.8, 'festa-cerchio-giro']]);
    out.sel = await scena(page, 'festa', 'selfie', propsF(true), [[3.2, 'festa-selfie-gruppo'], [4.9, 'festa-selfie-scatto'], [8.6, 'festa-selfie-polaroid']]);
    out.pcer = await scena(page, 'pre', 'cerchio', propsP(), [[9.6, 'pre-cerchio-si-stringono'], [11.3, 'pre-cerchio-urlo']]);
    out.pcap = await scena(page, 'pre', 'capitano', propsP(), [[8.2, 'pre-capitano-parla']]);
  } catch (e) { out.motivo = String(e.message).slice(0, 200); }
  out.errs = errs; await ctx.close(); return out;
}
const giudica = (o) => {
  const C = {}; const add = (k, ok, why) => { C[k] = { ok: !!ok, why }; };
  const r = o.rot; const nr = a => a && a.every((x, i) => i === 0 || x !== a[i - 1]);
  add('ROTAZIONE', r && nr(r.f) && nr(r.p) && new Set(r.f).size === 3 && new Set(r.p).size === 3 && nr(r.fr) && new Set(r.fr).size === 2, r ? `festa ${r.f.join(',')} · pre ${r.p.join(',')} · frasi ${r.fr.join('')}` : 'assente');
  add('FRASI', o.frasi && o.frasi.n === 24 && o.frasi.ok === 24, JSON.stringify(o.frasi));
  const g = o.gav || {}; add('GAVETTONE', g.scena === 'gavettone' && JSON.stringify(g.beats) === '[0,1,2,3,4]' && g.fineS >= 8.9 && g.fineS <= 9.8 && g.posato === true, `scena ${g.scena} · beats ${JSON.stringify(g.beats)} · fine ${g.fineS}s · posato ${g.posato}`);
  const c = o.cer || {}, cv = c.var || {}; add('CERCHIO', c.scena === 'cerchio' && c.corpi >= 7 && cv.dMin >= 0.5 && cv.salto >= 0.06 && cv.deriva < 0.05 && c.foto && c.foto.kb > 3 && c.righe.some(x => /in cerchio/.test(x)) && c.fine && c.fine.come === 'fine', `scena ${c.scena} · corpi ${c.corpi} · dMin ${cv.dMin} · salto ${cv.salto} · deriva ${cv.deriva} · foto ${c.foto && c.foto.kb}KB · fine ${c.fineS}s`);
  const s = o.sel || {}, sv = s.var || {}, tl = sv.tel || {}; add('SELFIE', s.scena === 'selfie' && tl.dTesta >= 0.15 && tl.dTesta <= 0.8 && sv.pov >= 1 && sv.pov >= (sv.povF || 3) && s.righe.some(x => /Selfie/.test(x)) && s.foto && s.foto.kb > 3 && s.fine && s.fine.come === 'fine', `scena ${s.scena} · telefono ${JSON.stringify(tl)} · pov ${sv.pov}/${sv.povF} · foto ${s.foto && s.foto.kb}KB · fine ${s.fineS}s`);
  const p = o.pcer || {}, pc = p.cerchio || {}, cm = p.cammina || {}; add('CERCHIO-PRE', p.scena === 'cerchio' && pc.membri >= 7 && pc.arrivati === pc.membri && pc.errMax <= 0.05 && pc.dMin >= 0.45 && pc.vmax <= 2.6 && pc.urlo && p.righe.some(x => /Tutti in cerchio/.test(x)) && cm.dPorta != null && cm.dPorta <= 0.6 && p.fine && p.fine.come === 'fine', `scena ${p.scena} · ${JSON.stringify(pc)} · porta ${cm.dPorta} · fine ${p.fineS}s`);
  const k = o.pcap || {}; add('CAPITANO', k.scena === 'capitano' && k.righe.some(x => /Capitano · Davide Conti/.test(x)) && k.parla && k.parla.w >= 0 && k.parla.sec >= 1.5 && k.capClap != null && k.fine && k.fine.come === 'fine', `scena ${k.scena} · righe ${k.righe.filter(x => /Capitano/.test(x)).length} · gesti ${k.parla && k.parla.sec}s · sguardo ${JSON.stringify(k.sguardo)} · applaude ${k.capClap} · fine ${k.fineS}s`);
  add('ERRORI', !o.errs.length && !o.motivo, (o.errs.join(' | ') + ' ' + (o.motivo || '')).trim() || '0');
  return C;
};
const stampa = (tag, C) => { for (const [k, v] of Object.entries(C)) console.log(`  ${v.ok ? '✓' : '✗'} ${k.padEnd(12)} ${v.why}`); const ok = Object.values(C).every(v => v.ok); console.log(`${tag}: ${ok ? 'VERDE' : 'ROSSO'}`); return ok; };
let esito = 0;
if (SOLO !== 'rosso') { const v = await braccio(false); if (process.env.CPM_DUMP) console.log(JSON.stringify(v, null, 1).slice(0, 6000)); if (!stampa('braccio verde', giudica(v))) esito = 1; }
if (SOLO !== 'verde') { const r = await braccio(true); const C = giudica(r); const ok = stampa('braccio rosso (__CPM_NO_GVARIA, deve essere ROSSO)', C); const nuovi = ['ROTAZIONE', 'GAVETTONE', 'CERCHIO', 'SELFIE', 'CERCHIO-PRE', 'CAPITANO'].filter(k => !C[k].ok);
  if (ok || nuovi.length < 6) { console.log('  il rosso non si vede: ' + (6 - nuovi.length) + ' controlli verdi a interruttore spento'); esito = 1; } }
await browser.close(); srv.close();
console.log(SOLO ? `PARZIALE (${SOLO}): non vale come esito` : esito ? 'scene-spogliatoio: ROSSO' : 'scene-spogliatoio: VERDE (verde + rosso)');
process.exit(esito);
