#!/usr/bin/env node
/* [PO-381, scelta di Antonio 21/12 «Sì, falla»] GUARDIANO: IL PIANO DEL MISTER COME SFIDA DI PARTITA.
   Partita di CAMPIONATO vera (salvataggio sintetico di lib/partita-166, prompt vero, pre-partita vera, poi «Gioca solo i momenti
   salienti» col pilota automatico di sonda). Due bracci verdi, una pagina nuova ciascuno:
     segui  : il pilota sceglie la giocata del piano quando la scena lo mette alla prova (politica «piano381»)
              → pre-partita col riquadro del piano · almeno una scena con l'etichetta «Piano del mister» · esito «rispettato» ·
                il voto in piu' e' nella pagella del motore (S.bonus381 = dV > 0) · la carriera scrive la riga nel registro e piano381Ult.
     ignora : il pilota sceglie sempre una giocata FUORI dal piano (politica «contro381») → esito «ignorato» o «parziale», nessun voto in piu',
              e se «ignorato» la riga del registro dice «Fiducia del mister −1».
   Una scena che non mette alla prova il piano non si giudica: un braccio con 0 occasioni e' «non giudicato» = rosso (PROCESSO, regola 7).
   ROSSO (CPM_ROSSO=1): window.__CPM_NO_PIANO381 acceso → niente riquadro, niente etichetta, niente esito: il guardiano DEVE uscire rosso.
   Foto a 412 px (CPM_FOTO=1): out/piano-381/prepartita.png e scelta.png. Errori di pagina = rosso. */
import fs from 'node:fs';
import { apriCarriera166, apriPrompt166, chiudi166, sleep } from './lib/partita-166.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const FOTO = process.env.CPM_FOTO === '1';
const OUT = new URL('./out/piano-381/', import.meta.url).pathname; if (FOTO) fs.mkdirSync(OUT, { recursive: true });
const KO = []; const ok = (c, m) => { if (!c) KO.push(m); };

async function braccio(nome, politica) {
  const init = ROSSO ? { __CPM_NO_PIANO381: 1 } : {};
  const conFoto = nome === 'foto';
  const A = await apriCarriera166({ init, nome: 'Piano Collaudo', mobile: conFoto, dsf: 2, glb: conFoto });
  const { page, b, srv, errs } = A; const R = { nome, politica };
  try {
    await apriPrompt166(page);
    await page.evaluate(() => { const B = [...document.querySelectorAll('[data-cpm="partita23"] button')]; const x = B.find(q => /^Gioca la partita/.test((q.textContent || '').trim())); if (x) x.click(); });
    /* la pre-partita: si aspetta lo stato (regola 4), non un tempo */
    await page.waitForFunction(() => typeof window.__CPM_PHASE === 'function' && window.__CPM_PHASE() === 'matchday' && !!document.querySelector('[data-cpm="prepartita23"]'), null, { timeout: 90000 });
    await sleep(500);
    R.riquadro = await page.evaluate(() => { const n = document.querySelector('[data-cpm="piano381"]'); return n ? n.innerText.replace(/\s+/g, ' ').trim() : null; });
    if (conFoto) { await page.evaluate(() => { const n = document.querySelector('[data-cpm="piano381"]'); if (n) n.scrollIntoView({ block: 'center' }); }); await sleep(300); await page.screenshot({ path: OUT + 'prepartita.png' }); }
    await page.evaluate(() => { const x = document.querySelector('[data-cpm="solo-243"]'); if (x) x.click(); });
    await page.waitForFunction(() => typeof window.__CPM_AUTOPLAY === 'function' && /formations|walkout|playing|hl_/.test(String(window.__CPM_PHASE && window.__CPM_PHASE())), null, { timeout: 120000 });
    /* con la foto: il pilota porta al pannello e lascia il tocco (politica «mano»); alla prima scena col piano si fotografa la scelta, poi si
       riparte col pilota del braccio. Senza foto: il pilota del braccio da subito. */
    await page.evaluate(([p, m]) => { if (m) window.__CPM_FOTO381 = true; return window.__CPM_AUTOPLAY(true, { seed: 381, policy: p, tickMs: 300 }); }, [politica, conFoto]);
    const t0 = Date.now(); R.tag = 0; let fotoFatta = !conFoto;
    while (Date.now() - t0 < 480000) {
      const s = await page.evaluate(() => ({ f: window.__CPM_PHASE ? window.__CPM_PHASE() : null, tag: document.querySelectorAll('[data-cpm="piano381-tag"]').length,
        righe: [...document.querySelectorAll('[data-cpm="scelte-righe"] button')].filter(b => !b.disabled && getComputedStyle(b).visibility === 'visible').length })).catch(() => null);
      if (s) { if (s.tag) R.tag++; R.fasi = R.fasi || []; if (R.fasi[R.fasi.length - 1] !== s.f) R.fasi.push(s.f + (s.righe ? '/' + s.righe : '') + (s.tag ? '#' : ''));
        if (conFoto && fotoFatta) { R.fotoFatta = true; break; }
        if (!fotoFatta && s.f === 'hl_choose' && s.righe) {
          if (s.tag) { fotoFatta = true; await sleep(600); await page.screenshot({ path: OUT + 'scelta.png' }).catch(() => {});
            await page.evaluate(() => { window.__CPM_FOTO381 = false; }); }
        }
        if (s.f === 'ended') break; }
      await sleep(50);
    }
    if (conFoto) { R.fotoFatta = fotoFatta; await b.close().catch(() => {}); srv.close(); return R; }
    R.fine = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE());
    R.p381 = await page.evaluate(() => window.__CPM_PIANO381 || null);
    R.bonusMotore = await page.evaluate(() => { try { const M = window.__CPM_MOTORE_OBJ && window.__CPM_MOTORE_OBJ(); return M && M._S ? (M._S.bonus381 || 0) : null; } catch (e) { return null; } });
    const v = await chiudi166(page);
    R.voce = !!v.voce;
    R.car = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { ult: p.piano381Ult || null, riga: (p.log || []).find(x => /Piano del mister/.test(x)) || null }; });
  } catch (e) { R.err = String(e && e.message || e).split('\n')[0]; }
  R.errs = errs.slice(0, 3);
  await b.close().catch(() => {}); srv.close();
  return R;
}

