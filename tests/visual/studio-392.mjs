#!/usr/bin/env node
/* [PO-392, scelta di Antonio 21/12 «Sì, falla»] GUARDIANO: LO STUDIO DELL'AVVERSARIO CHE PAGA.
   Partita di CAMPIONATO vera (salvataggio sintetico di lib/partita-166, prompt vero, pre-partita vera, poi «Gioca solo i momenti
   salienti» col pilota automatico di sonda, politica «studio392» = sceglie la giocata suggerita quando c'e'). Due bracci, pagina nuova ciascuno:
     studiato     : in pre-partita si apre «Analisi dell'avversario» e si torna con «Torna alla partita» → la nota dice «Avversario studiato» ·
                    in partita 1 o 2 suggerimenti («Dallo studio: …», riga e etichetta sulla scelta) · la giocata suggerita vale +10%.
     non studiato : l'analisi non si apre → la nota invita ad aprirla · nessun suggerimento · nessuna scelta a +10%.
   Un braccio «studiato» senza suggerimenti e' «non giudicato» = rosso (PROCESSO, regola 7).
   ROSSO (CPM_ROSSO=1): window.__CPM_NO_STUDIO392 acceso → niente nota, niente suggerimento: il guardiano DEVE uscire rosso.
   Foto a 412 px (CPM_FOTO=1): out/studio-392/prepartita.png e scelta.png. Errori di pagina = rosso. */
import fs from 'node:fs';
import { apriCarriera166, apriPrompt166, sleep } from './lib/partita-166.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const FOTO = process.env.CPM_FOTO === '1';
const OUT = new URL('./out/studio-392/', import.meta.url).pathname; if (FOTO) fs.mkdirSync(OUT, { recursive: true });
const KO = []; const ok = (c, m) => { if (!c) KO.push(m); };
const nota = (page) => page.evaluate(() => { const n = document.querySelector('[data-cpm="studio392-nota"]'); return n ? n.innerText.trim() : null; });

async function braccio(nome) {
  const init = ROSSO ? { __CPM_NO_STUDIO392: 1 } : {};
  const conFoto = nome === 'foto', studia = nome !== 'non studiato';
  const A = await apriCarriera166({ init, nome: 'Studio Collaudo', mobile: conFoto, dsf: 2, glb: conFoto });
  const { page, b, srv, errs } = A; const R = { nome };
  try {
    await apriPrompt166(page);
    await page.evaluate(() => { const B = [...document.querySelectorAll('[data-cpm="partita23"] button')]; const x = B.find(q => /^Gioca la partita/.test((q.textContent || '').trim())); if (x) x.click(); });
    await page.waitForFunction(() => typeof window.__CPM_PHASE === 'function' && window.__CPM_PHASE() === 'matchday' && !!document.querySelector('[data-cpm="prepartita23"]'), null, { timeout: 90000 });
    await sleep(500);
    R.notaPrima = await nota(page);
    if (studia) {
      await page.waitForFunction(() => !!document.querySelector('[data-cpm="analisi-392"]') && !/in corso/.test(document.querySelector('[data-cpm="analisi-392"]').textContent), null, { timeout: 30000 });
      await page.evaluate(() => document.querySelector('[data-cpm="analisi-392"]').click());
      await page.waitForFunction(() => !!document.querySelector('[data-cpm="analisi217-piede"] button'), null, { timeout: 30000 });
      await page.evaluate(() => document.querySelector('[data-cpm="analisi217-piede"] button').click());
      await page.waitForFunction(() => !!document.querySelector('[data-cpm="prepartita23"]'), null, { timeout: 30000 });
      await sleep(400);
    }
    R.nota = await nota(page);
    if (conFoto) { await page.evaluate(() => { const n = document.querySelector('[data-cpm="studio392-nota"]'); if (n) n.scrollIntoView({ block: 'center' }); }); await sleep(300); await page.screenshot({ path: OUT + 'prepartita.png' }); }
    await page.evaluate(() => { const x = document.querySelector('[data-cpm="solo-243"]'); if (x) x.click(); });
    await page.waitForFunction(() => typeof window.__CPM_AUTOPLAY === 'function' && /formations|walkout|playing|hl_/.test(String(window.__CPM_PHASE && window.__CPM_PHASE())), null, { timeout: 120000 });
    await page.evaluate((m) => { if (m) window.__CPM_FOTO392 = true; return window.__CPM_AUTOPLAY(true, { seed: 392, policy: 'studio392', tickMs: 300 }); }, conFoto);
    const t0 = Date.now(); R.riga = 0; R.tag = 0; R.testi = new Set(); let foto = false;
    while (Date.now() - t0 < 480000) {
      const s = await page.evaluate(() => { const n = document.querySelector('[data-cpm="studio392"]');
        return { f: window.__CPM_PHASE ? window.__CPM_PHASE() : null, riga: n ? n.innerText.trim() : null, tag: document.querySelectorAll('[data-cpm="studio392-tag"]').length,
          pronte: [...document.querySelectorAll('[data-cpm="scelte-righe"] button')].some(x => !x.disabled) }; }).catch(() => null);
      if (s) { if (s.riga) { R.riga++; R.testi.add(s.riga); } if (s.tag) R.tag++;
        if (conFoto && !foto && s.f === 'hl_choose' && s.riga && s.tag && s.pronte) { foto = true; await sleep(600); await page.screenshot({ path: OUT + 'scelta.png' }).catch(() => {});
          await page.evaluate(() => { window.__CPM_FOTO392 = false; }); break; }
        if (s.f === 'ended') break; }
      await sleep(50);
    }
    R.foto = foto;
    R.fine = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE());
    R.st = await page.evaluate(() => window.__CPM_STUDIO392 || null);
  } catch (e) { R.err = String(e && e.message || e).split('\n')[0]; }
  R.errs = errs.slice(0, 3);
  await b.close().catch(() => {}); srv.close();
  return R;
}

