#!/usr/bin/env node
/* [giro 1303 · PO-1530] GUARDIANO «le scelte di rigore e punizione si leggono intere».
   Censimento 1300 / sonda 1303: sui piazzati la riga di ogni scelta porta una FRASE (setPieceOptions .desc: come si calcia e cosa
   rischi) che era scritta come un'etichetta (maiuscolo, carattere TV, una riga coi puntini): tagliata su tutte le scelte, a 360 e a
   412 px; «Palla in area» mostrava l'icona due volte. Forza le scene di piazzato del gioco (isAimSit) in scelta, a 360x740 col testo al
   130% e a 412x915 al 100%, e pretende: nessun testo tagliato nelle righe, nessuna icona doppia nel nome, la lista che non scorre,
   ogni scelta alta almeno 44 px, la scheda dentro lo schermo. Rosso (--rosso, __CPM_NO_G1303): deve cadere.
   CPM_FOTO=1 scrive le foto in out/piazzati-1303/. Uso: node piazzati-1303.mjs [--rosso] */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, openMatch, forceSituation } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso');
const OUT = 'out/piazzati-1303'; if (process.env.CPM_FOTO) fs.mkdirSync(OUT, { recursive: true });
const TAGLIE = [[360, 740, 130], [412, 915, 100]];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const righe = [], esiti = [];
await Promise.all(TAGLIE.map(async ([w, h, pc], ti) => {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const err = []; page.on('pageerror', e => err.push(e.message));
  await page.addInitScript((r) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1303 = 1; }, ROSSO);
  await openMatch(page, port, { skipLoadAll: true, name: 'Piazzato' + w });
  await page.evaluate(pc => { const st = document.createElement('style'); st.textContent = `html{-webkit-text-size-adjust:${pc}%!important;text-size-adjust:${pc}%!important}`; document.head.appendChild(st); }, pc);
  const gis = await page.evaluate(() => { const o = []; SITUATIONS.forEach((s, i) => { if (isAimSit(s)) o.push(i); }); return o; });
  const mis = [];
  for (const gi of gis) {
    let m = null;
    for (let prova = 0; prova < 3 && !(m && m.rows.length && m.rows.every(r => r.txt)); prova++) {/* le scelte si armano dopo la lettura: si aspetta che abbiano testo */
      await forceSituation(page, gi, { choose: true, settle: 2500 });
      m = await page.evaluate(() => { const e = document.querySelector('[data-cpm="scelte"]'); if (!e) return null; const r = e.getBoundingClientRect(); const lista = e.querySelector('[data-cpm="scelte-righe"]');
        const rows = [...lista.querySelectorAll('button')].map(bt => ({ h: Math.round(bt.getBoundingClientRect().height),
          tagli: [...bt.querySelectorAll('div')].filter(d => d.scrollWidth > d.clientWidth + 1 || d.scrollHeight > d.clientHeight + 1).length,
          doppia: (() => { const ic = (bt.firstElementChild && bt.firstElementChild.textContent || '').trim(); const nome = ((bt.children[1] && bt.children[1].firstElementChild && bt.children[1].firstElementChild.textContent) || '').trim(); return !!ic && nome.startsWith(ic); })(),
          txt: bt.innerText.replace(/\s+/g, ' ').trim().slice(0, 40) }));
        return { top: Math.round(r.top), bot: Math.round(r.bottom), H: innerHeight, scorre: lista.scrollHeight > lista.clientHeight + 1, rows }; });
    }
    if (!m || !m.rows.length || !m.rows.every(r => r.txt)) { mis.push({ gi, nonGiudicato: true }); continue; }
    if (process.env.CPM_FOTO) await page.screenshot({ path: `${OUT}/${ROSSO ? 'rosso' : 'verde'}-${w}-${gi}.png` });
    const tagli = m.rows.reduce((a, r) => a + r.tagli, 0), doppie = m.rows.filter(r => r.doppia).length;
    mis.push({ gi, ...m, tagli, doppie, ok: !tagli && !doppie && !m.scorre && m.rows.every(r => r.h >= 44) && m.top >= 0 && m.bot <= m.H });
  }
  const giud = mis.filter(x => !x.nonGiudicato);
  esiti[ti] = { ok: giud.length >= 2 && giud.every(x => x.ok) && !err.length, cade: giud.some(x => x.tagli || x.doppie) };
  righe[ti] = `${w}x${h} testo ${pc}%: ` + mis.map(x => x.nonGiudicato ? `gi${x.gi} non giudicato` : `gi${x.gi} ${x.rows.length} scelte ${x.top}-${x.bot}${x.scorre ? ' SCORRE' : ''}${x.tagli ? ' tagli ' + x.tagli : ''}${x.doppie ? ' icona doppia ' + x.doppie : ''} ${x.ok ? '✓' : '✗'}`).join(' · ') + (err.length ? ' · errori ' + err.join('; ').slice(0, 120) : '');
  await ctx.close();
}));
await b.close(); srv.close();
righe.forEach(r => console.log(r));
if (ROSSO) { const cade = esiti.some(e => e.cade); console.log(cade ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
const n = esiti.filter(e => e.ok).length; const ok = n === TAGLIE.length; console.log(ok ? `VERDE: PASSA (${n}/${TAGLIE.length})` : `VERDE: CADE (${n}/${TAGLIE.length})`); process.exit(ok ? 0 : 1);