if (FOTO) { const F = await braccio('foto', 'piano381'); console.log(`· foto: scelta=${F.fotoFatta ? 'si' : 'no'} fasi=${(F.fasi || []).join(',')}${F.err ? ' ERR ' + F.err : ''}`); if (process.env.SOLO_FOTO) process.exit(0); }
const S = await braccio('segui', 'piano381');
const I = await braccio('ignora', 'contro381');
for (const R of [S, I]) {
  console.log(`· ${R.nome}: riquadro=${R.riquadro ? 'si' : 'no'} tag=${R.tag} fine=${R.fine} esito=${R.p381 && R.p381.g ? R.p381.g.esito : '-'} occasioni=${R.p381 && R.p381.g ? R.p381.g.occasioni : 0} bonusMotore=${R.bonusMotore} registro=${R.car && R.car.riga ? '«' + R.car.riga.slice(0, 90) + '»' : '-'}${R.err ? ' ERR ' + R.err : ''}`);
  ok(!R.err, `${R.nome}: ${R.err}`);
  ok(!R.errs.length, `${R.nome}: errori di pagina ${R.errs.join(' | ')}`);
  ok(R.fine === 'ended', `${R.nome}: la partita non e' arrivata al fischio (${R.fine})`);
  ok(!!R.riquadro && /il piano/i.test(R.riquadro), `${R.nome}: la pre-partita non mostra il piano del mister`);
  ok(R.p381 && R.p381.g && R.p381.g.occasioni > 0, `${R.nome}: non giudicato, nessuna scena ha messo alla prova il piano`);
  ok(R.tag > 0, `${R.nome}: nessuna scelta con l'etichetta «Piano del mister»`);
  ok(R.car && R.car.ult, `${R.nome}: la carriera non ha registrato il piano (piano381Ult)`);
}
if (S.p381 && S.p381.g) {
  ok(S.p381.g.esito === 'rispettato', `segui: esito ${S.p381.g.esito}, atteso rispettato`);
  ok(S.bonusMotore > 0 && Math.abs(S.bonusMotore - S.p381.g.dV) < 1e-9, `segui: il voto in piu' non e' nella pagella del motore (${S.bonusMotore} vs ${S.p381.g.dV})`);
  ok(S.car && S.car.riga && /rispettato/.test(S.car.riga) && /Fiducia del mister \+[23]/.test(S.car.riga), 'segui: manca la riga «rispettato … Fiducia +2/+3» nel registro');
}
if (I.p381 && I.p381.g) {
  ok(I.p381.g.esito === 'ignorato' || I.p381.g.esito === 'parziale', `ignora: esito ${I.p381.g.esito}, atteso ignorato/parziale`);
  ok(!I.bonusMotore, 'ignora: c\'e\' un voto in piu\' senza aver seguito il piano');
  if (I.p381.g.esito === 'ignorato') ok(I.car && I.car.riga && /Fiducia del mister −1/.test(I.car.riga), 'ignora: manca «Fiducia del mister −1» nel registro');
}
console.log((KO.length ? `✗ piano-381${ROSSO ? ' (braccio rosso)' : ''}: ${KO.length} problemi\n  ` + KO.join('\n  ') : `✓ piano-381: il piano si vede, si segue, si giudica e paga`));
process.exit(KO.length ? 1 : 0);