if (FOTO) { const F = await braccio('foto'); console.log(`· foto: ${F.foto ? 'si' : 'no'}${F.err ? ' ERR ' + F.err : ''}`); if (process.env.SOLO_FOTO) process.exit(0); }
const S = await braccio('studiato');
const N = await braccio('non studiato');
for (const R of [S, N]) {
  const sc = (R.st && R.st.scelte) || [];
  R.premiate = sc.filter(x => x.mod >= 0.099).length; R.sugg = (R.st && R.st.sugg) || [];
  console.log(`· ${R.nome}: nota=«${R.nota || '-'}» fine=${R.fine} scelte=${sc.length} suggerimenti=${R.sugg.length} riga=${R.riga} tag=${R.tag} premiate+10%=${R.premiate} testi=${[...(R.testi || [])].map(t => '«' + t + '»').join(' ')}${R.err ? ' ERR ' + R.err : ''}`);
  ok(!R.err, `${R.nome}: ${R.err}`);
  ok(!R.errs.length, `${R.nome}: errori di pagina ${R.errs.join(' | ')}`);
  ok(R.fine === 'ended', `${R.nome}: la partita non e' arrivata al fischio (${R.fine})`);
  ok(sc.length > 0, `${R.nome}: nessuna scelta registrata`);
}
ok(S.nota && /Avversario studiato/.test(S.nota), 'studiato: dopo l\'analisi la nota non dice «Avversario studiato»');
ok(S.notaPrima && /Suggerimento in partita/.test(S.notaPrima), 'studiato: prima dell\'analisi la nota non invita ad aprirla');
ok(S.sugg.length >= 1 && S.sugg.length <= 2, `studiato: ${S.sugg.length} suggerimenti (attesi 1 o 2) — 0 = non giudicato`);
ok(S.riga > 0 && S.tag > 0, 'studiato: il suggerimento non si vede nella scheda delle scelte (riga o etichetta)');
ok([...(S.testi || [])].every(t => /Dallo studio: /.test(t)), 'studiato: testo del suggerimento non riconosciuto');
ok(S.premiate >= 1 && S.premiate <= 2, `studiato: ${S.premiate} giocate a +10% (attese 1 o 2)`);
ok(N.nota && /Suggerimento in partita/.test(N.nota), 'non studiato: la nota non invita ad aprire l\'analisi');
ok(N.sugg.length === 0 && N.riga === 0 && N.tag === 0, 'non studiato: compare un suggerimento senza aver studiato');
ok(N.premiate === 0, 'non studiato: una giocata vale +10% senza aver studiato');
console.log((KO.length ? `✗ studio-392${ROSSO ? ' (braccio rosso)' : ''}: ${KO.length} problemi\n  ` + KO.join('\n  ') : `✓ studio-392: chi studia l'avversario riceve il suggerimento e viene premiato, chi non studia no`));
process.exit(KO.length ? 1 : 0);
